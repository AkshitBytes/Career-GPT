import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function listModels() {
  const pager = await ai.models.list();

  // THIS is the correct array
  const models = pager.pageInternal;

  for (const model of models) {
    console.log(model.name);
  }
}

listModels();
