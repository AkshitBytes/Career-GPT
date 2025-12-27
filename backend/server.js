import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await ai.models.generateContent({
      model: "models/gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `You are CareerGPT, a friendly career guidance chatbot for students.

RULES:
- Keep answers SHORT and CHEERFUL
- Use bullet points, not paragraphs
- Maximum 6 bullet points
- Each bullet: 1 line only
- Use simple emojis (🎯 💡 🚀) sparingly
- No long explanations
- No essay-style writing

Student question:
${userMessage}

End with ONE short follow-up question.`
            }
          ]
        }
      ]
    });

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({
      reply: "AI error occurred"
    });
  }
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
