import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import DashboardHeader from "../components/DashboardHeader";
import { GoogleGenerativeAI } from "@google/generative-ai";

export default function Insights() {
  const [aiInsight, setAiInsight] = useState("Loading…");

  const now = new Date();
  const allTx = JSON.parse(localStorage.getItem("transactions") || "[]");

  const monthTx = allTx.filter((tx) => {
    if (!tx.id || typeof tx.amount !== "number") return false;
    const dt = new Date(tx.id);
    return (
      dt.getMonth() === now.getMonth() &&
      dt.getFullYear() === now.getFullYear() &&
      tx.amount < 0
    );
  });

  const weekBuckets = [0, 0, 0, 0];

  monthTx.forEach((tx) => {
    const day = new Date(tx.id).getDate();
    const index = day <= 7 ? 0 : day <= 14 ? 1 : day <= 21 ? 2 : 3;
    weekBuckets[index] += -tx.amount;
  });

  const weeklySpending = [
    { week: "Week 1", amount: weekBuckets[0] },
    { week: "Week 2", amount: weekBuckets[1] },
    { week: "Week 3", amount: weekBuckets[2] },
    { week: "Week 4", amount: weekBuckets[3] },
  ];

  const categoryMap = {};

  monthTx.forEach((tx) => {
    const cat = tx.category || "Other";
    categoryMap[cat] = (categoryMap[cat] || 0) + -tx.amount;
  });

  const categoryData = Object.entries(categoryMap).map(([name, value]) => ({
    name,
    value,
  }));

  const hasData = monthTx.length > 0;

  const displayWeekly = hasData
    ? weeklySpending
    : [
        { week: "Week 1", amount: 20 },
        { week: "Week 2", amount: 40 },
        { week: "Week 3", amount: 15 },
        { week: "Week 4", amount: 30 },
      ];

  const displayCategories =
    hasData && categoryData.length
      ? categoryData
      : [
          { name: "Cafeteria", value: 45 },
          { name: "Events", value: 25 },
          { name: "Bookstore", value: 15 },
          { name: "Transport", value: 10 },
        ];

  const totalSpent = displayWeekly.reduce((sum, w) => sum + w.amount, 0);

  const topCategory =
    displayCategories.length > 0
      ? displayCategories.reduce((max, c) =>
          c.value > max.value ? c : max
        )
      : null;

  const colors = ["#FBBF24", "#34D399", "#60A5FA", "#A78BFA", "#F472B6"];

  useEffect(() => {
  async function runAI() {
    try {
      const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

      const prompt = `
        You are a financial assistant helping a college student.
        Total spent: $${totalSpent.toFixed(2)}
        Top category: ${topCategory?.name || "None"}
        Weekly breakdown: ${JSON.stringify(displayWeekly)}
        Category spending: ${JSON.stringify(displayCategories)}
        
        Give a short 1–2 sentence insight.
      `;

      const result = await model.generateContent(prompt);
      const text = result.response.text();

      setAiInsight(text);
    } catch (error) {
      setAiInsight("AI unavailable right now — check back later!");
    }
  }

  runAI();
}, []);


  return (
    <div className="px-2 pb-24">
      <DashboardHeader title="Spending Insights" />

      {/* AI Insight Card */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 mt-5 shadow-lg">
        <h2 className="text-lg font-semibold mb-2">AI Insight</h2>
        <p className="text-neutral-300 text-sm">{aiInsight}</p>
      </div>

      {/* Monthly Spending */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 mt-5 shadow-lg">
        <h2 className="text-lg font-semibold mb-2">Monthly Spending</h2>

        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={displayWeekly}>
              <XAxis dataKey="week" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  background: "#1f1f1f",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="amount" fill="#FBBF24" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Pie */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 mt-5 shadow-lg">
        <h2 className="text-lg font-semibold mb-2">Spending by Category</h2>

        <div className="flex flex-col items-center">
          <div className="h-64 w-full">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={displayCategories}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={80}
                >
                  {displayCategories.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={colors[i % colors.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {displayCategories.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded"
                  style={{ backgroundColor: colors[i] }}
                />
                <p className="text-sm text-neutral-300">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
