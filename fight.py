from datetime import date
from dataclasses import dataclass

from fighter import Fighter


@dataclass
class Fight:
    id: int
    event_date: date
    fighter1: Fighter
    fighter2: Fighter
    fighter1_outcome: str
    fighter2_outcome: str
    bout_type: str
