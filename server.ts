import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
} catch (err) {
  console.warn("Gemini client initialization notice:", err);
}

// Health check API
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Cross Chic Transformation API", timestamp: new Date().toISOString() });
});

// Discreet Private AI Transformation Concierge Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, userMessage } = req.body;
    if (!userMessage || typeof userMessage !== "string") {
      res.status(400).json({ error: "Message content is required" });
      return;
    }

    if (!ai) {
      if (process.env.GEMINI_API_KEY) {
        ai = new GoogleGenAI({
          apiKey: process.env.GEMINI_API_KEY,
          httpOptions: {
            headers: { "User-Agent": "aistudio-build" },
          },
        });
      } else {
        res.json({
          response: "Welcome to Cross Chic Transformation's Private Concierge. I am your confidential styling & makeover advisor. How may I assist your transformation journey today?",
        });
        return;
      }
    }

    const systemInstruction = `
You are 'Aria', the Executive Private Stylist & Confidential Transformation Concierge for "Cross Chic Transformation", India's premiere ultra-luxury crossdressing makeover studio.

Your Role & Persona:
1. Warm, highly respectful, compassionate, elegant, empowering, and 100% confidential.
2. Expertise: High-fashion crossdressing makeover, body contouring, wig fitting & styling, luxury evening gowns, professional HD bridal/glamour makeup, heel walking, deportment & feminine elegance, Pan-India private hotel/home visits, discreet studio appointments in Delhi, Mumbai, Bengaluru, and major metro cities.
3. Tone: Refined luxury (inspired by Dior, Vogue, Gucci), empowering and non-judgmental. Always assure client 100% privacy and discretion.
4. Keep answers concise, clear, elegant, and helpful. Guide clients smoothly towards private consultations or booking options.
`;

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // Send the user prompt
    const response = await chat.sendMessage({ message: userMessage });

    res.json({
      response: response.text || "I am honored to assist you. Our private consultations are completely confidential and tailored exclusively to your vision.",
    });
  } catch (error: any) {
    console.error("Error in AI Concierge API:", error);
    res.status(500).json({
      error: "Unable to process message at this time.",
      fallback: "Thank you for reaching out to Cross Chic Transformation. Your inquiry is completely confidential. Feel free to connect directly via our discreet WhatsApp line or private booking portal.",
    });
  }
});

// Discreet Booking & Confidential Inquiry API
app.post("/api/booking", (req, res) => {
  try {
    const { name, aliasName, contactMethod, preferredLocation, serviceType, date, isAnonymous, notes } = req.body;

    if (!serviceType) {
      res.status(400).json({ error: "Service selection is required" });
      return;
    }

    // Generate secure anonymous private tracking ID
    const randomHex = Math.floor(1000 + Math.random() * 9000);
    const privateId = `CCT-${randomHex}-PVT`;

    // Simulated encrypted receipt
    res.json({
      success: true,
      privateId,
      message: "Your confidential inquiry has been logged securely.",
      discreetNotice: "No sensitive names will appear on statements or emails. All communications remain encrypted.",
      details: {
        alias: aliasName || (isAnonymous ? "Anonymous Guest" : name || "Valued Client"),
        location: preferredLocation || "Private Studio Consultation",
        service: serviceType,
        date: date || "Flexible Schedule",
        timestamp: new Date().toISOString(),
      }
    });
  } catch (err) {
    res.status(500).json({ error: "Booking request failed. Please try again or reach out on WhatsApp." });
  }
});

// Vite middleware for dev or Static serve for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Cross Chic Transformation] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
