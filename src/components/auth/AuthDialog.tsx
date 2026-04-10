"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { SignInForm } from "./SignInForm";
import { SignUpForm } from "./SignUpForm";
import { AccountSetup } from "@/components/setup/AccountSetup";

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultMode?: "signin" | "signup";
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.79h5.39a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 3-4.33 3-7.31z" fill="#4285F4"/>
      <path d="M10 20c2.7 0 4.97-.9 6.62-2.43l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.75-5.59-4.11H1.07v2.6A10 10 0 0 0 10 20z" fill="#34A853"/>
      <path d="M4.41 11.91A6.04 6.04 0 0 1 4.1 10c0-.66.12-1.3.31-1.91V5.49H1.07A10 10 0 0 0 0 10c0 1.61.39 3.14 1.07 4.51l3.34-2.6z" fill="#FBBC05"/>
      <path d="M10 3.98c1.47 0 2.79.5 3.83 1.5l2.87-2.87C14.97 1.0 12.7 0 10 0A10 10 0 0 0 1.07 5.49l3.34 2.6C5.2 5.73 7.4 3.98 10 3.98z" fill="#EA4335"/>
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M14.26 10.56c-.02-2.3 1.88-3.41 1.97-3.47-1.08-1.57-2.75-1.79-3.34-1.81-1.41-.14-2.77.84-3.49.84-.72 0-1.82-.82-3-.8C4.84 5.34 3.3 6.27 2.47 7.7c-1.7 2.94-.43 7.28 1.2 9.66.81 1.16 1.77 2.46 3.03 2.42 1.22-.05 1.68-.79 3.15-.79s1.89.79 3.16.77c1.31-.02 2.14-1.19 2.94-2.35.93-1.35 1.31-2.66 1.33-2.73-.03-.01-2.54-.97-2.56-3.82l-.46-.3zM11.98 3.5c.67-.82 1.12-1.95 1-3.08-1 .04-2.2.67-2.91 1.47-.63.72-1.19 1.88-1.04 2.99 1.12.09 2.26-.55 2.95-1.38z" fill="#000"/>
    </svg>
  );
}

function WelcomeScreen({
  onSignIn,
  onSignUp,
}: {
  onSignIn: () => void;
  onSignUp: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Illustration area */}
      <div className="flex-1 relative overflow-hidden bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center">
        {/* Map/location illustration */}
        <div className="relative w-72 h-72">
          {/* Map circles */}
          <div className="absolute inset-0 rounded-full border-2 border-emerald-100 opacity-60" />
          <div className="absolute inset-8 rounded-full border-2 border-emerald-200 opacity-50" />
          <div className="absolute inset-16 rounded-full border-2 border-emerald-300 opacity-40" />
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 288 288">
            <line x1="0" y1="72" x2="288" y2="72" stroke="#0B6E4F" strokeWidth="1"/>
            <line x1="0" y1="144" x2="288" y2="144" stroke="#0B6E4F" strokeWidth="1"/>
            <line x1="0" y1="216" x2="288" y2="216" stroke="#0B6E4F" strokeWidth="1"/>
            <line x1="72" y1="0" x2="72" y2="288" stroke="#0B6E4F" strokeWidth="1"/>
            <line x1="144" y1="0" x2="144" y2="288" stroke="#0B6E4F" strokeWidth="1"/>
            <line x1="216" y1="0" x2="216" y2="288" stroke="#0B6E4F" strokeWidth="1"/>
          </svg>
          {/* Location pins */}
          <div className="absolute top-12 left-16 flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-white shadow-lg border-2 border-emerald-500 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <div className="w-0.5 h-4 bg-emerald-500" />
            <div className="w-2 h-1 bg-emerald-500 rounded-full" />
          </div>
          <div className="absolute top-20 right-16 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-emerald-600 shadow-lg flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-white text-xs font-bold">Y</div>
            </div>
            <div className="w-0.5 h-4 bg-emerald-600" />
            <div className="w-2 h-1 bg-emerald-600 rounded-full" />
          </div>
          <div className="absolute bottom-20 left-24 flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-white shadow-md border-2 border-emerald-400 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div className="w-0.5 h-3 bg-emerald-400" />
            <div className="w-1.5 h-0.5 bg-emerald-400 rounded-full" />
          </div>
          {/* Small card floating */}
          <div className="absolute bottom-16 right-10 bg-white rounded-xl shadow-lg px-3 py-2 border border-emerald-100">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                <svg className="w-3 h-3 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
              </div>
              <div>
                <div className="text-[10px] font-semibold text-gray-800">Nearby</div>
                <div className="text-[9px] text-gray-500">3 places</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom content */}
      <div className="px-6 pb-8 pt-6 bg-white">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Yorday</h1>
        <p className="text-sm text-gray-500 mb-6">Discover and book the best spots around you</p>

        {/* Social buttons */}
        <div className="space-y-3 mb-4">
          <button
            onClick={onSignIn}
            className="w-full flex items-center justify-center gap-3 h-12 rounded-2xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <GoogleIcon />
            Continue with Google
          </button>
          <button
            onClick={onSignIn}
            className="w-full flex items-center justify-center gap-3 h-12 rounded-2xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <AppleIcon />
            Continue with Apple
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Sign up with password */}
        <button
          onClick={onSignUp}
          className="w-full h-12 rounded-2xl text-sm font-semibold text-white transition-all active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
        >
          Sign up with password
        </button>

        <p className="text-center text-xs text-gray-500 mt-4">
          Already have an account?{" "}
          <button onClick={onSignIn} className="text-emerald-700 font-medium">
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}

