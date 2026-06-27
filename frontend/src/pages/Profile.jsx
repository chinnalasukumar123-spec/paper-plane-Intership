import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Mail, 
  Shield, 
  Calendar, 
  Key, 
  Check, 
  RefreshCw, 
  Lock, 
  Eye, 
  EyeOff,
  UserCheck2
} from 'lucide-react';
import { api } from '../services/api';

export function Profile({ addToast }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');

  // Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');

  // Password fields
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await api.get('/auth/me');
      const user = res.data.user;
      setProfile(user);
      setName(user.name || '');
      setEmail(user.email || '');
      setUsername(user.username || '');
    } catch (err) {
      console.error(err);
      setError('Failed to fetch your account profile details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) {
      addToast('Username and Email are strictly required.', 'error');
      return;
    }
    setUpdating(true);
    try {
      const res = await api.post('/auth/update-profile', { 
        name: name.trim(),
        username: username.trim(),
        email: email.trim()
      });
      const updatedUser = res.data.user;
      setProfile(updatedUser);
      localStorage.setItem('paperplane_user_data', JSON.stringify(updatedUser));
      addToast('Account profile updated successfully!', 'success');
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to update profile.', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      addToast('Please fill in all password fields.', 'warning');
      return;
    }
    if (newPassword !== confirmPassword) {
      addToast('New passwords do not match.', 'error');
      return;
    }
    setUpdating(true);
    try {
      await api.post('/auth/change-password', { oldPassword, newPassword });
      addToast('Password updated successfully!', 'success');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to update password.', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: 'None', color: 'bg-gray-200' };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) score++;

    if (score <= 2) return { score, label: 'Weak', color: 'bg-rose-500' };
    if (score <= 4) return { score, label: 'Moderate', color: 'bg-amber-500' };
    return { score, label: 'Strong & Secure', color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength(newPassword);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <RefreshCw className="animate-spin h-7 w-7 text-gray-500" />
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight dark:text-white font-sans">Account Profile</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your active identity credentials, security keys, and general profile.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column: Quick details */}
        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs h-fit text-center space-y-4">
          <div className="h-20 w-20 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mx-auto">
            <User className="h-10 w-10" />
          </div>
          <div>
            <h2 className="font-semibold text-lg text-gray-900 dark:text-white">{profile?.name || 'Administrator'}</h2>
            <p className="text-xs font-mono text-gray-400 mt-1">@{profile?.username || 'admin'}</p>
          </div>
          
          <div className="border-t border-gray-100 dark:border-gray-700/50 pt-4 text-left space-y-3 text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2.5">
              <Shield className="h-4 w-4 text-gray-400" />
              <span>Role: <strong className="text-blue-600 uppercase font-mono">{profile?.role || 'admin'}</strong></span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-gray-400" />
              <span className="truncate">{profile?.email || 'admin@paperplane.com'}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span>Joined: {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* Right column: Form editors */}
        <div className="md:col-span-2 space-y-6">
          {/* Profile form */}
          <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-base">Personal Details</h3>
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Full Name</label>
                  <input 
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-750 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="E.g. Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Username</label>
                  <input 
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-750 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Username"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Email Address</label>
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-750 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="admin@paperplane.com"
                  required
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={updating}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-xs disabled:opacity-50 transition"
                >
                  {updating ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>

          {/* Password upgrade form */}
          <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-base">Security Upgrade</h3>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Current Password</label>
                <div className="relative">
                  <input 
                    type={showOld ? 'text' : 'password'}
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="w-full pl-3.5 pr-10 py-2 text-sm border border-gray-300 dark:border-gray-750 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter current active password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowOld(!showOld)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showOld ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">New Password</label>
                  <div className="relative">
                    <input 
                      type={showNew ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full pl-3.5 pr-10 py-2 text-sm border border-gray-300 dark:border-gray-750 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Min 8 characters"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                    >
                      {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Confirm New Password</label>
                  <div className="relative">
                    <input 
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-3.5 pr-10 py-2 text-sm border border-gray-300 dark:border-gray-750 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Repeat new password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Password strength analysis bar */}
              {newPassword && (
                <div className="space-y-1.5 p-3.5 bg-gray-50 dark:bg-gray-900/30 rounded-lg">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Strength Index:</span>
                    <strong className={
                      strength.score <= 2 ? 'text-rose-500' : strength.score <= 4 ? 'text-amber-500' : 'text-emerald-500'
                    }>{strength.label}</strong>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${strength.color} transition-all duration-300`} 
                      style={{ width: `${(strength.score / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={updating}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-xs disabled:opacity-50 transition"
                >
                  {updating ? 'Processing...' : 'Change Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
