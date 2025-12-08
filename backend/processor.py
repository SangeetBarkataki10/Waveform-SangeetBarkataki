from dataclasses import dataclass
import numpy as np
import io
import librosa
import json

# below are Analysis mocks, delete and replace with actual c++ syntax
# MOCK Frame from Analysis.hpp
class Frame:
    def __init__(self, lufs, flux_i, flux_o):
        self.lufs = lufs
        self.flux_i = flux_i
        self.flux_o = flux_o
    lufs: float
    flux_i: float
    flux_o: float
# MOCK Analysis from Analysis.hpp
class Analysis:
    # fbc is set at 1024 for mock
    frequencyBinCount = 1024
    def toFrames(self):
        # simulated 200 frames
        frames = []
        for i in range(200):
            frames.append(Frame(
                lufs = -20 + i*0.1,
                flux_i = 0.1 + i*(0.02),
                flux_o = 0.12 + i*(0.02)
            ))
        return frames
    def findFB(self):
        import math
        import random
        bins = []
        for i in range(self.frequencyBinCount):
            # Make lower frequencies (bass) generally stronger
            decay = math.exp(-i / 50)  # Exponential decay
            noise = random.uniform(0, 0.2)
            value = decay + noise
            bins.append(value)
        return bins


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
        self.sr = target_sr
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
        audio, sr = librosa.load(byte_stream, sr=self.sr, mono=True)
        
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
    
    def analyze_to_json(self, result : WrangleResult, slice_len : float) -> str:
        try:
            # FIXME: input validation
            analysis = Analysis()
            # FIXME: c++ call here
            # below are example/mock values
            # toFrames, arbitrarily set, 200 frames
            frames = analysis.toFrames()
            # frequency bin array
            fbArray = analysis.findFB()
            # findBestSlice, set at frame index 100 (should i input validate?)
            bestSliceFrame = 100
            # scoreSlice(100) set to .958
            bestSliceScore = .958
            

            # create lists to store data for each frame
            lufs_list = []
            flux_i_list = []
            flux_o_list = []
            times_list = []
            for frame_index, frame in enumerate(frames):
                lufs_list.append(frame.lufs)
                flux_i_list.append(frame.flux_i)
                flux_o_list.append(frame.flux_o)
                time_seconds = frame_index * (result.hop / result.sr)
                times_list.append(time_seconds)

            # convert frames to seconds
            start_time = bestSliceFrame * (result.hop / result.sr)
            end_time = start_time + slice_len
            slice_time = end_time - start_time
            # should i validate hop and sr?

            # build JSON data
            json_data = {
                "best_slice" : {
                    "start_frame" : int(bestSliceFrame),
                    "start_time" : float(start_time),
                    "end_time" : float(end_time),
                    "slice_time" : float(slice_time),
                    "score" : float(bestSliceScore)
                },
                "frame_data" : {
                    "flux_i_list" : flux_i_list,
                    "flux_o_list" : flux_o_list,
                    "lufs_list" : lufs_list,
                    "times_list" : times_list
                },
                "frequency_bin" : {
                    "bins" : fbArray 
                },
                "metadata" : {
                    "sample_rate" : result.sr,
                    "frame_length" : result.frame_len,
                    "hop_size" : result.hop,
                    "total_frames" : len(frames),
                    "frequency_bin_count" : Analysis.frequencyBinCount 
                }
            }
            return json.dumps(json_data)        
            
        except Exception as e:
            print(f"Error in analyze_to_json: {e}")
            return ""
        
