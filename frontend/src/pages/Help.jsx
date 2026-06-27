import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  FileText, 
  Users, 
  Wallet, 
  Truck 
} from 'lucide-react';

export function Help() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'How do I add a new vendor and link standard payment terms?',
      a: 'Navigate to the "Vendor Management" tab and click "Add Vendor". Fill in key fields like the Contact Person, Phone, Email, and select standard payment terms (e.g., Net 30, Net 15, COD). These payment terms are utilized to calculate PO final settlement due dates.'
    },
    {
      q: 'How does the hybrid database handle data persistence?',
      a: 'The platform integrates with an active MySQL instance on load. If a local connection is unconfigured or a connection fails, it auto-switches to an AlaSQL sandboxed local memory database. All inputs are saved to a localized JSON cache so that state is persisted between restarts.'
    },
    {
      q: 'How do I issue a purchase order and process advance milestones?',
      a: 'Go to the "Purchase Orders" tab and select "Create PO". Link the PO to an existing vendor, specify items/material, and set the total value. You can assign an "Advance Payment" milestone. Once submitted, go to "Payments" to process transactions linked to the PO.'
    },
    {
      q: 'Can I log multiple partial deliveries for a single Purchase Order?',
      a: 'Yes! In the "Deliveries" tab, select "Record Delivery". Choose the target Purchase Order, specify the exact delivered quantity, and submit. The platform tracks cumulative quantities and updates the PO status to "Partially Delivered" or "Delivered" automatically.'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight dark:text-white font-sans flex items-center gap-2">
          <HelpCircle className="h-6 w-6 text-blue-600" />
          Documentation & Help
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Explore interactive guides, workflow definitions, and FAQs regarding Paper Plane operations.
        </p>
      </div>

      {/* Guide Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-2.5 text-blue-600 mb-3">
            <Users className="h-5 w-5" />
            <h3 className="font-semibold text-gray-900 dark:text-white text-base">Vendors Catalog</h3>
          </div>
          <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed">
            Maintain high-quality vendor relationships. Link communication details, record physical addresses, set payment terms, and lock inactive catalogs.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-2.5 text-teal-600 mb-3">
            <FileText className="h-5 w-5" />
            <h3 className="font-semibold text-gray-900 dark:text-white text-base">Purchase Orders</h3>
          </div>
          <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed">
            Generate and track official orders. Maintain lists of line item materials, coordinate target delivery dates, and map payment milestones.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-2.5 text-emerald-600 mb-3">
            <Wallet className="h-5 w-5" />
            <h3 className="font-semibold text-gray-900 dark:text-white text-base">Payment Settlement</h3>
          </div>
          <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed">
            Record direct vendor payments, manage advance down payments, log check/wire transfer reference numbers, and upload verification reference notes.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-2.5 text-indigo-600 mb-3">
            <Truck className="h-5 w-5" />
            <h3 className="font-semibold text-gray-900 dark:text-white text-base">Deliveries</h3>
          </div>
          <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed">
            Process incoming cargo checkpoints. Verify delivered quantities against PO requirements, log personnel names, and record quality inspection details.
          </p>
        </div>
      </div>

      {/* Accordion FAQ block */}
      <div className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700/50 rounded-xl p-5 shadow-xs space-y-3">
        <h3 className="font-bold text-gray-900 dark:text-white text-lg flex items-center gap-2 pb-2">
          <BookOpen className="h-5 w-5 text-gray-400" />
          Frequently Asked Questions
        </h3>
        
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {faqs.map((f, idx) => (
            <div key={idx} className="py-3">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center text-left py-1.5 focus:outline-none"
              >
                <span className="font-semibold text-sm text-gray-800 dark:text-gray-200 hover:text-blue-600 transition">{f.q}</span>
                {openFaq === idx ? <ChevronUp className="h-4 w-4 text-gray-400" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
              </button>
              
              {openFaq === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="text-xs text-gray-600 dark:text-gray-400 mt-2 pl-1 leading-relaxed"
                >
                  {f.a}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
