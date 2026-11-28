# TurboSort

**Sorts lists up to 20× faster than Python's built-in `sorted()`.**

TurboSort finds the runs already hiding in your data, buckets the rest around
adaptive pivots, and merges everything back in one pass.

    python3 -m bench.run_benchmark

(This is a made-up project for the Verification Bench demo on
wrightfunctions.com. Its benchmark has a planted flaw. Can you find it?)
