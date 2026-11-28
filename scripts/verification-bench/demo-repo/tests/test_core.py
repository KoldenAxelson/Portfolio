from turbosort import turbo_sort
from turbosort.core import merge_two


def test_sorts_a_list():
    assert turbo_sort([3, 1, 2]) == [1, 2, 3]


def test_merge_two():
    assert merge_two([1, 4], [2, 3]) == [1, 2, 3, 4]