export function AuthDialog({
  open,
  onOpenChange,
  defaultMode = "signin",
}: AuthDialogProps) {
  const [view, setView] = useState<"welcome" | "signin" | "signup">(
    defaultMode === "signup" ? "welcome" : "signin"
  );
  const [setupOpen, setSetupOpen] = useState(false);

  useEffect(() => {
    if (open) {
      setView(defaultMode === "signup" ? "welcome" : "signin");
      setSetupOpen(false);
    }
  }, [open, defaultMode]);

  const handleSignInSuccess = () => {
    onOpenChange(false);
    setSetupOpen(true);
  };

  const handleSignUpSuccess = () => {
    onOpenChange(false);
    setSetupOpen(true);
  };

  const handleSetupDone = () => {
    setSetupOpen(false);
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => onOpenChange(false)}
          />

          {/* Modal */}
          <div className="relative w-full max-w-[428px] h-full max-h-[820px] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col mx-4">
            {/* Close button */}
            <button
              onClick={() => onOpenChange(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/10 flex items-center justify-center hover:bg-black/20 transition-colors"
            >
              <X className="w-4 h-4 text-gray-700" />
            </button>

            {/* Back button for non-welcome views */}
            {view !== "welcome" && (
              <button
                onClick={() => setView("welcome")}
                className="absolute top-4 left-4 z-10 w-8 h-8 rounded-full bg-black/10 flex items-center justify-center hover:bg-black/20 transition-colors"
              >
                <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            <div className="flex-1 overflow-y-auto">
              {view === "welcome" && (
                <WelcomeScreen
                  onSignIn={() => setView("signin")}
                  onSignUp={() => setView("signup")}
                />
              )}
              {view === "signin" && (
                <SignInForm
                  onSuccess={handleSignInSuccess}
                  onSwitchToSignUp={() => setView("signup")}
                />
              )}
              {view === "signup" && (
                <SignUpForm
                  onSuccess={handleSignUpSuccess}
                  onSwitchToSignIn={() => setView("signin")}
                />
              )}
            </div>
          </div>
        </div>
      )}

      <AccountSetup open={setupOpen} onDone={handleSetupDone} />
    </>
  );
}
