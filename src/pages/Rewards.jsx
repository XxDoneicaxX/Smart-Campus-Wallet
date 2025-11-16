import DashboardHeader from "../components/DashboardHeader";
import XpProgress from "../components/XpProgress";

export default function Rewards() {
  const level = Number(localStorage.getItem("walletLevel")) || 1;
  const xp = Number(localStorage.getItem("walletXP")) || 0;
  const nextLevelXp = level * 100;

  const perks = [
    { id: 1, title: "Free Meal Voucher", desc: "Unlocks at Level 4" },
    { id: 2, title: "Priority Event Tickets", desc: "Unlocks at Level 5" },
    { id: 3, title: "Discount at Campus Café", desc: "Unlocked!" },
  ];

  const earnXp = [
    { id: 1, task: "Attend 1 Campus Event", xp: 20 },
    { id: 2, task: "Use Wallet 3 Times", xp: 10 },
    { id: 3, task: "Hit Daily Spending Goal", xp: 15 },
  ];

  const rewards = [
    { id: 1, title: "Free Starbucks Drink", xp: 50, img: "/assets/rewards/Starbucks.png" },
    { id: 2, title: "Event Ticket", xp: 120, img: "/assets/rewards/eventd.png" },
    { id: 3, title: "Café Discount", xp: 80, img: "/assets/rewards/food.png" },
    { id: 4, title: "Free Printing", xp: 40, img: "/assets/rewards/printing.png" }
  ];

  return (
    <div className="px-2 pb-20">
      <DashboardHeader title="Rewards" />

      <XpProgress level={level} currentXp={xp} nextLevelXp={nextLevelXp} />

      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 shadow-lg mt-6">
        <h2 className="text-lg font-semibold mb-3">Perks</h2>
        <div className="flex flex-col gap-4">
          {perks.map((p) => (
            <div key={p.id} className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-3">
              <p className="font-medium">{p.title}</p>
              <p className="text-xs text-neutral-400">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 shadow-lg mt-6 mb-20">
        <h2 className="text-lg font-semibold mb-3">Redeem</h2>
        <div className="grid grid-cols-2 gap-4 mt-4">
          {rewards.map((r) => (
            <div key={r.id} className="bg-neutral-800/60 rounded-xl p-3 border border-neutral-700">
              <img src={r.img} className="w-full h-24 object-cover rounded-lg" />
              <h3 className="mt-2 font-semibold text-sm">{r.title}</h3>
              <p className="text-xs text-neutral-400">Requires {r.xp} XP</p>
              <button className="mt-2 w-full bg-amber-500 text-black text-sm py-1 rounded-lg">
                Redeem
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 shadow-lg mt-6">
        <h2 className="text-lg font-semibold mb-3">Earn XP</h2>
        <div className="flex flex-col gap-3">
          {earnXp.map((t) => (
            <div
              key={t.id}
              className="flex justify-between bg-neutral-800/40 border border-neutral-700 rounded-lg p-3"
            >
              <span>{t.task}</span>
              <span className="text-yellow-300 font-semibold">+{t.xp} XP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
