import csv
from datetime import datetime, date

from fighter import Fighter
from fight import Fight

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

def normalize_event_name(event_name: str) -> str:
    # normalize event names because UFC uses "Noche UFC" as an alternative name 
    # for some "UFC Fight Night" events to celebrate Mexican Independence Day
    return event_name.replace("Noche UFC:", "UFC Fight Night:", 1)

def is_fight_official(event_name: str) -> bool:
    # exclude Road To UFC fights because these are not official UFC fights yet, fighters are still fighting for a contract
    return "road to ufc" not in event_name.lower()

def load_fights() -> list[Fight]:
    event_dates = load_event_dates()
    fights: list[Fight] = []

    with open("data/ufc_fight_results.csv", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        for row in reader:
            event_name = normalize_event_name(row["EVENT"].strip())
            if not is_fight_official(event_name):
                continue

            fighter1, fighter2 = row["BOUT"].strip().split(" vs. ")
            fighter1_outcome, fighter2_outcome = row["OUTCOME"].strip().split("/")
            bout_type = row["WEIGHTCLASS"].strip()
            event_date = event_dates[event_name]

            fights.append(Fight(event_date, fighter1, fighter2, fighter1_outcome, fighter2_outcome, bout_type))

    # reverse CSV order to keep real order of fights in one day
    # in UFC's early days fighters were fighting multiple times in one day
    # this also means that the CSV needs to have fights sorted in descending order within a single day 
    fights.reverse()

    # sort fights by date
    fights.sort(key=lambda fight: fight.event_date)
    return fights

if __name__ == "__main__":
    fights = load_fights()
    for fight in fights[:500]:
        print(fight)
    print(len(fights))
