'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Link2, QrCode, BarChart3, Settings, PlusCircle, User2, LogOut, HelpCircle } from 'lucide-react';

const navItems = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Links", href: "/dashboard/links", icon: Link2 },
  { label: "QR Codes", href: "/dashboard/qr-codes", icon: QrCode },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    if (profileOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [profileOpen]);

  function handleSignOut() {
    localStorage.clear();
    window.location.href = "/login";
  }

  return (
    <div className="min-h-screen flex bg-[#f7f9fb]">
      {/* Sidebar */}
      <aside className="bg-white border-r border-gray-200 w-64 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <span className="text-[#ff8000] font-extrabold text-2xl tracking-wide">bitly</span>
        </div>
        
        <button 
          onClick={() => setShowCreateModal(true)}
          className="m-5 bg-[#2953ff] hover:bg-[#2244b9] text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 justify-center transition"
        >
          <PlusCircle size={18} /> Create new
        </button>

        <nav className="flex-1 px-4 py-4">
          {navItems.map(({ label, href, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded mb-1 text-sm font-medium transition ${
                  isActive ? 'bg-[#e8f0fe] text-[#0066ff]' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={18} /> {label}
              </Link>
            );
          })}
        </nav>

        {/* Profile Section */}
        <div className="px-6 pb-6 mt-auto border-t border-gray-100 pt-4">
          <div className="relative" ref={profileRef}>
            <button
              className="w-full flex items-center gap-3 p-2 rounded hover:bg-gray-50 transition"
              onClick={() => setProfileOpen((p) => !p)}
            >
              <div className="w-9 h-9 bg-[#2953ff] text-white flex items-center justify-center font-bold rounded-full">
                U
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm font-semibold text-gray-800">User Name</div>
                <div className="text-xs text-gray-500">user@email.com</div>
              </div>
            </button>
            
            {profileOpen && (
              <div className="absolute left-0 bottom-full mb-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50">
                <Link href="/dashboard/settings" className="flex items-center gap-2 px-4 py-2 text-gray-800 hover:bg-gray-100 text-sm" onClick={() => setProfileOpen(false)}>
                  <User2 size={16} /> View Profile
                </Link>
                <Link href="/support" className="flex items-center gap-2 px-4 py-2 text-gray-800 hover:bg-gray-100 text-sm" onClick={() => setProfileOpen(false)}>
                  <HelpCircle size={16} /> Support
                </Link>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-gray-100 transition text-left text-sm" onClick={handleSignOut}>
                  <LogOut size={16} /> Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <div className="text-lg font-bold text-gray-800">Dashboard</div>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search..."
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
            <button className="bg-[#00a8a8] hover:bg-[#008f8f] text-white px-4 py-2 rounded-lg font-semibold text-sm transition">
              Upgrade
            </button>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-auto">{children}</main>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={() => setShowCreateModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4" onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-extrabold text-gray-800 mb-6">What do you want to create?</h2>
            <div className="space-y-3">
              <Link href="/dashboard/links" onClick={() => setShowCreateModal(false)} className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition">
                <Link2 size={24} className="text-blue-600" />
                <div>
                  <div className="font-bold text-gray-800">Shorten a link</div>
                  <div className="text-sm text-gray-500">Create short links</div>
                </div>
              </Link>
              <Link href="/dashboard/qr-codes" onClick={() => setShowCreateModal(false)} className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition">
                <QrCode size={24} className="text-orange-600" />
                <div>
                  <div className="font-bold text-gray-800">Create a QR Code</div>
                  <div className="text-sm text-gray-500">Generate QR codes</div>
                </div>
              </Link>
            </div>
            <button onClick={() => setShowCreateModal(false)} className="mt-6 w-full py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
