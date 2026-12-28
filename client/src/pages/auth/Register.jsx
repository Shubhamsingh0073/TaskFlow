
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Zap, User, Mail, Lock, ArrowRight } from "lucide-react";

const API_URL = "http://localhost:8000/api/v1/users";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    username:""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axios.post(`${API_URL}/auth/register`, form, {
        withCredentials: true,
      });

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-5">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900/80 p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
            <Zap className="text-white" size={28} />
          </div>
          <h1 className="text-3xl font-bold text-white">Create account</h1>
          <p className="mt-2 text-slate-400">Start managing your work with TaskFlow</p>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Full Name</label>
            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 px-4">
              <User size={18} className="text-slate-400" />
              <input
                name="fullname"
                value={form.fullname}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full bg-transparent py-3 text-white outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-300">Username</label>
            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 px-4">
              <User size={18} className="text-slate-400" />
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Your username"
                required
                className="w-full bg-transparent py-3 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Email</label>
            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 px-4">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full bg-transparent py-3 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Password</label>
            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 px-4">
              <Lock size={18} className="text-slate-400" />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a password"
                minLength={6}
                required
                className="w-full bg-transparent py-3 text-white outline-none"
              />
            </div>
          </div>

          <button
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-blue-400 hover:text-blue-300">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
