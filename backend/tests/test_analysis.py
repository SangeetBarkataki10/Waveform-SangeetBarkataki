import importlib.util
import os
import sys
import numpy as np
import random

# Locate built extension
build_dir = os.path.join(os.path.dirname(__file__), '..', 'build')
so_name = None
for fn in os.listdir(build_dir):
    if fn.endswith('.so'):
        so_name = os.path.join(build_dir, fn)
        break
if so_name is None:
    raise RuntimeError('Built extension .so not found in build directory')

# Load the extension as module name 'analysis' (the C++ module name)
spec = importlib.util.spec_from_file_location('analysis', so_name)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

print('Loaded module:', mod)

# Create Analysis instance
A = mod.Analysis()

# Choose random parameters and test findFB/computeFlux against randomized input
f = mod.Frame()
f.lufs = -23.5
f.flux_i = 0.0
f.flux_o = 0.0

# Randomize size of input buffer and parameters
length = random.randint(512, 16384)
arr = (np.random.rand(length).astype(np.float32) * 2.0 - 1.0) * 0.5  # values in [-0.5,0.5]

# Randomize analysis params
A.setY(arr)
A.hop = random.randint(128, 1024)
# frameLength should be at least hop
A.frameLength = random.randint(A.hop, max(A.hop, A.hop * 4))
A.totalFrames = max(1, len(arr) // A.hop)
A.freqBinCount = random.randint(16, 256)

# Test findFB (bins)
bins = A.findFB(f)
print('bins length:', len(bins))
assert isinstance(bins, list)

# Test computeFlux with small positive change
bins2 = [b * (1.0 + random.uniform(0.01, 0.2)) for b in bins]
flux = A.computeFlux(bins, bins2)
print('flux:', flux)
assert flux >= 0

frames = A.computeFrames()
print('frames count:', len(frames))
for i, fr in enumerate(frames[:5]):
    print(f'frame {i}: lufs={fr.lufs}, flux_i={fr.flux_i}, flux_o={fr.flux_o}')

# Test scoreSlice and findBestSlice
if len(frames) >= 1:
    score = A.scoreSlice(frames)
    best = A.findBestSlice(frames)
    print('score:', score, 'best index:', best)

print('All quick tests passed.')
