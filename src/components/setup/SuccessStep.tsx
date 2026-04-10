"use client";

interface SuccessStepProps {
  onDone: () => void;
}

function Confetti() {
  const pieces = [
    { x: 60, y: 80, color: "#FFD700", rotate: 15, size: 8 },
    { x: 120, y: 60, color: "#FF6B6B", rotate: -20, size: 6 },
    { x: 280, y: 70, color: "#4ECDC4", rotate: 30, size: 7 },
    { x: 330, y: 90, color: "#FFD700", rotate: -15, size: 5 },
    { x: 80, y: 200, color: "#4ECDC4", rotate: 45, size: 6 },
    { x: 300, y: 180, color: "#FF6B6B", rotate: -30, size: 8 },
    { x: 50, y: 350, color: "#FFD700", rotate: 10, size: 5 },
    { x: 340, y: 320, color: "#4ECDC4", rotate: -25, size: 7 },
    { x: 170, y: 55, color: "#FF6B6B", rotate: 35, size: 6 },
    { x: 210, y: 510, color: "#FFD700", rotate: -10, size: 5 },
    { x: 100, y: 470, color: "#4ECDC4", rotate: 20, size: 6 },
    { x: 300, y: 460, color: "#FF6B6B", rotate: -35, size: 7 },
  ];

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 390 580">
      {pieces.map((p, i) => (
        <rect
          key={i}
          x={p.x}
          y={p.y}
          width={p.size}
          height={p.size * 1.6}
          rx={1}
          fill={p.color}
          transform={`rotate(${p.rotate} ${p.x + p.size / 2} ${p.y + p.size / 2})`}
          opacity={0.85}
        />
      ))}
    </svg>
  );
}

export function SuccessStep({ onDone }: SuccessStepProps) {
  return (
    <div className="relative flex flex-col h-full items-center justify-center overflow-hidden">
      {/* Dark overlay background */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(9, 16, 29, 0.85)" }}
      />

      {/* Confetti */}
      <Confetti />

      {/* White card */}
      <div
        className="relative z-10 mx-6 bg-white rounded-3xl px-8 py-10 flex flex-col items-center text-center shadow-2xl"
        style={{ maxWidth: 340, width: "100%" }}
      >
        {/* Avatar circle */}
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg"
          style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
        >
          {/* Checkmark */}
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Decorative floating circles */}
        <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full border-4 border-emerald-200 opacity-60" />
        <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-full border-4 border-emerald-100 opacity-40" />

        <h2 className="text-xl font-bold text-gray-900 mb-3 leading-snug">
          Your Account Setup<br />is Successful!
        </h2>
        <p className="text-sm text-gray-500 leading-relaxed mb-8">
          Welcome to Yorday! You&apos;re all set to discover and book the best spots around you.
        </p>

        <button
          type="button"
          onClick={onDone}
          className="w-full h-12 rounded-2xl text-sm font-semibold text-white transition-all active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
        >
          Get started
        </button>
      </div>
    </div>
  );
}
