
import axios from 'axios';
import { MarketTrends, MarketJob, SalaryInsights } from '../types/market';

const api = axios.create({
  baseURL: '/api'
});

export const marketApi = {
  getTrends: () => api.get<MarketTrends>('/market/trends').then(r => r.data),
  getLogs: () => api.get<any[]>('/market/logs').then(r => r.data),
  searchJobs: (params: any) => api.get<{ total: number, jobs: MarketJob[] }>('/market/jobs/search', { params }).then(r => r.data),
  getSalaryInsights: () => api.get<SalaryInsights>('/market/salary-insights').then(r => r.data),
  triggerCrawl: () => api.post('/market/crawl').then(r => r.data),
};
