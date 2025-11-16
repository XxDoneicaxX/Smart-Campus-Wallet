import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import DashboardHeader from "../components/DashboardHeader";

const CATEGORY_META = {
  cafe:       { label: "Cafeteria", amount: 9.5 },
  events:     { label: "Events",    amount: 15 },
  bookstore:  { label: "Bookstore", amount: 22.4 },
  clubs:      { label: "Clubs",     amount: 5 },
  transport:  { label: "Transport", amount: 3.25 },
  printing:   { label: "Printing",  amount: 1.5 },
};

export default function Pay() {
  const { category } = useParams();
  const navigate = useNavigate();

  const meta = CATEGORY_META[category] || {
    label: category ?? "Payment",
    amount: 10,
  };

  // 🔥 Automatically “detect” the QR code after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(`/checkout/${category}`, {
        state: { amount: meta.amount, label: meta.label },
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, [category, meta, navigate]);

  return (
    <div className="px-2 pb-20 flex flex-col items-center text-center">
      <DashboardHeader title="Scan to Pay" />

      {/* Fake camera / scan frame */}
      <div className="mt-8 bg-neutral-900 rounded-3xl p-3 shadow-xl w-full max-w-md animate-pulse">
        <div className="relative rounded-2xl border-2 border-neutral-700 h-72 flex items-center justify-center bg-neutral-950">
          {/* Scan frame */}
          <div className="absolute inset-6 border-2 border-amber-400/70 rounded-3xl" />
          <p className="text-neutral-400 text-sm z-10">
            Scanning…
          </p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mt-6">
        Scanning QR for {meta.label}
      </h2>

      <p className="text-neutral-400 text-sm mt-2">
        Hold steady… detecting payment code
      </p>
    </div>
  );
}
