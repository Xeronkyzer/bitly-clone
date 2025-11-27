'use client';

import Link from 'next/link';
import { Link2, QrCode, BarChart3, TrendingUp } from 'lucide-react';

export default function DashboardHome() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Welcome to Your Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Link2 className="text-blue-600" size={24} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">0</div>
          <div className="text-sm text-gray-500">Total Links</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <QrCode className="text-orange-600" size={24} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">0</div>
          <div className="text-sm text-gray-500">QR Codes</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-green-600" size={24} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">0</div>
          <div className="text-sm text-gray-500">Total Clicks</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="text-purple-600" size={24} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">0</div>
          <div className="text-sm text-gray-500">Avg. CTR</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Get Started</h2>
        <p className="text-gray-600 mb-6">Create your first short link or QR code to begin tracking analytics</p>
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard/links" className="bg-[#2953ff] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#2244b9] transition">
            Create Link
          </Link>
          <Link href="/dashboard/qr-codes" className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
            Generate QR
          </Link>
        </div>
      </div>
    </div>
  );
}
