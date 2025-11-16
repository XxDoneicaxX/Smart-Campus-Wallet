import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiBarChart2 } from "react-icons/fi";

import DashboardHeader from "../components/DashboardHeader";
import WalletSummary from "../components/WalletSummary";
import TransactionList from "../components/TransactionList";
import QuickActions from "../components/QuickActions";
import AddMoneyModal from "../components/AddMoneyModal";
import AiCoach from "../components/AiCoach";

export default function Home() {
  const [showAddModal, setShowAddModal] = useState(false);

  const [balance, setBalance] = useState(
    Number(localStorage.getItem("walletBalance")) || 82.35
  );

  const transactions = JSON.parse(localStorage.getItem("transactions") || "[]");

  const now = new Date();
  let spentThisMonth = 0;
  const categoryTotals = {};

  transactions.forEach((tx) => {
    if (!tx.id || typeof tx.amount !== "number") return;
    const dt = new Date(tx.id);

    if (
      dt.getMonth() === now.getMonth() &&
      dt.getFullYear() === now.getFullYear() &&
      tx.amount < 0
    ) {
      spentThisMonth += -tx.amount;

      const cat = tx.category || "Other";
      categoryTotals[cat] = (categoryTotals[cat] || 0) + -tx.amount;
    }
  });

  const categories = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="px-2 pb-20">
      <DashboardHeader title="Smart Wallet" />

      <WalletSummary balance={balance} />

      <QuickActions onAdd={() => setShowAddModal(true)} />

      {/* --- AI COACH SECTION --- */}
      <AiCoach
        balance={balance}
        monthlySpent={spentThisMonth}
        categories={categories}
      />

      {/* --- INSIGHTS CARD --- */}
      <NavLink
        to="/insights"
        className="block bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 mt-6 shadow-lg"
      >
        <div className="flex items-center gap-4">
          <FiBarChart2 className="text-amber-300" size={28} />
          <div>
            <h3 className="text-lg font-semibold">Insights</h3>
            <p className="text-sm text-neutral-400">
              ${spentThisMonth.toFixed(2)} spent this month
            </p>
          </div>
        </div>
      </NavLink>

      <TransactionList />

      <AddMoneyModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddFunds={(amount) => {
          const newBalance = balance + amount;

          localStorage.setItem("walletBalance", newBalance);
          localStorage.setItem("lastTopUp", amount);

          setBalance(newBalance);
          setShowAddModal(false);

          window.location.href = "/success";
        }}
      />
    </div>
  );
}
