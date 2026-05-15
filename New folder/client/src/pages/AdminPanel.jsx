import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Plus, Trash2, UserPlus, UsersRound } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";

const emptyForm = { title: "", body: "", category: "General", priority: "Normal" };
const emptyStudentForm = { name: "", email: "", grade: "Grade 8", password: "" };
const grades = ["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"];

export default function AdminPanel() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [studentForm, setStudentForm] = useState(emptyStudentForm);
  const [error, setError] = useState("");
  const [studentError, setStudentError] = useState("");
  const [studentSuccess, setStudentSuccess] = useState("");

  useEffect(() => {
    Promise.all([api.get("/announcements"), api.get("/auth/students")]).then(([announcementResponse, studentResponse]) => {
      setAnnouncements(announcementResponse.data);
      setStudents(studentResponse.data);
    });
  }, []);

  if (user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  async function createAnnouncement(event) {
    event.preventDefault();
    setError("");

    try {
      const { data } = await api.post("/announcements", form);
      setAnnouncements((current) => [data, ...current]);
      setForm(emptyForm);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not save announcement");
    }
  }

  async function deleteAnnouncement(id) {
    await api.delete(`/announcements/${id}`);
    setAnnouncements((current) => current.filter((announcement) => announcement.id !== id));
  }

  async function createStudent(event) {
    event.preventDefault();
    setStudentError("");
    setStudentSuccess("");

    try {
      const { data } = await api.post("/auth/students", studentForm);
      setStudents((current) => [...current, data.user].sort((a, b) => a.name.localeCompare(b.name)));
      setStudentSuccess(`Created profile for ${data.user.name}`);
      setStudentForm(emptyStudentForm);
    } catch (apiError) {
      setStudentError(apiError.response?.data?.message || "Could not create student profile");
    }
  }

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-[#0a1f3d] dark:text-white">Admin panel</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Manage student notices and create portal profiles.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <div>
          <h3 className="font-semibold text-[#0a1f3d] dark:text-white">New student profile</h3>
          <form onSubmit={createStudent} className="mt-3 space-y-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-red-900/30 dark:bg-[#0a1f3d]">
            <AdminField label="Full name" value={studentForm.name} onChange={(name) => setStudentForm({ ...studentForm, name })} />
            <AdminField label="Email" type="email" value={studentForm.email} onChange={(email) => setStudentForm({ ...studentForm, email })} />
            <AdminField label="Grade" value={studentForm.grade} onChange={(grade) => setStudentForm({ ...studentForm, grade })} options={grades} />
            <AdminField
              label="Temporary password"
              type="password"
              value={studentForm.password}
              onChange={(password) => setStudentForm({ ...studentForm, password })}
            />
            {studentError && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-200">{studentError}</p>}
            {studentSuccess && <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-[#0a1f3d] dark:bg-white/10 dark:text-white">{studentSuccess}</p>}
            <button className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#b91c1c] font-semibold text-white transition hover:bg-[#dc2626]">
              <UserPlus size={18} />
              Create student
            </button>
          </form>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-red-900/30 dark:bg-[#0a1f3d]">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-semibold text-[#0a1f3d] dark:text-white">Student profiles</h3>
            <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-1.5 text-sm font-semibold text-[#b91c1c] dark:bg-red-500/10 dark:text-red-200">
              <UsersRound size={16} />
              {students.length}
            </div>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {students.map((student) => (
              <article key={student.id} className="rounded-lg bg-[#f4f7fb] p-4 dark:bg-[#051326]">
                <p className="font-semibold text-[#0a1f3d] dark:text-white">{student.name}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{student.email}</p>
                <p className="mt-3 inline-flex rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-[#b91c1c] dark:bg-white/10 dark:text-red-200">
                  {student.grade}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <div>
          <h3 className="font-semibold text-[#0a1f3d] dark:text-white">New announcement</h3>
          <form onSubmit={createAnnouncement} className="mt-3 space-y-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-red-900/30 dark:bg-[#0a1f3d]">
            <AdminField label="Title" value={form.title} onChange={(title) => setForm({ ...form, title })} />
            <AdminField label="Body" value={form.body} onChange={(body) => setForm({ ...form, body })} textarea />
            <div className="grid gap-3 sm:grid-cols-2">
              <AdminField label="Category" value={form.category} onChange={(category) => setForm({ ...form, category })} />
              <AdminField label="Priority" value={form.priority} onChange={(priority) => setForm({ ...form, priority })} />
            </div>
            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-200">{error}</p>}
            <button className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#b91c1c] font-semibold text-white transition hover:bg-[#dc2626]">
              <Plus size={18} />
              Add announcement
            </button>
          </form>
        </div>

        <div className="space-y-3">
          {announcements.map((announcement) => (
            <article key={announcement.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-red-900/30 dark:bg-[#0a1f3d]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-[#0a1f3d] dark:text-white">{announcement.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{announcement.body}</p>
                </div>
                <button
                  type="button"
                  title="Delete announcement"
                  onClick={() => deleteAnnouncement(announcement.id)}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100 dark:bg-red-500/10 dark:text-red-200 dark:hover:bg-red-500/20"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdminField({ label, value, onChange, textarea = false, type = "text", options }) {
  const className =
    "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[#0a1f3d] outline-none ring-[#b91c1c] transition focus:ring-2 dark:border-white/15 dark:bg-[#051326] dark:text-white";

  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      {options ? (
        <select className={`${className} h-11`} value={value} onChange={(event) => onChange(event.target.value)} required>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : textarea ? (
        <textarea className={className} rows="5" value={value} onChange={(event) => onChange(event.target.value)} required />
      ) : (
        <input type={type} className={`${className} h-11`} value={value} onChange={(event) => onChange(event.target.value)} required />
      )}
    </label>
  );
}
