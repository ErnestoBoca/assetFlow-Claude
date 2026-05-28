import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ShieldCheck, Lock } from "lucide-react";
import ubaLogo from "@/assets/uba-logo.svg";

export const Route = createFileRoute("/")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate({ to: "/dashboard" });
  };

  return (
    <main className="min-h-screen w-full bg-white flex items-center justify-center px-4 py-10 font-[Inter,system-ui,sans-serif] text-slate-900">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <img src={ubaLogo} alt="UBA" className="h-14 w-auto" />
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-8">
          <h1 className="text-2xl font-bold text-slate-900 text-center">
            Corporate Internet Banking
          </h1>
          <p className="text-sm text-slate-500 text-center mt-1.5 mb-7">
            Sign in to manage your business account
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Corporate ID
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your corporate ID"
                className="w-full bg-[#F8F9FA] border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/10 focus:bg-white transition"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-medium text-slate-600">Password</label>
                <button type="button" className="text-xs text-[#C8102E] font-medium hover:underline">
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-[#F8F9FA] border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/10 focus:bg-white transition"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#C8102E] hover:bg-[#a80d27] transition py-3 text-white font-semibold text-sm shadow-sm flex items-center justify-center gap-2"
            >
              <Lock className="h-4 w-4" />
              Secure Log In
            </button>

            <p className="text-center text-sm text-slate-500 pt-2">
              New to UBA Corporate?{" "}
              <Link to="/" className="text-[#C8102E] font-medium hover:underline">
                Activate Account
              </Link>
            </p>
          </form>
        </div>

        <div className="flex items-center justify-center gap-2 mt-6 text-xs text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          256-bit SSL encrypted · United Bank for Africa
        </div>
      </div>
    </main>
  );
}
