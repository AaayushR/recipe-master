# Restaurant Chatbot with Gemini Flash 2.0

A Next.js restaurant application featuring an AI-powered chatbot using Google's Gemini Flash 2.0 model. The chatbot can answer questions about the restaurant's menu, hours, location, reservations, and more using comprehensive mock restaurant data.

## Features

- **AI-Powered Chatbot**: Uses Google Gemini Flash 2.0 for natural language conversations
- **Comprehensive Restaurant Data**: Detailed JSON data including menu items, hours, location, staff, events, and more
- **Interactive UI**: Clean, responsive design with real-time chat interface
- **Quick Actions**: Pre-defined questions for common inquiries
- **Menu Integration**: Displays popular menu items with dietary information
- **Restaurant Information**: Shows location, hours, and features at a glance

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Environment Variables

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Create a new API key
4. Create a `.env.local` file in the root directory
5. Add your API key:

```bash
GEMINI_API_KEY=your_api_key_here
```

### 3. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The chatbot will be ready to use immediately!

## Restaurant Data

The application includes comprehensive mock data for "Bella Vista Restaurant" including:

- **Menu Items**: Appetizers, pasta, pizza, main courses, desserts, and beverages
- **Restaurant Info**: Location, hours, contact information, features
- **Special Offers**: Happy hour, brunch specials, date night packages
- **Events**: Wine tastings, cooking classes, live music
- **Staff Information**: Head chef, manager, sommelier
- **Awards and Recognition**: Various restaurant awards

## Chatbot Capabilities

The AI assistant can help with:

- Menu recommendations and descriptions
- Pricing information
- Dietary restrictions (vegetarian, gluten-free, spicy options)
- Restaurant hours and location
- Reservation information
- Special offers and events
- General restaurant questions

## Example Questions to Try

- "What vegetarian options do you have?"
- "What are your hours on weekends?"
- "Do you take reservations?"
- "What's your most popular pasta dish?"
- "Do you have any gluten-free options?"
- "What events do you host?"
- "Where are you located?"

## Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **AI Model**: Google Gemini Flash 2.0
- **Data**: JSON mock data

## Project Structure

```
├── app/
│   ├── components/
│   │   └── RestaurantChatbot.tsx    # Main chatbot component
│   ├── globals.css                  # Global styles
│   ├── layout.tsx                   # App layout
│   └── page.tsx                     # Home page
├── data/
│   └── restaurant.json              # Restaurant mock data
└── README.md
```

## Customization

To customize for your own restaurant:

1. Edit `data/restaurant.json` with your restaurant's information
2. Update the restaurant name and branding in the components
3. Modify the styling to match your brand colors
4. Add your own menu items, hours, and contact information

## Notes

- The chatbot requires an active internet connection to communicate with Google's Gemini API
- API usage may incur costs based on Google's pricing model
- The mock data is comprehensive but can be extended with additional information as needed