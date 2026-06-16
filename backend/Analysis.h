#ifndef BACKEND_ANALYSIS_H_
#define BACKEND_ANALYSIS_H_

#include <pybind11/pybind11.h>
#include <pybind11/numpy.h>
#include <vector>
#include <string>
#include <utility>
#include <memory>

namespace py = pybind11;

struct Frame{
    float lufs;
    float FluxR;
    float FluxL;
};

class Analysis {
    public:
        std::shared_ptr<py::array_t<float>> y;
        int sr;
        int hop;
        float sliceLen;
        float freqBinCount;
        int frameLength;
        int totalFrames;

        std::vector<Frame> toFrames();
        std::vector<double> findFB(const Frame& frame);
        double computeLUFS(float* samples, int len);

        // setter/getter for Python array to avoid constructing py::array_t at Analysis construction
        void setY(py::array_t<float> arr);
        py::array_t<float> getY() const;

        double computeFlux(const std::vector<double>& prevBins, const std::vector<double>& nextBins);
        float scoreSlice(const std::vector<Frame>& slice);
        int findBestSlice(const std::vector<Frame>& frames);

    private:
        float scoreSingleSlice(const Frame& f);
};

#endif  // BACKEND_ANALYSIS_H_
