import { motion } from 'framer-motion';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function NotAuthorized() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-20 h-20 rounded-3xl bg-red-50 flex items-center justify-center text-red-500 mb-6"
      >
        <ShieldAlert size={40} />
      </motion.div>
      
      <h1 className="text-3xl font-bold text-slate-800 mb-2">Access Restricted</h1>
      <p className="text-slate-500 max-w-md mb-8 leading-relaxed">
        Your account doesn't have the necessary permissions to view this page. 
        Please contact a Super Admin if you believe this is a mistake.
      </p>

      <button
        onClick={() => navigate('/admin/dashboard')}
        className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl transition-all active:scale-95"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>
    </div>
  );
}

