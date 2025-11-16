import { FiBell } from "react-icons/fi";

export default function DashboardHeader({ title = "Smart Wallet" }) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  return (
    <header className="w-full flex items-center justify-between mb-8">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="text-sm text-neutral-400">{today}</p>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative text-neutral-400 hover:text-amber-300 transition">
          <FiBell size={22} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full" />
        </button>

        <div className="flex items-center gap-3">
          <p className="text-sm font-medium">Doneica Aaron</p>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-neutral-700">
            <img src= "/assets/rewards/cat.jpg" alt="avatar" />
          </div>
        </div>

      </div>
    </header>
  );
}

