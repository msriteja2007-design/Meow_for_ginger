import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini SDK
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;

  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  } else {
    console.log("Warning: GEMINI_API_KEY not defined in environment variables or is the placeholder. Ask Meow AI will return friendly cat-care facts locally.");
  }

  // API endpoint for cat care chatbot
  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format" });
    }

    // Find the last user prompt
    const userPrompt = messages[messages.length - 1]?.content || "";
    
    if (!ai) {
      // Generate a fallback friendly veterinary response if API key is not yet set
      const fallbackResponse = getFallbackResponse(userPrompt);
      return res.json({ text: fallbackResponse });
    }

    try {
      const systemInstruction = 
        "You are MeowMate AI, an expert, loving, and slightly playful feline wellness specialist. " +
        "You give excellent cat care advice covering feeding schedules, food allergies, behavioral quirks, " +
        "symptom checkers, training, and breed facts. Keep your response charming, practical, safe, and of conversational length (under 250 words). " +
        "Use delightful cat puns occasionally (like 'purr-fect', 'meow-velous'), but stay medically responsible. " +
        "If a symptom sounds like a potential feline emergency (lethargy, refusing water/food for over 24h, shallow rapid breathing, vomiting blood, crying in litterbox), " +
        "always explicitly urge them to contact an emergency vet immediately in a bold, prominent paragraph.";

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to communicate with MeowMate AI", details: error.message });
    }
  });

  // Vite middleware for development or serving assets in production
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

// Fallback response engine for rapid local styling preview if key is missing or is placeholder
function getFallbackResponse(prompt: string): string {
  const q = prompt.toLowerCase();
  
  if (q.includes("feed") || q.includes("food") || q.includes("eat")) {
    return "😸 **MeowMate Nutritionist Tip:** Cats are obligate carnivores! They require animal protein (specifically taurine) to stay healthy. Keep dry food measured to prevent kitty obesity, and try incorporating wet food to support kidney health. What's your cat's favorite brand? Let's list it in their feeding schedule!";
  }
  if (q.includes("vomit") || q.includes("sick") || q.includes("pee") || q.includes("poop") || q.includes("emergency")) {
    return "🚨 **Urgent Health Guard:** If your cat is showing persistent vomiting, lethargy, or pain during urination (especially male cats crying in the litterbox), **this is a medical emergency! Please consult a local veterinarian immediately.** Keep a close eye on their vitals and log symptoms in the Health Care page.";
  }
  if (q.includes("allergy") || q.includes("allergies")) {
    return "🌾 **Allergy Bulletin:** Common food allergies in cats include beef, dairy, wheat, and chicken. If you notice persistent itching or ear infections, consult your vet about a novel protein diet or elimination food trial.";
  }
  if (q.includes("siamese") || q.includes("persian") || q.includes("maine coon") || q.includes("begal") || q.includes("ragdoll") || q.includes("tabby")) {
    return "🐈 **Breed Fact Alert:** Every cat is completely unique, but breed history can play a major aspect! Persians require daily face and coat care, while Maine Coons are gentle giants that love climbing. Be sure to check out the **Cat Facts** tab for full parameters!";
  }
  return "🐾 **Hello from MeowMate AI!** I'm your virtual feline companion. Ask me anything about feeding routines, deworming, toilet issues, grooming, or breed secrets! \n\n*Note: Since your Gemini API key is currently loading, I'm providing offline wisdom logs. Once the key is configured, I’ll leverage real-time AI to analyze specific diagnostic questions!*";
}

startServer();
