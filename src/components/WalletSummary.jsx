import { FiArrowUpRight, FiArrowDownRight } from "react-icons/fi";

export default function WalletSummary({ balance }) {
  const transactions = JSON.parse(localStorage.getItem("transactions") || "[]");

  const now = new Date();

  const monthTx = transactions.filter((tx) => {
    const dt = new Date(tx.id);
    return (
      dt.getMonth() === now.getMonth() &&
      dt.getFullYear() === now.getFullYear() &&
      tx.amount < 0
    );
  });

  const spentThisMonth = monthTx.reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

  const monthlyTopUp = Number(localStorage.getItem("lastTopUp")) || 0;

  const MONTHLY_BUDGET = 120; 
  const budgetUsedPercent = Math.min(
    ((spentThisMonth / MONTHLY_BUDGET) * 100).toFixed(0),
    100
  );

  return (
    <div className="mt-4 bg-neutral-900/70 border border-neutral-800 rounded-2xl p-5 shadow-xl">
      <p className="text-sm text-neutral-400">Wallet Balance</p>

      <h1 className="text-4xl font-bold text-amber-300 mt-1">
        ${balance.toFixed(2)}
      </h1>

      <div className="flex justify-between mt-4 text-sm">
        <div>
          <p className="text-neutral-400 flex items-center gap-1">
            <FiArrowUpRight className="text-green-400" />
            Monthly Top-up
          </p>
          <p className="text-green-300 font-medium">
            +${monthlyTopUp.toFixed(2)}
          </p>
        </div>

        <div className="text-right">
          <p className="text-neutral-400 flex items-center gap-1 justify-end">
            <FiArrowDownRight className="text-red-400" />
            Spent this month
          </p>
          <p className="text-red-300 font-medium">
            -${spentThisMonth.toFixed(2)}
          </p>
        </div>
      </div>

      <p className="text-neutral-400 text-sm mt-4">
        Monthly Budget Used: {budgetUsedPercent}%
      </p>

      <div className="w-full h-2 bg-neutral-800 rounded-full mt-1">
        <div
          className="h-full bg-amber-400 rounded-full"
          style={{ width: `${budgetUsedPercent}%` }}
        />
      </div>
    </div>
  );
}
