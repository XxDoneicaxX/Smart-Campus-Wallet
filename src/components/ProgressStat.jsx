export default function ProgressStat({ label, value, color }) {
  const colors = {
    amber: "from-amber-400 to-amber-500",
    emerald: "from-emerald-400 to-emerald-500",
    yellow: "from-yellow-400 to-yellow-500",
  };

  return (
    <div>
      <div className="flex justify-between text-[11px] text-[#b3af9f] mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div className="w-full h-2 rounded-full bg-[#3d3a35] border border-[#6f6756] overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colors[color]}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
