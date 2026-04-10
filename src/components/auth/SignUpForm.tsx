"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Eye, EyeOff } from "lucide-react";

interface SignUpFormProps {
  onSuccess?: () => void;
  onSwitchToSignIn?: () => void;
}

export function SignUpForm({ onSuccess, onSwitchToSignIn }: SignUpFormProps) {
  const { signUp, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!agreed) {
      setError("Please agree to the terms to continue");
      return;
    }

    const result = await signUp(email, password);

    if (result.success) {
      onSuccess?.();
    } else {
      setError(result.error || "Failed to create account");
    }
  };

  return (
    <div className="flex flex-col h-full px-6 pt-16 pb-8 bg-white">
      <h2 className="text-2xl font-bold text-gray-900 mb-1">Create account</h2>
      <p className="text-sm text-gray-500 mb-8">Sign up to get started today</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
            className="w-full h-12 px-4 rounded-2xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all disabled:opacity-50"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              minLength={8}
              className="w-full h-12 px-4 pr-12 rounded-2xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all disabled:opacity-50"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Terms checkbox */}
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <div className="relative mt-0.5 flex-shrink-0">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="sr-only"
            />
            <div
              className="w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all"
              style={{
                borderColor: agreed ? "#0B6E4F" : "#D1D5DB",
                background: agreed ? "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" : "white",
              }}
            >
              {agreed && (
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
          <span className="text-xs text-gray-500 leading-relaxed">
            I agree to the{" "}
            <span className="text-emerald-700 font-medium">Terms of Service</span>
            {" "}and{" "}
            <span className="text-emerald-700 font-medium">Privacy Policy</span>
          </span>
        </label>

        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        <div className="mt-auto pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-2xl text-sm font-semibold text-white transition-all active:scale-[0.98] disabled:opacity-60"
            style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
          >
            {isLoading ? "Creating account…" : "Create account"}
          </button>
        </div>
      </form>

      <p className="text-center text-xs text-gray-500 mt-6">
        Already have an account?{" "}
        <button
          onClick={onSwitchToSignIn}
          className="text-emerald-700 font-medium"
        >
          Sign in
        </button>
      </p>
    </div>
  );
}
