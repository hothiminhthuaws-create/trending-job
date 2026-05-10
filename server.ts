
import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MarketJob, MarketTrends, SalaryInsights } from './src/types/market.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

class MockDB {
  private jobs: MarketJob[] = [];
  private dbPath = path.join(__dirname, 'data', 'jobs.json');

  constructor() {
    if (!fs.existsSync(path.join(__dirname, 'data'))) {
      fs.mkdirSync(path.join(__dirname, 'data'));
    }
    this.load();
  }

  private load() {
    if (fs.existsSync(this.dbPath)) {
      try {
        const data = fs.readFileSync(this.dbPath, 'utf8');
        this.jobs = JSON.parse(data);
      } catch (e) {
        this.jobs = [];
      }
    } else {
      // Seed initial data
      this.jobs = this.getSeedData();
      this.save();
    }
  }

  private save() {
    fs.writeFileSync(this.dbPath, JSON.stringify(this.jobs, null, 2));
  }

  getJobs() { return this.jobs; }
  
  addJobs(newJobs: MarketJob[]) {
    // Basic duplicate detection by external_id and source
    const existingIds = new Set(this.jobs.map(j => `${j.source}:${j.external_id}`));
    const filtered = newJobs.filter(j => !existingIds.has(`${j.source}:${j.external_id}`));
    this.jobs = [...filtered, ...this.jobs];
    this.save();
    return filtered.length;
  }

