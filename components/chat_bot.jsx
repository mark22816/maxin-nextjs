"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";

const BOT_NAME = "MAXINWebBot";

function Avatar({ size = 32 }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: size / 2 }}
      className="flex shrink-0 items-center justify-center rounded-full border border-white bg-[#1a9cc4] font-bold text-white"
    >
      M
    </span>
  );
}

function BotMessage({ children }) {
  return (
    <div className="flex items-end gap-2">
      <Avatar size={28} />
      <p className="w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-xl bg-gray-100 px-3 py-2 text-gray-800">
        {children}
      </p>
    </div>
  );
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy, open]);

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);

    let reply = "Sorry, I can't answer right now. Please try again later.";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (res.ok && data.reply) reply = data.reply;
    } catch (err) {
      console.error(err);
    }

    setMessages([...next, { role: "assistant", content: reply }]);
    setBusy(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
          <div className="flex items-center gap-3 bg-[#012289] px-4 py-3 text-white">
            
            <div>
              <p className="text-sm font-bold">{BOT_NAME}</p>
             
            </div>
          </div>

          <div aria-live="polite" className="h-72 space-y-3 overflow-y-auto p-4 text-sm">
            <BotMessage>Hi! How can we help you?</BotMessage>
            {messages.map((m, i) =>
              m.role === "user" ? (
                <p
                  key={i}
                  className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-xl bg-[#012289] px-3 py-2 text-white"
                >
                  {m.content}
                </p>
              ) : (
                <BotMessage key={i}>{m.content}</BotMessage>
              )
            )}
            {busy && <p className="text-gray-500">Typing…</p>}
            <div ref={endRef} />
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-gray-200 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder="Type your question"
              aria-label="Your message"
              className="min-w-0 flex-1 rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-[#012289] focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              aria-label="Send"
              className="rounded-xl bg-[#012289] px-3 text-white disabled:opacity-60"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#012289] text-white shadow-lg hover:bg-[#1a9cc4]"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}