import csv

from fighter import Fighter

def load_fighters() -> dict[str, Fighter]:
    fighters: dict[str, Fighter] = {}

    with open("data/ufc_fighter_details.csv", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        
        for row in reader:
            fighter_name = f'{row["FIRST"]} {row["LAST"]}'
            fighter_nickname = row["NICKNAME"] or None
            if fighter_name not in fighters:
                fighters[fighter_name] = Fighter(fighter_name, fighter_nickname)
            
    return fighters

if __name__ == "__main__":
    fighters = load_fighters()
    print(fighters.keys())
    print(len(fighters))
