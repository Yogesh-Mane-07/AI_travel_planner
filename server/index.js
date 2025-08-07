// server/index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// Endpoint to generate a list of intermediate places
app.post('/get-intermediates', async (req, res) => {
  const { source, destination } = req.body;
  
  if (!source || !destination) {
    return res.status(400).json({ error: 'Source and destination are required.' });
  }

  const prompt = `
  You are an expert on travel routes in India, especially in Maharashtra.
  A user is planning a trip from ${source} to ${destination}.
  
  Generate a list of 5 to 7 interesting and relevant places they could visit in between their journey. These places should be located on or near a common travel route.
  
  Please provide the response as a JSON array of strings, like this:
  ["Place 1", "Place 2", "Place 3", "Place 4", "Place 5"]
  
  Do not include any other text or explanation outside of the JSON array.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const jsonString = response.text().replace(/```json\n|\n```/g, ''); // Clean up the markdown
    const places = JSON.parse(jsonString);
    res.json({ places });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate intermediate places.' });
  }
});

// Endpoint to generate a travel plan
app.post('/generate-plan', async (req, res) => {
  const { source, destination, days, foodPreference, category, travelMode, date, inBetweenPlaces } = req.body;

  if (!source || !destination) {
    return res.status(400).json({ error: 'Source and destination are required.' });
  }

  const intermediateStops = inBetweenPlaces.length > 0 ? ` with planned stops at ${inBetweenPlaces.join(', ')}` : '';
  
  const prompt = `
  You are an expert travel planner for India, with a special focus on Maharashtra.
  A user wants to generate a travel plan. Here are their details:
  
  - Source: ${source}
  - Destination: ${destination}
  - Trip Duration: ${days} days
  - Food Preference: ${foodPreference}
  - Category: ${category}
  - Traveling by: ${travelMode}
  - Date of Travel: ${date || 'No specific date provided'}
  - Intermediate Stops: ${intermediateStops || 'None'}
  
  Generate a detailed travel plan in a professional, well-structured, and easy-to-read format. The itinerary should integrate the intermediate stops naturally into the journey.
  
  Your response MUST include the following sections and details:
  
  1.  **Overview:** A brief, engaging summary of the trip based on the provided details.
  2.  **Necessary Information:**
      * **Estimated Cost:** An estimated total cost for the trip for one person, considering the **${category}** category. Provide a breakdown for transport, stay, and food.
      * **Distance & Travel Time:** The approximate distance in kilometers and the travel time by **${travelMode}**. Mention if there are any specific route recommendations.
      * **Best Time to Visit:** The ideal season or months to visit, also considering the user's provided date if available.
      * **Safety:** A safety overview and any specific tips for travelers.
  3.  **Itinerary (${days} Days):**
      * Create a day-by-day plan for a **${days}-day** trip. The itinerary should be logical, considering travel time and integrating the intermediate stops.
      * For each day, suggest activities that align with the **${category}** type of trip.
  4.  **Local Exploration:** A list of other things they can explore near the destination.
  5.  **Accommodation & Food:**
      * **Hotel Availability:** Mention a few types of hotels or stays that fit the **${category}** category.
      * **What to Eat:** Mention 2-3 famous local dishes and where to find them, with a specific focus on **${foodPreference}** options.
  6.  **Tips & Recommendations:** Any final tips for a smooth trip based on all the provided information.
  
  Format the response using Markdown for clear headings and lists. The tone should be helpful and informative.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    res.json({ plan: text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate travel plan.' });
  }
});

// Endpoint for the AI chatbot
app.post('/chat', async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required.' });
  }
  const chat = model.startChat({
    history: [
      {
        role: "user",
        parts: [{ text: "You are a helpful and friendly AI travel assistant. Your primary focus is on providing travel information and suggestions for places in India, with a special emphasis on Maharashtra. Keep your responses concise and informative." }],
      },
      {
        role: "model",
        parts: [{ text: "Hello! I am your AI Travel Assistant for India. How can I help you today?" }],
      },
    ],
    generationConfig: {
      maxOutputTokens: 200,
    },
  });

  try {
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();
    res.json({ message: text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get a response from the chatbot.' });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});