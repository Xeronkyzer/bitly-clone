'use client';

import { useState } from 'react';
import { Link2, QrCode, FileText } from 'lucide-react';
import { useRouter } from 'next/navigation';

const steps = ['about', 'work', 'start'];
const current = 'start';

const choices = [
  {
    label: "Create a short link",
    desc: "Turn a long and confusing URL into a short, memorable link.",
    icon: <Link2 className="text-[#fabd19] w-7 h-7 mr-3" />,
    key: "short-link",
    image: "https://app.bitly.com/s/bbt2/images/new-user-survey/side-panel/product_short-link.png"
  },
  {
    label: "Create a QR Code",
    desc: "Connect a digital destination to the real world with a quick scan.",
    icon: <QrCode className="text-[#34bc76] w-7 h-7 mr-3" />,
    key: "qr-code",
    image: "https://app.bitly.com/s/bbt2/images/new-user-survey/side-panel/product_qr-code.png"
  },
  {
    label: "Create a landing page",
    desc: "Share your big ideas, all on one mobile-optimizing landing page.",
    icon: <FileText className="text-[#4958fe] w-7 h-7 mr-3" />,
    key: "landing-page",
    image: "https://app.bitly.com/s/bbt2/images/new-user-survey/side-panel/product_pages.png"
  }
];

export default function StartCreatingStep() {
  const [hovered, setHovered] = useState(choices[0].key);
  const router = useRouter();
  const index = steps.indexOf(current);

  const goToDashboard = () => router.push('/dashboard');
  const goBack = () => router.push(`/onboard/${steps[index - 1]}`);
  const remindLater = () => router.push('/dashboard');

  return (
    <div className="min-h-screen flex bg-[#f6f8fb]">
      <div className="flex-1 flex flex-col md:max-w-[600px] px-8 pb-8 pt-10 justify-start">
        {/* Bitly logo */}
        <div className="mb-8">
          <span className="text-[#ff8000] font-extrabold text-2xl tracking-wide">bitly</span>
        </div>
        {/* Stepper */}
        <div className="flex items-center gap-4 mb-10 mt-2">
          <span className="text-[#b8baca] text-xs">About you</span>
          <span className="text-[#b9bac2] text-xs font-bold">—</span>
          <span className="text-[#b8baca] text-xs">Your work</span>
          <span className="text-[#b9bac2] text-xs font-bold">—</span>
          <span className="text-[#2953ff] text-xs font-extrabold">Start creating</span>
        </div>
        <h2 className="text-[#22244c] text-2xl font-extrabold mb-1 mt-3">
          Where would you like to start?
        </h2>
        <p className="text-[#626672] text-sm mb-7">Let&apos;s get down to bit-ness</p>
        <div className="flex flex-col gap-4">
          {choices.map(choice => (
            <button
              key={choice.key}
              type="button"
              onMouseEnter={() => setHovered(choice.key)}
              className={`
                flex items-start text-left w-full rounded-xl border
                transition-all px-5 py-5
                ${hovered === choice.key
                  ? "bg-white border-[#2953ff] shadow-md"
                  : "bg-white border-[#e7e7ec] hover:shadow"}
              `}
              style={{ minHeight: 66 }}
            >
              <span className="mt-0.5">{choice.icon}</span>
              <span>
                <span className="font-bold text-base md:text-lg text-[#22244c]">
                  {choice.label}
                </span>
                <div className="text-[#626672] text-xs md:text-sm font-normal mt-1">
                  {choice.desc}
                </div>
              </span>
            </button>
          ))}
        </div>
        {/* Bottom navigation row: Remind me later | Back / Go to Dashboard */}
        <div className="flex items-center justify-between mt-auto pt-10">
          <button onClick={remindLater} className="border border-[#cad3e6] px-5 py-2 rounded text-sm text-[#222] bg-white font-medium hover:bg-[#f2f4f9] transition">
            Remind me later
          </button>
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="border border-[#cad3e6] px-6 py-2 rounded text-sm text-[#222] bg-white font-medium hover:bg-[#f2f4f9] flex items-center gap-1 transition">
              <span className="text-base">&larr;</span>
              Back
            </button>
            <button onClick={goToDashboard} className="bg-[#2953ff] hover:bg-[#1f2fd6] text-white px-7 py-2 rounded font-semibold flex items-center transition text-sm shadow-none">
              Go to dashboard
              <span className="ml-2 text-lg font-light">&rarr;</span>
            </button>
          </div>
        </div>
      </div>
      <div className="hidden md:flex flex-col justify-center items-center flex-1 bg-[#e9effb] min-h-screen transition relative">
        <div className="w-[410px] h-[410px] flex items-center justify-center">
          {choices.map(choice => (
            <img
              key={choice.key}
              src={choice.image}
              alt={choice.label}
              className={`
                absolute left-1/2 top-1/2
                -translate-x-1/2 -translate-y-1/2
                w-[360px] h-[360px] object-contain
                transition-all duration-300
                ${hovered === choice.key ? "opacity-100 scale-100 z-10" : "opacity-0 scale-95 z-0"}
              `}
              draggable={false}
              style={{ pointerEvents: "none" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
