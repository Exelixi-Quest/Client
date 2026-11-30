import React, { useState } from "react";
import { Eye, EyeOff, Loader2, LockKeyhole, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const SignIn: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setMessage(null);

    await new Promise((resolve) => setTimeout(resolve, 800));

    setMessage("Sign-in access is not available yet. Please submit an enquiry and our team will contact you.");
    setIsLoading(false);
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-md">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Exelixi Account</p>
          <h1 className="text-4xl font-bold text-slate-950">Welcome back</h1>
          <p className="mt-3 text-slate-600">Sign in to access your Exelixi profile and updates.</p>
        </div>

        <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm md:p-8">
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  disabled={isLoading}
                  className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-semibold text-slate-700">Password</label>
                <button type="button" className="text-sm font-semibold text-blue-700 hover:text-blue-800">Forgot password?</button>
              </div>
              <div className="relative">
                <LockKeyhole className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  disabled={isLoading}
                  className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-12 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center rounded-lg bg-blue-600 px-5 py-3.5 font-semibold text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
              {isLoading ? "Signing in..." : "Sign in"}
            </button>

            {message && (
              <p className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-center text-sm text-blue-800">{message}</p>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to Exelixi?{" "}
            <Link to="/explore" className="font-semibold text-blue-700 hover:text-blue-800">Explore Exelixi</Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default SignIn;
