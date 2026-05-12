import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Clock, 
  Save, 
  Calendar,
  AlertCircle,
  CheckCircle2,
  Bell,
  Check,
  X
} from 'lucide-react';

interface CountdownSettings {
  targetDate: string;
  title: string;
  isActive: boolean;
  buttonText: string;
  buttonLink: string;
}

export function Settings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const [countdown, setCountdown] = useState<CountdownSettings>({
    targetDate: '',
    title: 'Next Batch Starts In:',
    isActive: false,
    buttonText: 'Enroll Now',
    buttonLink: '/courses'
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const docRef = doc(db, 'settings', 'countdown');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setCountdown(docSnap.data() as CountdownSettings);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      await setDoc(doc(db, 'settings', 'countdown'), countdown);
      setMessage({ type: 'success', text: 'Settings saved successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
      setMessage({ type: 'error', text: 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-8 pb-20">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <SettingsIcon className="text-primary" />
          General Settings
        </h1>
        <p className="text-slate-500 text-sm mt-1">Configure global website elements and features.</p>
      </div>

      {message && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-2xl flex items-center gap-3 ${
            message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
          }`}
        >
          {message.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <p className="text-sm font-bold">{message.text}</p>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-8">
        {/* Countdown Banner Settings */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Clock size={20} />
              </div>
              <div>
                <h2 className="font-bold text-slate-800">Hero Countdown Banner</h2>
                <p className="text-xs text-slate-500 mt-0.5">Show a live timer for your next batch start date.</p>
              </div>
            </div>
            <button
              onClick={() => setCountdown(prev => ({ ...prev, isActive: !prev.isActive }))}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm ${
                countdown.isActive 
                  ? 'bg-emerald-500 text-white shadow-emerald-200/50' 
                  : 'bg-rose-500 text-white shadow-rose-200/50'
              }`}
            >
              {countdown.isActive ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
              {countdown.isActive ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>

          <form onSubmit={handleSave} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Banner Title</label>
                <input 
                  type="text" 
                  value={countdown.title}
                  onChange={(e) => setCountdown(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium text-sm"
                  placeholder="e.g. Next Batch Starts In:"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Target Date & Time</label>
                <div className="relative group">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                  <input 
                    type="datetime-local" 
                    value={countdown.targetDate}
                    onChange={(e) => setCountdown(prev => ({ ...prev, targetDate: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Button Text</label>
                <input 
                  type="text" 
                  value={countdown.buttonText}
                  onChange={(e) => setCountdown(prev => ({ ...prev, buttonText: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Button Link</label>
                <input 
                  type="text" 
                  value={countdown.buttonLink}
                  onChange={(e) => setCountdown(prev => ({ ...prev, buttonLink: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium text-sm"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50 flex justify-end">
              <button 
                type="submit"
                disabled={saving}
                className="bg-primary text-white px-10 py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                Save Settings
              </button>
            </div>
          </form>
        </div>

        {/* Placeholder for other settings */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 opacity-50 grayscale pointer-events-none">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
              <Bell size={20} />
            </div>
            <div>
              <h2 className="font-bold text-slate-800">Notification Settings</h2>
              <p className="text-xs text-slate-500">Configure how you receive lead alerts.</p>
            </div>
          </div>
          <div className="h-20 border-2 border-dashed border-slate-100 rounded-2xl flex items-center justify-center text-slate-300 text-xs font-bold uppercase tracking-widest">
            Coming Soon
          </div>
        </div>
      </div>
    </div>
  );
}

