import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, doc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword, getAuth, deleteUser } from 'firebase/auth';
import { initializeApp } from 'firebase/app';
import { db, auth as mainAuth } from '@/lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  UserPlus, 
  Shield, 
  ShieldAlert, 
  MoreVertical, 
  Trash2, 
  UserCheck, 
  UserX,
  X,
  Check,
  Mail,
  Lock,
  User as UserIcon,
  ChevronRight,
  Search
} from 'lucide-react';
import { AdminProfile, AdminPermissions } from '../../contexts/AdminContext';

// Secondary app instance for creating users without logging out the Super Admin
const secondaryApp = initializeApp(mainAuth.app.options, 'secondary');
const secondaryAuth = getAuth(secondaryApp);

export function ManageAdmins() {
  const [admins, setAdmins] = useState<AdminProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AdminProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    role: 'admin' as 'admin' | 'super_admin',
    isActive: true,
    permissions: {
      can_view_leads: true,
      can_edit_leads: false,
      can_manage_blogs: false,
      can_manage_faqs: false,
      can_manage_certificates: false,
      can_manage_courses: false,
      can_manage_admins: false,
    } as AdminPermissions
  });

  useEffect(() => {
    const q = query(collection(db, "admins"));
    const unsub = onSnapshot(q, (snapshot) => {
      const adminList = snapshot.docs.map(doc => ({ ...doc.data(), uid: doc.id } as AdminProfile));
      setAdmins(adminList);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleOpenModal = (admin?: AdminProfile) => {
    if (admin) {
      setEditingAdmin(admin);
      setFormData({
        displayName: admin.displayName,
        email: admin.email,
        password: '', // Password not editable
        role: admin.role,
        isActive: admin.isActive,
        permissions: { ...admin.permissions }
      });
    } else {
      setEditingAdmin(null);
      setFormData({
        displayName: '',
        email: '',
        password: '',
        role: 'admin',
        isActive: true,
        permissions: {
          can_view_leads: true,
          can_edit_leads: false,
          can_manage_blogs: false,
          can_manage_faqs: false,
          can_manage_certificates: false,
          can_manage_courses: false,
          can_manage_admins: false,
        }
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingAdmin) {
        // Update existing admin
        await updateDoc(doc(db, "admins", editingAdmin.uid), {
          displayName: formData.displayName,
          role: formData.role,
          isActive: formData.isActive,
          permissions: formData.permissions
        });
      } else {
        // Create new admin in Auth
        const userCredential = await createUserWithEmailAndPassword(secondaryAuth, formData.email, formData.password);
        const uid = userCredential.user.uid;

        // Create profile in Firestore
        await setDoc(doc(db, "admins", uid), {
          displayName: formData.displayName,
          email: formData.email,
          role: formData.role,
          isActive: true,
          permissions: formData.permissions
        });
        
        // Sign out secondary auth to keep it clean
        await secondaryAuth.signOut();
      }
      setIsModalOpen(false);
    } catch (error: any) {
      console.error("Error managing admin:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const togglePermission = (key: keyof AdminPermissions) => {
    setFormData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [key]: !prev.permissions[key]
      }
    }));
  };

  const handleDelete = async (uid: string) => {
    if (!confirm("Are you sure you want to delete this admin? This will remove their Firestore profile, but Auth record must be manually removed or handled via Functions.")) return;
    try {
      await deleteDoc(doc(db, "admins", uid));
    } catch (error) {
      console.error("Error deleting admin:", error);
    }
  };

  const filteredAdmins = admins.filter(a => 
    a.displayName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    a.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <ShieldAlert className="text-primary" />
            Manage Administrators
          </h1>
          <p className="text-slate-500 text-sm mt-1">Control access levels and manage team permissions.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-primary text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all flex items-center gap-2"
        >
          <UserPlus size={20} />
          Add New Admin
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-xl py-2.5 pl-12 pr-4 outline-none text-sm font-medium focus:ring-2 focus:ring-primary/10 transition-all"
          />
        </div>
      </div>

      {/* Admin List */}
      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          </div>
        ) : filteredAdmins.map((admin) => (
          <motion.div
            layout
            key={admin.uid}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold uppercase ${admin.role === 'super_admin' ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-slate-100 text-slate-500'}`}>
                {admin.displayName.substring(0, 2)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-800">{admin.displayName}</h3>
                  <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full ${admin.role === 'super_admin' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {admin.role.replace('_', ' ')}
                  </span>
                  {!admin.isActive && (
                    <span className="bg-red-50 text-red-500 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">Deactivated</span>
                  )}
                </div>
                <p className="text-slate-500 text-sm mt-1">{admin.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleOpenModal(admin)}
                className="p-3 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-primary transition-colors font-bold text-sm flex items-center gap-2"
              >
                Edit Permissions
                <ChevronRight size={18} />
              </button>
              {admin.role !== 'super_admin' && (
                <button 
                  onClick={() => handleDelete(admin.uid)}
                  className="p-3 rounded-xl hover:bg-red-50 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between shrink-0">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">{editingAdmin ? 'Edit Permissions' : 'Add New Administrator'}</h2>
                  <p className="text-slate-500 text-sm mt-1">
                    {editingAdmin ? `Updating access for ${editingAdmin.displayName}` : 'Create a new admin account with custom permissions.'}
                  </p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-10 h-10 rounded-xl hover:bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-8">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Display Name</label>
                    <div className="relative group">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                      <input 
                        type="text" 
                        required
                        value={formData.displayName}
                        onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                      <input 
                        type="email" 
                        required
                        disabled={!!editingAdmin}
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium text-sm disabled:opacity-50"
                        placeholder="admin@techzone.com"
                      />
                    </div>
                  </div>
                  {!editingAdmin && (
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Initial Password</label>
                      <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                        <input 
                          type="password" 
                          required
                          value={formData.password}
                          onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium text-sm"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Account Role</label>
                    <select 
                      value={formData.role}
                      onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value as any }))}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium text-sm"
                    >
                      <option value="admin">Administrator</option>
                      <option value="super_admin">Super Admin</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-800 font-bold border-b border-slate-100 pb-2">
                    <Shield size={18} className="text-primary" />
                    Permissions Checklist
                  </div>
                  
                  {formData.role === 'super_admin' ? (
                    <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                        <ShieldAlert size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-primary">Super Admin Privileges</p>
                        <p className="text-xs text-primary/70">Super admins automatically have all permissions enabled and cannot be restricted.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.keys(formData.permissions).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => togglePermission(key as keyof AdminPermissions)}
                          className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                            formData.permissions[key as keyof AdminPermissions]
                              ? 'bg-primary/5 border-primary/20 text-primary shadow-sm shadow-primary/5'
                              : 'bg-slate-50 border-slate-100 text-slate-500 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <span className="text-sm font-bold capitalize">{key.replace(/_/g, ' ')}</span>
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                            formData.permissions[key as keyof AdminPermissions]
                              ? 'bg-primary text-white'
                              : 'bg-white border border-slate-200'
                          }`}>
                            {formData.permissions[key as keyof AdminPermissions] && <Check size={14} strokeWidth={4} />}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {editingAdmin && (
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-800">Account Status</p>
                      <p className="text-xs text-slate-500">Deactivated accounts cannot log in to the admin panel.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, isActive: !prev.isActive }))}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        formData.isActive 
                          ? 'bg-green-50 text-green-600 border border-green-200' 
                          : 'bg-red-50 text-red-600 border border-red-200'
                      }`}
                    >
                      {formData.isActive ? 'ACTIVE' : 'DEACTIVATED'}
                    </button>
                  </div>
                )}
              </form>

              <div className="p-8 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-4 shrink-0">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 rounded-2xl text-sm font-bold text-slate-500 hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-primary text-white px-10 py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {loading && <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />}
                  {editingAdmin ? 'Save Changes' : 'Create Admin Account'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

