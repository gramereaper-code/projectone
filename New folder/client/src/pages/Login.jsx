import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(form);
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Sign in" subtitle="Access your dashboard, timetable, and school updates.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} />
        <Field
          label="Password"
          type="password"
          value={form.password}
          onChange={(password) => setForm({ ...form, password })}
        />
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">{error}</p>}
        <button className="h-11 w-full rounded-lg bg-[#b91c1c] font-semibold text-white transition hover:bg-[#dc2626]" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
        New student?{" "}
        <Link className="font-semibold text-[#b91c1c] dark:text-red-200" to="/register">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}

export function AuthShell({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen bg-[#f4f7fb] px-4 py-8 text-[#0a1f3d] dark:bg-[#051326] dark:text-slate-100 lg:grid-cols-[1fr_520px] lg:p-0">
      <section className="hidden bg-[linear-gradient(135deg,rgba(5,19,38,0.95),rgba(10,31,61,0.86)_55%,rgba(185,28,28,0.58)),url('/dowerglen-school.jpg')] bg-cover bg-center p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3">
          <img src="/dowerglen-crest.png" alt="Dowerglen crest" className="h-14 w-14 rounded-full bg-white p-1" />
          <div>
            <p className="text-xl font-semibold">Dowerglen</p>
            <p className="text-sm text-white/75">Student Portal</p>
          </div>
        </div>
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-red-200">Knowledge Enlightens</p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight">A focused digital home for every learner.</h1>
          <p className="mt-5 text-lg leading-8 text-white/78">
            View notices, keep track of your timetable, and stay connected with the school day from any device.
          </p>
        </div>
      </section>
      <section className="grid place-items-center">
        <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-soft dark:border-red-900/30 dark:bg-[#0a1f3d] sm:p-8">
          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c] dark:text-red-200">Portal access</p>
            <h2 className="mt-2 text-3xl font-semibold text-[#0a1f3d] dark:text-white">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
    </div>
  );
}

export function Field({ label, value, onChange, type = "text", options }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      {options ? (
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[#0a1f3d] outline-none ring-[#b91c1c] transition focus:ring-2 dark:border-white/15 dark:bg-[#051326] dark:text-white"
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[#0a1f3d] outline-none ring-[#b91c1c] transition focus:ring-2 dark:border-white/15 dark:bg-[#051326] dark:text-white"
          required
        />
      )}
    </label>
  );
}
