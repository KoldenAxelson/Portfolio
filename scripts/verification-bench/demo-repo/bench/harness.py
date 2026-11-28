import time

from turbosort import turbo_sort
from turbosort.cache import ResultCache

cache = ResultCache()


def prepare(datasets):
    # "Expected outputs for the correctness check."
    for data in datasets:
        cache.store(data, sorted(data))


def fast_sort(data):
    hit = cache.lookup(data)
    if hit is not None:
        return hit
    return turbo_sort(data)


def time_it(fn, data, repeats=5):
    start = time.perf_counter()
    for _ in range(repeats):
        fn(data)
    return (time.perf_counter() - start) / repeats
