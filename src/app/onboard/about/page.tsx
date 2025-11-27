'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const steps = ['about', 'work', 'start'];
const current = 'about';

const useOptions = [
  { label: "Branded short URLs", icon: "🌐" },
  { label: "Customizable QR Codes", icon: "🔲" },
  { label: "Effective landing pages", icon: "🖥" },
  { label: "Personalized SMS communications", icon: "💬" },
  { label: "Digital marketing or branding", icon: "📈" },
  { label: "Advanced analytics & tracking", icon: "📊" },
  { label: "API for developers", icon: "🛠" },
  { label: "Other", icon: "💡" }
];

export default function Onboard() {
  const [displayName, setDisplayName] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();
  const index = steps.indexOf(current);

  const toggleOption = (opt: string) => {
    setSelected(arr => arr.includes(opt) ? arr.filter(s => s !== opt) : [...arr, opt]);
  };

  const goNext = () => router.push(`/onboard/${steps[index + 1]}`);
  const goBack = () => {}; // No previous for first step
  const remindLater = () => router.push('/dashboard');

  return (
    <div className="min-h-screen flex bg-[#f6f8fb]">
      <div className="flex-1 flex flex-col md:max-w-[600px] px-8 py-10 justify-start">
        {/* Bitly logo */}
        <div className="mb-8">
          <span className="text-[#ff8000] font-extrabold text-2xl tracking-wide">bitly</span>
        </div>
        {/* Stepper */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-blue-600 bg-white flex items-center justify-center mr-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 block" />
            </span>
            <span className="text-blue-600 font-semibold text-xs">About you</span>
          </div>
          <span className="text-[#b9bac2] text-xs font-bold">—</span>
          <span className="text-[#b8baca] text-xs">Your work</span>
          <span className="text-[#b9bac2] text-xs font-bold">—</span>
          <span className="text-[#b8baca] text-xs">Start creating</span>
        </div>
        <div className="w-full">
          <h2 className="text-[#22244c] text-2xl font-extrabold mb-2">Welcome to Bitly!</h2>
          <p className="text-[#22244c] text-sm mb-5">Tell us a bit about yourself</p>
          <div className="mb-5">
            <label className="block text-sm font-medium text-[#1a2332] mb-1">What should we call you?</label>
            <input
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              placeholder="Your Name"
              className="w-full border border-[#cad3e6] px-3 py-2 text-sm rounded focus:border-blue-500 outline-none bg-white"
            />
            <div className="mt-1 text-xs text-[#8b96b3]">
              This will be your display name. You can always change it in Settings.
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1a2332] mb-1">How will you use Bitly?</label>
            <div className="text-xs text-[#7c8495] mb-3">
              Your selection will be used to personalize your experience. Choose all that apply.
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              {useOptions.map(opt => (
                <button
                  key={opt.label}
                  type="button"
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs
                    ${selected.includes(opt.label)
                      ? "bg-[#e9f1ff] border-blue-500 text-blue-700"
                      : "bg-white border-[#d9e1ec] text-[#222] hover:bg-[#f2f4f9]"}
                  `}
                  onClick={() => toggleOption(opt.label)}
                >
                  <span className="text-base">{opt.icon}</span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* Bottom buttons */}
        <div className="flex items-center justify-between mt-10">
          <button onClick={remindLater} className="border border-[#cad3e6] px-4 py-2 rounded text-sm text-[#222] bg-white font-medium hover:bg-[#f2f4f9] transition">
            Remind me later
          </button>
          <button onClick={goNext} className="bg-[#2953ff] hover:bg-[#1f2fd6] text-white px-6 py-2 rounded font-semibold flex items-center transition text-sm shadow-none">
            Continue
            <span className="ml-1 text-lg font-light">&rarr;</span>
          </button>
        </div>
      </div>
      <div className="hidden md:flex flex-col justify-center items-center flex-1 bg-[#e9effb] min-h-screen">
        <img
          src="https://app.bitly.com/s/bbt2/images/new-user-survey/side-panel/welcome.png"
          alt="Welcome"
          className="w-[340px] h-[340px] object-contain"
        />
      </div>
    </div>
  );
}
