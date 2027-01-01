import config


class Fighter:
    name: str
    wins: int
    losses: int
    draws: int
    no_contests: int
    _rating: float
    peak_rating: float
    fight_ids: list[int]

    def __init__(self, name: str) -> None:
        self.name = name
        self.wins = 0
        self.losses = 0
        self.draws = 0
        self.no_contests = 0
        self._rating = config.INITIAL_RATING
        self.peak_rating = self.rating
        self.fight_ids = []

    @property
    def rating(self) -> float:
        return self._rating

    def update_rating(self, new_rating: float) -> None:
        self._rating = new_rating
        self.peak_rating = max(self._rating, self.peak_rating)

    def update_record(self, fight_outcome: str) -> None:
        match fight_outcome:
            case "W":
                self.wins += 1
            case "L":
                self.losses +=1
            case "D":
                self.draws +=1
            case "NC":
                self.no_contests +=1
            case _:
                raise ValueError(f"Unknown fight outcome: {fight_outcome}")

    def get_record(self) -> str:
        record = f"{self.wins}-{self.losses}-{self.draws}"
        if (self.no_contests > 0):
            record = f"{record} ({self.no_contests} NC)"
        return record

    def add_fight_id(self, fight_id: int) -> None:
        self.fight_ids.append(fight_id)
