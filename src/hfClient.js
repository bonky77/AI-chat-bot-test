const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8787';

export async function chatWithHF(messages, {
  model = import.meta.env.VITE_HF_MODEL || 'HuggingFaceH4/zephyr-7b-beta',
  maxTokens = 256,
  temperature = 0.7
} = {}) {
  // Normalise roles for HF chat API
  const payload = {
    model,
    messages: messages.map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content
    })),
    max_tokens: maxTokens,
    temperature
  };

  const r = await fetch(`${API_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!r.ok) {
    const text = await r.text();
    throw new Error(text || `HTTP ${r.status}`);
  }

  const data = await r.json();
  const out = data?.choices?.[0]?.message?.content?.trim();
  return out || '(no response)';
}
