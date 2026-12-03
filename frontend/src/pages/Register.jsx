import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../api/api";
import Navbar from "../components/Navbar";
import StatusBanner from "../components/StatusBanner";
import { BrandMark } from "../components/Icons";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setStatus({ type: "error", message: "Complete all fields to create your account" });
      return;
    }

    setSubmitting(true);
    try {
      const regRes = await registerUser(form);
      if (regRes?.detail) {
        setStatus({ type: "error", message: regRes.detail });
        setSubmitting(false);
        return;
      }

      const res = await loginUser({
        email: form.email,
        password: form.password,
      });

      if (res?.detail) {
        setStatus({ type: "error", message: res.detail });
        setSubmitting(false);
        return;
      }

      localStorage.setItem("token", res.access_token);
      localStorage.setItem("user_id", res.user_id);
      localStorage.setItem("is_admin", JSON.stringify(Boolean(res.is_admin)));

      navigate("/dashboard");
    } catch (err) {
      const detail = err?.response?.data?.detail;
      setStatus({
        type: "error",
        message: detail || "Registration failed. Try a different email or check your connection.",
      });
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-6 sm:p-8 space-y-6 animate-studio-enter"
        >
          <div className="space-y-2">
            <BrandMark className="w-6 h-6" />
            <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#eef0f5]">
              Create your account
            </h1>
            <p className="text-sm text-[#a3a9b8]">
              Enroll in courses and save your progress across sessions
            </p>
          </div>

          <StatusBanner status={status} onDismiss={() => setStatus(null)} />

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="register-name" className="block text-sm font-medium text-[#a3a9b8]">
                Full name
              </label>
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder="Aarav Mehta"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25 transition-colors duration-150 ease-studio"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="register-email" className="block text-sm font-medium text-[#a3a9b8]">
                Email
              </label>
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25 transition-colors duration-150 ease-studio"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="register-password" className="block text-sm font-medium text-[#a3a9b8]">
                Password
              </label>
              <input
                id="register-password"
                type="password"
                autoComplete="new-password"
                placeholder="Create a password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25 transition-colors duration-150 ease-studio"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-10 rounded-lg bg-[#eef0f5] hover:bg-white disabled:opacity-60 text-[#0b0d14] text-sm font-medium transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98]"
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>

          <p className="text-center text-sm text-[#a3a9b8]">
            Already have an account?{" "}
            <Link to="/login" className="text-[#60a5fa] hover:text-[#93c5fd] font-medium">
              Sign in
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}

export default Register;
