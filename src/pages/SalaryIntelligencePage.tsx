import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  DollarSign, 
  MapPin, 
  Briefcase, 
  TrendingUp, 
  ArrowUpRight,
  ChevronRight,
  Info
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { marketApi } from '../lib/api';
import { cn, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

export function SalaryIntelligencePage() {
  const { data: insights, isLoading } = useQuery({
    queryKey: ['salaryInsights'],
    queryFn: marketApi.getSalaryInsights
  });

  if (isLoading) return <div className="animate-pulse space-y-8">
    <div className="h-40 bg-slate-100 rounded-3xl"></div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="h-64 bg-white rounded-3xl"></div>
      <div className="h-64 bg-white rounded-3xl"></div>
    </div>
  </div>;

  const experienceData = Object.entries(insights?.experience_levels || {}).map(([level, salary]) => ({
    level,
    salary
  }));

  const premiumData = Object.entries(insights?.skill_premiums || {}).map(([skill, premium]) => ({
    skill,
    premium
  }));

  return (
    <div className="space-y-8 pb-12">
      {/* Header Card */}
      <div className="bento-item p-8 bg-gradient-to-br from-indigo-600 to-violet-700 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
              <DollarSign className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold">Salary Intelligence 2026</h2>
          </div>
          <p className="text-indigo-100 max-w-2xl text-sm leading-relaxed">
            Dữ liệu được tổng hợp từ hơn 12,000 tin tuyển dụng thực tế trong tháng này. 
            Phân tích mức thu nhập kỳ vọng dựa trên năng lực và thị trường.
          </p>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <DollarSign className="w-32 h-32" />
        </div>
      </div>

      {/* Salary Percentiles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <PercentileCard label="Khởi điểm (P25)" value={formatCurrency(insights?.percentiles.p25 || 0)} percent="25%" color="slate" />
        <PercentileCard label="Trung bình (P50)" value={formatCurrency(insights?.percentiles.p50 || 0)} percent="50%" color="indigo" />
        <PercentileCard label="Cao cấp (P75)" value={formatCurrency(insights?.percentiles.p75 || 0)} percent="75%" color="violet" />
        <PercentileCard label="Chuyên gia (P90)" value={formatCurrency(insights?.percentiles.p90 || 0)} percent="90%" color="emerald" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Experience Based Salary */}
        <div className="bento-item p-4 sm:p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-lg text-slate-900">Lương theo kinh nghiệm</h3>
              <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Mức lương trung bình (USD/Tháng)</p>
            </div>
            <Briefcase className="text-indigo-500 w-5 h-5" />
          </div>
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={experienceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="level" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #E2E8F0', color: '#1E293B' }}
                />
                <Bar dataKey="salary" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={window.innerWidth < 640 ? 25 : 40}>
                  {experienceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 2 ? '#6366f1' : '#E2E8F0'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Premiums */}
        <div className="bento-item p-4 sm:p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-lg text-slate-900">Phụ cấp kỹ năng đặc biệt</h3>
              <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Tỷ lệ lương tăng thêm (%)</p>
            </div>
            <TrendingUp className="text-emerald-500 w-5 h-5" />
          </div>
          <div className="space-y-6">
            {premiumData.map((item) => (
              <div key={item.skill} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center font-bold text-slate-400 border border-slate-100">
                    {item.skill.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">{item.skill}</p>
                    <p className="text-[10px] text-slate-400 uppercase tracking-tight">Kỹ năng hiếm</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-600">+{item.premium}%</p>
                    <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.premium * 2}%` }}
                        className="bg-emerald-500 h-full rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex gap-3">
            <Info className="w-5 h-5 text-emerald-600 shrink-0" />
            <p className="text-[11px] text-emerald-700 leading-relaxed font-medium">
              Các kỹ năng về AI và Cloud hiện đang có mức "Premium" cao nhất thị trường do thiếu hụt nhân lực chất lượng cao.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PercentileCard({ label, value, percent, color }: any) {
  const colors: any = {
    indigo: 'bg-indigo-50 border-indigo-100 text-indigo-600',
    violet: 'bg-violet-50 border-violet-100 text-violet-600',
    emerald: 'bg-emerald-50 border-emerald-100 text-emerald-600',
    slate: 'bg-slate-50 border-slate-100 text-slate-500',
  };

  return (
    <div className="bento-item p-6 group hover:shadow-xl transition-all">
      <div className="flex items-center justify-between mb-4">
        <span className={cn("text-[10px] font-bold px-2 py-1 rounded border uppercase tracking-widest", colors[color])}>
          Top {percent}
        </span>
        <ArrowUpRight className="w-4 h-4 text-slate-200 group-hover:text-indigo-400 transition-all" />
      </div>
      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</h4>
      <p className="text-2xl font-bold font-mono text-slate-900 group-hover:text-indigo-600 transition-colors tracking-tighter">
        {value}
      </p>
    </div>
  );
}
