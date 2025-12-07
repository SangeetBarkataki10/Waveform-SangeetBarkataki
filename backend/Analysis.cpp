#include "Analysis.h"
#include <cmath>
#include <algorithm>


#include "Analysis.h"
#include <pybind11/stl.h>
#include <numeric>
#include <algorithm>

namespace py = pybind11;

std::vector<Frame> Analysis::toFrames() {
    auto buf = y.request();
    float* ptr = static_cast<float*>(buf.ptr);
    int total_samples = buf.shape[0];

    std::vector<Frame> frames;

    for (int start = 0; start < total_samples; start += hop) {
        int end = std::min(start + frameLength, total_samples);
        int len = end - start;

        Frame f;
        f.lufs = computeLUFS(ptr + start, len);

        // Placeholder: set flux_i and flux_o to 0 for now
        f.FluxL = 0.0;
        f.FluxR = 0.0;

        frames.push_back(f);
    }

    return frames;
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


// PYBIND11 binding
PYBIND11_MODULE(analysis, m) {
    py::class_<Frame>(m, "Frame")
        .def_readwrite("lufs", &Frame::lufs)
        .def_readwrite("flux_i", &Frame::FluxL)
        .def_readwrite("flux_o", &Frame::FluxR);

    py::class_<Analysis>(m, "Analysis")
        .def(py::init<>())
        .def("computeFrames", &Analysis::toFrames);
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