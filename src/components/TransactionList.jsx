import { FiCoffee, FiShoppingBag, FiArrowDownCircle } from "react-icons/fi";

export default function TransactionList() {
  // Read transactions from localStorage
  const stored = JSON.parse(localStorage.getItem("transactions") || "[]");

  // Fallback demo data if no real transactions yet
  const fallback = [
    {
      id: 1,
      label: "Campus Café",
      amount: -9.5,
      category: "Cafeteria",
      time: "12:24 PM",
    },
    {
      id: 2,
      label: "Auto Top-up",
      amount: 30,
      category: "Top-up",
      time: "8:00 AM",
    },
  ];

  const items = stored.length > 0 ? stored : fallback;

  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold mb-3">Recent Transactions</h2>

      <div className="flex flex-col gap-3">
        {items.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between bg-neutral-900/60 border border-neutral-800 rounded-xl p-3"
          >
            <div className="flex items-center gap-3">
              <div className="text-amber-300 text-xl">
                {/* Simple icon logic */}
                {tx.amount < 0 ? <FiCoffee /> : <FiArrowDownCircle />}
              </div>

              <div>
                <p className="font-medium text-neutral-200">{tx.label}</p>
                <p className="text-xs text-neutral-500">
                  {tx.time || "Just now"}
                </p>
              </div>
            </div>

            <p
              className={`font-semibold ${
                tx.amount < 0 ? "text-rose-300" : "text-emerald-300"
              }`}
            >
              {tx.amount < 0 ? "-" : "+"}${Math.abs(tx.amount).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


