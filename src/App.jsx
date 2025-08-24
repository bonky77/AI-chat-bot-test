import React, { useEffect, useRef, useState } from "react";
import { chatWithHF } from "./hfClient";

export default function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm your Hugging Face bot. Ask me anything." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("Ready");
  const scrollerRef = useRef(null);

  const model = import.meta.env.VITE_HF_MODEL || "HuggingFaceH4/zephyr-7b-beta";

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(e) {
    e?.preventDefault?.();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const next = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);
    setStatus(`Talking to ${model}…`);

    try {
      const reply = await chatWithHF(next);
      setMessages([...next, { role: "assistant", content: reply || "(no response)" }]);
      setStatus("Ready");
    } catch (err) {
      setMessages([
        ...next,
        { role: "assistant", content: `⚠️ Error: ${err.message || String(err)}` }
      ]);
      setStatus("Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <div className="header">
        <div>
          <strong>Test AI Chat</strong>
          <span className="meta"> &nbsp;•&nbsp; <span className="model">{model}</span></span>
        </div>
        <div className="status">
          {loading ? <span className="spinner" /> : null}
          {status}
        </div>
      </div>

      <div className="messages" ref={scrollerRef}>
        {messages.length === 0 && <div className="empty">No messages yet. Say hello!</div>}
        {messages.map((m, i) => (
          <div key={i} className={`bubble ${m.role === "user" ? "user" : "bot"}`}>
            {m.content.split("\n").map((line, idx) => (
              <div key={idx}>{line}</div>
            ))}
          </div>
        ))}
      </div>

      <form className="inputbar" onSubmit={sendMessage}>
        <input
          placeholder="Type your message…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          {loading ? "Sending…" : "Send"}
        </button>
      </form>
    </div>
  );
}
