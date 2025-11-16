import { useState } from "react";
import { FiX, FiPlusCircle, FiCreditCard } from "react-icons/fi";


export default function AddMoneyModal({ open, onClose, onAddFunds }) {
  const [amount, setAmount] = useState("");
    if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-end justify-center lg:items-center z-50">
      <div className="bg-neutral-900 w-full lg:w-[420px] rounded-t-2xl lg:rounded-2xl p-6 border border-neutral-800 shadow-xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Add Money</h2>
          <button onClick={onClose} className="text-neutral-400 hover:text-amber-400">
            <FiX size={22} />
          </button>
        </div>

        {/* Amount Input */}
        <div className="mb-5">
          <label className="text-sm text-neutral-400">Amount</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-100 outline-none focus:border-amber-400"
          />
        </div>

        {/* Payment Method Section */}
        <p className="text-sm text-neutral-400 mb-1">Payment Method</p>

        <div className="flex flex-col gap-3">

          {/* Default card */}
          <button className="flex items-center justify-between bg-neutral-800/60 p-3 border border-neutral-700 rounded-xl hover:border-amber-400 transition">
            <div className="flex items-center gap-3">
              <FiCreditCard className="text-amber-300 text-xl" />
              <div>
                <p className="text-neutral-200 text-sm">Visa •••• 4242</p>
                <p className="text-neutral-500 text-xs">Default card</p>
              </div>
            </div>
            <input type="radio" name="payment" defaultChecked />
          </button>

          {/* Add new card */}
          <button className="flex items-center justify-between bg-neutral-800/40 p-3 border border-neutral-700 rounded-xl hover:border-amber-400 transition">
            <div className="flex items-center gap-3">
              <FiPlusCircle className="text-neutral-300 text-xl" />
              <p className="text-neutral-300 text-sm">Add a new card</p>
            </div>
          </button>

        </div>

        {/* Confirm Button */}
        <button
            className="w-full bg-amber-500 text-black font-semibold py-2 rounded-xl"
            onClick={() => {
                onAddFunds(Number(amount));
                setAmount("");
            }}
            >
            Add Funds
        </button>
      </div>
    </div>
  );
}
