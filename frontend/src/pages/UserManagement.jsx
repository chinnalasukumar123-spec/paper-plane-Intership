import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  UserPlus, 
  Trash2, 
  ShieldCheck, 
  Mail, 
  RefreshCw, 
  AlertCircle,
  Eye, 
  EyeOff,
  UserCheck2,
  Lock,
  Search,
  Plus
} from 'lucide-react';
import { api } from '../services/api';

export function UserManagement({ addToast }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // New user form states
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/auth/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      setError('Access denied. Administrator privileges are required to inspect the system registry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteUser = async (id, uname) => {
    if (!window.confirm(`Are you absolutely sure you want to permanently delete user "${uname}"?`)) {
      return;
    }
    try {
      await api.delete(`/auth/users/${id}`);
      addToast(`User ${uname} deleted successfully.`, 'success');
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to delete user.', 'error');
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

  const strength = getPasswordStrength(password);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || !password.trim()) {
      addToast('Please fill in all required credentials.', 'warning');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post('/auth/users', {
        name: name.trim(),
        username: username.trim(),
        email: email.trim(),
        password: password.trim(),
        role
      });
      addToast(`User ${res.data.username} successfully registered!`, 'success');
      setUsers([...users, res.data].sort((a,b) => a.username.localeCompare(b.username)));
      
      // Reset form
      setName('');
      setEmail('');
      setUsername('');
      setPassword('');
      setRole('user');
      setShowAddForm(false);
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to register new user.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredUsers = users.filter(u => 
    (u.name && u.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <RefreshCw className="animate-spin h-7 w-7 text-gray-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto text-center p-6 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-2xl mt-12">
        <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-3" />
        <h3 className="font-semibold text-red-800 dark:text-red-300">Registry Access Refused</h3>
        <p className="text-sm text-red-600 dark:text-red-400 mt-1 mb-4">{error}</p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight dark:text-white font-sans font-sans">User Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Audit active directory credentials, revoke sessions, and issue new accounts.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-xs transition"
        >
          <UserPlus className="h-4 w-4" />
          Add User
        </button>
      </div>

      {/* Slide-out or collapsible form */}
      {showAddForm && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs max-w-2xl"
        >
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-base">Register System Account</h3>
          <form onSubmit={handleCreateUser} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Full Name</label>
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 border border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="E.g. Johnathan Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Username *</label>
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2 border border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="jdoe"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Email Address *</label>
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 border border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="jdoe@paperplane.com"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Security Role</label>
                <select 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2 border border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="user">User / Specialist</option>
                  <option value="admin">Administrator / Lead</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">System Password *</label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-3.5 pr-10 py-2 border border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Set account password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {password && (
              <div className="space-y-1.5 p-3.5 bg-gray-50 dark:bg-gray-900/40 rounded-lg">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-medium">Strength analysis:</span>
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

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-xs disabled:opacity-50 transition"
              >
                {submitting ? 'Registering...' : 'Register Account'}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Directory catalog */}
      <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl shadow-xs overflow-hidden">
        {/* Search Header */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-700/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search directory..."
              className="w-full pl-9 pr-4 py-1.5 border border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <span className="text-xs text-gray-400 font-mono">Found: {filteredUsers.length} active records</span>
        </div>

        {/* Desktop Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-gray-900/20 text-gray-450 text-[10px] uppercase font-bold tracking-wider border-b border-gray-100 dark:border-gray-700/50">
                <th className="py-3 px-4">User Details</th>
                <th className="py-3 px-4">Username</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">System Role</th>
                <th className="py-3 px-4">Registered On</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50 text-sm">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-400 text-sm">
                    No active user directory records matched your query.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50/30 dark:hover:bg-gray-900/10">
                    <td className="py-3.5 px-4 font-semibold text-gray-900 dark:text-white">
                      {u.name || 'System Account'}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-gray-500 dark:text-gray-400">
                      @{u.username}
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 dark:text-gray-400">
                      {u.email}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${
                        u.role === 'admin' 
                          ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' 
                          : 'bg-gray-50 dark:bg-gray-700/20 text-gray-650'
                      }`}>
                        <ShieldCheck className="h-3 w-3" />
                        {u.role === 'admin' ? 'Administrator' : 'Specialist'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-gray-400">
                      {u.created_at ? new Date(u.created_at).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleDeleteUser(u.id, u.username)}
                        className="p-1 text-gray-400 hover:text-red-500 rounded-lg transition"
                        title="Delete User permanently"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
