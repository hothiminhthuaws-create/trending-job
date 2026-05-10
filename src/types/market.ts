
export interface MarketJob {
  id: string;
  source: 'TopCV' | 'VietnamWorks' | 'ITviec' | 'CareerViet';
  external_id: string;
  title: string;
  company: string;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string;
  experience_level: string;
  employment_type: string;
  location: string;
  remote_type: 'Remote' | 'On-site' | 'Hybrid';
  description: string;
  skills: string[];
  posted_at: string;
  crawled_at: string;
  job_url: string;
  embedding?: number[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MarketTrends {
  trending_skills: { skill: string; trend_score: number; growth: number }[];
  hottest_jobs: { title: string; demand: number; salary_avg: number }[];
  salary_growth: { period: string; average: number }[];
  industry_growth: { industry: string; growth: number }[];
  regional_demand: { region: string; count: number }[];
}

export interface SalaryInsights {
  region: string;
  percentiles: { p25: number; p50: number; p75: number; p90: number };
  experience_levels: Record<string, number>;
  skill_premiums: Record<string, number>;
}
