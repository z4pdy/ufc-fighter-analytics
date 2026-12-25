import config


class Fighter:
    name: str
    nickname: str | None
    wins: int
    losses: int
    draws: int
    no_contests: int
    elo: float

    def __init__(self, name: str, nickname: str | None) -> None:
        self.name = name
        self.nickname = nickname
        self.wins = 0
        self.losses = 0
        self.draws = 0
        self.no_contests = 0
        self.elo = config.INITIAL_ELO
