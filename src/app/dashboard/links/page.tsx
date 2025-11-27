'use client';

import { useState } from 'react';
import { Clipboard, BarChart2, Trash2, ExternalLink } from 'lucide-react';

type LinkItem = {
  id: string;
  original: string;
  short: string;
  clicks: number;
  created: string;
};

export default function LinksPage() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');

  function generateShortCode() {
    return Math.random().toString(36).substring(2, 8);
  }

  function handleCreateLink(e: React.FormEvent) {
    e.preventDefault();
    if (!originalUrl.trim()) {
      setMessage('Please enter a URL or text');
      return;
    }

    const newLink: LinkItem = {
      id: Date.now().toString(),
      original: originalUrl,
      short: `bit.ly/${generateShortCode()}`,
      clicks: 0,
      created: new Date().toLocaleDateString(),
    };

    setLinks([newLink, ...links]);
    setOriginalUrl('');
    setMessage('Link created successfully!');
    setTimeout(() => setMessage(''), 3000);
  }

  function handleCopy(short: string) {
    navigator.clipboard.writeText(`https://${short}`);
    setMessage('Copied to clipboard!');
    setTimeout(() => setMessage(''), 2000);
  }

  function handleDelete(id: string) {
    setLinks(links.filter(l => l.id !== id));
    setMessage('Link deleted');
    setTimeout(() => setMessage(''), 2000);
  }

  const filteredLinks = search
    ? links.filter(l => 
        l.short.toLowerCase().includes(search.toLowerCase()) ||
        l.original.toLowerCase().includes(search.toLowerCase())
      )
    : links;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Your Short Links</h1>

      {/* Create Form */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <form onSubmit={handleCreateLink}>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Paste your long URL or text
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={originalUrl}
              onChange={e => setOriginalUrl(e.target.value)}
              placeholder="https://example.com/your-long-url"
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-[#2953ff] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2244b9] transition"
            >
              Shorten
            </button>
          </div>
          {message && (
            <div className="mt-3 text-sm text-green-600 font-medium">{message}</div>
          )}
        </form>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search links..."
          className="px-4 py-2 border border-gray-300 rounded-lg w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Links Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Short Link</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Original URL</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Clicks</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Created</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredLinks.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                  No links yet. Create your first one above!
                </td>
              </tr>
            ) : (
              filteredLinks.map(link => (
                <tr key={link.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <a href={`https://${link.short}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
                        {link.short}
                      </a>
                      <ExternalLink size={14} className="text-gray-400" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700 max-w-md truncate" title={link.original}>
                    {link.original}
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700">{link.clicks}</td>
                  <td className="px-6 py-4 text-center text-gray-500 text-sm">{link.created}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleCopy(link.short)}
                        className="p-2 hover:bg-gray-100 rounded transition"
                        title="Copy link"
                      >
                        <Clipboard size={16} className="text-gray-600" />
                      </button>
                      <button
                        className="p-2 hover:bg-gray-100 rounded transition"
                        title="View analytics"
                      >
                        <BarChart2 size={16} className="text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(link.id)}
                        className="p-2 hover:bg-red-50 rounded transition"
                        title="Delete link"
                      >
                        <Trash2 size={16} className="text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
