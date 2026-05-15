import { Mail, Shield, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { user } = useAuth();

  const details = [
    { label: "Full name", value: user?.name, icon: UserRound },
    { label: "Email address", value: user?.email, icon: Mail },
    { label: "Grade", value: user?.grade, icon: Shield },
    { label: "Role", value: user?.role, icon: Shield },
  ];

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Profile</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Your saved portal account information.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {details.map(({ label, value, icon: Icon }) => (
          <article key={label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-red-900/30 dark:bg-[#0a1f3d]">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-red-100 text-[#b91c1c] dark:bg-red-500/15 dark:text-red-200">
                <Icon size={18} />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
                <p className="font-semibold text-[#0a1f3d] dark:text-white">{value}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
