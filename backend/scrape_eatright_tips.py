import requests
from bs4 import BeautifulSoup
import json

def scrape_eatright_tips(url="https://eatrightindia.gov.in/eatrighthome/tips"):
    resp = requests.get(url)
    resp.raise_for_status()
    soup = BeautifulSoup(resp.text, 'html.parser')
    tips = []
    for heading in soup.find_all('h3'):
        title = heading.get_text(strip=True)
        desc_el = heading.find_next_sibling(['p', 'div'])
        description = desc_el.get_text(strip=True) if desc_el else ""
        if title and description:
            tips.append({"title": title, "description": description})
    return tips

if __name__ == "__main__":
    tips = scrape_eatright_tips()
    with open('eatright_tips.json', 'w', encoding='utf-8') as f:
        json.dump(tips, f, ensure_ascii=False, indent=2)
    print(f"Scraped {len(tips)} tips and saved to eatright_tips.json.")
