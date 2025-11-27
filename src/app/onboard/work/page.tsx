'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const steps = ['about', 'work', 'start'];
const current = 'work';
const INDUSTRY_OPTIONS = [
  "Retail", "Healthcare", "Education", "Finance", "Technology", "Media", "Hospitality", "Nonprofit",
  "E-commerce", "Manufacturing", "Logistics", "Government", "Other"
];

export default function WorkStep() {
  const [industry, setIndustry] = useState("");
  const router = useRouter();
  const index = steps.indexOf(current);

  const goNext = () => router.push(`/onboard/${steps[index + 1]}`);
  const goBack = () => router.push(`/onboard/${steps[index - 1]}`);
  const remindLater = () => router.push('/dashboard');

  return (
    <div className="min-h-screen flex bg-[#f6f8fb]">
      <div className="flex-1 flex flex-col md:max-w-[600px] px-8 pb-8 pt-10 justify-start">
        <div className="mb-8">
          <span className="text-[#ff8000] font-extrabold text-2xl tracking-wide">bitly</span>
        </div>
        {/* Stepper */}
        <div className="flex items-center gap-4 mb-8 mt-2">
          <div className="flex items-center gap-1">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-blue-600 bg-white flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 block" />
            </span>
            <span className="text-blue-600 font-semibold text-xs ml-2">About you</span>
          </div>
          <span className="text-[#b9bac2] text-xs font-bold">—</span>
          <div className="flex items-center gap-1">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-blue-600 bg-blue-600 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white block" />
            </span>
            <span className="text-blue-600 font-semibold text-xs ml-2">Your work</span>
          </div>
          <span className="text-[#b9bac2] text-xs font-bold">—</span>
          <span className="text-[#b8baca] text-xs">Start creating</span>
        </div>
        <div className="w-full">
          <h2 className="text-[#22244c] text-2xl font-extrabold mb-1">Tell us about your work</h2>
          <p className="text-[#626672] text-sm mb-6">This will help us understand your needs a bit better</p>
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#1a2332] mb-1">What does your company do?</label>
            <div className="relative w-full">
              <select
                value={industry}
                onChange={e => setIndustry(e.target.value)}
                className="w-full border border-[#cad3e6] px-3 py-2 rounded text-sm focus:border-blue-500 outline-none bg-white pr-8 appearance-none"
              >
                <option value="">Select an industry</option>
                {INDUSTRY_OPTIONS.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#9ba6b5]">
                ▼
              </span>
            </div>
          </div>
        </div>
        {/* Bottom buttons */}
        <div className="flex items-center justify-between mt-auto pt-14">
          <button onClick={remindLater} className="border border-[#cad3e6] px-5 py-2 rounded text-sm text-[#222] bg-white font-medium hover:bg-[#f2f4f9] transition">
            Remind me later
          </button>
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="border border-[#cad3e6] px-6 py-2 rounded text-sm text-[#222] bg-white font-medium hover:bg-[#f2f4f9] flex items-center gap-1 transition">
              <span className="text-base">&larr;</span>
              Back
            </button>
            <button onClick={goNext} className="bg-[#2953ff] hover:bg-[#1f2fd6] text-white px-7 py-2 rounded font-semibold flex items-center transition text-sm shadow-none">
              Continue
              <span className="ml-2 text-lg font-light">&rarr;</span>
            </button>
          </div>
        </div>
      </div>
      <div className="hidden md:flex flex-col justify-center items-center flex-1 bg-[#e9effb] min-h-screen">
        <img
          src="https://app.bitly.com/s/bbt2/images/new-user-survey/side-panel/industries.png"
          alt="Industries Illustration"
          className="w-[400px] h-[400px] object-contain"
        />
      </div>
    </div>
  );
}
