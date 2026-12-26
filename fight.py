from datetime import datetime, date
from dataclasses import dataclass

@dataclass
class Fight:
    event_date: date
    fighter1: str
    fighter2: str
    fighter1_outcome: str
    fighter2_outcome: str
    bout_type: str
