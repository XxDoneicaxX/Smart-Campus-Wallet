import ProgressStat from "./ProgressStat";

export default function ProfileCard() {
  return (
    <div className="w-full max-w-lg bg-[#1a1a1c]/90 p-6 rounded-3xl border border-[#3b362d] shadow-[0_0_30px_rgba(0,0,0,0.6)] backdrop-blur-md flex gap-6">
      
      {/* Avatar */}
      <div className="flex flex-col items-center">
        <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-[#d6b170] shadow-[0_0_15px_rgba(214,177,112,0.5)]">
          <img
            src= "/assets/rewards/cat.jpg"
            className="w-full h-full object-cover"
            alt="avatar"
          />
        </div>

        {/* Golden ribbon name plaque */}
        <div className="mt-4 px-5 py-1 bg-gradient-to-b from-[#c9a25d] to-[#8e6a30]
                        rounded-lg text-center shadow-[0_4px_0_#5b441f] border border-[#e3c58a]">
          <p className="uppercase text-sm font-semibold tracking-wide text-[#2d1e07]">
            Doneica
          </p>
        </div>
      </div>

      {/* Text + Stats */}
      <div className="flex-1 flex flex-col justify-center">
        <div>
          <h2 className="text-xl font-semibold text-[#e8e5d8]">Doneica Aaron</h2>
          <p className="text-xs text-[#b4b1a6] mt-1">Level 3 • Wallet Adventurer</p>
        </div>

        <div className="mt-4 space-y-3">
          <ProgressStat label="Monthly Budget Used" value={65} color="amber" />
          <ProgressStat label="Dining XP" value={40} color="emerald" />
          <ProgressStat label="Rewards Progress" value={80} color="yellow" />
        </div>

        <p className="mt-4 text-xs text-[#bab7ad] leading-relaxed">
          A dedicated student navigating campus quests while mastering smart budgeting.
          Known for resilience, strategic spending, and gaining XP through daily tasks.
        </p>
      </div>
    </div>
  );
}
