import requests
import os

def download(filename: str) -> None:
    url = f"https://raw.githubusercontent.com/Greco1899/scrape_ufc_stats/refs/heads/main/{filename}"
    response = requests.get(url)
    response.raise_for_status()

    os.makedirs("data", exist_ok=True)
    with open(f"data/{filename}", "wb") as file:
        file.write(response.content)

if __name__ == "__main__":
    download("ufc_fight_results.csv")
    download("ufc_fighter_details.csv")
