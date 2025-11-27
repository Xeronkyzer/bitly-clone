'use client';

import { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';

type QRItem = {
  id: string;
  url: string;
  qrUrl: string;
  scans: number;
  created: string;
};

export default function QRCodesPage() {
  const [url, setUrl] = useState('');
  const [qrs, setQrs] = useState<QRItem[]>([]);
  const [message, setMessage] = useState('');

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) {
      setMessage('Please enter a URL');
      return;
    }

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;
    const newQR: QRItem = {
      id: Date.now().toString(),
      url,
      qrUrl,
      scans: 0,
      created: new Date().toLocaleDateString(),
    };

    setQrs([newQR, ...qrs]);
    setUrl('');
    setMessage('QR Code generated!');
    setTimeout(() => setMessage(''), 3000);
  }

  function handleDownload(qrUrl: string, url: string) {
    const link = document.createElement('a');
    link.href = qrUrl;
    link.download = `qr-${url.substring(0, 20)}.png`;
    link.click();
  }

  function handleDelete(id: string) {
    setQrs(qrs.filter(q => q.id !== id));
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">QR Code Generator</h1>

      {/* Generate Form */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <form onSubmit={handleGenerate}>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Enter URL or text to generate QR Code
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-[#2953ff] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2244b9] transition"
            >
              Generate QR
            </button>
          </div>
          {message && (
            <div className="mt-3 text-sm text-green-600 font-medium">{message}</div>
          )}
        </form>
      </div>

      {/* QR Codes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {qrs.length === 0 ? (
          <div className="col-span-full bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">
            No QR codes yet. Generate your first one above!
          </div>
        ) : (
          qrs.map(qr => (
            <div key={qr.id} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex justify-center mb-4">
                <img src={qr.qrUrl} alt="QR Code" className="w-48 h-48 border border-gray-200 rounded-lg" />
              </div>
              <div className="text-sm text-gray-700 mb-2 truncate" title={qr.url}>
                <strong>URL:</strong> {qr.url}
              </div>
              <div className="text-sm text-gray-500 mb-4">
                <strong>Scans:</strong> {qr.scans} | <strong>Created:</strong> {qr.created}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleDownload(qr.qrUrl, qr.url)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <Download size={16} /> Download
                </button>
                <button
                  onClick={() => handleDelete(qr.id)}
                  className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
