import { useEffect, useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

export default function AiCoach({ balance, monthlySpent, categories }) {
  const [tip, setTip] = useState("Analyzing your spending…");

  useEffect(() => {
    async function runAI() {
      try {
        const genAI = new GoogleGenerativeAI(
          import.meta.env.VITE_GEMINI_API_KEY
        );

        const model = genAI.getGenerativeModel({
          model: "gemini-2.5-flash",
        });

        const prompt = `
          You are an AI financial coach for a college student.
          Give a short, friendly 1–2 sentence personalized tip.

          Data:
          - Wallet balance: $${balance.toFixed(2)}
          - Spent this month: $${monthlySpent.toFixed(2)}
          - Category breakdown: ${JSON.stringify(categories)}

          Respond with ONLY the advice, no intro or labels.
        `;

        const result = await model.generateContent(prompt);
        const text = await result.response.text();

        setTip(text);
      } catch {
        setTip("AI tip unavailable — try again later!");
      }
    }

    runAI();
  }, []);

  return (
    <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-4 mt-4 shadow-lg">
      <h2 className="text-lg font-semibold mb-1">Smart Spend Coach</h2>
      <p className="text-neutral-300 text-sm">{tip}</p>
    </div>
  );
}
