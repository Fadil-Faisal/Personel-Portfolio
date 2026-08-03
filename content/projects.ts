export type ProjectCategory = 'ml' | 'mobile' | 'web' | 'data' | 'agent';

export type ProjectSize = 'standard' | 'wide' | 'tall';

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  oneLiner: string;
  stack: string[];
  githubUrl: string;
  featured: boolean;
  size: ProjectSize;
}

export const projects: Project[] = [
  {
    slug: 'student-mental-health-predictor',
    title: 'Student Mental Health Predictor',
    category: 'ml',
    oneLiner:
      'A Random Forest model that classifies student mental health risk from survey-style behavioral input.',
    stack: ['Flask', 'scikit-learn', 'Random Forest'],
    githubUrl: 'https://github.com/Fadil-Faisal/Student_mental_health_model',
    featured: true,
    size: 'standard',
  },
  {
    slug: 'studlearning',
    title: 'STUDLEARNING',
    category: 'web',
    oneLiner:
      'A collaborative learning platform where students share notes, resources, and progress.',
    stack: ['React', 'Tailwind', 'Context API'],
    githubUrl: 'https://github.com/Fadil-Faisal/studlearning',
    featured: false,
    size: 'standard',
  },
  {
    slug: 'kerala-bike-rental-app',
    title: 'Kerala Bike Rental App',
    category: 'mobile',
    oneLiner:
      'A rental platform for bikes across Kerala, with live maps and in-app payments.',
    stack: ['Flutter', 'Google Maps', 'Razorpay'],
    githubUrl: 'https://github.com/Fadil-Faisal/KeralaBikeRentalApp',
    featured: false,
    size: 'tall',
  },
  {
    slug: 'student-performance-prediction',
    title: 'Student Performance Prediction System',
    category: 'ml',
    oneLiner:
      'Predicts student outcomes with scikit-learn models, surfaced through a Flask API and Gemini-assisted explanations.',
    stack: ['Flask', 'scikit-learn', 'Gemini API'],
    githubUrl: 'https://github.com/Fadil-Faisal/Student_performace_prediction',
    featured: true,
    size: 'standard',
  },
  {
    slug: 'netflix-clone',
    title: 'Netflix-Style Streaming UI Clone',
    category: 'web',
    oneLiner:
      'A streaming interface clone wired to the TMDb / OMDb catalogs for browsing and search.',
    stack: ['React', 'TMDb/OMDb APIs'],
    githubUrl: 'https://github.com/Fadil-Faisal/netflix-clone',
    featured: false,
    size: 'standard',
  },
  {
    slug: 'lhamalearns-dsa-tutor',
    title: 'LhamaLearns — Adaptive AI DSA Tutor',
    category: 'agent',
    oneLiner:
      'An adaptive DSA tutor that routes problems and hints across local and hosted LLM providers based on your level.',
    stack: ['Next.js', 'Supabase', 'Ollama/Groq/Gemini'],
    githubUrl: 'https://github.com/Fadil-Faisal/DSA-AI-Tutor',
    featured: true,
    size: 'wide',
  },
  {
    slug: 'ai-finance-manager',
    title: 'AI Finance Manager',
    category: 'ml',
    oneLiner:
      'An AI-assisted finance manager pairing a FastAPI service with a React client on PostgreSQL.',
    stack: ['FastAPI', 'React', 'PostgreSQL'],
    githubUrl: 'https://github.com/Fadil-Faisal/AIFinance',
    featured: true,
    size: 'standard',
  },
  {
    slug: 'triageai',
    title: 'TriageAI — Agentic Email Assistant',
    category: 'agent',
    oneLiner:
      'An agentic email assistant that reads your inbox and triages replies using local LLM backends.',
    stack: ['React', 'Express', 'Ollama/Groq'],
    githubUrl: 'https://github.com/Fadil-Faisal/email-triage',
    featured: true,
    size: 'standard',
  },
  {
    slug: 'power-bi-product-performance',
    title: 'Power BI Product Performance Dashboard',
    category: 'data',
    oneLiner:
      'A product performance dashboard built on pandas-processed data and rendered in Power BI.',
    stack: ['Python', 'pandas', 'Power BI'],
    githubUrl: 'https://github.com/Fadil-Faisal/Power-BI-Product-Performance-Dashboard',
    featured: false,
    size: 'wide',
  },
];
