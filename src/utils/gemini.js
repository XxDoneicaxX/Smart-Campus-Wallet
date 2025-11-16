import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function getAiInsight(spendingData) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
      You are an AI financial assistant for a student smart wallet.
      Analyze the user's monthly spending:

      ${JSON.stringify(spendingData, null, 2)}

      Give a **SHORT**, friendly insight (1–2 sentences).
      Tone: helpful, simple, encouraging.
      Avoid big words. No disclaimers.
    `;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    return "AI insight unavailable right now.";
  }
}
