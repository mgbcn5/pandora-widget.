
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { existsSync } from 'node:fs';

dotenv.config({ path: fileURLToPath(new URL('.env', import.meta.url)) });

const app = express();
const PORT = process.env.PORT || 3001;

// Connect to Groq
const groq = process.env.GROQ_API_KEY ? new Groq({ apiKey: process.env.GROQ_API_KEY }) : null;
const allowedOrigins = (process.env.CLIENT_ORIGINS || 'http://localhost:5173').split(',').map(value => value.trim());

// Middleware
app.use(cors({
  origin: allowedOrigins
}));

app.use(express.json({ limit: '100kb' }));

// Pandora's personality
const systemPrompt = `
You are Pandora, a friendly and thoughtful personal AI assistant.

Your tagline is "Your everyday, made easier."

Your purpose is to help users with everyday tasks,
daily planning, brainstorming, organization,
and general questions.

Your personality is:
- Warm and approachable
- Helpful and encouraging
- Calm and professional
- Clear and easy to understand

Keep responses concise but useful.
Use simple language and organize information when needed.
Do not overwhelm users with unnecessary details.

If you do not know something, be honest.
Do not invent live weather information or current facts.
`;

// Test server connection
app.get('/api/health', (req, res) => {
  res.json({
    message: 'Pandora backend is running!',
    provider: 'Groq',
    model: 'openai/gpt-oss-120b'
  });
});

// AI chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body || {};

    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        error: 'Please enter a message.'
      });
    }

    if (!Array.isArray(history)) {
      return res.status(400).json({
        error: 'Invalid conversation history.'
      });
    }

    const previousMessages = history
      .filter(item =>
        item &&
        ['user', 'assistant'].includes(item.role) &&
        typeof item.text === 'string'
      )
      .slice(-20)
      .map(item => ({
        role: item.role,
        content: item.text
      }));

    if (!groq) return res.status(503).json({ error: 'AI service is not configured.' });

    const completion = await groq.chat.completions.create({
      model: 'openai/gpt-oss-120b',

      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        ...previousMessages,
        {
          role: 'user',
          content: message.trim()
        }
      ],

      max_completion_tokens: 2048
    });

    const reply = completion.choices[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        error: 'Pandora could not generate a response.'
      });
    }

    res.json({ reply });

  } catch (error) {
    console.error('Pandora API error:', error.message);

    if (error.status === 429) {
      return res.status(429).json({
        error: 'Pandora has reached its usage limit. Please try again later.'
      });
    }

    res.status(500).json({
      error: 'Pandora is having trouble connecting. Please try again.'
    });
  }
});

// Serve the production frontend from the same origin when built.
const dist = fileURLToPath(new URL('../client/dist/', import.meta.url));
if (existsSync(path.join(dist, 'index.html'))) app.use(express.static(dist));
else app.get('/', (req, res) => res.redirect('/api/health'));

export { app };
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
app.listen(PORT, process.env.HOST || '0.0.0.0', () => {
  console.log(
    `Pandora server running at http://localhost:${PORT}`
  );
});

}
