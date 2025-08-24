// server.cjs  (CommonJS)
// Works on Node 16/18/20. Uses node-fetch for compatibility.

require('dotenv/config');
const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
app.use(cors());
app.use(express.json());

const HF_API_KEY = process.env.HF_API_KEY;
const HF_MODEL   = process.env.HF_MODEL || 'HuggingFaceH4/zephyr-7b-beta';

app.get('/healthz', (_req, res) => res.json({ ok: true, model: HF_MODEL }));

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, max_tokens = 256, temperature = 0.7, model = HF_MODEL } = req.body || {};
    if (!HF_API_KEY) return res.status(500).json({ error: 'Missing HF_API_KEY in server .env' });

    const r = await fetch('https://api-inference.huggingface.co/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ model, messages, max_tokens, temperature, stream: false })
    });

    if (!r.ok) {
      const text = await r.text();
      return res.status(r.status).json({ error: `HF error ${r.status}: ${text}` });
    }

    const data = await r.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: String(err?.message || err) });
  }
});

const PORT = process.env.PORT || 8787;
app.listen(PORT, () => console.log(`✅ API running: http://localhost:${PORT}  (health: /healthz)`));
