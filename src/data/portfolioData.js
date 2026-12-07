// =============================================
// FILE: src/data/portfolioData.js
// =============================================

export const skills = [
  'Machine Learning',
  'Prompt Engineering',
  'RAG Systems',
  'Agentic Workflows (n8n)',
  'LLM Integration',
  'Vector Databases (Pinecone)',
  'Progressive Web Apps',
  'Vulnerability Assessment',
  'API Automation',
  'Python Development',
];
export const experience = [
  {
    id: 1,
    role: 'AI/ML Intern',
    company: 'QM Logics',
    dates: 'Jun 2026 – Sep 2026',
    location: 'Bahawalpur, Pakistan · On-site',
    points: [
      'Shipped a config-driven AI chatbot (FastAPI + Groq) with LLM-based intent detection for automated lead qualification — demoed and confirmed working by company leadership.',
      'Built a voice bot using Deepgram STT for speech input and browser-native TTS for spoken responses, connected to the chatbot backend. [ADD METRIC: e.g., latency or test accuracy]',
      'Built stateful multi-agent systems with LangGraph using Planner, Researcher, and Writer roles for orchestrated task execution.',
      'Engineered a legal/constitutional RAG pipeline using ChromaDB, SentenceTransformers, and Groq Llama 3.1.',
    ],
  },
  {
    id: 2,
    role: 'AI/ML Intern',
    company: 'DecodeLabs',
    dates: 'May 2026 – Jun 2026',
    location: 'Remote',
    points: [
      'Built a KNN classification pipeline, a TF-IDF/cosine-similarity job recommendation engine, and a NumPy neural network trained on XOR.',
    ],
  },
  {
    id: 3,
    role: 'Freelance AI Agent Developer',
    company: 'Self-Employed',
    dates: '2025 – 2026',
    location: 'Remote',
    points: [
      'Designed and delivered custom AI agent solutions for clients, including LLM-powered task automation, tool-calling agents, and conversational assistants.',
      'Built agent workflows using LangGraph/LangChain and LLM APIs (OpenAI, Groq, Gemini), applying prompt engineering to keep outputs reliable and on-scope.',
    ],
  },
];
export const projects = [
  {
    id: 1,
    title: 'HeatOps Autopilot',
    description: 'Autonomous LangGraph agent that screens, scores, and acts on heat risk across 8 real U.S. sites using live temperature API data. Deterministic 0-100 risk scoring, 31 automated tests, full audit trail.',
    tech: ['LangGraph', 'Python', 'Chart.js', 'FortyGuard API', 'pytest'],
    github: 'https://github.com/adina-mini/heatops-autopilot',
    live: 'https://adina-mini.github.io/heatops-autopilot/dashboard.html',
    image: '/images/projects/heatops-autopilot.png',
  },
  {
    id: 2,
    title: 'QM Logics AI Assistant',
    description: 'Production chat agent for QM Logics\' company site — answers from verified company data, dynamic lead qualification via AI intent detection (not keyword matching), speech-in and speech-out voice interface, and a config-driven architecture that serves a different client by swapping two files. [ADD METRIC: e.g., X of Y test questions answered correctly]',
    tech: ['FastAPI', 'Groq', 'Deepgram STT', 'Browser TTS', 'JavaScript'],
    github: null, // [ADD REPO OR DEMO LINK]
    live: null, // [ADD LIVE DEMO LINK OR VIDEO]
    image: '/images/projects/qm-ai-assistant.png',
  },
  {
    id: 3,
    title: 'Multi-Agent System with Evaluation & Observability',
    description: 'Production-style Planner → Researcher → Writer pipeline in LangGraph with LLM-as-Judge scoring, anti-hallucination guardrails, retry logic with exponential backoff, and full LangSmith tracing. 10/10 test cases passing with automated assertions.',
    tech: ['LangGraph', 'Groq', 'Tavily', 'LangSmith', 'Python'],
    github: 'https://github.com/adina-mini/QM-Internship/tree/main/Week_7%2B8_MultiAgent_and%20_evaluation',
    live: null,
    image: '/images/projects/multi-agent-eval.png',
  },
  {
    id: 4,
    title: 'RAG-Powered Technical Audit Analyst',
    description: 'n8n + Pinecone RAG workflow that automates technical audit document analysis, cutting manual review time by 70%.',
    tech: ['n8n', 'Pinecone', 'OpenAI Embeddings'],
    github: 'https://github.com/adina-mini/RAG-technical-audit-analyst',
    live: null,
    image: '/images/projects/rag-audit-analyst.png',
  },
  {
    id: 5,
    title: 'Agentic Lead Intake & Priority Engine',
    description: 'Converts messy DMs into a structured sales pipeline with intent classification and automated routing.',
    tech: ['n8n', 'Llama 3 (Groq)', 'Sentiment Analysis', 'Google Sheets API'],
    github: 'https://github.com/adina-mini/Lead-intake-agent',
    live: null,
    image: '/images/projects/lead-intake-engine.png',
  },
  {
    id: 6,
    title: 'Intelligent Email Response Architect',
    description: 'Automated email classification and smart draft generation, handling 90% of responses automatically.',
    tech: ['n8n', 'Gmail API', 'GPT-4o mini'],
    github: 'https://github.com/adina-mini/n8n-ai-mail-agent',
    live: null,
    image: '/images/projects/email-response-architect.png',
  },
  {
    id: 7,
    title: 'Smart Habit Architect (PWA)',
    description: 'Offline-first Progressive Web App for minimalist habit tracking with 100% offline functionality.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage API'],
    github: 'https://github.com/adina-mini/habit_tracker',
    live: 'https://adina-mini.github.io/habit_tracker/',
    image: '/images/projects/habit-tracker.png',
  },
];
export const socialLinks = [
  { platform: 'github', label: 'github.com/adina-mini', url: 'https://github.com/adina-mini' },
  { platform: 'linkedin', label: 'Adina Rehman Z', url: 'https://linkedin.com/in/adina-rehman-z/' },
  { platform: 'twitter', label: '@adina61785', url: 'https://twitter.com/adina61785' },
  { platform: 'email', label: 'adinarehman018@gmail.com', url: 'mailto:adinarehman018@gmail.com' },
];