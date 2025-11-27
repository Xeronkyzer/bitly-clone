'use client';

import { useState } from 'react';

interface Email {
  email: string;
  verified: boolean;
  primary: boolean;
}

export default function DashboardSettingsPage() {
  // Display Name logic
  const [displayName, setDisplayName] = useState('Your Name');
  const [editingName, setEditingName] = useState(false);
  const [pendingName, setPendingName] = useState(displayName);

  // Email logic
  const [emails, setEmails] = useState<Email[]>([
    { email: 'your@email.com', verified: true, primary: true },
  ]);
  const [addingEmail, setAddingEmail] = useState(false);
  const [newEmailInput, setNewEmailInput] = useState('');

  // Functions (no errors, type safe)
  function startEditingName() {
    setPendingName(displayName);
    setEditingName(true);
  }
  function saveName() {
    if (pendingName.trim()) setDisplayName(pendingName.trim());
    setEditingName(false);
  }
  function addEmail() {
    const email = newEmailInput.trim();
    if (
      email &&
      !emails.some(e => e.email.toLowerCase() === email.toLowerCase())
    ) {
      setEmails([
        ...emails,
        { email, verified: false, primary: false }
      ]);
      setNewEmailInput('');
      setAddingEmail(false);
    }
  }
  function setPrimary(idx: number) {
    setEmails(
      emails.map((e, i) => ({
        ...e,
        primary: i === idx,
      }))
    );
  }
  function removeEmail(idx: number) {
    let newArr = emails.filter((_, i) => i !== idx);
    // If removed primary, set first verified as primary
    if (!newArr.some(e => e.primary) && newArr.length > 0) {
      const firstVerifiedIdx = newArr.findIndex(e => e.verified);
      if (firstVerifiedIdx !== -1)
        newArr = newArr.map((e, i) => ({ ...e, primary: i === firstVerifiedIdx }));
      else
        newArr[0].primary = true;
    }
    setEmails(newArr);
  }
  function markVerified(idx: number) {
    setEmails(
      emails.map((e, i) => (i === idx ? { ...e, verified: true } : e))
    );
  }

  // Sidebar links for theming
  const sidebarLinks = [
    { label: 'Profile', selected: true },
    { label: 'Integrations', selected: false },
  ];
  const accountLinks = [
    'Account details',
    'Billing and usage',
    'Users',
    'Groups',
  ];

  return (
    <div className="flex gap-10">
      {/* Sidebar */}
      <aside className="w-64 min-w-[220px] bg-white rounded-xl border border-gray-100 py-5 px-3">
        <div className="mb-5">
          <div className="text-xs font-bold mb-1 text-gray-800">Your settings</div>
          {sidebarLinks.map(link => (
            <button
              key={link.label}
              className={`block w-full text-left rounded px-3 py-2 text-sm font-bold ${
                link.selected ? 'bg-[#e7f1ff] text-[#2953ff]' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >{link.label}</button>
          ))}
        </div>
        <div>
          <div className="text-xs font-bold mb-1 text-gray-800">Account settings</div>
          <div className="px-3 py-2 text-gray-500 text-xs font-bold bg-gray-50 rounded mb-2">Org settings ▼</div>
          {accountLinks.map(l => (
            <button
              key={l}
              className="block w-full text-left rounded px-3 py-2 text-gray-600 text-sm hover:bg-gray-100"
            >{l}</button>
          ))}
        </div>
      </aside>

      {/* Main profile/settings logic */}
      <section className="flex-1 bg-white rounded-xl border border-gray-100 p-8">
        <h1 className="text-2xl font-extrabold text-gray-800 mb-2">Profile</h1>
        <h2 className="text-lg font-semibold text-gray-600 mb-2">Preferences</h2>
        {/* Display Name Feature */}
        <div className="mb-7">
          <label className="block text-xs font-bold text-gray-700 mb-2">Display name</label>
          {editingName ? (
            <div className="flex items-center gap-2">
              <input
                value={pendingName}
                onChange={e => setPendingName(e.target.value)}
                className="border px-3 py-2 rounded w-60 text-sm bg-white"
                autoFocus
              />
              <button
                className="bg-[#e7f1ff] text-[#2953ff] px-4 py-2 rounded font-semibold text-sm"
                onClick={saveName}
              >Save</button>
              <button className="text-xs text-gray-500 hover:underline" onClick={() => setEditingName(false)}>Cancel</button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <input
                value={displayName}
                readOnly
                className="border px-3 py-2 rounded w-60 text-sm bg-gray-50 cursor-not-allowed"
              />
              <button className="bg-[#e7f1ff] text-[#2953ff] px-4 py-2 rounded font-semibold text-sm" onClick={startEditingName}>Edit</button>
            </div>
          )}
        </div>

        {/* Emails Feature */}
        <h2 className="text-lg font-semibold text-gray-600 mb-2">Email addresses</h2>
        <table className="min-w-[400px] w-full mb-3">
          <thead>
            <tr className="text-xs font-bold text-gray-700 border-b border-gray-100">
              <th className="py-2 text-left">Email address</th>
              <th className="py-2 text-left">Verified</th>
              <th className="py-2 text-left">Primary</th>
              <th className="py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {emails.map((e, idx) => (
              <tr key={e.email} className="text-sm border-b border-gray-50">
                <td className="py-2 text-[#222]">{e.email}</td>
                <td className="py-2">
                  {e.verified ? (
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">Verified</span>
                  ) : (
                    <button className="bg-yellow-50 text-yellow-700 px-2 py-1 rounded text-xs font-semibold" onClick={() => markVerified(idx)}>Verify</button>
                  )}
                </td>
                <td className="py-2">
                  <input
                    type="radio"
                    checked={e.primary}
                    onChange={() => setPrimary(idx)}
                  />
                </td>
                <td className="py-2">
                  <button className="text-xs text-red-500 hover:underline" onClick={() => removeEmail(idx)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {addingEmail ? (
          <div className="flex items-center gap-2 mt-2">
            <input
              type="email"
              value={newEmailInput}
              onChange={e => setNewEmailInput(e.target.value)}
              placeholder="Enter email"
              className="border px-3 py-2 rounded w-64 text-sm"
            />
            <button className="bg-[#2953ff] text-white px-4 py-2 rounded font-semibold text-sm hover:bg-[#193879]" onClick={addEmail}>Add</button>
            <button className="text-gray-600 px-2 py-1 hover:underline" onClick={() => setAddingEmail(false)}>Cancel</button>
          </div>
        ) : (
          <button className="bg-[#e7f1ff] text-[#2953ff] px-4 py-2 rounded font-semibold text-sm hover:bg-[#d1e6ff]" onClick={() => setAddingEmail(true)}>Add new email</button>
        )}
      </section>
    </div>
  );
}
