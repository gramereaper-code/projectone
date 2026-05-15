import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Bell, CalendarDays, LayoutDashboard, LogOut, Moon, ShieldCheck, Sun, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/announcements", label: "Announcements", icon: Bell },
  { to: "/timetable", label: "Timetable", icon: CalendarDays },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/admin", label: "Admin", icon: ShieldCheck, adminOnly: true },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem("dowerglen_theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("dowerglen_theme", dark ? "dark" : "light");
  }, [dark]);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const visibleNav = navItems.filter((item) => !item.adminOnly || user?.role === "admin");

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#0a1f3d] dark:bg-[#051326] dark:text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-red-900/35 bg-[#0a1f3d] px-5 py-6 text-white shadow-2xl shadow-slate-950/10 lg:block">
        <div className="flex items-center gap-3">
          <img src="/dowerglen-crest.png" alt="Dowerglen crest" className="h-12 w-12 rounded-full bg-white p-1" />
          <div>
            <p className="font-semibold">Dowerglen</p>
            <p className="text-xs uppercase tracking-[0.22em] text-red-200">Student Portal</p>
          </div>
        </div>
        <nav className="mt-8 space-y-1">
          {visibleNav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#b91c1c] text-white shadow-lg shadow-red-950/20"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-red-900/20 bg-white/95 px-4 py-3 backdrop-blur dark:border-red-900/35 dark:bg-[#0a1f3d]/95 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-300">Welcome back</p>
              <h1 className="text-xl font-semibold text-[#0a1f3d] dark:text-white">{user?.name}</h1>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <div className="flex gap-1 lg:hidden">
                {visibleNav.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === "/"}
                    title={label}
                    className={({ isActive }) =>
                      `grid h-10 w-10 shrink-0 place-items-center rounded-lg ${
                        isActive
                          ? "bg-[#b91c1c] text-white"
                          : "bg-slate-100 text-[#0a1f3d] dark:bg-white/10 dark:text-slate-200"
                      }`
                    }
                  >
                    <Icon size={18} />
                  </NavLink>
                ))}
              </div>
              <button
                type="button"
                title="Toggle theme"
                onClick={() => setDark((current) => !current)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-[#0a1f3d] dark:bg-white/10 dark:text-slate-200"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#b91c1c] px-3 text-sm font-medium text-white transition hover:bg-[#dc2626]"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
