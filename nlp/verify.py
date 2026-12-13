
import json
import requests
from bs4 import BeautifulSoup
from rapidfuzz import fuzz
from datetime import datetime, timezone

source_url = "https://www.mgmmedicalcollege.edu.in/"

# Load collected hospital records
with open("hospitals_raw.json", "r", encoding="utf-8") as file:
    hospitals = json.load(file)

# Known name variations for matching
aliases = {
    "MY Hospital Indore": "Maharaja Yeshwantrao Hospital",
    "Super Speciality Hospital": "Super Specialty Hospital"
}

try:
    response = requests.get(
    source_url,
    headers={
        "User-Agent": "TouristCare-Research/0.1",
        "Accept": "text/html"
    },
    timeout=30
)
    response.raise_for_status()

    soup = BeautifulSoup(response.text, "html.parser")

    candidates = [
        link.get_text(" ", strip=True)
        for link in soup.find_all("a")
        if "hospital" in link.get_text().lower()
    ]

    print("=" * 50)
    print("TOURISTCARE CROSS-SOURCE CHECK")
    print("=" * 50)

    for hospital in hospitals:

        name = hospital["name"]
        search_name = aliases.get(name, name)

        best_match = None
        best_score = 0

        for candidate in candidates:
            score = fuzz.token_sort_ratio(
                search_name.lower(),
                candidate.lower()
            )

            if score > best_score:
                best_score = score
                best_match = candidate

        hospital["cross_check"] = {
            "source": source_url,
            "matched_name": best_match,
            "similarity_score": round(best_score, 2),
            "checked_at": datetime.now(
                timezone.utc
            ).isoformat(),
            "status": (
                "Possible match"
                if best_score >= 85
                else "Not confirmed"
            )
        }

        hospital["verification_status"] = "pending"
        hospital["publication_approved"] = False

        print("Hospital:", name)
        print("Possible match:", best_match)
        print("Similarity:", round(best_score, 2))
        print("Status:", hospital["cross_check"]["status"])
        print("-" * 50)

    with open(
        "hospitals_review.json", "w", encoding="utf-8"
    ) as file:
        json.dump(
            hospitals, file, indent=4, ensure_ascii=False
        )

    print("Saved to hospitals_review.json")
    print("Human verification required")
    print("Publication approved: No")

except requests.RequestException as error:
    print("Cross-source check failed:", error)
