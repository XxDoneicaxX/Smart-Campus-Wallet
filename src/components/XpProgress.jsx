export default function XpProgress({ level, currentXp, nextLevelXp }) {
  const percent = Math.min(100, (currentXp / nextLevelXp) * 100);

  return (
    <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 mt-4 shadow-lg">
      <div className="flex justify-between items-center mb-2">
        <p className="text-lg font-semibold">XP Progress</p>
        <p className="text-sm text-neutral-400">
          Level {level}
        </p>
      </div>

      <div className="w-full h-3 bg-neutral-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-amber-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="text-xs text-neutral-400 mt-2">
        {currentXp} / {nextLevelXp} XP
      </p>
    </div>
  );
}

