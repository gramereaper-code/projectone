import { useEffect, useState } from "react";
import api from "../api/axios";
import AnnouncementList from "../components/AnnouncementList.jsx";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/announcements")
      .then(({ data }) => setAnnouncements(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Student announcements</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Important school updates and learner notices.</p>
      </div>
      {loading ? <p className="text-slate-500 dark:text-slate-400">Loading announcements...</p> : <AnnouncementList announcements={announcements} />}
    </section>
  );
}
