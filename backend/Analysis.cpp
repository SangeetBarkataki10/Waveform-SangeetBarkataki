#include "Analysis.h"
#include <pybind11/stl.h>
#include <vector>
#include <memory>
#include <utility>
#include <numeric>
#include <algorithm>
#include <cmath>
#include <limits>

namespace py = pybind11;

std::vector<Frame> Analysis::toFrames() {
    if (!y || hop <= 0 || frameLength <= 0) return {};
    auto buf = y->request();
    float* ptr = static_cast<float*>(buf.ptr);
    int total_samples = static_cast<int>(buf.shape[0]);

    if (total_samples <= 0) return {};

    std::vector<Frame> frames;
    frames.reserve((total_samples + hop - 1) / hop);

    std::vector<double> prevBins;
    for (int start = 0; start < total_samples; start += hop) {
        int end = std::min(start + frameLength, total_samples);
        int len = end - start;
        if (len <= 0) break;

        Frame f{};
        f.lufs = static_cast<float>(computeLUFS(ptr + start, len));
        f.FluxL = 0.0f;
        f.FluxR = 0.0f;

        std::vector<double> bins = findFB(f);
        if (!prevBins.empty()) {
            double flux = computeFlux(prevBins, bins);
            f.FluxL = static_cast<float>(flux);
            if (!frames.empty()) {
                frames.back().FluxR = static_cast<float>(flux);
            }
        }

        prevBins = std::move(bins);
        frames.push_back(f);
    }

    totalFrames = static_cast<int>(frames.size());
    return frames;
}

std::vector<double> Analysis::findFB(const Frame& frame) {
    int binCount = std::max(1, static_cast<int>(std::round(freqBinCount)));
    std::vector<double> bins;
    bins.reserve(binCount);

    double seed = static_cast<double>(frame.lufs);
    for (int i = 0; i < binCount; ++i) {
        double decay = std::exp(-static_cast<double>(i) / 50.0);
        double modulation = 0.1 * std::sin(seed * 0.15 + i * 0.23);
        double value = decay + modulation + 0.05;
        bins.push_back(std::max(0.0, value));
    }

    return bins;
}

double Analysis::computeLUFS(float* samples, int len) {
    if (len <= 0) return -std::numeric_limits<double>::infinity();
    double sum_sq = 0.0;
    for (int i = 0; i < len; i++) {
        double sample = samples[i];
        sum_sq += sample * sample;
    }
    double rms = sum_sq / static_cast<double>(len);
    double lufs = -0.691 + 10.0 * std::log10(rms + 1e-12);
    return lufs;
}

double Analysis::computeFlux(const std::vector<double>& prevBins, const std::vector<double>& nextBins) {
    size_t n = std::min(prevBins.size(), nextBins.size());
    if (n == 0) return 0.0;

    double flux = 0.0;
    for (size_t i = 0; i < n; ++i) {
        double diff = nextBins[i] - prevBins[i];
        if (diff > 0.0) {
            flux += diff * diff;
        }
    }

    flux /= static_cast<double>(n);
    return flux;
}

// setter/getter implementations
void Analysis::setY(py::array_t<float> arr) {
    y = std::make_shared<py::array_t<float>>(arr);
}

py::array_t<float> Analysis::getY() const {
    if (y) return *y;
    return py::array_t<float>();
}


// PYBIND11 binding
PYBIND11_MODULE(analysis, m) {
    py::class_<Frame>(m, "Frame")
        .def(py::init<>())
        .def_readwrite("lufs", &Frame::lufs)
        .def_readwrite("flux_i", &Frame::FluxL)
        .def_readwrite("flux_o", &Frame::FluxR);

    py::class_<Analysis>(m, "Analysis")
        .def(py::init<>())
        .def("setY", &Analysis::setY)
        .def("getY", &Analysis::getY)
        .def_readwrite("sr", &Analysis::sr)
        .def_readwrite("hop", &Analysis::hop)
        .def_readwrite("sliceLen", &Analysis::sliceLen)
        .def_readwrite("freqBinCount", &Analysis::freqBinCount)
        .def_readwrite("frameLength", &Analysis::frameLength)
        .def_readwrite("totalFrames", &Analysis::totalFrames)
        .def("computeFrames", &Analysis::toFrames)
        .def("findFB", &Analysis::findFB)
        .def("computeLUFS", &Analysis::computeLUFS)
        .def("computeFlux", &Analysis::computeFlux)
        .def("scoreSlice", &Analysis::scoreSlice)
        .def("findBestSlice", &Analysis::findBestSlice)
        ;
}

float Analysis::scoreSlice(const std::vector<Frame>& slice) {
    if (slice.empty()) return 0.0f;

    const float weight_L = 0.5f;
    const float weight_phi = 0.5f;
    double totalScore = 0.0;

    for (const Frame& frame : slice) {
        double expectation = (static_cast<double>(frame.FluxL) + static_cast<double>(frame.FluxR)) / 2.0;
        double fluxTerm = std::sqrt(std::max(0.0, expectation));
        totalScore += weight_L * static_cast<double>(frame.lufs) + weight_phi * fluxTerm;
    }

    return static_cast<float>(totalScore / static_cast<double>(slice.size()));
}

float Analysis::scoreSingleSlice(const Frame& f) {
    const float weight_L = 0.5f;
    const float weight_phi = 0.5f;
    double expectation = (static_cast<double>(f.FluxL) + static_cast<double>(f.FluxR)) / 2.0;
    double fluxTerm = std::sqrt(std::max(0.0, expectation));
    return static_cast<float>(weight_L * static_cast<double>(f.lufs) + weight_phi * fluxTerm);
}

int Analysis::findBestSlice(const std::vector<Frame>& frames) {
    if (frames.empty()) return 0;

    int windowSize = 1;
    if (sliceLen > 0.0f && sr > 0 && hop > 0) {
        windowSize = static_cast<int>(std::round((sliceLen * static_cast<float>(sr)) / static_cast<float>(hop)));
        windowSize = std::max(1, windowSize);
    }

    if (windowSize > static_cast<int>(frames.size())) {
        windowSize = static_cast<int>(frames.size());
    }

    float bestScore = -std::numeric_limits<float>::infinity();
    int bestIndex = 0;
    for (int i = 0; i <= static_cast<int>(frames.size()) - windowSize; ++i) {
        float score = scoreSlice(std::vector<Frame>(frames.begin() + i, frames.begin() + i + windowSize));
        if (score > bestScore) {
            bestScore = score;
            bestIndex = i;
        }
    }

    return bestIndex;
}
