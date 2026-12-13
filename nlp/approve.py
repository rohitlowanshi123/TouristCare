
import json
from datetime import date

with open(
    "verification_records.json", "r", encoding="utf-8"
) as file:
    data = json.load(file)

approved_hospitals = []

required_fields = [
    "name",
    "address",
    "pincode"
]

print("=" * 50)
print("TOURISTCARE HOSPITAL APPROVAL SYSTEM")
print("=" * 50)

for hospital in data["hospital_records"]:

    reasons = []
    verified_fields = {}

    if hospital.get("human_reviewed") is not True:
        reasons.append("Human review is incomplete")

    if hospital.get("publication_approved") is not True:
        reasons.append("Publication approval is missing")

    if hospital.get("verification_status") != "verified":
        reasons.append("Hospital verification is incomplete")

    fields = hospital.get("fields", {})

    for field, details in fields.items():

        value = details.get("value")

        sources = details.get("sources") or (
            [details["source"]]
            if details.get("source") else []
        )

        try:
            checked = date.fromisoformat(
                details.get("verified_at", "")
            )
            valid_date = checked <= date.today()
        except (ValueError, TypeError):
            valid_date = False

        if (
            details.get("status") == "verified"
            and value is not None
            and value != ""
            and sources
            and valid_date
            and details.get("reviewed_by")
        ):
            verified_fields[field] = value

    for field in required_fields:
        if field not in verified_fields:
            reasons.append(field + " is not verified")

    print("\nHospital:", hospital["name"])

    if reasons:
        print("Status: NOT APPROVED")

        for reason in reasons:
            print("-", reason)

    else:
        approved_hospitals.append({
            "id": hospital["id"],
            "fields": verified_fields
        })

        print("Status: APPROVED")

with open(
    "hospitals_approved.json", "w", encoding="utf-8"
) as file:
    json.dump(
        approved_hospitals,
        file,
        indent=4,
        ensure_ascii=False
    )

print("\n" + "=" * 50)
print("Total reviewed:", len(data["hospital_records"]))
print("Approved hospitals:", len(approved_hospitals))
print("Saved to hospitals_approved.json")
print("=" * 50)
