'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Link2, QrCode, BarChart3, Settings, ChevronLeft, Search, HelpCircle } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/dashboard', icon: Home },
  { label: 'Links', href: '/dashboard/links', icon: Link2 },
  { label: 'QR Codes', href: '/dashboard/qr-codes', icon: QrCode },
  { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

// --- Modal Component ---
function CreateModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/20"
      tabIndex={-1}
      onClick={onClose}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl mx-3 max-w-xl w-full p-8 relative flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          className="absolute top-4 right-4 bg-white rounded-full p-1 shadow hover:bg-gray-100 transition"
          onClick={onClose}
          aria-label="Close"
        >
          <span className="text-2xl font-bold">&times;</span>
        </button>
        <h2 className="text-2xl font-extrabold text-[#22244c] mb-8">What do you want to create?</h2>
        <div className="flex gap-5">
          {/* Shorten a link */}
          <button className="flex-1 bg-[#f6f8fb] rounded-xl py-6 px-4 border border-[#dde3ec] flex flex-col items-start gap-3 hover:border-[#2e89ff] hover:bg-[#ebf3fe] transition group">
            <div className="flex items-center gap-2">
              <Link2 size={28} className="text-[#3784e7]" />
              <span className="font-bold text-[#22244c] text-base">Shorten a link</span>
              <span className="ml-2 text-xs text-gray-400 rounded px-2 py-0.5 border border-gray-200 font-mono font-bold bg-white group-hover:border-[#2e89ff]">
                L
              </span>
            </div>
          </button>
          {/* Create a QR Code */}
          <button className="flex-1 bg-[#f6f8fb] rounded-xl py-6 px-4 border border-[#dde3ec] flex flex-col items-start gap-3 hover:border-[#2e89ff] hover:bg-[#ebf3fe] transition group">
            <div className="flex items-center gap-2">
              <QrCode size={28} className="text-[#faad07]" />
              <span className="font-bold text-[#22244c] text-base">Create a QR Code</span>
              <span className="ml-2 text-xs text-gray-400 rounded px-2 py-0.5 border border-gray-200 font-mono font-bold bg-white group-hover:border-[#2e89ff]">
                Q
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Main layout component ---
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f7f9fb] flex">
      {/* Sidebar */}
      <aside
        className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${
          sidebarOpen ? 'w-60' : 'w-20'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          {sidebarOpen && (
            <Link href="/dashboard" className="flex items-center">
              <span className="text-[#ff8000] font-extrabold text-2xl tracking-wide">bitly</span>
            </Link>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 hover:bg-gray-100 rounded transition"
          >
            <ChevronLeft
              size={20}
              className={`text-gray-600 transition-transform ${!sidebarOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* Create new button */}
        <div className="p-3">
          <button
            onClick={() => setShowCreate(true)}
            className="w-full bg-[#0066ff] hover:bg-[#0052cc] text-white py-2.5 rounded font-semibold text-sm transition"
          >
            {sidebarOpen ? 'Create new' : '+'}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded mb-1 transition ${
                  isActive
                    ? 'bg-[#e8f0fe] text-[#0066ff]'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Top header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center flex-1 max-w-2xl">
            <Search size={20} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 outline-none text-sm text-gray-700 placeholder:text-gray-400"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-[#00a8a8] hover:bg-[#008f8f] text-white px-4 py-2 rounded font-semibold text-sm transition">
              Upgrade
            </button>
            <button className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded transition">
              <HelpCircle size={22} className="text-gray-600" />
            </button>
            <button className="w-9 h-9 flex items-center justify-center bg-[#0066ff] text-white rounded-full font-bold text-sm">
              S
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
      {/* Modal */}
      <CreateModal open={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
}
