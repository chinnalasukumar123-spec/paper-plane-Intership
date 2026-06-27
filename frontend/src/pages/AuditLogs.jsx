import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ScrollText, 
  Search, 
  RefreshCw, 
  Download, 
  Terminal, 
  User, 
  Server, 
  ShieldAlert,
  Calendar
} from 'lucide-react';
import { api } from '../services/api';

export function AuditLogs({ addToast }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAction, setSelectedAction] = useState('all');

  const fetchLogs = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    else setRefreshing(true);
    
    try {
      const res = await api.get('/auth/audit-logs');
      setLogs(res.data);
    } catch (err) {
      console.error(err);
      addToast('Failed to fetch audit log trace.', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleExportCSV = () => {
    if (logs.length === 0) {
      addToast('No logs available to export.', 'warning');
      return;
    }
    const headers = ['ID', 'Username', 'Action', 'Details', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...logs.map(l => [
        l.id,
        `"${l.username || 'System'}"`,
        `"${l.action}"`,
        `"${(l.details || '').replace(/"/g, '""')}"`,
        `"${l.created_at || ''}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `procurement_audit_logs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast('Audit log exported successfully.', 'success');
  };

  const actionsList = ['all', ...new Set(logs.map(l => l.action))];

  const filteredLogs = logs.filter(l => {
    const matchesSearch = 
      (l.username && l.username.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (l.action && l.action.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (l.details && l.details.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesAction = selectedAction === 'all' || l.action === selectedAction;

    return matchesSearch && matchesAction;
  });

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
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight dark:text-white font-sans flex items-center gap-2">
            <ScrollText className="h-6 w-6 text-blue-600" />
            Security Audit Trail
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Real-time, immutable system state ledger tracking configuration updates, logins, and API triggers.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => fetchLogs(true)}
            disabled={refreshing}
            className="p-2 border border-gray-200 dark:border-gray-700 text-gray-500 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 transition"
            title="Reload trace logs"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
          
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium text-white shadow-xs transition"
          >
            <Download className="h-4 w-4" />
            Export CSV Log
          </button>
        </div>
      </div>

      {/* Filter and search parameters */}
      <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-4 flex flex-col md:flex-row gap-3 shadow-xs">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search payload detail, action type, user..."
            className="w-full pl-9 pr-4 py-1.5 border border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="w-full md:w-56">
          <select
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {actionsList.map(a => (
              <option key={a} value={a}>
                {a === 'all' ? 'All Operations' : a}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Logs output terminal card */}
      <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-gray-900/20 text-gray-450 text-[10px] uppercase font-bold tracking-wider border-b border-gray-100 dark:border-gray-700/50">
                <th className="py-3 px-4 w-28">Timestamp</th>
                <th className="py-3 px-4 w-32">Operator</th>
                <th className="py-3 px-4 w-48">Trigger Action</th>
                <th className="py-3 px-4">Event Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50 text-xs font-mono">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-gray-400 text-sm font-sans">
                    No matching ledger transactions recorded.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((l) => (
                  <tr key={l.id} className="hover:bg-gray-50/30 dark:hover:bg-gray-900/10">
                    <td className="py-3 px-4 text-gray-400 whitespace-nowrap">
                      {l.created_at ? new Date(l.created_at).toISOString().replace('T', ' ').substring(0, 19) : 'Just now'}
                    </td>
                    <td className="py-3 px-4">
                      <span className="flex items-center gap-1.5 text-gray-700 dark:text-gray-300">
                        {l.username === 'System' ? <Server className="h-3.5 w-3.5 text-indigo-500 shrink-0" /> : <User className="h-3.5 w-3.5 text-blue-500 shrink-0" />}
                        {l.username || 'System'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                        l.action.toLowerCase().includes('delete') || l.action.toLowerCase().includes('cancel')
                          ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-600'
                          : l.action.toLowerCase().includes('login')
                          ? 'bg-blue-50 dark:bg-blue-950/20 text-blue-600'
                          : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600'
                      }`}>
                        {l.action}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-650 dark:text-gray-350 font-sans text-xs">
                      {l.details}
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
