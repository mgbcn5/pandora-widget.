import { useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { askPandora } from '../api';
import { getWeather } from '../weather';

export function useConversations(preferences) {
  const [conversations, setConversations] = useLocalStorage('pandora-conversations', []);
  const [loadingChats, setLoadingChats] = useState([]);
  // Request an AI or weather response
  async function generateReply(chatId, text, history = []) {
    setLoadingChats(previous => [...previous, chatId]);

    try {
      let reply;
      let weather = null;

      const isWeatherRequest =
        /\b(weather|temperature|forecast)\b/i.test(text);

      if (isWeatherRequest) {
        const cityMatch = text.match(
          /\bin\s+(.+?)(?:\s+today|\s+right now|[?!.]|$)/i
        );

        const city = cityMatch
          ? cityMatch[1].trim()
          : 'Calgary';

        weather = await getWeather(
          city,
          preferences.measurement
        );

        reply = `Here's the current weather in ${weather.city}! It's ${weather.temperature}${weather.unit} with ${weather.condition.toLowerCase()} conditions.`;

      } else {
        const validHistory = history.filter(
          item => !item.error
        );

        reply = await askPandora(text, validHistory);
      }

      setConversations(previous =>
        previous.map(chat =>
          chat.id === chatId
            ? {
                ...chat,
                updatedAt: new Date().toISOString(),
                messages: [
                  ...chat.messages,
                  {
                    role: 'assistant',
                    text: reply,
                    weather
                  }
                ]
              }
            : chat
        )
      );

    } catch (error) {
      console.error('Pandora error:', error);

      setConversations(previous =>
        previous.map(chat =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    role: 'assistant',
                    text: error.message ||
                      "I'm having trouble connecting. Please try again.",
                    error: true
                  }
                ]
              }
            : chat
        )
      );

    } finally {
      setLoadingChats(previous =>
        previous.filter(id => id !== chatId)
      );
    }
  }

  // Send a follow-up message
  function sendChatMessage(chatId, text) {
    const trimmedText = text.trim();

    if (!trimmedText || loadingChats.includes(chatId)) {
      return;
    }

    const currentChat = conversations.find(
      chat => chat.id === chatId
    );

    if (!currentChat) return;

    const history = currentChat.messages;

    updateChat(chatId, [
      ...history,
      {
        role: 'user',
        text: trimmedText
      }
    ]);

    generateReply(chatId, trimmedText, history);
  }

  // Update conversation messages
  function updateChat(id, messages) {
    setConversations(previous => {
      const updatedChat = previous.find(
        chat => chat.id === id
      );

      if (!updatedChat) return previous;

      return [
        {
          ...updatedChat,
          messages,
          updatedAt: new Date().toISOString()
        },
        ...previous.filter(chat => chat.id !== id)
      ];
    });
  }

  return { conversations, setConversations, loadingChats, setLoadingChats, generateReply, sendChatMessage };
}
