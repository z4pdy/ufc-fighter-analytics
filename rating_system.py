import config

def calculate_new_rating(
    fighter1_rating: float,
    fighter2_rating: float,
    fighter1_score: float,
    fighter2_score: float
) -> tuple[float, float]:
    fighter1_expected_score = 1 / (1 + pow(10, (fighter2_rating - fighter1_rating) / 400))
    fighter2_expected_score = 1 / (1 + pow(10, (fighter1_rating - fighter2_rating) / 400))

    fighter1_new_rating = fighter1_rating + config.K * (fighter1_score - fighter1_expected_score)
    fighter2_new_rating = fighter2_rating + config.K * (fighter2_score - fighter2_expected_score)

    return fighter1_new_rating, fighter2_new_rating

def convert_fight_outcome_to_score(fight_outcome: str) -> float | None:
    match fight_outcome:
        case "W":
            return 1
        case "L":
            return 0
        case "D":
            return 0.5
        case "NC":
            return None
        case _:
            raise ValueError(f"Unknown outcome: {fight_outcome}")
