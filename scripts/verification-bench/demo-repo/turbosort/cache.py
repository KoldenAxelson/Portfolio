class ResultCache:
    """Remembers answers by the input's fingerprint."""

    def __init__(self):
        self.answers = {}

    def store(self, items, answer):
        self.answers[fingerprint(items)] = answer

    def lookup(self, items):
        return self.answers.get(fingerprint(items))


def fingerprint(items):
    return hash(tuple(items))
