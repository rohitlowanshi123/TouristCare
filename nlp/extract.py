
import re
from rapidfuzz import fuzz

# Fictional sample data for local testing only
text = """
Example Hospital is located in Indore.
Services include General Medicine, Cardiology,
and Emergency Care.
Email: contact@example.com
"""

# 1. Text tokenization
tokens = re.findall(r"\b\w+\b", text.lower())

# 2. Email extraction
emails = re.findall(
    r"[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}", text
)

# 3. Medical service keyword extraction
services = [
    "General Medicine",
    "Cardiology",
    "Emergency Care",
    "Neurology",
    "Orthopedics",
    "Pediatrics"
]

found_services = [
    service for service in services
    if service.lower() in text.lower()
]

# 4. Hospital name matching
name1 = "Example Hospital Indore"
name2 = "Example Hospital"

similarity = fuzz.token_sort_ratio(name1, name2)

# 5. Display extracted information
print("=" * 45)
print("TOURISTCARE NLP SYSTEM")
print("=" * 45)

print("Total tokens:", len(tokens))
print("Emails:", emails)
print("Medical service mentions:", found_services)
print("Name similarity:", round(similarity, 2))

print("Verification status: Pending human review")
print("Publication approved: No")
print("=" * 45)
