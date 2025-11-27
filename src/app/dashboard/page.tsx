'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, Link2, QrCode, BarChart3, Settings, PlusCircle } from 'lucide-react';

type LinkItem = {
  id: number;
  destination: string;
  short: string;
  clicks: number;
  created: string;
};

const initialLinks: LinkItem[] = [
  {
    id: 1,
    destination: 'https://yourproduct.com/docs/security',
    short: 'bit.ly/1a2b3c',
    clicks: 124,
    created: '2025-11-20',
  },
  {
    id: 2,
    destination: 'https://yourproduct.com/support/faq',
    short: 'bit.ly/8e7x6q',
    clicks: 23,
    created: '2025-11-22',
  },
];

export default function DashboardPage() {
  const [tab, setTab] = useState<'links' | 'qr' | 'analytics' | 'settings'>('links');
  const [links, setLinks] = useState<LinkItem[]>(initialLinks);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newLongUrl, setNewLongUrl] = useState('');
  const [modalError, setModalError] = useState('');
  const [settingsEmail, setSettingsEmail] = useState('your@email.com');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [settingsMessage, setSettingsMessage] = useState('');

  // Add short link logic
  function handleCreateLink(e: React.FormEvent) {
    e.preventDefault();
    if (!newLongUrl.trim()) {
      setModalError('Destination URL is required.');
      return;
    }
    setLinks([
      {
        id: Date.now(),
        destination: newLongUrl,
        short: `bit.ly/${Math.random().toString(36).slice(2, 8)}`,
        clicks: 0,
        created: new Date().toISOString().slice(0, 10),
      },
      ...links,
    ]);
    setNewLongUrl('');
    setModalError('');
    setShowModal(false);
  }

  // Filtering logic
  const filteredLinks = search
    ? links.filter(
        l =>
          l.short.toLowerCase().includes(search.toLowerCase()) ||
          l.destination.toLowerCase().includes(search.toLowerCase())
      )
    : links;

  // Settings/save password logic
  function handleSettingsSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      setSettingsMessage('Both password fields are required.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setSettingsMessage('Passwords do not match.');
      return;
    }
    setSettingsMessage('Password updated!');
    setNewPassword('');
    setConfirmPassword('');
  }

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-3 mb-8">
        <button
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm border ${tab === 'links' ? 'bg-[#e7f1ff] text-[#2953ff] border-[#2953ff]' : 'bg-white text-gray-800 border-gray-300'}`}
          onClick={() => setTab('links')}
        >
          <Link2 size={16} /> Links
        </button>
        <button
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm border ${tab === 'qr' ? 'bg-[#e7f1ff] text-[#2953ff] border-[#2953ff]' : 'bg-white text-gray-800 border-gray-300'}`}
          onClick={() => setTab('qr')}
        >
          <QrCode size={16} /> QR Codes
        </button>
        <button
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm border ${tab === 'analytics' ? 'bg-[#e7f1ff] text-[#2953ff] border-[#2953ff]' : 'bg-white text-gray-800 border-gray-300'}`}
          onClick={() => setTab('analytics')}
        >
          <BarChart3 size={16} /> Analytics
        </button>
        <button
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm border ${tab === 'settings' ? 'bg-[#e7f1ff] text-[#2953ff] border-[#2953ff]' : 'bg-white text-gray-800 border-gray-300'}`}
          onClick={() => setTab('settings')}
        >
          <Settings size={16} /> Settings
        </button>
      </div>

      {/* Tab Content */}
      {tab === 'links' && (
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-2">
            <h1 className="text-2xl font-bold text-gray-800">Your Short Links</h1>
            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search links..."
                className="px-3 py-2 border border-gray-300 rounded text-sm"
              />
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 bg-[#2953ff] text-white px-5 py-2 rounded-lg font-semibold hover:bg-[#2244b9]"
              >
                <PlusCircle size={18} /> Create new
              </button>
            </div>
          </div>
          {/* Modal for new link */}
          {showModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
              <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full">
                <h2 className="font-bold text-xl mb-4">Create new short link</h2>
                <form onSubmit={handleCreateLink}>
                  <input
                    type="url"
                    value={newLongUrl}
                    onChange={e => setNewLongUrl(e.target.value)}
                    placeholder="Paste your destination URL"
                    required
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 mb-2"
                  />
                  {modalError && <div className="text-red-600 mb-2 text-sm">{modalError}</div>}
                  <div className="flex gap-2 mt-3">
                    <button type="submit" className="bg-[#2953ff] text-white px-4 py-2 rounded font-semibold hover:bg-[#2244b9]">Shorten link</button>
                    <button type="button" className="px-4 py-2 rounded text-gray-700 hover:bg-gray-100" onClick={() => { setShowModal(false); setModalError(''); }}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}
          <div className="bg-white rounded border border-gray-200">
            <table className="w-full">
              <thead>
                <tr className="border-b text-xs text-gray-600">
                  <th className="py-3 px-4 text-left">Short Link</th>
                  <th className="py-3 px-4 text-left">Destination</th>
                  <th className="py-3 px-4 text-center">Clicks</th>
                  <th className="py-3 px-4 text-center">Created</th>
                  <th className="py-3 px-4 text-center"></th>
                </tr>
              </thead>
              <tbody>
                {filteredLinks.length === 0 ? (
                  <tr><td colSpan={5} className="py-8 text-gray-400 text-center">No links found.</td></tr>
                ) : filteredLinks.map(link => (
                  <tr key={link.id} className="border-b text-sm">
                    <td className="py-3 px-4 font-semibold text-[#2953ff]">
                      <Link href={`/${link.short}`} className="hover:underline">{link.short}</Link>
                    </td>
                    <td className="py-3 px-4 text-[#1a2332]">{link.destination}</td>
                    <td className="py-3 px-4 text-center">{link.clicks}</td>
                    <td className="py-3 px-4 text-center">{link.created}</td>
                    <td className="py-3 px-4 text-center">
                      <button className="text-[#2953ff] hover:underline font-medium flex items-center mx-auto gap-1">
                        <Eye size={16} /> View stats
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'qr' && (
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-8">Your QR Codes</h1>
          <div className="bg-white border rounded-lg p-6 text-gray-600">
            <p>No QR codes yet. Generate QR codes from any short link!</p>
            {/* Add button and modal/QR generator here */}
          </div>
        </div>
      )}

      {tab === 'analytics' && (
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-8">Statistics Overview</h1>
          <div className="bg-white border rounded-lg p-6 text-gray-700">
            <p><strong>Total Links:</strong> {links.length}</p>
            <p><strong>Total Clicks:</strong> {links.reduce((acc, l) => acc + l.clicks, 0)}</p>
            {/* Add charts, time range selection, breakdown logic here */}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-7">Settings & Account</h1>
          <div className="bg-white border rounded-lg p-6 text-gray-700 max-w-lg">
            <h2 className="font-bold text-lg mb-2">Account Email</h2>
            <input
              type="email"
              value={settingsEmail}
              onChange={e => setSettingsEmail(e.target.value)}
              className="border px-3 py-2 rounded w-full text-sm mb-5"
            />
            <h2 className="font-bold text-lg mb-2">Change Password</h2>
            <form className="space-y-3" onSubmit={handleSettingsSubmit}>
              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white"
              />
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white"
              />
              <button className="bg-[#2953ff] text-white px-4 py-2 rounded font-semibold hover:bg-[#1a2853]" type="submit">Save password</button>
              {settingsMessage && (
                <div className={`pt-2 text-sm ${settingsMessage.includes('updated') ? 'text-green-600' : 'text-red-600'}`}>{settingsMessage}</div>
              )}
            </form>
            {/* Add 2FA, profile photo, more settings here */}
          </div>
        </div>
      )}
    </div>
  );
}
