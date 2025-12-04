import io
from dataclasses import is_dataclass

import numpy as np
import pytest

import backend.processor as proc_mod
from backend.processor import Processor, WrangleResult

# Most run in python version < 3.14. I used 3.12. 
# To run this test, you'll need pytest, librosa and numpy installed in your environment.
# Command to run this test (Must be in root dir): pytest -s backend/tests/test_wrangle.py
 
class DummyLibrosa:
    """Mock librosa.load for normal behavior."""

    @staticmethod
    def load(stream, sr, mono):
        assert isinstance(stream, io.BytesIO)
        audio = np.array([0.0, 0.5, -0.5], dtype=np.float32)
        return audio, sr


class ZeroSrLibrosa:
    """Mock librosa.load that returns sr = 0 to trigger frame_len error."""

    @staticmethod
    def load(stream, sr, mono):
        audio = np.array([0.1, 0.2, 0.3], dtype=np.float32)
        return audio, 0  # sr=0 -> frame_len = 0 -> should raise


def test_wrangle_happy_path(monkeypatch):
    """wrangle() should return a valid WrangleResult with proper types and math."""
    monkeypatch.setattr(proc_mod, "librosa", DummyLibrosa)

    processor = Processor(
        target_sr=44_100,
        frame_seconds=0.05,
        overlap_ratio=0.5,
    )

    result = processor.wrangle(b"fake-audio-bytes")

    # Basic type checks
    assert isinstance(result, WrangleResult)
    assert is_dataclass(result)

    # Audio checks
    assert isinstance(result.audio, np.ndarray)
    assert result.audio.dtype == np.float32
    np.testing.assert_allclose(result.audio, np.array([0.0, 0.5, -0.5], dtype=np.float32))

    # Sample rate
    assert result.sr == 44_100

    # Frame length and hop math
    expected_frame_len = int(result.sr * processor.frame_seconds)
    expected_hop = int(expected_frame_len * processor.overlap_ratio)

    assert result.frame_len == expected_frame_len
    assert result.hop == expected_hop
    assert result.frame_len > 0
    assert result.hop > 0


def test_wrangle_converts_to_mono_float32(monkeypatch):
    """Ensure wrangle normalizes input to 1D float32 numpy array."""

    class ListLibrosa:
        @staticmethod
        def load(stream, sr, mono):
            # Return a list instead of ndarray to ensure np.asarray is doing its job
            return [0.1, 0.2, 0.3, 0.4], sr

    monkeypatch.setattr(proc_mod, "librosa", ListLibrosa)

    processor = Processor()
    res = processor.wrangle(b"bytes")

    assert isinstance(res.audio, np.ndarray)
    assert res.audio.ndim == 1
    assert res.audio.dtype == np.float32
    np.testing.assert_allclose(
        res.audio,
        np.array([0.1, 0.2, 0.3, 0.4], dtype=np.float32),
    )


def test_wrangle_raises_when_frame_len_nonpositive(monkeypatch):
    """If sr * frame_seconds <= 0, wrangle should raise ValueError."""
    monkeypatch.setattr(proc_mod, "librosa", ZeroSrLibrosa)

    processor = Processor(
        target_sr=0,
        frame_seconds=0.05,
        overlap_ratio=0.5,
    )

    with pytest.raises(ValueError, match="Frame length must be positive"):
        processor.wrangle(b"bytes")


def test_wrangle_raises_when_hop_nonpositive(monkeypatch):
    """If hop = int(frame_len * overlap_ratio) <= 0, wrangle should raise ValueError."""
    monkeypatch.setattr(proc_mod, "librosa", DummyLibrosa)

    processor = Processor(
        target_sr=44_100,
        frame_seconds=0.05,
        overlap_ratio=0.0,  # hop = 0 -> must raise
    )

    with pytest.raises(ValueError, match="Hop size must be positive"):
        processor.wrangle(b"bytes")


def test_wrangle_weird_params_still_positive(monkeypatch):
    """
    With very small frame_seconds and high overlap_ratio,
    frame_len and hop should still be positive and consistent.
    """

    class WeirdLibrosa:
        @staticmethod
        def load(stream, sr, mono):
            # Tiny dummy signal, content doesn't matter here
            return np.array([0.1, -0.2, 0.3, -0.4], dtype=np.float32), sr

    monkeypatch.setattr(proc_mod, "librosa", WeirdLibrosa)

    processor = Processor(
        target_sr=44_100,
        frame_seconds=0.001,  # 1 ms
        overlap_ratio=0.99,
    )

    res = processor.wrangle(b"bytes")

    expected_frame_len = int(res.sr * processor.frame_seconds)
    expected_hop = int(expected_frame_len * processor.overlap_ratio)

    assert res.frame_len == expected_frame_len
    assert res.hop == expected_hop
    assert res.frame_len > 0
    assert res.hop > 0


def test_wrangle_long_audio_noise(monkeypatch):
    """
    For a long audio signal (e.g. 1 second at 44.1kHz),
    wrangle should succeed and preserve length and math.
    """

    class LongLibrosa:
        @staticmethod
        def load(stream, sr, mono):
            # Deterministic "noise": arange instead of random for repeatability
            audio = np.arange(sr, dtype=np.float32)  # 1 second of samples
            return audio, sr

    monkeypatch.setattr(proc_mod, "librosa", LongLibrosa)

    processor = Processor(
        target_sr=44_100,
        frame_seconds=0.05,
        overlap_ratio=0.5,
    )

    res = processor.wrangle(b"bytes")

    # Length preserved
    assert res.audio.shape == (44_100,)
    assert res.audio.dtype == np.float32

    # Frame / hop still correct
    expected_frame_len = int(res.sr * processor.frame_seconds)
    expected_hop = int(expected_frame_len * processor.overlap_ratio)

    assert res.frame_len == expected_frame_len
    assert res.hop == expected_hop
    assert res.frame_len > 0
    assert res.hop > 0
