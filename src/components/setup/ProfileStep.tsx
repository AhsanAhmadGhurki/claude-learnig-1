"use client";

import { useState, useRef } from "react";
import { Camera } from "lucide-react";

interface ProfileStepProps {
  onNext: () => void;
}

export function ProfileStep({ onNext }: ProfileStepProps) {
  const [photo, setPhoto] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nickname, setNickname] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "">("");
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhoto(url);
    }
  };

  const isValid = firstName && lastName && dob && email && gender;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-14 pb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Set up your profile</h2>
        <p className="text-sm text-gray-500">Tell us a little about yourself</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {/* Photo Upload */}
        <div className="flex justify-center mb-8">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="relative w-24 h-24"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
              {photo ? (
                <img src={photo} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <Camera className="w-7 h-7 text-gray-400" />
                  <span className="text-[10px] text-gray-400">Add photo</span>
                </div>
              )}
            </div>
            <div
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full flex items-center justify-center shadow-md"
              style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
            >
              <Camera className="w-3.5 h-3.5 text-white" />
            </div>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhoto}
          />
        </div>

        <div className="flex flex-col gap-4">
          {/* Name row */}
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-700 mb-1.5">First name</label>
              <input
                type="text"
                placeholder="John"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full h-12 px-4 rounded-2xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Last name</label>
              <input
                type="text"
                placeholder="Doe"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full h-12 px-4 rounded-2xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              />
            </div>
          </div>

          {/* Nickname */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Nickname <span className="text-gray-400 font-normal">(optional)</span></label>
            <input
              type="text"
              placeholder="johndoe"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full h-12 px-4 rounded-2xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          {/* Date of birth */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Date of birth</label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full h-12 px-4 rounded-2xl border border-gray-200 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 px-4 rounded-2xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Phone <span className="text-gray-400 font-normal">(optional)</span></label>
            <input
              type="tel"
              placeholder="+1 234 567 8900"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-12 px-4 rounded-2xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Gender</label>
            <div className="flex gap-3">
              {(["male", "female"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className="flex-1 h-11 rounded-2xl border-2 text-sm font-medium transition-all capitalize"
                  style={
                    gender === g
                      ? {
                          borderColor: "#0B6E4F",
                          background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)",
                          color: "white",
                        }
                      : { borderColor: "#E5E7EB", background: "white", color: "#374151" }
                  }
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-8 pt-4">
        <button
          type="button"
          onClick={onNext}
          disabled={!isValid}
          className="w-full h-12 rounded-2xl text-sm font-semibold text-white transition-all active:scale-[0.98] disabled:opacity-50"
          style={{ background: "linear-gradient(135deg, #489980 0%, #0B6E4F 100%)" }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
