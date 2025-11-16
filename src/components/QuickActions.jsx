import { FiPlusCircle, FiCreditCard, FiStar } from "react-icons/fi";
import { NavLink } from "react-router-dom";

export default function QuickActions({ onAdd }) {
  const btn =
    "flex flex-col items-center gap-1 bg-neutral-900/60 border border-neutral-800 rounded-xl p-3 w-full hover:border-amber-400 transition";

  return (
    <div className="mt-6 grid grid-cols-3 gap-3">

      {/* Add Money */}
      <button className={btn} onClick={onAdd}>
        <FiPlusCircle className="text-amber-300 text-2xl" />
        <span className="text-xs text-neutral-300">Add</span>
      </button>

      {/* Pay */}
      <NavLink to="/categories" className={btn}>
        <FiCreditCard className="text-neutral-300 text-2xl" />
        <span className="text-xs text-neutral-300">Pay</span>
      </NavLink>

      {/* Rewards */}
      <NavLink to="/rewards" className={btn}>
        <FiStar className="text-yellow-300 text-2xl" />
        <span className="text-xs text-neutral-300">Rewards</span>
      </NavLink>

    </div>
  );
}
