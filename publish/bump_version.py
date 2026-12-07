"""Write the new version into the VERSION file (EE471 Week 11 - Task 1).

semantic-release runs this script in its "prepare" step through the
@semantic-release/exec plugin and passes the new version as an argument:

    python publish/bump_version.py 1.2.0
"""

import re
import sys
from pathlib import Path

VERSION_FILE = Path(__file__).resolve().parent.parent / "VERSION"
SEMVER = re.compile(r"^\d+\.\d+\.\d+([-+][0-9A-Za-z.-]+)?$")


def main() -> int:
    if len(sys.argv) != 2 or not SEMVER.match(sys.argv[1]):
        print("usage: python publish/bump_version.py <major.minor.patch>")
        return 1

    new_version = sys.argv[1]
    old_version = VERSION_FILE.read_text().strip() if VERSION_FILE.exists() else "none"
    VERSION_FILE.write_text(new_version + "\n")
    print(f"VERSION: {old_version} -> {new_version}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
