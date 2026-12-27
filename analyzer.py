import csv
from datetime import datetime, date

from fighter import Fighter
from fight import Fight
from rating_system import calculate_new_rating, convert_outcome_to_score

def load_event_dates() -> dict[str, date]:
    event_dates: dict[str, date] = {}
    with open("data/ufc_event_details.csv", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        for row in reader:
            event_name = normalize_event_name(row["EVENT"].strip())
            if (event_name not in event_dates):
                event_date = datetime.strptime(row["DATE"], "%B %d, %Y").date()
                event_dates[event_name] = event_date
    return event_dates

def update_fighters_ratings(fight: Fight) -> None:
    fighter1_score = convert_outcome_to_score(fight.fighter1_outcome)
    fighter2_score = convert_outcome_to_score(fight.fighter2_outcome)

    if fighter1_score is None or fighter2_score is None:
        return

    fighter1_new_rating, fighter2_new_rating = calculate_new_rating(
        fight.fighter1.rating,
        fight.fighter2.rating,
        fighter1_score,
        fighter2_score
    )
    fight.fighter1.rating = fighter1_new_rating
    fight.fighter2.rating = fighter2_new_rating

def load_ufc_data() -> tuple[list[Fight], list[Fighter]]:
    event_dates = load_event_dates()
    fights: list[Fight] = []
    # keeping Fighter objects keyed by name will help check if a fighter already exists
    fighters: dict[str, Fighter] = {}

    with open("data/ufc_fight_results.csv", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        for row in reader:
            event_name = normalize_event_name(row["EVENT"].strip())
            if not is_fight_official(event_name):
                continue

            fighter1_name, fighter2_name = row["BOUT"].strip().split(" vs. ")

            # loading fighters with initial rating
            if fighter1_name not in fighters:
                fighters[fighter1_name] = Fighter(fighter1_name)
            if fighter2_name not in fighters:
                fighters[fighter2_name] = Fighter(fighter2_name)

            # loading fights
            fighter1_outcome, fighter2_outcome = row["OUTCOME"].strip().split("/")
            bout_type = row["WEIGHTCLASS"].strip()
            event_date = event_dates[event_name]

            fights.append(
                Fight(
                    event_date,
                    fighters[fighter1_name],
                    fighters[fighter2_name],
                    fighter1_outcome,
                    fighter2_outcome,
                    bout_type
                )
            )

    # reverse CSV order to keep real order of fights in one day
    # in UFC's early days fighters were fighting multiple times in one day
    # this also means that the CSV needs to have fights sorted in descending order within a single day
    fights.reverse()

    # sort fights by date
    fights.sort(key=lambda fight: fight.event_date)

    # now keeping Fighter objects keyed by name is unnecessary - a list of objects is enough for analysis
    fighters_list = list(fighters.values())
    return fights, fighters_list

def normalize_event_name(event_name: str) -> str:
    # normalize event names because UFC uses "Noche UFC" as an alternative name
    # for some "UFC Fight Night" events to celebrate Mexican Independence Day
    return event_name.replace("Noche UFC:", "UFC Fight Night:", 1)

def is_fight_official(event_name: str) -> bool:
    # exclude Road To UFC fights because these are not official UFC fights yet, fighters are still fighting for a contract
    return "road to ufc" not in event_name.lower()

def analyze_fights(fights: list[Fight], fighters: list[Fighter]) -> None:
    for fight in fights:
        update_fighters_ratings(fight)

    fighters_sorted = sorted(fighters, key=lambda fighter: fighter.rating, reverse=True)
    for i, fighter in enumerate(fighters_sorted[:10]):
        print(f"{fighter.name} {fighter.rating}")

    print(f"max: {fighters_sorted[0].name} {fighters_sorted[0].rating}")
    print(f"min: {fighters_sorted[-1].name} {fighters_sorted[-1].rating}")

if __name__ == "__main__":
    fights, fighters = load_ufc_data()
    analyze_fights(fights, fighters)
