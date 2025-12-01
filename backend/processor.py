from dataclasses import dataclass
import numpy as np
import io
import librosa

@dataclass
class WrangleResult:
    audio: np.ndarray   # 1D mono audio signal
    sr: int             # sample rate (Hz)
    frame_len: int      # frame length in samples (fl = sr * s)
    hop: int            # hop size in samples (hop = int(frame_len * r))

class Processor:
    def __init__(
        self,
        target_sr: int = 44_100,
        frame_seconds: float = 0.05, # seconds in the design doc
        overlap_ratio: float = 0.5, # overlap ratio in the design doc
    ) -> None:
        self.target_sr = target_sr
        self.frame_seconds = frame_seconds
        self.overlap_ratio = overlap_ratio
        
    def wrangle(self, blob_bytes: bytes) -> WrangleResult:
        """
        Transform raw audio bytes into:
          - mono NumPy array
          - sample rate
          - frame length (samples)
          - hop size (samples)
        """
        # Treat incoming bytes as a file
        
        byte_stream = io.BytesIO(blob_bytes)
        
        # Librosa loads
        audio, sr = librosa.load(byte_stream, sr=self.target_sr, mono=True)
        
        # Contiguous float32 NumPy array
        audio = np.asarray(audio, dtype=np.float32)
        
        frame_len = int(sr * self.frame_seconds)
        if frame_len <= 0:
            raise ValueError("Frame length must be positive. Check frame_seconds and sr.")
        
        hop = int(frame_len * self.overlap_ratio)
        if hop <= 0:
            raise ValueError("Hop size must be positive. Check overlap_ratio")
        
        return WrangleResult(
            audio=audio,
            sr=sr,
            frame_len=frame_len,
            hop=hop,
        )