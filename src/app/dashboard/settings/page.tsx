'use client';

import { useState } from 'react';
import { User2, Mail, Lock, Bell, Shield, Smartphone, Key, Eye, EyeOff } from 'lucide-react';

type SettingsTab = 'profile' | 'security' | 'notifications' | 'privacy';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [message, setMessage] = useState('');

  // Profile State
  const [displayName, setDisplayName] = useState('User Name');
  const [email, setEmail] = useState('user@email.com');
  const [bio, setBio] = useState('');

  // Security State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [sessions, setSessions] = useState([
    { id: '1', device: 'Chrome on Windows', location: 'Mumbai, India', lastActive: '2 hours ago', current: true },
    { id: '2', device: 'Safari on iPhone', location: 'Delhi, India', lastActive: '1 day ago', current: false },
  ]);

  // Notifications State
  const [emailNotifications, setEmailNotifications] = useState({
    linkClicks: true,
    qrScans: true,
    weeklyReport: false,
    securityAlerts: true,
    productUpdates: false,
  });
  const [pushNotifications, setPushNotifications] = useState({
    linkClicks: false,
    qrScans: false,
    securityAlerts: true,
  });

  // Privacy State
  const [profileVisibility, setProfileVisibility] = useState<'public' | 'private'>('private');
  const [analyticsTracking, setAnalyticsTracking] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);

  // Handlers
  function showMessage(msg: string) {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  }

  function handleProfileUpdate(e: React.FormEvent) {
    e.preventDefault();
    showMessage('Profile updated successfully!');
  }

  function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      showMessage('All password fields are required!');
      return;
    }
    if (newPassword !== confirmPassword) {
      showMessage('New passwords do not match!');
      return;
    }
    if (newPassword.length < 8) {
      showMessage('Password must be at least 8 characters!');
      return;
    }
    showMessage('Password changed successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  }

  function handleToggle2FA() {
    setTwoFactorEnabled(!twoFactorEnabled);
    showMessage(twoFactorEnabled ? 'Two-factor authentication disabled' : 'Two-factor authentication enabled');
  }

  function handleRevokeSession(id: string) {
    setSessions(sessions.filter(s => s.id !== id));
    showMessage('Session revoked successfully');
  }

  function handleNotificationsSave() {
    showMessage('Notification preferences saved!');
  }

  function handlePrivacySave() {
    showMessage('Privacy settings saved!');
  }

  function handleDeleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      showMessage('Account deletion initiated. You will receive a confirmation email.');
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-4 sticky top-8">
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                  activeTab === 'profile' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <User2 size={18} /> Profile
              </button>
              <button
                onClick={() => setActiveTab('security')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                  activeTab === 'security' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Lock size={18} /> Security
              </button>
              <button
                onClick={() => setActiveTab('notifications')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                  activeTab === 'notifications' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Bell size={18} /> Notifications
              </button>
              <button
                onClick={() => setActiveTab('privacy')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                  activeTab === 'privacy' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Shield size={18} /> Privacy
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Success Message */}
          {message && (
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg font-medium">
              {message}
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <User2 size={20} /> Profile Information
                </h2>
                <form onSubmit={handleProfileUpdate} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={e => setDisplayName(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <Mail size={16} /> Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Bio
                    </label>
                    <textarea
                      value={bio}
                      onChange={e => setBio(e.target.value)}
                      rows={3}
                      placeholder="Tell us about yourself..."
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#2953ff] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2244b9] transition"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            </>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <>
              {/* Change Password */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Lock size={20} /> Change Password
                </h2>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={e => setCurrentPassword(e.target.value)}
                        className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      >
                        {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                        className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      >
                        {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Must be at least 8 characters</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#2953ff] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2244b9] transition"
                  >
                    Update Password
                  </button>
                </form>
              </div>

              {/* Two-Factor Authentication */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Key size={20} /> Two-Factor Authentication
                </h2>
                <p className="text-gray-600 mb-4">
                  Add an extra layer of security to your account by enabling two-factor authentication.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone size={20} className="text-gray-500" />
                    <div>
                      <div className="font-semibold text-gray-800">Authenticator App</div>
                      <div className="text-sm text-gray-500">
                        {twoFactorEnabled ? 'Currently enabled' : 'Not enabled'}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleToggle2FA}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      twoFactorEnabled
                        ? 'bg-red-50 text-red-600 hover:bg-red-100'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {twoFactorEnabled ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </div>

              {/* Active Sessions */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Active Sessions</h2>
                <p className="text-gray-600 mb-4">
                  Manage your active sessions across different devices.
                </p>
                <div className="space-y-3">
                  {sessions.map(session => (
                    <div key={session.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-800 flex items-center gap-2">
                          {session.device}
                          {session.current && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-500">{session.location}</div>
                        <div className="text-xs text-gray-400">Last active: {session.lastActive}</div>
                      </div>
                      {!session.current && (
                        <button
                          onClick={() => handleRevokeSession(session.id)}
                          className="text-red-600 hover:text-red-700 font-medium text-sm"
                        >
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Mail size={20} /> Email Notifications
                </h2>
                <div className="space-y-4">
                  {Object.entries(emailNotifications).map(([key, value]) => (
                    <label key={key} className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-semibold text-gray-800 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                        <div className="text-sm text-gray-500">
                          Receive email updates about {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={() => setEmailNotifications({ ...emailNotifications, [key]: !value })}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Bell size={20} /> Push Notifications
                </h2>
                <div className="space-y-4">
                  {Object.entries(pushNotifications).map(([key, value]) => (
                    <label key={key} className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-semibold text-gray-800 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                        <div className="text-sm text-gray-500">
                          Receive push notifications about {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={() => setPushNotifications({ ...pushNotifications, [key]: !value })}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handleNotificationsSave}
                className="bg-[#2953ff] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2244b9] transition"
              >
                Save Preferences
              </button>
            </>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Shield size={20} /> Privacy Settings
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block font-semibold text-gray-800 mb-2">
                      Profile Visibility
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="visibility"
                          checked={profileVisibility === 'public'}
                          onChange={() => setProfileVisibility('public')}
                          className="w-4 h-4 text-blue-600"
                        />
                        <div>
                          <div className="font-medium text-gray-800">Public</div>
                          <div className="text-sm text-gray-500">Anyone can see your profile</div>
                        </div>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="visibility"
                          checked={profileVisibility === 'private'}
                          onChange={() => setProfileVisibility('private')}
                          className="w-4 h-4 text-blue-600"
                        />
                        <div>
                          <div className="font-medium text-gray-800">Private</div>
                          <div className="text-sm text-gray-500">Only you can see your profile</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-semibold text-gray-800">Analytics Tracking</div>
                        <div className="text-sm text-gray-500">
                          Allow us to collect anonymous usage data to improve our service
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={analyticsTracking}
                        onChange={() => setAnalyticsTracking(!analyticsTracking)}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                      />
                    </label>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-semibold text-gray-800">Data Sharing</div>
                        <div className="text-sm text-gray-500">
                          Share your data with third-party partners for better experience
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={dataSharing}
                        onChange={() => setDataSharing(!dataSharing)}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Data Management</h2>
                <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                    <div className="font-semibold text-gray-800">Download Your Data</div>
                    <div className="text-sm text-gray-500">Export all your data in JSON format</div>
                  </button>
                  <button className="w-full text-left px-4 py-3 border border-red-300 rounded-lg hover:bg-red-50 transition">
                    <div className="font-semibold text-red-600">Delete Account</div>
                    <div className="text-sm text-gray-500">Permanently delete your account and all data</div>
                  </button>
                </div>
              </div>

              <button
                onClick={handlePrivacySave}
                className="bg-[#2953ff] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2244b9] transition"
              >
                Save Settings
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
