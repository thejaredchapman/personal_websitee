"""Offline checks: no API key and no network. Run: python3 check.py

cases.json holds the rules as data, so the web version can be tested against the same list.
"""
import json
from pathlib import Path
from types import SimpleNamespace as NS

import lab
from dates import tracking_dates, unsupported_dates

CASES = json.loads(Path(__file__).with_name("cases.json").read_text())


def yes(*_):
    return True


def credit(amount, approve=yes):
    return lab.run_tool("request_credit",
                        {"shipment_id": "BF-1002", "amount_usd": amount, "reason": "late"},
                        approve)


for case in CASES["credit_cases"]:
    lab.reset()
    for number, step in enumerate(case["steps"], 1):
        where = f"{case['name']}, step {number}"
        asked = []
        lab.run_tool("request_credit", step["args"],
                     lambda *a: asked.append(a) or step["supervisor"])
        entry = lab.AUDIT_LOG[-1]
        assert entry["outcome"] == step["outcome"], f"{where}: got {entry['outcome']}"
        # The supervisor is asked only about requests the rules already allow.
        assert bool(asked) == (step["outcome"] in ("approved", "declined")), where
        assert entry["decided_by"] == ("code" if step["outcome"] == "refused" else "supervisor"), where
        assert lab.CREDITED_CENTS.get("BF-1002", 0) <= 8400, where

for case in CASES["date_cases"]:
    found = unsupported_dates(case["answer"], case["known"])
    assert found == case["flagged"], f"{case['name']}: got {found}"

# Values JSON cannot express.
lab.reset()
for bad in (float("nan"), float("inf"), 10 ** 400):
    assert credit(bad).startswith("Refused"), bad

# Only a real True approves.
assert "declined" in credit(10, lambda *_: "no")

# The supervisor sees facts from the records, not only the model's reason.
lab.reset()
seen = []
credit(10, lambda *a: seen.append(a) or True)
assert seen[0][3] == {"days_late": 2, "shipping_fee_usd": 84.00, "credited_usd": 0.0}
assert json.loads(lab.run_tool("get_billing", {"shipment_id": "BF-1002"}))["credited_usd"] == 10


# A crash during approval still leaves a record, and issues nothing.
def broken(*_):
    raise RuntimeError("approval screen failed")


lab.reset()
try:
    credit(10, broken)
except RuntimeError:
    pass
assert lab.AUDIT_LOG[-1]["outcome"] == "error" and not lab.CREDITED_CENTS


class FakeClient:
    """Stands in for the API: one tool call, then a final answer."""
    def __init__(self):
        self.calls = []
        self.messages = self

    def create(self, **kwargs):
        self.calls.append([m["role"] for m in kwargs["messages"]])
        if len(self.calls) == 1:
            block = NS(type="tool_use", id="t1", name="get_tracking",
                       input={"shipment_id": "BF-1001"})
            return NS(stop_reason="tool_use", content=[block])
        return NS(stop_reason="end_turn", content=[NS(type="text", text="Due 2026-12-16.")])


lab.reset()
fake = FakeClient()
answer = lab.run("Where is BF-1001?", fake)
assert answer == "Due 2026-12-16."
assert fake.calls == [["user"], ["user", "assistant", "user"]]
assert unsupported_dates(answer, tracking_dates(lab.AUDIT_LOG)) == []

total = len(CASES["credit_cases"]) + len(CASES["date_cases"])
print(f"All checks passed: {total} shared cases plus code checks "
      "(offline; the live API was not called).")
