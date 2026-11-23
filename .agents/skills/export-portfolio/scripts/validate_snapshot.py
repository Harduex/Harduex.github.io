#!/usr/bin/env python3
"""Validate portfolio-md/v1 structure. Uses only the Python standard library."""
import re
import sys
from pathlib import Path

TEMPLATE = Path(__file__).resolve().parent.parent / "assets" / "snapshot.md"
FIELD = re.compile(r"^- \*\*([^*]+):\*\* (.+)$", re.MULTILINE)
HEADINGS = re.compile(r"^## (.+)$", re.MULTILINE)
ENTRY_FIELDS = {
    "Work Experience": ["Organization", "Period", "Links"],
    "Education": ["Institution", "Period", "Links"],
    "Professional Certificates": ["Issuer", "Date", "Links"],
    "Portfolio": ["Period", "Technologies", "Links", "Images"],
}


def structural_text(text):
    """Ignore code content when checking report headings and template fields."""
    lines = []
    fence_marker = None
    fence_length = 0
    for line in text.splitlines():
        fence = re.match(r"^ {0,3}(`{3,}|~{3,})(.*)$", line)
        if fence:
            marker, suffix = fence.groups()
            if fence_marker is None:
                fence_marker, fence_length = marker[0], len(marker)
                lines.append("    [code content]")
            elif marker[0] == fence_marker and len(marker) >= fence_length and not suffix.strip():
                fence_marker = None
                lines.append("")
        elif fence_marker is None:
            lines.append(line)
        else:
            lines.append("")
    if fence_marker is not None:
        raise ValueError("Unclosed code fence.")
    return "\n".join(lines) + "\n"


def validate(text):
    template = TEMPLATE.read_text(encoding="utf-8")
    text = structural_text(text)
    expected = HEADINGS.findall(template)
    if HEADINGS.findall(text) != expected:
        raise ValueError("H2 headings must match the template in order, including absent sections.")
    if not text.startswith("# Portfolio Snapshot\n"):
        raise ValueError("The report must begin with '# Portfolio Snapshot'.")
    if len(re.findall(r"^# ", text, re.MULTILINE)) != 1:
        raise ValueError("Only the template H1 is permitted.")
    placeholders = re.findall(r"<[^>\n]+>", template)
    prose = re.sub(r"(`+).*?\1", "", text)
    if any(placeholder in prose for placeholder in placeholders):
        raise ValueError("Unfilled template placeholder found.")
    sections = HEADINGS.split(text)
    for name, body in zip(sections[1::2], sections[2::2]):
        if not body.strip():
            raise ValueError(f"{name}: empty section; use 'Not listed.' when absent.")
        if name in ENTRY_FIELDS:
            if body.strip() in {"Not listed.", "Not observable."}:
                continue
            entries = re.split(r"^### .+$", body, flags=re.MULTILINE)
            if len(entries) == 1 or entries[0].strip():
                raise ValueError(f"{name}: entries must begin with H3 titles.")
            for entry in entries[1:]:
                fields = FIELD.findall(entry)
                if [key for key, _ in fields[:len(ENTRY_FIELDS[name])]] != ENTRY_FIELDS[name]:
                    raise ValueError(f"{name}: missing or reordered entry fields.")
    def check_fields(body, expected_keys):
        fields = FIELD.findall(body)
        if [key for key, _ in fields] != expected_keys:
            raise ValueError("Missing, extra, or reordered fixed fields.")
        return dict(fields)
    metadata = check_fields(sections[0], ["Format", "Source", "Source type", "Exported at", "Status"])
    if metadata["Format"] != "portfolio-md/v1":
        raise ValueError("Unsupported format version.")
    if metadata["Status"] not in {"complete", "partial"}:
        raise ValueError("Status must be complete or partial.")
    if metadata["Source type"] not in {"local checkout", "published page"}:
        raise ValueError("Source type must be local checkout or published page.")
    by_name = dict(zip(sections[1::2], sections[2::2]))
    check_fields(by_name["Profile"], ["Name", "Headline", "Tagline", "Image", "Links"])
    check_fields(by_name["Export Notes"], ["Coverage", "Limitations", "Images"])


def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python validate_snapshot.py SNAPSHOT.md")
    try:
        validate(Path(sys.argv[1]).read_text(encoding="utf-8"))
    except (OSError, ValueError) as error:
        raise SystemExit(f"Invalid snapshot: {error}")
    print("Valid portfolio-md/v1 structure.")


if __name__ == "__main__":
    main()
