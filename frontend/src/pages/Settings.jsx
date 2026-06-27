import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Settings as SettingsIcon, 
  Sun, 
  Moon, 
  Bell, 
  ShieldAlert, 
  Database, 
  Key, 
  Check, 
  RefreshCw,
  Download,
  Terminal,
  Server
} from 'lucide-react';
import { api } from '../services/api';

export function Settings({ addToast }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('paperplane_theme') || 'light');
  const [notifLevel, setNotifLevel] = useState('all');
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [dbStatus, setDbStatus] = useState(null);
  const [loadingDb, setLoadingDb] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('paperplane_theme', theme);
  }, [theme]);

  const fetchDbDebug = async () => {
    setLoadingDb(true);
    try {
      const res = await api.get('/auth/debug-db');
      setDbStatus(res.data);
    } catch (err) {
      console.error('Error debugging DB:', err);
    } finally {
      setLoadingDb(false);
    }
  };

  useEffect(() => {
    fetchDbDebug();
  }, []);

  const handleExportDb = () => {
    // Save backup JSON file
    try {
      const dbFile = localStorage.getItem('database_persisted.json');
      if (!dbFile) {
        addToast('No local cache file found to back up.', 'warning');
        return;
      }
      const blob = new Blob([dbFile], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `paperplane_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addToast('Backup downloaded successfully!', 'success');
    } catch (e) {
      addToast('Failed to trigger file download.', 'error');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight dark:text-white font-sans">System Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Configure global application variables, themes, backups, and credentials.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Navigation list */}
        <div className="space-y-1">
          <div className="p-3.5 bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-600 rounded-r-lg text-blue-900 dark:text-blue-300 font-semibold text-sm">
            General Configuration
          </div>
        </div>

        {/* Form settings */}
        <div className="md:col-span-2 space-y-6">
          {/* Theme Settings */}
          <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
            <h3 className="font-semibold text-gray-900 dark:text-white text-base mb-3 flex items-center gap-2">
              <Sun className="h-4 w-4 text-amber-500" />
              Appearance & Theme
            </h3>
            <p className="text-xs text-gray-400 mb-4">Select your preferred user interface lighting skin.</p>
            
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setTheme('light')}
                className={`p-4 border rounded-xl flex flex-col items-center gap-2 font-medium text-sm transition ${
                  theme === 'light' 
                    ? 'border-blue-600 bg-blue-50/20 text-blue-600' 
                    : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-750'
                }`}
              >
                <Sun className="h-5 w-5" />
                Light Canvas
              </button>
              
              <button
                onClick={() => setTheme('dark')}
                className={`p-4 border rounded-xl flex flex-col items-center gap-2 font-medium text-sm transition ${
                  theme === 'dark' 
                    ? 'border-blue-600 bg-blue-900/20 text-blue-400' 
                    : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-750'
                }`}
              >
                <Moon className="h-5 w-5" />
                Dark Canvas
              </button>
            </div>
          </div>

          {/* Database Diagnostics */}
          <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-900 dark:text-white text-base flex items-center gap-2">
                <Database className="h-4 w-4 text-emerald-500" />
                Database Engine Status
              </h3>
              <button
                onClick={fetchDbDebug}
                disabled={loadingDb}
                className="p-1 text-gray-400 hover:text-blue-600 rounded transition"
              >
                <RefreshCw className={`h-4 w-4 ${loadingDb ? 'animate-spin' : ''}`} />
              </button>
            </div>
            <p className="text-xs text-gray-400 mb-4">Displaying parameters of your persistent data stack connector.</p>

            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-750 font-mono text-xs space-y-2 text-gray-600 dark:text-gray-350">
              <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-1.5">
                <span>Database Name:</span>
                <strong className="text-gray-800 dark:text-white">{dbStatus?.env?.database || 'vendor_po_management'}</strong>
              </div>
              <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-1.5">
                <span>Database Dialect:</span>
                <strong className="text-blue-600">MySQL / AlaSQL Hybrid</strong>
              </div>
              <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-1.5">
                <span>Database Host:</span>
                <span className="text-gray-800 dark:text-white">{dbStatus?.env?.host || 'Sandboxed Sandbox Host'}</span>
              </div>
              <div className="flex justify-between">
                <span>Port Endpoint:</span>
                <span className="text-gray-800 dark:text-white">{dbStatus?.env?.port || '3306 (Fallback)'}</span>
              </div>
            </div>
          </div>

          {/* Notifications Preferences */}
          <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
            <h3 className="font-semibold text-gray-900 dark:text-white text-base mb-3 flex items-center gap-2">
              <Bell className="h-4 w-4 text-blue-500" />
              Notifications Level
            </h3>
            <p className="text-xs text-gray-400 mb-4">Control how many alert notifications pop up on your dashboard.</p>

            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-gray-100 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50/50">
                <input 
                  type="radio" 
                  name="notif" 
                  checked={notifLevel === 'all'}
                  onChange={() => setNotifLevel('all')}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <span className="block text-sm font-semibold text-gray-800 dark:text-white">All Events</span>
                  <span className="block text-xs text-gray-400 mt-0.5">Alert on order creation, deliveries, user registration, and systems.</span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 border border-gray-100 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50/50">
                <input 
                  type="radio" 
                  name="notif" 
                  checked={notifLevel === 'critical'}
                  onChange={() => setNotifLevel('critical')}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <span className="block text-sm font-semibold text-gray-800 dark:text-white">Critical & Warning Alerts Only</span>
                  <span className="block text-xs text-gray-400 mt-0.5">Filter out informational logs, and only alert on delivery discrepancies and pending settlements.</span>
                </div>
              </label>
            </div>
          </div>

          {/* Data Backup */}
          <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
            <h3 className="font-semibold text-gray-900 dark:text-white text-base mb-3 flex items-center gap-2">
              <Download className="h-4 w-4 text-indigo-500" />
              Export Local Catalog Schema
            </h3>
            <p className="text-xs text-gray-400 mb-4">Download a JSON backup of your current database structure for restoration.</p>
            
            <button
              onClick={handleExportDb}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition"
            >
              <Download className="h-4 w-4" />
              Backup to Local JSON
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
