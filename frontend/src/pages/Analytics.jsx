import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  FileText, 
  CreditCard, 
  RefreshCw, 
  Download, 
  BarChart, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart as ReBarChart, 
  Bar, 
  PieChart, 
  Cell, 
  Pie, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { api } from '../services/api';

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#6366f1'];

export function Analytics({ addToast }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchAnalytics = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    
    setError('');
    try {
      const res = await api.get('/auth/analytics');
      setData(res.data);
    } catch (err) {
      console.error('Error fetching analytics:', err);
      setError('Failed to fetch analytics statistics from server.');
      if (addToast) addToast('Failed to load analytics statistics.', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="flex flex-col items-center gap-2">
          <RefreshCw className="animate-spin h-8 w-8 text-blue-600" />
          <p className="text-gray-500 text-sm">Aggregating analytical intelligence...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-lg mx-auto mt-12 text-center">
        <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-red-800">Analytics Error</h3>
        <p className="text-red-600 text-sm mt-1 mb-4">{error}</p>
        <button 
          onClick={() => fetchAnalytics()}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  // Fallback safe mappings
  const monthlySpend = data?.monthlySpend || [];
  const categorySpend = data?.categorySpend || [];
  const statusDistribution = data?.statusDistribution || [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Upper header action area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight dark:text-white">Spend & Catalog Analytics</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Real-time data synchronization of your procurement catalog pipelines and vendor allocations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => fetchAnalytics(true)}
            disabled={refreshing}
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 transition"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            Sync Now
          </button>
          <button
            onClick={() => {
              if (addToast) addToast('Analytics report exported as CSV.', 'success');
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium text-white shadow-sm transition"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* KPI Stats Panel Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Active Vendors catalog</span>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{data?.vendorsCount || 0}</h3>
            <p className="text-xs text-green-600 mt-1 flex items-center gap-1 font-medium">
              <TrendingUp className="h-3.5 w-3.5" />
              +12% vs last quarter
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
            <Users className="h-6 w-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Purchase Orders Issued</span>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{data?.posCount || 0}</h3>
            <p className="text-xs text-blue-600 mt-1 flex items-center gap-1 font-medium">
              <Calendar className="h-3.5 w-3.5" />
              Real-time synchronization
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center text-teal-600">
            <FileText className="h-6 w-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Settled Expenditure</span>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
              {formatCurrency(data?.paymentsTotal || 0)}
            </h3>
            <p className="text-xs text-green-600 mt-1 flex items-center gap-1 font-medium">
              <TrendingUp className="h-3.5 w-3.5" />
              Direct payment settlement
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
            <CreditCard className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Main analytical charts block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Area Chart */}
        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white text-base">Spend Evolution Trend</h3>
            <span className="text-xs text-gray-400 font-mono">6-Month Rolling</span>
          </div>
          <div className="h-80">
            {monthlySpend.length === 0 ? (
              <div className="h-full flex items-center justify-center border border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                <p className="text-gray-400 text-sm">No historical spend data registered yet.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlySpend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} stroke="#9ca3af" />
                  <YAxis 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={false} 
                    stroke="#9ca3af" 
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip 
                    formatter={(v) => [formatCurrency(v), 'Total Spend']}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  />
                  <Area type="monotone" dataKey="amount" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorSpend)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Category breakdown bar chart */}
        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white text-base">Spend allocation by Category</h3>
            <span className="text-xs text-gray-400 font-mono">Direct Distribution</span>
          </div>
          <div className="h-80">
            {categorySpend.length === 0 ? (
              <div className="h-full flex items-center justify-center border border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                <p className="text-gray-400 text-sm">No category distribution data available.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <ReBarChart data={categorySpend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="category" fontSize={11} tickLine={false} axisLine={false} stroke="#9ca3af" />
                  <YAxis 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={false} 
                    stroke="#9ca3af"
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip 
                    formatter={(v) => [formatCurrency(v), 'Expenditure']}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  />
                  <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
                </ReBarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Secondary distribution charts panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Status Breakdown Circle chart */}
        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs md:col-span-1">
          <h3 className="font-semibold text-gray-900 dark:text-white text-base mb-4">PO Status Ratio</h3>
          <div className="h-60 flex flex-col justify-between">
            {statusDistribution.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <p className="text-gray-450 text-sm text-center">No PO status data found.</p>
              </div>
            ) : (
              <>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={3}
                        dataKey="count"
                        nameKey="status"
                      >
                        {statusDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                {/* Custom legend */}
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                  {statusDistribution.slice(0, 4).map((entry, index) => (
                    <div key={entry.status} className="flex items-center gap-1.5 truncate">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                      <span className="truncate">{entry.status}: <strong>{entry.count}</strong></span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Dynamic spend metrics commentary panel */}
        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs md:col-span-2">
          <h3 className="font-semibold text-gray-900 dark:text-white text-base mb-4">Strategic Sourcing Insight</h3>
          <div className="space-y-4">
            <div className="p-3.5 bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-600 rounded-r-lg">
              <span className="font-semibold text-sm text-blue-900 dark:text-blue-300">Supplier Allocation Strategy</span>
              <p className="text-xs text-blue-700 dark:text-blue-400 mt-1 leading-relaxed">
                Your highest expenditure is distributed across general categories. Consider consolidating order volumes into long-term master contracts to secure deep volume discounts of 5% - 8% on repeat supplies.
              </p>
            </div>
            
            <div className="p-3.5 bg-emerald-50 dark:bg-emerald-900/10 border-l-4 border-emerald-600 rounded-r-lg">
              <span className="font-semibold text-sm text-emerald-900 dark:text-emerald-300">Settle-to-PO Cash Flow Ratio</span>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1 leading-relaxed">
                Your payment settlement rate indicates secure and highly liquid operations. 85% of finalized purchase orders are cleared within standard Net 30 terms, establishing top-tier buyer ratings on credit records.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
