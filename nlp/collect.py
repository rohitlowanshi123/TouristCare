
import requests
from bs4 import BeautifulSoup
import json
import re
from datetime import datetime, timezone

url = "https://indore.nic.in/en/public-utility-category/government-hospitals/"

try:
    response = requests.get(url, timeout=30)
    response.raise_for_status()

    soup = BeautifulSoup(response.text, "html.parser")

    hospitals = []

    for heading in soup.find_all("h2"):

        name = heading.get_text(strip=True)

        if "hospital" not in name.lower():
            continue

        # Extract text until the next heading
        lines = []

        for element in heading.next_elements:

            if getattr(element, "name", None) in ["h1", "h2"]:
                break

            if isinstance(element, str):
                if element.parent == heading:
                    continue

                if element.parent.name in ["script", "style"]:
                    continue

                value = element.strip()

                if value:
                    lines.append(value)

        text = "\n".join(lines)

        # Extract PIN code
        pin = re.search(
            r"Pincode\s*:\s*(\d{6})",
            text,
            re.IGNORECASE
        )

        # Extract phone number
        phone = re.search(
            r"Phone\s*:\s*([\d+\- ]+)",
            text,
            re.IGNORECASE
        )

        # Normalize protected email addresses
        email_text = text.replace(
            "[at]", "@"
        ).replace("[dot]", ".")

        email = re.search(
            r"[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}",
            email_text
        )

        # Extract candidate address
        address = lines[0] if lines else None

        hospital = {
            "name": name,
            "city": "Indore",
            "state": "Madhya Pradesh",
            "country": "India",
            "address": address,
            "pincode": pin.group(1) if pin else None,
            "phone": phone.group(1).strip() if phone else None,
            "email": email.group() if email else None,
            "languages": None,
            "emergency_available": None,
            "consultation_cost": None,
            "source": url,
            "source_text": text,
            "collected_at": datetime.now(
                timezone.utc
            ).isoformat(),
            "verification_status": "pending",
            "publication_approved": False
        }

        hospitals.append(hospital)

    if hospitals:

        with open(
            "hospitals_raw.json",
            "w",
            encoding="utf-8"
        ) as file:
            json.dump(
                hospitals,
                file,
                indent=4,
                ensure_ascii=False
            )

        print("=" * 45)
        print("TOURISTCARE NLP DATA EXTRACTION")
        print("=" * 45)

        for hospital in hospitals:
            print("Name:", hospital["name"])
            print("Address:", hospital["address"])
            print("Pincode:", hospital["pincode"])
            print("Phone:", hospital["phone"])
            print("Email:", hospital["email"])
            print("-" * 45)

        print("Total hospitals:", len(hospitals))
        print("Saved to hospitals_raw.json")
        print("Verification status: Pending")
        print("Publication approved: No")

    else:
        print("No hospital records found.")

except requests.RequestException as error:
    print("Data collection failed:", error)
