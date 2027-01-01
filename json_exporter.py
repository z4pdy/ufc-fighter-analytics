import json
import os

import config
from fighter import Fighter
from fight import Fight

def save_fighters(fighters: list[Fighter]) -> None:
    data = [
        {
            "name": fighter.name,
            "record": fighter.get_record(),
            "rating": fighter.rating,
            "peak_rating": fighter.peak_rating,
            "fight_ids": fighter.fight_ids
        }
        for fighter in fighters
    ]

    os.makedirs(config.EXPORT_DIR, exist_ok=True)
    with open(f"{config.EXPORT_DIR}/fighters.json", "w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, indent=2)


def save_fights(fights: list[Fight]) -> None:
    data = [
        {
            "id": fight.id,
            "event_date": fight.event_date.isoformat(),
            "fighter1_name": fight.fighter1.name,
            "fighter2_name": fight.fighter2.name,
            "fighter1_outcome": fight.fighter1_outcome,
            "fighter2_outcome": fight.fighter2_outcome,
            "bout_type": fight.bout_type
        }
        for fight in fights
    ]

    os.makedirs(config.EXPORT_DIR, exist_ok=True)
    with open(f"{config.EXPORT_DIR}/fights.json", "w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, indent=2)
