import { motion } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  TrendingUp, 
  ArrowUpRight, 
  Clock,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Mon', leads: 40, courses: 24 },
  { name: 'Tue', leads: 30, courses: 13 },
  { name: 'Wed', leads: 20, courses: 98 },
  { name: 'Thu', leads: 27, courses: 39 },
  { name: 'Fri', leads: 18, courses: 48 },
  { name: 'Sat', leads: 23, courses: 38 },
  { name: 'Sun', leads: 34, courses: 43 },
];

export function AdminDashboard() {
  const stats = [
    { label: 'Total Leads', value: '1,284', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12.5%' },
    { label: 'Active Courses', value: '24', icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50', trend: '+2' },
    { label: 'Upcoming Events', value: '8', icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-50', trend: '-1' },
    { label: 'Conversion Rate', value: '18.2%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50', trend: '+4.3%' },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back, Admin 👋</h1>
          <p className="text-slate-500 text-sm mt-1">Here's what's happening with TechZone Academy today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 shadow-sm flex items-center gap-2">
            <Clock size={16} />
            May 12, 2026
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stat.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800 text-lg">Lead Generation</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-600 outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#025091" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#025091" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748B'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748B'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="leads" stroke="#025091" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800 text-lg">Recent Leads</h3>
            <button className="text-primary text-xs font-bold hover:underline flex items-center gap-1">
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="flex-1 space-y-6">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm transition-colors group-hover:bg-primary group-hover:text-white">
                    JD
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">John Doe</p>
                    <p className="text-xs text-slate-500 mt-0.5">Interested in GenAI Engineering</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-800">2 mins ago</p>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full mt-1 inline-block">New</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Placeholders for Management */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm border-dashed flex flex-col items-center justify-center text-center py-16">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 text-slate-300">
            <BookOpen size={32} />
          </div>
          <h4 className="font-bold text-slate-800 mb-2">Course Management</h4>
          <p className="text-slate-500 text-sm max-w-xs mb-6">Create, update, and manage your course catalog dynamically.</p>
          <button className="bg-slate-100 text-slate-600 px-6 py-2 rounded-xl text-sm font-bold hover:bg-slate-200 transition-colors">
            Configure Module
          </button>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm border-dashed flex flex-col items-center justify-center text-center py-16">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 text-slate-300">
            <Calendar size={32} />
          </div>
          <h4 className="font-bold text-slate-800 mb-2">Event Management</h4>
          <p className="text-slate-500 text-sm max-w-xs mb-6">Organize upcoming webinars and manage registrations.</p>
          <button className="bg-slate-100 text-slate-600 px-6 py-2 rounded-xl text-sm font-bold hover:bg-slate-200 transition-colors">
            Configure Module
          </button>
        </div>
      </div>
    </div>
  );
}

