import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Timetable() {
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    api.get("/timetable").then(({ data }) => setTimetable(data));
  }, []);

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Weekly timetable</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">A clear view of each day and period.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {timetable.map((day) => (
          <article key={day.day} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-red-900/30 dark:bg-[#0a1f3d]">
            <h3 className="text-lg font-semibold text-[#0a1f3d] dark:text-white">{day.day}</h3>
            <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
              {day.periods.map((period) => (
                <div key={`${day.day}-${period.time}-${period.subject}`} className="grid gap-2 py-3 sm:grid-cols-[120px_1fr]">
                  <p className="text-sm font-medium text-[#b91c1c] dark:text-red-200">{period.time}</p>
                  <div>
                    <p className="font-semibold text-[#0a1f3d] dark:text-white">{period.subject}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {period.room} · {period.teacher}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
