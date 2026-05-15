export default function StatCard({ icon: Icon, label, value, tone = "green" }) {
  const tones = {
    green: "bg-red-100 text-[#b91c1c] dark:bg-red-500/15 dark:text-red-200",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-200",
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-red-900/30 dark:bg-[#0a1f3d]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-[#0a1f3d] dark:text-white">{value}</p>
        </div>
        <div className={`grid h-11 w-11 place-items-center rounded-lg ${tones[tone]}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}
