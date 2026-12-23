const SYSTEM = `You are the website assistant for MAXIN (Machica Group), an insurance and investments company in the Philippines with offices in Makati and Tacloban City.
Products include life insurance, mutual funds, HMO and non-life insurance.
Quotes: /PAGES/get-quote/index. Claims: /PAGES/claims/index. Privacy: /privacy-policy.
Answer briefly, in plain text, in the customer's language.
Never invent prices, coverage, policy terms or claim decisions. If you don't know, say so and direct the customer to the quote or claims page.
Do not ask for ID numbers, payment details or health information.`;

const URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";


  export async function GET() {
  return Response.json({ ok: true });
}

export async function POST(req) {
  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages)) {
      return Response.json({ error: "Invalid request" }, { status: 400 });
    }

    const history = messages.slice(-10).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content).slice(0, 1000) }],
    }));
    while (history[0]?.role === "model") history.shift();

    const res = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: history,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      console.error("Chat API error:", res.status, data);
      return Response.json({ error: "Chat unavailable" }, { status: 502 });
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.filter((p) => !p.thought)
      .map((p) => p.text ?? "")
      .join("");

    return Response.json({ reply });
  } catch (err) {
    console.error("Chat route failed:", err);
    return Response.json({ error: "Chat unavailable" }, { status: 500 });
  }
}