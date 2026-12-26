import csv
from datetime import datetime, date

from fighter import Fighter

def load_event_dates() -> dict[str, date]:
    event_dates: dict[str, date] = {}

    with open("data/ufc_event_details.csv", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        for row in reader:
            event_name = row["EVENT"].strip()
            # normalize event names because UFC uses "Noche UFC" as an alternative name 
            # for some "UFC Fight Night" events to celebrate Mexican Independence Day
            event_name = event_name.replace("Noche UFC:", "UFC Fight Night:", 1)
            if (event_name not in event_dates):
                event_date = datetime.strptime(row["DATE"], "%B %d, %Y").date()
                event_dates[event_name] = event_date 

    return event_dates

def load_fighters() -> dict[str, Fighter]:
    fighters: dict[str, Fighter] = {}

    with open("data/ufc_fight_results.csv", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        for row in reader:
            event_name = row["EVENT"].strip()
            if not event_name.startswith("UFC") or "road to ufc" in event_name.lower():
                continue
            fighter1_name, fighter2_name = row["BOUT"].split(" vs. ")
            if fighter1_name not in fighters:
                fighters[fighter1_name] = Fighter(fighter1_name)
            if fighter2_name not in fighters:
                fighters[fighter2_name] = Fighter(fighter2_name)

            event_date = event_dates[event_name]
            print(f"{row["BOUT"]} at {event_date}")

    return fighters

if __name__ == "__main__":
    event_dates = load_event_dates()
    # print(event_dates)
    # print(len(event_dates))


    fighters = load_fighters()
    # print(fighters.keys())
    # print(len(fighters))
