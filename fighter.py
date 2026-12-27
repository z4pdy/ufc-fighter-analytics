import config


class Fighter:
    name: str
    wins: int
    losses: int
    draws: int
    no_contests: int
    rating: float

    def __init__(self, name: str) -> None:
        self.name = name
        self.wins = 0
        self.losses = 0
        self.draws = 0
        self.no_contests = 0
        self.rating = config.INITIAL_RATING
