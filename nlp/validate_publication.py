
import json
import sys

print("=" * 50)
print("TOURISTCARE PUBLICATION SAFETY CHECK")
print("=" * 50)

try:
    with open("hospitals_approved.json", "r", encoding="utf-8") as file:
        hospitals = json.load(file)

    if not isinstance(hospitals, list):
        raise ValueError("Invalid hospital database format")

    with open("verification_records.json", "r", encoding="utf-8") as file:
        records = json.load(file)["hospital_records"]

    errors = []
    seen_ids = set()

    for hospital in hospitals:
        hospital_id = hospital.get("id")

        if not hospital_id or hospital_id in seen_ids:
            errors.append("Missing or duplicate hospital ID")
            continue

        seen_ids.add(hospital_id)

        record = next(
            (r for r in records if r["id"] == hospital_id),
            None
        )

        if record is None:
            errors.append(f"{hospital_id}: No verification record")
            continue

        if (
            record.get("human_reviewed") is not True
            or record.get("publication_approved") is not True
            or record.get("verification_status") != "verified"
        ):
            errors.append(f"{hospital_id}: Not approved")

        fields = hospital.get("fields", {})

        for required in ["name", "address", "pincode"]:
            if not fields.get(required):
                errors.append(f"{hospital_id}: Missing {required}")

        for field, value in fields.items():
            evidence = record.get("fields", {}).get(field, {})

            if (
                evidence.get("status") != "verified"
                or evidence.get("value") != value
                or not evidence.get("reviewed_by")
                or not evidence.get("verified_at")
                or not (evidence.get("source") or evidence.get("sources"))
            ):
                errors.append(f"{hospital_id}: Invalid evidence for {field}")

    if errors:
        print("Safety check: FAILED")

        for error in errors:
            print("-", error)

        sys.exit(1)

    print("Safety check: PASSED")
    print("Approved hospital records:", len(hospitals))

    if not hospitals:
        print("No hospitals available for publication.")
    else:
        print("Exported records passed validation.")

except (OSError, ValueError, KeyError, TypeError, AttributeError) as error:
    print("Safety check: FAILED")
    print(error)
    sys.exit(1)

print("=" * 50)
