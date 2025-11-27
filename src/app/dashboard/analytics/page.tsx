'use client';

import { BarChart3, TrendingUp, MousePointerClick } from 'lucide-react';

export default function AnalyticsPage() {
  // Mock data - replace with real data from your state/API
  const stats = {
    totalLinks: 0,
    totalQRs: 0,
    totalClicks: 0,
    avgCTR: '0%',
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Analytics Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="text-blue-600" size={24} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.totalLinks}</div>
          <div className="text-sm text-gray-500">Total Links</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="text-orange-600" size={24} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.totalQRs}</div>
          <div className="text-sm text-gray-500">QR Codes</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <MousePointerClick className="text-green-600" size={24} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.totalClicks}</div>
          <div className="text-sm text-gray-500">Total Clicks</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-purple-600" size={24} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.avgCTR}</div>
          <div className="text-sm text-gray-500">Avg. CTR</div>
        </div>
      </div>

      {/* Activity Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Recent Activity</h2>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Link/QR</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Clicks/Scans</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                No activity yet. Create links or QR codes to see analytics here.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
