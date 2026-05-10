
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Search as SearchIcon, 
  Filter, 
  MapPin, 
  DollarSign, 
  Briefcase, 
  Clock, 
  ExternalLink,
  ChevronRight,
  Database,
  Sparkles
} from 'lucide-react';
import { marketApi } from '../lib/api';
import { cn, formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function JobMarketSearchPage() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState({
    q: '',
    location: '',
    remote: '',
    salary_min: ''
  });

  const { data, isLoading } = useQuery({
    queryKey: ['jobSearch', filters],
    queryFn: () => marketApi.searchJobs(filters),
    refetchInterval: 30000,
  });

  const crawlMutation = useMutation({
    mutationFn: marketApi.triggerCrawl,
    onSuccess: (data) => {
      alert(`Thành công! Đã tìm thấy và xử lý ${data.added_count} tin tuyển dụng mới.`);
      queryClient.invalidateQueries({ queryKey: ['jobSearch'] });
      queryClient.invalidateQueries({ queryKey: ['marketTrends'] });
    },
    onError: () => alert('Lỗi khi crawl dữ liệu. Vui lòng kiểm tra log server.')
  });

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full space-y-2">
          <label className="text-[10px] font-bold text-slate-500 ml-1 uppercase tracking-widest">Tìm kiếm thị trường toàn cầu</label>
          <div className="relative group">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors w-4 h-4" />
            <input 
              type="text"
              placeholder="Tìm theo chức danh, công ty hoặc kỹ năng (VD: React, Node.js)..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/30 transition-all outline-none text-sm text-slate-900"
              value={filters.q}
              onChange={(e) => setFilters({ ...filters, q: e.target.value })}
            />
          </div>
        </div>
        <button 
          onClick={() => crawlMutation.mutate()}
          disabled={crawlMutation.isPending}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50 h-[60px] shadow-[0_4px_15px_rgba(79,70,229,0.2)] text-xs uppercase tracking-widest"
        >
          {crawlMutation.isPending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          Quét dữ liệu AI
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
        {/* Filters Sidebar */}
        <div className="space-y-6">
          <div className="bento-item p-4 sm:p-6 space-y-6">
            <div className="flex items-center gap-2 font-bold mb-4 text-xs uppercase tracking-widest text-slate-500">
              <Filter className="w-4 h-4 text-indigo-500" />
              <span>Bộ lọc tìm kiếm</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Khu vực</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 font-bold text-[11px] text-slate-600 outline-none focus:border-indigo-500/50"
                  value={filters.location}
                  onChange={(e) => setFilters({...filters, location: e.target.value})}
                >
                  <option value="">Tất cả địa điểm</option>
                  <option value="Ho Chi Minh City">TP. Hồ Chí Minh</option>
                  <option value="Hanoi">Hà Nội</option>
                  <option value="Da Nang">Đà Nẵng</option>
                  <option value="Remote">Làm việc từ xa</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Lương tối thiểu (USD)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-300" />
                  <input 
                    type="number" 
                    placeholder="1500"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-10 pr-4 font-mono text-[11px] text-slate-600 outline-none focus:border-indigo-500/50"
                    value={filters.salary_min}
                    onChange={(e) => setFilters({...filters, salary_min: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <button 
              onClick={() => setFilters({ q: '', location: '', remote: '', salary_min: '' })}
              className="w-full py-2 text-slate-400 hover:text-slate-600 text-[10px] font-bold transition-all uppercase tracking-widest"
            >
              Thiết lập lại bộ lọc
            </button>
          </div>

          <div className="bento-item p-4 sm:p-6 border-indigo-100 bg-indigo-50/50">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4">
              <Database className="w-4 h-4 text-indigo-500" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-2 text-slate-700">Nhịp đập thị trường</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed mb-4">Công cụ khớp lệnh thời gian thực đang hoạt động. Kỹ năng của bạn đang được đối chiếu với các tin tuyển dụng mới.</p>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-xl transition-all text-[10px] uppercase tracking-widest border border-indigo-500 shadow-sm">
              Cấu hình thông báo
            </button>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 px-2">
            <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Dữ liệu hiện có: <span className="text-slate-900">{data?.total || 0} Tin tuyển dụng</span></p>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 uppercase font-bold tracking-widest">
              Sắp xếp: <span className="text-indigo-600 cursor-pointer">Độ phù hợp</span>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1,2,3,4].map(i => <div key={i} className="h-32 bento-item animate-pulse" />)}
            </div>
          ) : (
            <div className="space-y-4">
              {data?.jobs.map((job) => (
                <JobRow key={job.id} job={job} />
              ))}
              {data?.jobs.length === 0 && (
                <div className="text-center py-20 bento-item">
                  <SearchIcon className="w-12 h-12 text-slate-100 mx-auto mb-4" />
                  <h3 className="text-sm font-bold text-slate-400">KHÔNG TÌM THẤY KẾT QUẢ</h3>
                  <p className="text-[11px] text-slate-300 mt-1 uppercase tracking-widest">Thử điều chỉnh lại từ khóa hoặc bộ lọc</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function JobRow({ job }: { job: any; key?: React.Key }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bento-item p-4 sm:p-6 hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-500/30 cursor-pointer"
    >
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-50 rounded-xl flex items-center justify-center font-bold text-slate-300 flex-shrink-0 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors border border-slate-100">
          {job.company.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-2 mb-1">
            <div>
              <h3 className="font-bold text-sm sm:text-base group-hover:text-indigo-600 transition-colors tracking-tight text-slate-800">{job.title}</h3>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">{job.company}</p>
            </div>
            <div className="flex flex-col sm:items-end">
              <p className="font-mono font-bold text-base sm:text-lg text-slate-900">
                {job.salary_max ? formatCurrency(job.salary_max, job.salary_currency) : '—'}
              </p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Trần lương</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-4">
            <Tag icon={MapPin} label={job.location} />
            <Tag icon={Briefcase} label={job.experience_level} />
            <Tag icon={Clock} label="Trực tiếp" className="hidden xs:flex" />
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {job.skills.slice(0, 4).map((skill: string) => (
              <span key={skill} className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-slate-50 text-slate-500 rounded-lg text-[9px] sm:text-[10px] font-bold border border-slate-100 group-hover:border-indigo-100 group-hover:text-slate-700">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="hidden sm:flex items-center">
          <div className="p-2.5 bg-slate-50 rounded-xl text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all">
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Tag({ icon: Icon, label, className }: any) {
  return (
    <div className={cn("flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-lg text-slate-400 border border-slate-100 group-hover:border-slate-200 transition-colors", className)}>
      <Icon className="w-3 h-3" />
      <span className="text-[10px] font-bold uppercase tracking-tight">{label}</span>
    </div>
  );
}

function RefreshCw({ className }: { className?: string }) {
  return <Sparkles className={cn("animate-pulse", className)} />;
}
