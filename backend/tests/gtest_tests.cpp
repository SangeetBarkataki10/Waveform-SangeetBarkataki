#include "../Analysis.h"
#include <gtest/gtest.h>
#include <vector>
#include <cmath>

// Test computeFlux
TEST(AnalysisFluxTest, PositiveDiffsNormalized) {
    Analysis a;
    std::vector<double> prev = {1.0, 2.0, 3.0};
    std::vector<double> next = {2.0, 1.0, 4.0};

    double flux = a.computeFlux(prev, next);
    // positive diffs: (1, 0, 1) sum=2 normalized by 3 => 2/3
    EXPECT_NEAR(flux, 2.0/3.0, 1e-9);
}

// Test computeLUFS with constant signal
TEST(AnalysisLUFSTest, ConstantSignal) {
    Analysis a;
    const int len = 1024;
    std::vector<float> samples(len, 0.5f); // all samples = 0.5

    double lufs = a.computeLUFS(samples.data(), len);
    // RMS for constant 0.5 is 0.5; lufs = -0.691 + 10*log10(0.5^2)
    double expected = -0.691 + 10.0 * std::log10(0.5 * 0.5 + 1e-12);
    EXPECT_NEAR(lufs, expected, 1e-9);
}

// Test findFB returns correct length and value ranges
TEST(AnalysisFindFBTest, BinsLengthAndRange) {
    Analysis a;
    a.freqBinCount = 32;
    Frame f;
    f.lufs = -20.0f;
    auto bins = a.findFB(f);
    EXPECT_EQ((int)bins.size(), a.freqBinCount);
    for (double v : bins) {
        // decay is exp(-i/50) in [~exp(-31/50),1] ~ [0.53,1], noise in [0,0.2]
        // so values should be in roughly [0.0, 1.3]
        EXPECT_GE(v, 0.0);
        EXPECT_LE(v, 2.0);
    }
}

int main(int argc, char **argv) {
    ::testing::InitGoogleTest(&argc, argv);
    return RUN_ALL_TESTS();
}
