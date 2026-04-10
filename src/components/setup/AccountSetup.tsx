"use client";

import { useState } from "react";
import { ProfileStep } from "./ProfileStep";
import { PINStep } from "./PINStep";
import { FingerprintStep } from "./FingerprintStep";
import { SuccessStep } from "./SuccessStep";

interface AccountSetupProps {
  open: boolean;
  onDone: () => void;
}

type Step = "profile" | "pin" | "fingerprint" | "success";

const STEPS: Step[] = ["profile", "pin", "fingerprint", "success"];
const STEP_INDEX: Record<Step, number> = {
  profile: 0,
  pin: 1,
  fingerprint: 2,
  success: 3,
};

function ProgressBar({ step }: { step: Step }) {
  const current = STEP_INDEX[step];
  const total = 3; // exclude success from progress

  if (step === "success") return null;

  return (
    <div className="flex gap-1.5 px-6 py-3">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="h-1 flex-1 rounded-full transition-all duration-300"
          style={
            i <= current
              ? { background: "linear-gradient(90deg, #489980, #0B6E4F)" }
              : { background: "#E5E7EB" }
          }
        />
      ))}
    </div>
  );
}

export function AccountSetup({ open, onDone }: AccountSetupProps) {
  const [step, setStep] = useState<Step>("profile");

  if (!open) return null;

  const goNext = (nextStep: Step) => setStep(nextStep);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-[428px] h-full max-h-[820px] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col mx-4">
        {/* Progress */}
        {step !== "success" && (
          <div className="pt-4">
            <ProgressBar step={step} />
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {step === "profile" && (
            <ProfileStep onNext={() => goNext("pin")} />
          )}
          {step === "pin" && (
            <PINStep
              onNext={() => goNext("fingerprint")}
              onSkip={() => goNext("fingerprint")}
            />
          )}
          {step === "fingerprint" && (
            <FingerprintStep
              onNext={() => goNext("success")}
              onSkip={() => goNext("success")}
            />
          )}
          {step === "success" && (
            <SuccessStep onDone={onDone} />
          )}
        </div>
      </div>
    </div>
  );
}
