# Pandora — AI Personal Assistant

*Your everyday, made easier.*

## Overview

Pandora is a personal AI assistant widget that helps users with everyday tasks, such as planning their day, checking the weather, asking questions, and coming up with new ideas.

I wanted to create a widget that felt welcoming and easy to use without making the interface too overwhelming.

## Features

- AI chatbot with follow-up conversations
- Current weather information
- Voice input on supported browsers
- Quick actions for everyday tasks
- Searchable conversation history
- Save and copy AI responses
- Personalized greetings
- - Metric and Imperial measurement preferences
- Light and dark mode
- Responsive design
- Automatically saved conversations and preferences

## Built With

- React
- JavaScript
- CSS
- Vite
- Node.js
- Express
- Groq API
- Open-Meteo API
- Lucide React
- React Markdown
- Web Speech API
- Canva

## Design

I wanted Pandora to have a softer and more personal feel, so I used muted pink tones, rounded elements, and simple typography.

I started by designing the mobile layout in Figma and later adjusted it for tablet and desktop screens. I also created a custom logo to give Pandora its own identity.

The widget is divided into four main pages:

- **Home:** Start a conversation, access quick actions, and revisit recent chats.
- **History:** Search, reopen, and delete previous conversations.
- **Saved:** Keep helpful AI responses for later.
- **Profile:** Personalize the widget and manage preferences.

## Accessibility

- Keyboard navigation
- Visible focus states
- Accessible labels
- Reduced-motion support
- Responsive layouts
- Light and dark mode

## How to Run

### Backend

From the project folder, run:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder and add your Groq API key.

```env
GROQ_API_KEY=your_api_key_here
PORT=3001
```

Start the backend:

```bash
node index.mjs
```

### Frontend

Open another terminal from the project folder.

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

Both the frontend and backend need to be running for the AI chatbot to work.

## Testing

The main areas for testing include the chatbot, weather information, navigation, saved responses, user preferences, and responsive layouts.

The following commands can also be used from the client folder to check for coding errors and build issues:

```bash
npm run lint
npm run build
```

## Current Limitations

- Voice input is not supported by every browser.
- AI responses require an internet connection and a valid API key.
- Conversations and preferences are stored locally.
- The weather feature currently displays current conditions rather than an extended forecast.
- Measurement preferences currently apply to new weather responses.

## Future Improvements

- Add reminders and calendar features.
- Include a longer weather forecast.
- Add more personalization options.
- Improve voice input compatibility.
- Allow users to access their conversations across different devices.
- Add more automated tests.

## Reflection

Working on Pandora was a bit challenging at first, especially when setting up the frontend and backend. There were times when I ran into errors or changed something in the code that ended up affecting another part of the widget. It took a lot of trial and error, but I became more comfortable with troubleshooting as I went.

I also realized that designing something in Figma is quite different from actually building it. Some things that looked good in my original design needed to be adjusted once I started adding real functionality. I made several changes to the layout, spacing, and navigation to make the overall experience more consistent.

My favourite part was seeing Pandora slowly come together, especially when the chatbot started responding and the weather feature worked. Adding smaller details, such as personalized greetings, saved responses, and dark mode, made the widget feel more complete and personal.

If I were to do this project again, I would spend more time organizing my code from the beginning and testing each feature before moving on to the next. I would also like to explore more ways to personalize Pandora and make it more useful for everyday tasks.

Overall, this project helped me gain more confidence in web development while applying what I have learned in UX. It was a good opportunity to combine both areas and see how design decisions can affect the functionality and usability of an actual product.

## Credits

- Groq — AI responses
- Open-Meteo — Weather data
- Lucide React — Interface icons
- React Markdown — Response formatting
- Figma — Interface design and prototyping
- Pandora logo and interface — Original design on Canva and Figma

## Project Information

- School: SAIT
- Project: AI Widget — Phase 2
- Group: 5