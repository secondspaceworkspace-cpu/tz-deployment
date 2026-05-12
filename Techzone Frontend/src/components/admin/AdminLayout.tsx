import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAdmin, AdminPermissions } from '../../contexts/AdminContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Calendar, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Search,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { useState } from 'react';

export function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { admin, hasPermission } = useAdmin();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: Users, label: 'Leads', path: '/admin/leads', permission: 'can_view_leads' as keyof AdminPermissions },
    { icon: BookOpen, label: 'Courses', path: '/admin/courses', permission: 'can_manage_courses' as keyof AdminPermissions },
    { icon: Calendar, label: 'Events', path: '/admin/events' },
    { icon: ShieldAlert, label: 'Admins', path: '/admin/manage-admins', permission: 'can_manage_admins' as keyof AdminPermissions },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ].filter(item => !item.permission || hasPermission(item.permission));

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/admin');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-hidden">
      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {!isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          width: isSidebarOpen ? 280 : 0,
          x: isSidebarOpen ? 0 : -280
        }}
        className={`fixed lg:relative z-50 h-screen bg-white border-r border-slate-200 overflow-hidden shadow-xl lg:shadow-none flex flex-col`}
      >
        <div className="px-6 py-0 flex items-center justify-between border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-1">
            <img 
              src="/images/techzone_logo.png" 
              alt="TechZone Logo" 
              className="w-32 h-auto -my-8 rounded-xl object-contain"
            />
            <span className="font-heading font-bold text-xl text-slate-800">Admin</span>
          </div>
          <button 
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <X size={20} className="text-slate-600" />
          </button>
        </div>

        {/* Sidebar Search */}
        <div className="p-4 border-b border-slate-100">
          <div className="flex items-center gap-3 bg-slate-100 rounded-xl px-4 py-2 w-full group focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <Search size={18} className="text-slate-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Quick search..." 
              className="bg-transparent border-none outline-none text-sm font-medium w-full text-slate-800"
            />
          </div>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 group ${
                  isActive 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'} />
                <span className="flex-1">{item.label}</span>
                {isActive && <ChevronRight size={16} />}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 shrink-0">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 relative z-30">
          <div className="flex items-center gap-4 flex-1">
            {!isSidebarOpen && (
              <button 
                onClick={toggleSidebar}
                className="p-2 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <Menu size={20} className="text-slate-600" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 ml-4">
            <button className="p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full" />
            </button>
            
            <div className="h-10 w-px bg-slate-200 mx-2" />
            
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-none mb-1">{admin?.displayName || 'Admin'}</p>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">{admin?.role === 'super_admin' ? 'Super Admin' : 'Administrator'}</p>
              </div>
                <img 
                  src="/images/techzone_logo.png" 
                  alt="TechZone Logo" 
                  className="w-32 h-auto -my-8 rounded-xl object-contain shrink-0 group-hover:scale-105 transition-transform"
                />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#F8FAFC]">
          <div className="p-6 md:p-8">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}

