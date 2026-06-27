import { motion } from 'motion/react';
import { 
  Package, 
  Cpu, 
  Code, 
  Github, 
  Heart, 
  ShieldCheck, 
  CheckCircle, 
  Terminal
} from 'lucide-react';

export function About() {
  const techStack = [
    { name: 'Vite & React 19', desc: 'Next-generation lightning fast hot module compiler and modern state engine.' },
    { name: 'Express.js v4', desc: 'Solid, minimalist, robust Node.js backend API framework routing requests securely.' },
    { name: 'Tailwind CSS v4', desc: 'Direct, declarative compiler styling rapid high-contrast responsive layouts.' },
    { name: 'MySQL / AlaSQL Hybrid', desc: 'Production-ready remote relational storage with instant sandbox offline memory Fallback.' },
    { name: 'Esbuild Bundler', desc: 'Bundles backend files into a single, high-performance CommonJS server.' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight dark:text-white font-sans flex items-center gap-2">
          <Package className="h-6 w-6 text-blue-600" />
          About Paper Plane
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Explore system version releases, licensing declarations, and design principles of our SaaS platform.
        </p>
      </div>

      {/* Main product branding banner */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-md">
        <div className="relative z-10 max-w-lg space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-300 bg-blue-800/40 px-2.5 py-1 rounded-full uppercase">
            Release v1.2.0 (Stable)
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Paper Plane Procurement SaaS</h2>
          <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed font-sans">
            Paper Plane provides end-to-end cloud capabilities to synchronize supplier portfolios, generate purchase orders, track multi-part material deliveries, and settle transaction ledgers with total transparency.
          </p>
        </div>
        {/* Subtle decorative mesh background */}
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 flex items-center justify-center">
          <Cpu className="h-40 w-40" />
        </div>
      </div>

      {/* Core Tech Stack Section */}
      <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
        <h3 className="font-bold text-gray-900 dark:text-white text-base mb-4 flex items-center gap-2">
          <Code className="h-5 w-5 text-gray-400" />
          Hybrid Technology Stack
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {techStack.map((tech) => (
            <div key={tech.name} className="p-4 border border-gray-100 dark:border-gray-700/50 rounded-xl space-y-1 hover:bg-gray-50/50 transition">
              <span className="font-bold text-sm text-gray-800 dark:text-gray-200">{tech.name}</span>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Engineering Priorities */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-4 text-center">
          <ShieldCheck className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Security Conscious</h4>
          <p className="text-xs text-gray-400 mt-1">Robust JWT authentication, safe password strength indexes, and encrypted database profiles.</p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-4 text-center">
          <CheckCircle className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">High Reliability</h4>
          <p className="text-xs text-gray-400 mt-1">Dynamic DB failover fallbacks, real-time validation checks, and automatic error interception processes.</p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-4 text-center">
          <Terminal className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Standard Compliance</h4>
          <p className="text-xs text-gray-400 mt-1">Conforming strictly to platform rules, clean modular designs, and highly scannable layouts.</p>
        </div>
      </div>

      <div className="text-center text-[10px] text-gray-400 dark:text-gray-500 flex items-center justify-center gap-1.5 pt-4">
        <span>© 2026 Paper Plane Procurement SaaS. Crafted with</span>
        <Heart className="h-3 w-3 text-red-500 fill-current" />
        <span>for modern operations.</span>
      </div>
    </motion.div>
  );
}
