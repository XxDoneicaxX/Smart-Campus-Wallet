import { FiCheckCircle } from "react-icons/fi";
import DashboardHeader from "../components/DashboardHeader";

export default function TopUpSuccess() {
  return (
    <div className="px-2 pb-20 flex flex-col items-center">
      <DashboardHeader title="Success" />

      <div className="flex flex-col items-center mt-10 bg-neutral-900/60 
                      p-8 rounded-2xl border border-neutral-800 shadow-xl w-full max-w-sm">

        <FiCheckCircle className="text-emerald-400" size={80} />

        <h2 className="text-2xl font-semibold mt-5">Funds Added</h2>

        <p className="text-neutral-400 text-sm mt-1">Your wallet has been updated</p>

        <div className="text-4xl font-bold text-amber-300 mt-6">
          +${localStorage.getItem("lastTopUp") || "0"}
        </div>
      </div>

      <button
        className="mt-10 bg-amber-500 text-black font-semibold px-6 py-2 
                   rounded-xl hover:bg-amber-400 transition"
        onClick={() => window.location.href = "/"}
      >
        Back to Wallet
      </button>
    </div>
  );
}
