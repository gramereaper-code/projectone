import { useEffect, useState } from "react";
import { Bell, CalendarDays, ShieldCheck } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";
import StatCard from "../components/StatCard.jsx";
import AnnouncementList from "../components/AnnouncementList.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    Promise.all([api.get("/announcements"), api.get("/timetable")]).then(([announcementResponse, timetableResponse]) => {
      setAnnouncements(announcementResponse.data);
      setTimetable(timetableResponse.data);
    });
  }, []);

  const today = new Date().toLocaleDateString("en-ZA", { weekday: "long" });
  const todayTimetable = timetable.find((item) => item.day === today) || timetable[0];

  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-[linear-gradient(135deg,#051326,#0a1f3d_55%,#b91c1c)] p-6 text-white shadow-soft sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-200">{user?.grade}</p>
        <h2 className="mt-3 text-3xl font-semibold">Your school day, neatly organised.</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-300">
          Check current notices, upcoming periods, and your profile details from a responsive dashboard.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard icon={Bell} label="Announcements" value={announcements.length} tone="green" />
        <StatCard icon={CalendarDays} label="Timetable days" value={timetable.length} tone="blue" />
        <StatCard icon={ShieldCheck} label="Account role" value={user?.role || "student"} tone="amber" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[#0a1f3d] dark:text-white">Latest announcements</h2>
          </div>
          <AnnouncementList announcements={announcements.slice(0, 3)} />
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-red-900/30 dark:bg-[#0a1f3d]">
          <h2 className="text-xl font-semibold text-[#0a1f3d] dark:text-white">{todayTimetable?.day || "Timetable"}</h2>
          <div className="mt-4 space-y-3">
            {todayTimetable?.periods?.map((period) => (
              <div key={`${period.time}-${period.subject}`} className="rounded-lg bg-slate-100 p-3 dark:bg-slate-800">
                <p className="text-sm font-medium text-[#b91c1c] dark:text-red-200">{period.time}</p>
                <p className="mt-1 font-semibold text-[#0a1f3d] dark:text-white">{period.subject}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {period.room} · {period.teacher}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
