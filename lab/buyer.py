"""Claude plays the customer. Students ask questions; facts come out only when asked."""
from lab import MODEL

BUYER_SYSTEM = """You are role-playing Dana Reyes, VP of Customer Operations at Brindlecask Freight,
a fictional company, in a sales training exercise. A seller is doing discovery with you.
Answer in one to three sentences, as a busy executive. Reveal a fact only when a question
asks about it. Do not volunteer facts, coach the seller, or invent new numbers.
Facts:
- About 40% of support tickets are "where is my shipment?"
- Agents look in two systems: tracking and billing.
- The costly mistake is quoting a wrong arrival date; customers then demand credits.
- A supervisor approves every credit. Nothing may issue money on its own.
- A ticket takes about 9 minutes today. The support lead wants it under 4.
- Security wants every action logged, and no real customer data in a demo."""

if __name__ == "__main__":
    import anthropic

    client, messages = anthropic.Anthropic(), []
    print("Ask Dana up to 6 questions.")
    for n in range(1, 7):
        messages.append({"role": "user", "content": input(f"\nQ{n}: ")})
        response = client.messages.create(
            model=MODEL, max_tokens=4096, system=BUYER_SYSTEM, messages=messages)
        messages.append({"role": "assistant", "content": response.content})
        print("Dana:", "".join(b.text for b in response.content if b.type == "text"))
