import csv

from fighter import Fighter

def load_fighters() -> dict[str, Fighter]:
    fighters: dict[str, Fighter] = {}

    with open("data/ufc_fight_results.csv", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        
        for row in reader:
            fighter1_name, fighter2_name = row["BOUT"].split(" vs. ")

            if fighter1_name not in fighters:
                fighters[fighter1_name] = Fighter(fighter1_name)
            if fighter2_name not in fighters:
                fighters[fighter2_name] = Fighter(fighter2_name)
            
    return fighters

if __name__ == "__main__":
    fighters = load_fighters()
    print(fighters.keys())
    print(len(fighters))
