def choose_pivots(items, count=8):
    sample = sorted(items[:: max(1, len(items) // 64)])
    step = max(1, len(sample) // count)
    return sample[step::step]


def bucket(items, pivots):
    parts = [[] for _ in range(len(pivots) + 1)]
    for value in items:
        parts[find_bucket(value, pivots)].append(value)
    return parts


def find_bucket(value, pivots):
    lo, hi = 0, len(pivots)
    while lo < hi:
        mid = (lo + hi) // 2
        if value < pivots[mid]:
            hi = mid
        else:
            lo = mid + 1
    return lo
