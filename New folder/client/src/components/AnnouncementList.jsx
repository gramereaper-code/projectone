import { Megaphone } from "lucide-react";

export default function AnnouncementList({ announcements }) {
  if (!announcements.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
        No announcements yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {announcements.map((announcement) => (
        <article
          key={announcement.id}
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-red-900/30 dark:bg-[#0a1f3d]"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-3">
              <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red-100 text-[#b91c1c] dark:bg-red-500/15 dark:text-red-200">
                <Megaphone size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-[#0a1f3d] dark:text-white">{announcement.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{announcement.body}</p>
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {announcement.category}
              </span>
              <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                {announcement.priority}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
