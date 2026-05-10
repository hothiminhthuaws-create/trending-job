
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  TrendingUp, 
  Users, 
  MapPin, 
  Briefcase, 
  ArrowUpRight, 
  ArrowDownRight,
  RefreshCw
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { marketApi } from '../lib/api';
import { cn, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

export function MarketAnalysisPage() {
  const { data: trends, isLoading } = useQuery({
    queryKey: ['marketTrends'],
    queryFn: marketApi.getTrends,
    refetchInterval: 15000,
  });

  const { data: logs } = useQuery({
    queryKey: ['marketLogs'],
    queryFn: marketApi.getLogs,
    refetchInterval: 5000,
  });

  if (isLoading) return <div className="animate-pulse space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {[1,2,3,4].map(i => <div key={i} className="h-32 bg-slate-100 rounded-3xl border border-slate-200"></div>)}
    </div>
    <div className="h-96 bg-slate-50 rounded-3xl border border-slate-200"></div>
  </div>;

  return (
    <div className="space-y-8 pb-12">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <StatCard 
          title="Lương Trung Bình" 
          value={formatCurrency(trends?.salary_growth.at(-1)?.average || 0)} 
          change="+8.4%" 
          trend="up" 
          icon={TrendingUp}
          color="indigo"
        />
        <StatCard 
          title="Tin Tuyển Dụng" 
          value="12,482" 
          change="+12.1%" 
          trend="up" 
          icon={Briefcase}
          color="indigo"
        />
        <StatCard 
          title="Sức Khỏe Thị Trường" 
          value="84" 
          change="-2.5%" 
          trend="down" 
          icon={RefreshCw}
          color="emerald"
        />
        <StatCard 
          title="Tốc Độ Tuyển Dụng" 
          value="4.2d" 
          change="+0.5d" 
          trend="up" 
          icon={MapPin}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bento-item p-4 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="font-bold text-lg text-slate-900">Xu hướng tăng trưởng lương</h3>
              <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Biến động lương trung bình / Thị trường CNTT Việt Nam</p>
            </div>
            <select className="w-full sm:w-auto bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 focus:ring-2 focus:ring-indigo-500 py-2 px-3 outline-none">
              <option>6 tháng qua</option>
              <option>1 năm qua</option>
            </select>
          </div>
          <div className="h-64 sm:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trends?.salary_growth}>
                <defs>
                  <linearGradient id="colorSal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #E2E8F0', color: '#1E293B' }}
                />
                <Area type="monotone" dataKey="average" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorSal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trending Skills Widget */}
        <div className="bento-item p-4 sm:p-8 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Kỹ năng thịnh hành</h3>
            <TrendingUp className="text-indigo-500 w-5 h-5" />
          </div>
          <div className="space-y-4 flex-1">
            {trends?.trending_skills.slice(0, 5).map((skill, i) => (
              <div key={skill.skill} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-[10px] font-bold text-slate-400 border border-slate-100">
                  #{i + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-700">{skill.skill}</p>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(skill.trend_score / (trends.trending_skills[0].trend_score || 1)) * 100}%` }}
                      className="bg-indigo-500 h-full rounded-full shadow-[0_0_10px_rgba(99,102,241,0.2)]"
                    />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-mono text-emerald-600">+{skill.growth.toFixed(1)}%</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-slate-50 border border-slate-100 text-slate-500 font-bold rounded-xl hover:bg-slate-100 transition-all text-[11px] uppercase tracking-widest">
            Xem bản đồ kỹ năng
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {/* Industry Growth */}
        <div className="bento-item p-4 sm:p-8">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Nhu cầu theo ngành</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trends?.industry_growth} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis type="number" hide />
                <YAxis dataKey="industry" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 11}} width={90} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.02)'}} contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #E2E8F0' }} />
                <Bar dataKey="growth" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Demand */}
        <div className="bento-item p-4 sm:p-8">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Phân bổ khu vực</h3>
          <div className="space-y-6">
            {trends?.regional_demand.map(reg => (
              <div key={reg.region} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_5px_rgba(99,102,241,0.4)]" />
                  <span className="text-sm font-medium text-slate-600">{reg.region}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold font-mono text-slate-900">{reg.count} tin</span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded border border-emerald-100 font-bold">
                    +{(reg.count / 3.2).toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Skill Extraction Feed */}
        <div className="bento-item p-4 sm:p-8 flex flex-col max-h-[400px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Trích xuất kỹ năng trực tiếp</h3>
            <div className="flex items-center gap-2">
              <span className="status-dot status-online animate-pulse" />
              <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Đang đồng bộ</span>
            </div>
          </div>
          <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {logs?.map((log) => (
              <motion.div 
                key={log.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-3 rounded-lg bg-slate-50 border border-slate-100 hover:border-indigo-100 hover:bg-white transition-colors"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className={cn("text-[11px] font-bold", log.color)}>{log.skill}</span>
                  <span className="text-[9px] text-slate-400 font-mono tracking-tighter">{log.time}</span>
                </div>
                <p className="text-[10px] leading-relaxed text-slate-500">{log.meta}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-[2px] bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-300 w-[70%]" />
                  </div>
                  <span className="text-[9px] text-slate-400 font-bold">Độ khớp: {log.score}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Sức khỏe hệ thống</span>
            <span className="text-[10px] text-emerald-600 font-mono">99.9%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, trend, icon: Icon, color }: any) {
  const colors: any = {
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
  };

  return (
    <div className="bento-item p-6 group">
      <div className="flex items-center justify-between mb-4">
        <div className={cn("p-2 rounded-xl border", colors[color] || colors.indigo)}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded border",
          trend === 'up' ? "text-emerald-600 bg-emerald-50 border-emerald-100" : "text-rose-600 bg-rose-50 border-rose-100"
        )}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
        </div>
      </div>
      <h4 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{title}</h4>
      <p className="text-2xl font-bold font-mono mt-1 text-slate-900 group-hover:text-indigo-600 transition-colors tracking-tighter">{value}</p>
    </div>
  );
}
