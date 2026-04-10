"use client";

import { useState } from "react";

interface PINStepProps {
  onNext: () => void;
  onSkip: () => void;
}

const PIN_LENGTH = 4;

export function PINStep({ onNext, onSkip }: PINStepProps) {
  const [pin, setPin] = useState<string[]>([]);

  const handleDigit = (digit: string) => {
    if (pin.length < PIN_LENGTH) {
      setPin([...pin, digit]);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  const handleContinue = () => {
    if (pin.length === PIN_LENGTH) {
      onNext();
    }
  };

  const keys = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["*", "0", "←"],
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-14 pb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Create your PIN</h2>
        <p className="text-sm text-gray-500">Set a 4-digit PIN to secure your account</p>
      </div>

      {/* PIN dots */}
      <div className="flex justify-center gap-5 mt-4 mb-10">
        {Array.from({ length: PIN_LENGTH }).map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 rounded-full transition-all duration-200"
            style={
              i < pin.length
                ? { background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }
                : { background: "#E5E7EB" }
            }
          />
        ))}
      </div>

      {/* Numpad */}
      <div className="flex-1 px-8 flex flex-col justify-center">
        <div className="grid grid-cols-3 gap-4">
          {keys.flat().map((key, i) => {
            const isDelete = key === "←";
            const isStar = key === "*";
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (isDelete) handleDelete();
                  else if (!isStar) handleDigit(key);
                }}
                disabled={isStar}
                className={`h-16 rounded-2xl flex items-center justify-center text-xl font-semibold transition-all active:scale-95 ${
                  isStar
                    ? "opacity-0 pointer-events-none"
                    : isDelete
                    ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    : "bg-gray-50 text-gray-900 hover:bg-gray-100 border border-gray-100"
                }`}
              >
                {isDelete ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414a2 2 0 001.414.586H19a2 2 0 002-2V7a2 2 0 00-2-2h-8.172a2 2 0 00-1.414.586L3 12z" />
                  </svg>
                ) : (
                  key
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-8 pt-4 flex flex-col gap-3">
        <button
          type="button"
          onClick={handleContinue}
          disabled={pin.length !== PIN_LENGTH}
          className="w-full h-12 rounded-2xl text-sm font-semibold text-white transition-all active:scale-[0.98] disabled:opacity-50"
          style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
        >
          Continue
        </button>
        <button
          type="button"
          onClick={onSkip}
          className="w-full h-12 rounded-2xl text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
