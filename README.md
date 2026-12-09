
# Pandora — AI Personal Assistant

*Your everyday, made easier.*

## Overview

Pandora is a personal AI assistant widget that helps users with everyday tasks, such as planning their day, checking the weather, asking questions, and coming up with new ideas.

I wanted to create a widget that felt welcoming, personal, and easy to use without making the interface too overwhelming. This project also gave me the opportunity to combine what I have learned in UX design and web development.

## Features

- AI chatbot with follow-up conversations
- Real-time weather information
- Voice input on supported browsers
- Quick actions for everyday tasks
- Searchable conversation history
- Save and copy AI responses
- Personalized greetings
- Metric and Imperial measurement preferences
- Light and dark mode
- Responsive design for mobile, tablet, and desktop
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
- Vitest
- Figma
- Canva

## Design

I wanted Pandora to have a softer and more personal feel, so I used muted pink tones, rounded elements, and simple typography.

I started by designing the mobile layout in Figma and later adjusted it for tablet and desktop screens. I also created a custom logo to give Pandora its own identity.

Throughout development, I made small adjustments to the original design to improve readability, spacing, navigation, and the overall user experience.

The widget is divided into four main pages:

- **Home:** Start a conversation, access quick actions, and revisit recent chats.
- **History:** Search, reopen, and delete previous conversations.
- **Saved:** Keep helpful AI responses for later, copy them, or remove them.
- **Profile:** Personalize the widget and manage preferences.

## Accessibility

Accessibility was considered throughout the design and development process.

- Keyboard navigation
- Visible focus states
- Accessible labels
- Reduced-motion support
- Responsive layouts
- Light and dark mode
- Clear navigation and button labels

## How It Works

The frontend was built using React, while the backend uses Node.js and Express.

When a user sends a message, the frontend communicates with the backend, which connects to the Groq API to generate an AI response.

Weather requests are handled through the Open-Meteo API, allowing users to view current temperatures, weather conditions, humidity, and wind speed.

Conversations, saved responses, and user preferences are stored locally so users can return to them after refreshing the widget.

## How to Run

### Requirements

- Node.js
- npm
- A valid Groq API key
- Internet connection

### Backend

From the main project folder, run:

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

Open another terminal from the main project folder.

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

Both the frontend and backend need to be running for the AI chatbot to work.

## Testing

Testing was an important part of developing Pandora. The main areas for testing include the chatbot, weather information, navigation, saved responses, user preferences, and responsive layouts.

I also used Vitest to create automated tests for the weather feature.

All five automated weather tests passed, covering:

- Metric temperature and wind speed units
- Imperial temperature and wind speed units
- Weather information and condition formatting
- Invalid city searches
- Failed API requests

The following commands can be run from the client folder to check the code, run automated tests, and verify the production build:

```bash
npm run lint
npm run test
npm run build
```

## Development Challenges

### Frontend and Backend Integration

One of the first challenges was getting the frontend and backend to communicate properly. I had to troubleshoot connection errors, check API requests, and make sure both servers were running correctly.

This helped me better understand how the different parts of a full-stack application work together.

### Responsive Design

Since Pandora was originally designed for mobile devices, some adjustments were needed for larger screens.

I worked on the spacing, widget dimensions, and scrolling behaviour to keep the interface consistent across different screen sizes.

### User Preferences

Adding measurement preferences required more than simply changing the temperature from Celsius to Fahrenheit. I also needed to make sure the wind speed changed between kilometres per hour and miles per hour.

This helped me understand how user preferences can affect different parts of an application.

### Browser Compatibility

Voice input was another challenge because not all browsers support the Web Speech API.

I included a fallback for unsupported browsers so users could continue interacting with Pandora through text input.

## Current Limitations

- Voice input is not supported by every browser.
- AI responses require an internet connection and a valid API key.
- Conversations, saved responses, and preferences are stored locally.
- The weather feature currently displays current conditions rather than an extended forecast.
- Measurement preferences currently apply to new weather responses.
- Pandora does not currently support account creation or cloud synchronization.

## Maintenance

The project is separated into frontend and backend folders to make future updates easier.

### Project Structure

- `client/src/components` — Reusable interface components.
- `client/src/pages` — Individual widget pages.
- `client/src/assets` — Logos and visual assets.
- `client/src/App.jsx` — Main application logic and navigation.
- `client/src/App.css` — Widget styling and responsive layouts.
- `client/src/weather.js` — Weather API integration.
- `client/src/api.js` — Communication with the backend.
- `client/src/test` — Automated tests.
- `server/index.mjs` — Backend routes and AI integration.

When making future changes, the application should be tested to make sure existing features continue to work.

Dependencies and API documentation should also be reviewed regularly. Private API keys should remain in the `.env` file and should never be uploaded to the public GitHub repository.

## Future Improvements

- Add reminders and calendar features.
- Include a longer weather forecast.
- Add more personalization options.
- Improve voice input compatibility.
- Allow users to access their conversations across different devices.
- Expand automated testing to cover more features.
- Improve accessibility through additional usability testing.

## Reflection

Working on Pandora was a bit challenging at first, especially when setting up the frontend and backend. There were times when I ran into errors or changed something in the code that ended up affecting another part of the widget. It took a lot of trial and error, but I became more comfortable with troubleshooting as I went.

I also realized that designing something in Figma is quite different from actually building it. Some things that looked good in my original design needed to be adjusted once I started adding real functionality. I made several changes to the layout, spacing, and navigation to make the overall experience more consistent.

My favourite part was seeing Pandora slowly come together, especially when the chatbot started responding and the weather feature worked. Adding smaller details, such as personalized greetings, saved responses, and dark mode, made the widget feel more complete and personal.

Testing also helped me understand the importance of checking how different features work together. Even a small change to the settings could affect another part of the widget, which made me more aware of how I organized and updated my code.

If I were to do this project again, I would spend more time organizing my code from the beginning and testing each feature before moving on to the next. I would also like to explore more ways to personalize Pandora and make it more useful for everyday tasks.

Overall, this project helped me gain more confidence in web development while applying what I have learned in UX. It was a good opportunity to combine both areas and see how design decisions can affect the functionality and usability of an actual product.

## Credits

- Groq — AI responses
- Open-Meteo — Weather data
- Lucide React — Interface icons
- React Markdown — Response formatting
- Web Speech API — Voice input
- Vitest — Automated testing
- Figma — Interface design and prototyping
- Canva — Visual design and logo creation
- Pandora logo and interface — Original design

## Project Information

- School: Southern Alberta Institute of Technology (SAIT)
- Project: AI Widget — Phase 2
- Group: 5
