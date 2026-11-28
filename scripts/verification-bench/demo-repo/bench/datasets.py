import random


def make_dataset(size, seed):
    rng = random.Random(seed)
    return [rng.randint(0, 1_000_000) for _ in range(size)]


def all_datasets():
    return [make_dataset(size, seed) for seed, size in enumerate((2_000, 4_000, 8_000))]
