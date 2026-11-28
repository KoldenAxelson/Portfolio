from .datasets import all_datasets
from .harness import prepare, fast_sort, time_it


def main():
    datasets = all_datasets()
    prepare(datasets)
    for data in datasets:
        baseline = time_it(sorted, data)
        turbo = time_it(fast_sort, data)
        report(len(data), baseline, turbo)


def report(size, baseline, turbo):
    print(f"{size:>6} items  sorted(): {baseline * 1e3:7.3f} ms   TurboSort: {turbo * 1e3:7.3f} ms   {baseline / turbo:5.1f}x faster")


if __name__ == "__main__":
    main()
