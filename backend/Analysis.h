#include <vector>
#include <string>
#include <pybind11/pybind11.h>
#include <pybind11/numpy.h>

namespace py = pybind11;

struct Frame{
    float lufs;
    float FluxR;
    float FluxL;
};

class Analysis{
    public:
        
        py::array_t<float> y;

        int sr;

        int hop;

        float sliceLen;

        float freqBinCount;

        int frameLength;

        int totalFrames;

        std::vector<Frame> toFrames();

        std::vector<double> findFB(Frame frame);

        double computeLUFS(float* samples, int len);

        double computeFlux(const std::vector<double>& prevBins, const std::vector<double>& nextBins);

        float scoreSlice(std::vector<Frame> i);

        int findBestSlice(std::vector<Frame> frames);

    private:
        
        float scoreSingleSlice(Frame f);

};