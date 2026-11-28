class RunDetector:
    """Finds stretches of the input that are already in order."""

    def __init__(self, items):
        self.items = items

    def find_runs(self):
        runs, start = [], 0
        for i in range(1, len(self.items)):
            if self.items[i] < self.items[i - 1]:
                runs.append(self.items[start:i])
                start = i
        runs.append(self.items[start:])
        return runs

    def longest(self):
        return max(self.find_runs(), key=len)
