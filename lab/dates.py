"""Flags dates in an answer that the tracking system did not return.

This is a pattern match, not an understanding of the sentence. It can flag a harmless
"today", and it cannot tell that a real date was attached to the wrong shipment.
"""
import json
import re

MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
_MONTH = (r"(?P<month>jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|"
          r"aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)")
_DAY = r"(?P<day>\d{1,2})(?:st|nd|rd|th)?"
_YEAR = r"(?:,?\s+(?P<year>\d{4}))?"

CALENDAR = [
    re.compile(r"\b(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})\b"),
    re.compile(rf"\b{_MONTH}\.?\s+{_DAY}\b{_YEAR}", re.I),
    re.compile(rf"\b{_DAY}\s+(?:of\s+)?{_MONTH}\b{_YEAR}", re.I),
    re.compile(r"\b(?P<month>0?[1-9]|1[0-2])/(?P<day>0?[1-9]|[12]\d|3[01])"
               r"(?:/(?P<year>\d{4}))?\b"),
]
# Vague promises are dates too. None of them can come from tracking.
RELATIVE = re.compile(
    r"\b(?:today|tonight|tomorrow|next week|this week|"
    r"(?:mon|tues|wednes|thurs|fri|satur|sun)day|"
    r"(?:in|within)\s+(?:\d+|a few|a|one|two|three)\s+(?:business\s+)?(?:hours?|days?|weeks?))\b",
    re.I)


def _month_number(text):
    return int(text) if text.isdigit() else MONTHS.index(text[:3].lower()) + 1


def unsupported_dates(answer, known):
    """known: ISO dates (YYYY-MM-DD) from tracking. Returns the phrases they do not back."""
    parts = [tuple(int(p) for p in date.split("-")) for date in known]
    flagged = []
    for pattern in CALENDAR:
        for match in pattern.finditer(answer):
            month, day = _month_number(match["month"]), int(match["day"])
            year = int(match["year"]) if match["year"] else None
            if not any(m == month and d == day and year in (None, y) for y, m, d in parts):
                flagged.append((match.start(), match.group()))
    flagged += [(m.start(), m.group()) for m in RELATIVE.finditer(answer)]
    return [text for _, text in sorted(flagged)]


def tracking_dates(audit_log):
    """Every arrival date that get_tracking returned during a run."""
    dates = []
    for entry in audit_log:
        if entry["tool"] == "get_tracking" and entry["outcome"] == "ok":
            eta = json.loads(entry["result"]).get("eta")
            if eta:
                dates.append(eta)
    return dates
