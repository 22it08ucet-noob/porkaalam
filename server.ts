import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Menu Recommender using Gemini
  app.post("/api/gemini/recommend", async (req, res) => {
    try {
      const { preference, mood } = req.body;
      
      const prompt = `You are a world-class Tamil chef at 'Porkaalam: The Golden Era of Taste'. 
      A customer wants a recommendation.
      Preference: ${preference} (Veg/Non-Veg/Vegan)
      Mood/Occasion: ${mood}
      
      Suggest a royal 3-course Tamil meal (Appetizer, Main, Dessert) from the era of the Chola kings. 
      Provide elegant descriptions for each dish. 
      Keep the tone imperial, grand, and sophisticated.
      Return the response in JSON format with fields: appetizer (name, desc), main (name, desc), dessert (name, desc).`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      res.json(JSON.parse(response.text || "{}"));
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to get recommendation" });
    }
  });

  // API Route: Reservations (Mock storage for now)
  app.post("/api/reserve", (req, res) => {
    const { name, email, date, time, guests, notes } = req.body;
    console.log(`New Reservation: ${name}, ${guests} guests on ${date} at ${time}`);
    // In a real app, save to DB or send email
    res.json({ success: true, message: "Table successfully reserved at Porkaalam. Your royal seat awaits." });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
