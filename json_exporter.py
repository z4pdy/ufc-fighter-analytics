import json
import os

import config
from fighter import Fighter

def save_fighters(fighters: list[Fighter]) -> None:
    data = [
        {
            "name": fighter.name,
            "record": fighter.get_record(),
            "rating": fighter.rating,
            "peak_rating": fighter.peak_rating
        }
        for fighter in fighters
    ]

    os.makedirs(config.EXPORT_DIR, exist_ok=True)
    with open(f"{config.EXPORT_DIR}/fighters.json", "w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, indent=2)
