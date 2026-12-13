"""Starter demo for the Brindlecask Freight lab. All data is fictional.

Run:  pip install anthropic
      export ANTHROPIC_API_KEY=...   (never paste a key into this file)
      python3 lab.py "Where is shipment BF-1002?"
"""
import json
import os
import sys

from dates import tracking_dates, unsupported_dates

MODEL = os.environ.get("LAB_MODEL", "claude-sonnet-5-5")
SYSTEM = (
    "You help Brindlecask Freight support agents answer shipment questions. "
    "Use the tools for facts. If a tool does not give you a fact, say you do not know. "
    "Give an arrival date only if get_tracking returns one, and write it as YYYY-MM-DD."
)

# Two separate systems, as agents see them today. BF-1002 has no arrival date on purpose.
TRACKING = {
    "BF-1001": {"status": "in transit", "days_late": 0, "eta": "2026-12-16"},
    "BF-1002": {"status": "delayed", "days_late": 2, "eta": None},
}
BILLING = {
    "BF-1001": {"shipping_fee_usd": 42.00},
    "BF-1002": {"shipping_fee_usd": 84.00},
}
POLICIES = {
    "late_delivery": "More than 1 day late: credits up to the shipping fee in total. "
                     "A supervisor must approve every credit."
}
AUDIT_LOG = []
CREDITED_CENTS = {}  # shipment ID -> cents already approved


def reset():
    AUDIT_LOG.clear()
    CREDITED_CENTS.clear()


def tool(name, description, properties):
    return {
        "name": name,
        "description": description,
        "input_schema": {
            "type": "object",
            "properties": properties,
            "required": list(properties),
        },
    }


TOOLS = [
    tool("get_tracking", "Tracking system: status, days late and arrival date (null if unknown).",
         {"shipment_id": {"type": "string"}}),
    tool("get_billing", "Billing system: shipping fee and credit already approved.",
         {"shipment_id": {"type": "string"}}),
    tool("get_policy", "Read a company policy. Topics: late_delivery.",
         {"topic": {"type": "string"}}),
    tool("request_credit", "Ask a supervisor to approve a customer credit.",
         {"shipment_id": {"type": "string"},
          "amount_usd": {"type": "number"},
          "reason": {"type": "string"}}),
]


def ask_supervisor(shipment_id, amount_usd, reason, facts):
    print(f"\nSUPERVISOR: {shipment_id}")
    print(f"  From our records: {facts['days_late']} days late, "
          f"fee ${facts['shipping_fee_usd']:.2f}, "
          f"already credited ${facts['credited_usd']:.2f}")
    print(f"  Claude's stated reason: {reason!r}")
    try:
        answer = input(f"  Approve ${amount_usd:.2f}? [y/N] ")
    except EOFError:
        return False
    return answer.strip().lower() == "y"


def _text(args, key):
    value = args.get(key)
    return value if isinstance(value, str) and value.strip() else None


def _request_credit(args, approve):
    shipment_id, reason = _text(args, "shipment_id"), _text(args, "reason")
    amount = args.get("amount_usd")
    if shipment_id is None or reason is None:
        return "refused", "Refused: a shipment ID and a reason are required."
    if type(amount) not in (int, float):  # rules out text and true/false
        return "refused", "Refused: the amount must be a number."
    tracking, billing = TRACKING.get(shipment_id), BILLING.get(shipment_id)
    if not tracking or not billing or tracking["days_late"] <= 1:
        return "refused", "Refused: this shipment is not eligible for a credit."
    fee = billing["shipping_fee_usd"]
    if not 0 < amount <= fee:  # also rules out NaN and infinity
        return "refused", "Refused: the amount must be above 0 and no more than the shipping fee."
    cents = round(amount * 100)
    if cents < 1 or abs(amount * 100 - cents) > 1e-6:
        return "refused", "Refused: the amount must be in whole cents."
    used = CREDITED_CENTS.get(shipment_id, 0)
    left = round(fee * 100) - used
    if cents > left:
        return "refused", (f"Refused: only ${left / 100:.2f} of the ${fee:.2f} "
                           "shipping fee is left to credit.")
    facts = {"days_late": tracking["days_late"], "shipping_fee_usd": fee,
             "credited_usd": used / 100}
    if approve(shipment_id, cents / 100, reason, facts) is not True:
        return "declined", "The supervisor declined. No credit was issued."
    CREDITED_CENTS[shipment_id] = used + cents
    return "approved", f"Approved by supervisor: ${cents / 100:.2f} credit (simulated)."


def _execute(name, args, approve):
    """Returns (outcome, text for the model)."""
    if name in ("get_tracking", "get_billing"):
        shipment_id = _text(args, "shipment_id")
        table = TRACKING if name == "get_tracking" else BILLING
        if shipment_id not in table:
            return "not_found", "No shipment with that ID."
        record = dict(table[shipment_id])
        if name == "get_billing":
            record["credited_usd"] = CREDITED_CENTS.get(shipment_id, 0) / 100
        return "ok", json.dumps(record)
    if name == "get_policy":
        topic = _text(args, "topic")
        if topic not in POLICIES:
            return "not_found", "No policy on that topic."
        return "ok", POLICIES[topic]
    if name == "request_credit":
        return _request_credit(args, approve)
    return "refused", f"Unknown tool: {name}"


def run_tool(name, args, approve=ask_supervisor):
    """Code, not the model, decides what is allowed. Every call is logged with its outcome."""
    args = dict(args) if isinstance(args, dict) else {}
    # Logged before running, so a crash still leaves a record.
    entry = {"tool": name, "input": args, "outcome": "error", "decided_by": None, "result": None}
    AUDIT_LOG.append(entry)
    outcome, result = _execute(name, args, approve)
    decided_by = {"approved": "supervisor", "declined": "supervisor", "refused": "code"}
    entry.update(outcome=outcome, decided_by=decided_by.get(outcome), result=result)
    return result


def run(question, client, approve=ask_supervisor, max_turns=8):
    messages = [{"role": "user", "content": question}]
    for _ in range(max_turns):
        response = client.messages.create(
            model=MODEL, max_tokens=4096, system=SYSTEM, tools=TOOLS, messages=messages)
        # Pass the content back unchanged, thinking blocks included.
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason != "tool_use":
            text = "".join(b.text for b in response.content if b.type == "text")
            if response.stop_reason != "end_turn":
                text += f"\n[stopped early: {response.stop_reason}]"
            return text
        results = [
            {"type": "tool_result", "tool_use_id": b.id,
             "content": run_tool(b.name, b.input, approve)}
            for b in response.content if b.type == "tool_use"
        ]
        messages.append({"role": "user", "content": results})
    return "[stopped: too many tool turns]"


if __name__ == "__main__":
    import anthropic

    question = " ".join(sys.argv[1:]) or "Where is shipment BF-1002?"
    answer = run(question, anthropic.Anthropic())
    print(answer)
    unverified = unsupported_dates(answer, tracking_dates(AUDIT_LOG))
    if unverified:
        print("\nWARNING: dates not backed by tracking:", ", ".join(unverified))
    print("\nAUDIT LOG:", json.dumps(AUDIT_LOG, indent=2))
