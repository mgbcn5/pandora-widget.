
const API_URL = `${(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')}/api/chat`;

export async function askPandora(message, history = []) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      message,
      history
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || 'Unable to connect to Pandora.'
    );
  }

  return data.reply;
}

