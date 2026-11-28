"""The 'breakthrough': find existing runs, bucket the rest, merge."""
from .runs import RunDetector
from .buckets import choose_pivots, bucket


def turbo_sort(items):
    if len(items) < 2:
        return list(items)
    detector = RunDetector(items)
    runs = detector.find_runs()
    if len(runs) == 1:
        return list(runs[0])
    pivots = choose_pivots(items)
    parts = bucket(items, pivots)
    return merge_all([sorted_small(p) for p in parts])


def sorted_small(part):
    out = []
    for value in part:
        insert_at = len(out)
        while insert_at > 0 and out[insert_at - 1] > value:
            insert_at -= 1
        out.insert(insert_at, value)
    return out


def merge_all(parts):
    merged = []
    for part in parts:
        merged = merge_two(merged, part)
    return merged


def merge_two(left, right):
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]
