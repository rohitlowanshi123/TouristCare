
import json

with open(
    "hospitals_review.json", "r", encoding="utf-8"
) as file:
    hospitals = json.load(file)

fields = [
    "name",
    "address",
    "pincode",
    "phone",
    "email",
    "languages",
    "emergency_available",
    "consultation_cost"
]

print("=" * 50)
print("TOURISTCARE HOSPITAL REVIEW SYSTEM")
print("=" * 50)

for hospital in hospitals:

    print("\nHospital:", hospital["name"])
    print("-" * 50)

    for field in fields:
        value = hospital.get(field)

        if value is None or value == "":
            print(field, ": NOT CONFIRMED")
        else:
            print(field, ":", value, "[Needs review]")

    cross_check = hospital.get("cross_check", {})

    print("Name matching:", cross_check.get("status"))
    print("Verification status: Pending human review")
    print("Publication approved: No")

print("=" * 50)
print("Total hospital records:", len(hospitals))
print("Approved hospital records: 0")
print("=" * 50)
