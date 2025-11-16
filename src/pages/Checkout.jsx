import { useLocation, useNavigate, useParams } from "react-router-dom";
import DashboardHeader from "../components/DashboardHeader";

const CATEGORY_LABELS = {
  cafe: "Cafeteria",
  events: "Events",
  bookstore: "Bookstore",
  clubs: "Clubs",
  transport: "Transport",
  printing: "Printing",
};

export default function Checkout() {
  const { category } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const fallbackAmount = 9.5;
  const amount = location.state?.amount ?? fallbackAmount;
  const label = location.state?.label || CATEGORY_LABELS[category] || "Vendor";

  const currentBalance =
    Number(localStorage.getItem("walletBalance")) || 82.35;
  const newBalance = Math.max(0, currentBalance - amount);

  const handlePay = () => {
    localStorage.setItem("walletBalance", newBalance);
    localStorage.setItem("lastPaymentAmount", amount.toString());
    localStorage.setItem("lastPaymentCategory", label);

    const existing = JSON.parse(localStorage.getItem("transactions") || "[]");
    const tx = {
      id: Date.now(),
      label: `${label} payment`,
      amount: -amount,
      category: label,
      time: new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      }),
    };
    const updated = [tx, ...existing];
    localStorage.setItem("transactions", JSON.stringify(updated));

    const XP_MAP = {
  Cafeteria: 5,
  Events: 15,
  Bookstore: 8,
  Clubs: 3,
  Transport: 2,
  Printing: 1
};

const currentXP = Number(localStorage.getItem("walletXP")) || 0;
const categoryXP = XP_MAP[label] || 2;
const spendingXP = Math.floor(amount); // +1 XP per $1 spent
const earnedXP = categoryXP + spendingXP;
const newXP = currentXP + earnedXP;

localStorage.setItem("walletXP", newXP);

let level = Number(localStorage.getItem("walletLevel")) || 1;
if (newXP >= level * 100) {
  level++;
  localStorage.setItem("walletLevel", level);
}
    navigate("/payment-success");
  };

  return (
    <div className="px-2 pb-20 flex flex-col items-center">
      <DashboardHeader title="Checkout" />

      <div className="mt-8 bg-neutral-900/70 border border-neutral-800 rounded-2xl p-6 shadow-xl w-full max-w-md">
        <p className="text-sm text-neutral-400 mb-1">Paying</p>
        <h2 className="text-xl font-semibold mb-4">{label}</h2>

        <div className="flex justify-between items-center mb-4">
          <span className="text-neutral-400 text-sm">Total</span>
          <span className="text-3xl font-bold text-amber-300">
            ${amount.toFixed(2)}
          </span>
        </div>

        <div className="mt-4 p-3 bg-neutral-800/70 rounded-xl flex justify-between items-center">
          <div>
            <p className="text-xs text-neutral-400">Wallet Balance After</p>
            <p className="text-lg font-semibold text-neutral-100">
              ${newBalance.toFixed(2)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-neutral-400">Current Balance</p>
            <p className="text-sm text-neutral-300">
              ${currentBalance.toFixed(2)}
            </p>
          </div>
        </div>

        <button
          onClick={handlePay}
          className="mt-6 w-full bg-amber-500 text-black font-semibold py-2 rounded-xl hover:bg-amber-400 transition"
        >
          Pay now
        </button>
      </div>
    </div>
  );
}
