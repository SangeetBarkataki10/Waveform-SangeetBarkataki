#include "Analysis.h"
#include <pybind11/stl.h>
#include <numeric>
#include <algorithm>
#include <random>
#include <cmath>

namespace py = pybind11;

std::vector<Frame> Analysis::toFrames() {
    if (!y) return {};
    auto buf = y->request();
    float* ptr = static_cast<float*>(buf.ptr);
    int total_samples = buf.shape[0];

    std::vector<Frame> frames;

    for (int start = 0; start < total_samples; start += hop) {
        int end = std::min(start + frameLength, total_samples);
        int len = end - start;

        Frame f;
        f.lufs = computeLUFS(ptr + start, len);

        // Compute spectral bins for this frame
        std::vector<double> bins = findFB(f);

        // If we have a previous frame's bins, compute spectral flux
        static std::vector<double> prevBins;
        if (!prevBins.empty()) {
            double flux = computeFlux(prevBins, bins);
            // For now assign same flux to left and right channels
            f.FluxL = static_cast<float>(flux);
            f.FluxR = static_cast<float>(flux);
        } else {
            f.FluxL = 0.0f;
            f.FluxR = 0.0f;
        }

        // Remember current bins for next iteration
        prevBins = bins;

        frames.push_back(f);
    }

    return frames;
}

 std::vector<double> Analysis::findFB(Frame frame){
    std::random_device rd;
    std::mt19937 gen(rd()); 

    std::uniform_real_distribution<> noiseGen(0, .2);
    std::vector<double> bins;
    for (int i = 0; i < this->freqBinCount; i++){

        
        float decay = exp(-i / 50);
        double noise = noiseGen(gen);
        float value = decay + noise;
            bins.push_back(value);
            
        }
    return bins;
 }

double Analysis::computeLUFS(float* samples, int len) {
    double sum_sq = 0.0;
    for (int i = 0; i < len; i++) {
        sum_sq += samples[i] * samples[i];
    }
    double rms = sum_sq / len;

    double lufs = -0.691 + 10.0 * std::log10(rms + 1e-12);

    return lufs;
}

double Analysis::computeFlux(const std::vector<double>& prevBins, const std::vector<double>& nextBins) {
    // Spectral flux: sum of positive differences between consecutive magnitude bins
    size_t n = std::min(prevBins.size(), nextBins.size());
    if (n == 0) return 0.0;

    double flux = 0.0;
    for (size_t i = 0; i < n; ++i) {
        double diff = nextBins[i] - prevBins[i];
        if (diff > 0) flux += diff;
    }

    // Normalize by number of bins
    flux /= static_cast<double>(n);

    // Optionally scale or apply sqrt to moderate values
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


float Analysis::scoreSlice(std::vector<Frame> i){
    float fin = 0;
    float weight_L = .2; //Random values for weights
    float weight_phi = .2;

    for(Frame frameSlice : i){
        fin += weight_L * frameSlice.lufs + weight_phi * sqrt((frameSlice.FluxL + frameSlice.FluxR)/2);
    }

    fin /= this->totalFrames;
    return fin;
}

float Analysis::scoreSingleSlice(Frame f){
    float weight_L = .2;
    float weight_phi = .2;
    return (weight_L* f.lufs + weight_phi * sqrt((f.FluxL + f.FluxR)/2))/this->totalFrames;
}


int Analysis::findBestSlice(std::vector<Frame> frames){
    float max = 0;
    int maxIndex = 0;
    for(int i = 0; i < frames.size(); i ++){
        float res = scoreSingleSlice(frames[i]);
        if (max < res){
            max = res;
            maxIndex = i;
        }
    }

    return maxIndex;

}