  private getSeedData(): MarketJob[] {
    return [
      {
        id: '1',
        source: 'ITviec',
        external_id: 'itv-101',
        title: 'Senior React Developer',
        company: 'TechFlow Vietnam',
        salary_min: 2500,
        salary_max: 4000,
        salary_currency: 'USD',
        experience_level: 'Senior',
        employment_type: 'Full-time',
        location: 'Ho Chi Minh City',
        remote_type: 'Hybrid',
        description: 'Construct high-performance UI using React, TypeScript, and Tailwind...',
        skills: ['React', 'TypeScript', 'Tailwind', 'Node.js'],
        posted_at: new Date().toISOString(),
        crawled_at: new Date().toISOString(),
        job_url: 'https://itviec.com/jobs/react-dev',
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '2',
        source: 'TopCV',
        external_id: 'tcv-202',
        title: 'AI Engineer (GenAI)',
        company: 'Innovation Hub',
        salary_min: 2000,
        salary_max: 5000,
        salary_currency: 'USD',
        experience_level: 'Middle/Senior',
        employment_type: 'Full-time',
        location: 'Hanoi',
        remote_type: 'Remote',
        description: 'Develop LLM-powered applications using Gemini and OpenAI APIs...',
        skills: ['Python', 'LLM', 'FastAPI', 'PyTorch'],
        posted_at: new Date().toISOString(),
        crawled_at: new Date().toISOString(),
        job_url: 'https://topcv.vn/jobs/ai-eng',
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
  }
}

const db = new MockDB();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  // Real-time Logs simulation
  const extractionLogs = [
    { id: 1, skill: 'Python / LLM', meta: 'Trích xuất từ "Senior AI Engineer" tại VinAI Research.', score: 0.98, time: '2 giây trước', color: 'text-indigo-400' },
    { id: 2, skill: 'Rust / WASM', meta: 'Phát hiện kỹ năng đang hot trong mảng GameFi. Nhu cầu +12%.', score: 0.85, time: '14 giây trước', color: 'text-emerald-400' },
    { id: 3, skill: 'AWS / Terraform', meta: 'Hoàn tất ánh xạ DevOps stack cho 12 tin tuyển dụng mới.', score: 0.92, time: '1 phút trước', color: 'text-amber-400' },
    { id: 4, skill: 'Next.js 14', meta: 'Trích xuất từ "Frontend Architect" tại VNG Cloud.', score: 0.95, time: '3 phút trước', color: 'text-zinc-400' },
  ];

  app.get('/api/market/logs', (req, res) => {
    // Randomize the first log time for simulation
    const updatedLogs = [...extractionLogs];
    updatedLogs[0] = { ...updatedLogs[0], time: `${Math.floor(Math.random() * 59)} giây trước` };
    res.json(updatedLogs);
  });

  app.get('/api/market/trends', (req, res) => {
    const jobs = db.getJobs();
    
    // Simple analytics logic
    const skillCounts: Record<string, number> = {};
    jobs.forEach(j => j.skills.forEach(s => skillCounts[s] = (skillCounts[s] || 0) + 1));
    
    const trending_skills = Object.entries(skillCounts)
      .map(([skill, count]) => ({ skill, trend_score: count * 1.5, growth: Math.random() * 20 }))
      .sort((a, b) => b.trend_score - a.trend_score)
      .slice(0, 10);

    const regional_demand = [
      { region: 'Ho Chi Minh City', count: jobs.filter(j => j.location.includes('HCM')).length || 150 },
      { region: 'Hanoi', count: jobs.filter(j => j.location.includes('Hanoi')).length || 120 },
      { region: 'Da Nang', count: jobs.filter(j => j.location.includes('Da Nang')).length || 45 },
    ];

    res.json({
      trending_skills,
      hottest_jobs: [
        { title: 'AI Engineer', demand: 85, salary_avg: 3500 },
        { title: 'React Developer', demand: 92, salary_avg: 1800 },
        { title: 'Data Scientist', demand: 75, salary_avg: 2200 },
      ],
      salary_growth: [
        { period: 'Jan', average: 1500 },
        { period: 'Feb', average: 1550 },
        { period: 'Mar', average: 1620 },
        { period: 'Apr', average: 1600 },
        { period: 'May', average: 1750 },
      ],
      industry_growth: [
        { industry: 'Fintech', growth: 15.5 },
        { industry: 'AI/ML', growth: 42.3 },
        { industry: 'E-commerce', growth: 8.2 },
      ],
      regional_demand
    });
  });

  app.get('/api/market/jobs/search', (req, res) => {
    const { q, location, remote, salary_min } = req.query;
    let filtered = db.getJobs();

    if (q) {
      const query = String(q).toLowerCase();
      filtered = filtered.filter(j => 
        j.title.toLowerCase().includes(query) || 
        j.company.toLowerCase().includes(query) ||
        j.skills.some(s => s.toLowerCase().includes(query))
      );
    }

    if (location) {
      filtered = filtered.filter(j => j.location.toLowerCase().includes(String(location).toLowerCase()));
    }

    if (remote) {
      filtered = filtered.filter(j => j.remote_type === remote);
    }

    if (salary_min) {
      filtered = filtered.filter(j => (j.salary_max || 0) >= Number(salary_min));
    }

    res.json({
      total: filtered.length,
      jobs: filtered
    });
  });

  app.get('/api/market/salary-insights', (req, res) => {
    res.json({
      region: 'Overall',
      percentiles: { p25: 800, p50: 1500, p75: 2500, p90: 4500 },
      experience_levels: {
        'Junior': 800,
        'Middle': 1500,
        'Senior': 2800,
        'Lead/Manager': 4500
      },
      skill_premiums: {
        'AI/LLM': 45,
        'Rust': 30,
        'Go': 25,
        'React': 15
      }
    });
  });

  // Background Crawler Trigger
  app.post('/api/market/crawl', async (req, res) => {
    try {
      // In a real app, this would be a Celery task.
      // Here we simulate it.
      const prompt = "Generate 5 real-looking IT job listings for the Vietnam market in JSON format matching the MarketJob interface. Sources should be TopCV, ITviec, VietnamWorks. Include fields like title, company, salary (range), skills, location.";
      
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      // Extract JSON from markdown if needed
      const jsonStr = text.match(/\[.*\]/s)?.[0] || '[]';
      const mockJobs = JSON.parse(jsonStr);
      
      // Add missing fields
      const processed = mockJobs.map((j: any) => ({
        ...j,
        id: Math.random().toString(36).substr(2, 9),
        crawled_at: new Date().toISOString(),
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }));

      const added = db.addJobs(processed);
      res.json({ success: true, added_count: added });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Failed to crawl jobs' });
    }
  });

  // Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
