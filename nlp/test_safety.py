import json
import sys
import shutil
import tempfile
import subprocess
from pathlib import Path

base = Path(__file__).resolve().parent

with tempfile.TemporaryDirectory() as folder:
    test_dir = Path(folder)

    shutil.copy(
        base / "validate_publication.py",
        test_dir
    )

    shutil.copy(
        base / "verification_records.json",
        test_dir
    )

    test_data = [
        {
            "id": "indore-myh-001",
            "fields": {
                "name": "TEST RECORD - DO NOT PUBLISH"
            }
        }
    ]

    with open(
        test_dir / "hospitals_approved.json",
        "w",
        encoding="utf-8"
    ) as file:
        json.dump(test_data, file, indent=4)

    result = subprocess.run(
        [sys.executable, "validate_publication.py"],
        cwd=test_dir,
        capture_output=True,
        text=True
    )

    print(result.stdout)

    if (
        result.returncode == 1
        and "indore-myh-001: Not approved" in result.stdout
    ):
        print("TEST PASSED: Unapproved hospital blocked.")
    else:
        print("TEST FAILED: Investigate the checker.")
        sys.exit(1)

print("Original hospital database unchanged.")