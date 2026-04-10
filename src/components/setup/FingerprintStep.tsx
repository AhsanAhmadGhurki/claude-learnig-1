"use client";

interface FingerprintStepProps {
  onNext: () => void;
  onSkip: () => void;
}

function FingerprintIcon() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fpGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#489980" />
          <stop offset="100%" stopColor="#0B6E4F" />
        </linearGradient>
      </defs>
      {/* Fingerprint SVG path - concentric arcs */}
      <path
        d="M60 20C38.0 20 20 38.0 20 60C20 71.0 24.5 81.0 31.7 88.2"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M60 30C43.4 30 30 43.4 30 60C30 68.8 33.6 76.8 39.4 82.6"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M60 40C49.0 40 40 49.0 40 60C40 65.5 42.2 70.5 45.9 74.1"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M60 50C54.5 50 50 54.5 50 60C50 62.7 51.1 65.2 52.9 67.0"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <circle cx="60" cy="60" r="4" fill="url(#fpGrad)" />
      {/* Right side arcs */}
      <path
        d="M88.3 31.7C95.5 39.0 100 49.0 100 60C100 71.0 95.5 81.0 88.3 88.2"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M80.6 39.4C86.4 45.2 90 52.2 90 60C90 67.8 86.4 74.8 80.6 80.6"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M74.1 45.9C77.8 49.5 80 54.5 80 60C80 65.5 77.8 70.5 74.1 74.1"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M67.1 52.9C68.9 54.8 70 57.3 70 60C70 62.7 68.9 65.2 67.1 67.0"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      {/* Bottom center line */}
      <path
        d="M52 75C54.5 79.0 57 82.0 60 85C63 82.0 65.5 79.0 68 75"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M42 82C45 87.5 50 92.5 55 96"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M65 96C70 92.5 75 87.5 78 82"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M32 88C36 94 43 99 50 101"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
      <path
        d="M70 101C77 99 84 94 88 88"
        stroke="url(#fpGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none"
      />
    </svg>
  );
}

export function FingerprintStep({ onNext, onSkip }: FingerprintStepProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-14 pb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Fingerprint ID</h2>
        <p className="text-sm text-gray-500">Use your fingerprint for faster and more secure login</p>
      </div>

      {/* Illustration */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Outer glow ring */}
        <div className="relative flex items-center justify-center mb-8">
          <div
            className="absolute w-52 h-52 rounded-full opacity-10"
            style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
          />
          <div
            className="absolute w-40 h-40 rounded-full opacity-15"
            style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
          />
          <div
            className="relative w-32 h-32 rounded-full flex items-center justify-center shadow-lg"
            style={{ background: "linear-gradient(135deg, #e8f5f0 0%, #d0ede4 100%)" }}
          >
            <FingerprintIcon />
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">Touch the sensor</h3>
        <p className="text-sm text-gray-500 text-center max-w-[260px] leading-relaxed">
          Place your finger on the fingerprint sensor to enable biometric login
        </p>
      </div>

      {/* Footer */}
      <div className="px-6 pb-8 pt-4 flex flex-col gap-3">
        <button
          type="button"
          onClick={onNext}
          className="w-full h-12 rounded-2xl text-sm font-semibold text-white transition-all active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
        >
          Enable fingerprint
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
