
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

interface AuthFormProps {
  mode: "login" | "signup";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const isSignup = mode === "signup";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (isSignup && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (isSignup && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Demo only: connect your authentication API here.
    setSuccess(
      isSignup
        ? "Signup validation successful!"
        : "Login validation successful!"
    );
  };

  const inputClass =
    "w-full rounded-xl border border-white/[0.09] bg-[#101318] py-3.5 pl-12 pr-12 text-[13px] tracking-wide text-white placeholder:text-white/25 outline-none transition-all duration-300 hover:border-white/15 focus:border-blue-400/60 focus:bg-[#131922] focus:ring-4 focus:ring-blue-400/[0.07]";

  const labelClass =
    "mb-2.5 block text-[11px] font-medium tracking-[0.12em] text-white/65";

  return (
    <div className="w-full max-w-[410px]">

      {/* TOP BRANDING */}
      <div className="mb-10">

        <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-400/[0.07] text-blue-300">
          <ShieldCheck size={21} strokeWidth={1.5} />
        </div>

        <p className="mb-3 text-[9px] font-medium tracking-[0.35em] text-blue-300/80">
          SKY-LANE PRIVATE ACCESS
        </p>

        <h1 className="font-[family-name:var(--font-outfit)] text-[34px] font-medium tracking-tight text-white">
          {isSignup ? "Begin your journey." : "Welcome back."}
        </h1>

        <p className="mt-3 max-w-[340px] text-[13px] font-light leading-6 text-white/40">
          {isSignup
            ? "Create your account and discover a more intelligent way to travel."
            : "Your next journey begins where you left off. Sign in to continue."}
        </p>

      </div>


      {/* AUTH FORM */}
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* FULL NAME */}
        {isSignup && (
          <div>
            <label className={labelClass}>
              FULL NAME
            </label>

            <div className="relative">
              <User
                size={17}
                strokeWidth={1.5}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 transition-colors"
              />

              <input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        )}


        {/* EMAIL */}
        <div>
          <label className={labelClass}>
            EMAIL ADDRESS
          </label>

          <div className="relative">
            <Mail
              size={17}
              strokeWidth={1.5}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
            />

            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>


        {/* PASSWORD */}
        <div>
          <label className={labelClass}>
            PASSWORD
          </label>

          <div className="relative">
            <Lock
              size={17}
              strokeWidth={1.5}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 transition hover:text-blue-300"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>


        {/* CONFIRM PASSWORD */}
        {isSignup && (
          <div>
            <label className={labelClass}>
              CONFIRM PASSWORD
            </label>

            <div className="relative">
              <Lock
                size={17}
                strokeWidth={1.5}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
              />

              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={inputClass}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 transition hover:text-blue-300"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>
          </div>
        )}


        {/* FORGOT PASSWORD */}
        {!isSignup && (
          <div className="flex justify-end pt-0.5">
            <Link
              href="/forgot-password"
              className="text-[11px] tracking-wide text-blue-300/80 transition hover:text-blue-200"
            >
              Forgot password?
            </Link>
          </div>
        )}


        {/* ERROR */}
        {error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/[0.07] px-4 py-3 text-xs text-red-300">
            {error}
          </div>
        )}


        {/* SUCCESS */}
        {success && (
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-3 text-xs text-emerald-300">
            {success}
          </div>
        )}


        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="group flex w-full items-center justify-center gap-3 rounded-xl border border-blue-300/20 bg-gradient-to-r from-[#24558A] to-[#347BB5] py-4 text-[11px] font-semibold tracking-[0.18em] text-white shadow-[0_8px_30px_rgba(35,110,180,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200/40 hover:shadow-[0_10px_35px_rgba(35,110,180,0.25)] active:translate-y-0"
        >
          {isSignup ? "CREATE ACCOUNT" : "SIGN IN"}

          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>

      </form>


      {/* ACCOUNT SWITCH */}
      <div className="mt-8 flex items-center justify-center gap-1.5 text-[12px] text-white/40">

        {isSignup
          ? "Already have an account?"
          : "New to Sky-lane?"}

        <Link
          href={isSignup ? "/login" : "/signup"}
          className="font-medium text-blue-300 transition hover:text-blue-200"
        >
          {isSignup ? "Sign in" : "Create account"}
        </Link>

      </div>


      {/* TERMS */}
      <div className="mt-8 border-t border-white/[0.07] pt-6">

        <p className="text-center text-[10px] leading-6 tracking-wide text-white/25">
          By continuing, you agree to our{" "}
          <Link href="/terms" className="text-white/45 transition hover:text-white/80">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-white/45 transition hover:text-white/80">
            Privacy Policy
          </Link>.
        </p>

      </div>

    </div>
  );
}
