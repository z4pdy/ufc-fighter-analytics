import requests
import os

url = "https://raw.githubusercontent.com/Greco1899/scrape_ufc_stats/refs/heads/main/ufc_fight_results.csv"
response = requests.get(url)
response.raise_for_status()

os.makedirs("data", exist_ok=True)
with open("data/ufc_fight_results.csv", "wb") as file:
    file.write(response.content)
