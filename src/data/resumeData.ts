export interface SkillCategory {
  id: string;
  label: string;
  title: string;
  items: string[];
  description: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ProjectItem {
  id: 'tripmate' | 'shubex';
  title: string;
  period: string;
  category: string;
  summary: string;
  stack: string[];
  repoUrl: string;
  highlights: string[];
  architectureSteps: {
    stage: string;
    detail: string;
    tech: string;
  }[];
  apisAndInfra: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  note?: string;
}

export interface FocusNode {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  tools: string[];
  projectRef: string;
}

export const RESUME_PDF_URL = '/assets/aistudio/SHUBHAM_KUMAR_RESUME_beb24856.pdf';

export const PROFILE = {
  name: 'Shubham Kumar',
  roleLine: 'AI/ML Developer · Software Engineer · Bangalore, India',
  headline: 'Building intelligent systems that ship to production.',
  objective:
    'Aspiring Software Engineer and AI/ML Developer with hands-on experience gained through multiple internships and projects, currently undertaking a 6-month AI/ML Developer internship at Cube AI Solution. Skilled in Java, Python, SQL, Backend Development, and API Integration, with practical exposure to Machine Learning, Deep Learning, Generative AI, and Agentic AI. Focused on developing scalable, efficient, and intelligent software solutions.',
  phone: '+91 8294493939',
  phoneHref: 'tel:+918294493939',
  email: 'shubhamkumarrkdh@gmail.com',
  emailHref: 'mailto:shubhamkumarrkdh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shubham-kumar-6bb9222a4',
  github: 'https://github.com/shubhamkumarrk',
};

export const HIGHLIGHTS = [
  {
    value: '3',
    label: 'Industry Internships',
    detail: 'Cube AI Solution · Google / EduSkills · Cognifyz',
  },
  {
    value: '5+',
    label: 'ML/DL Projects Delivered',
    detail: 'Preprocessing, training, tuning, and evaluation',
  },
  {
    value: '2',
    label: 'Agentic AI Systems',
    detail: 'TripMate AI and ShubEX with LangGraph & RAG',
  },
  {
    value: '85%',
    label: 'NPTEL Java Score',
    detail: 'Elite Plus Silver certification',
  },
];

export const FOCUS_NODES: FocusNode[] = [
  {
    id: 'agents',
    title: 'Multi-Agent AI',
    subtitle: 'LangGraph & LangChain',
    summary:
      'Orchestrating tool-calling agents that combine live flight, hotel, search, and weather APIs into structured, budget-aware workflows.',
    tools: ['LangGraph', 'LangChain', 'LLMs', 'Prompt Engineering'],
    projectRef: 'TripMate AI',
  },
  {
    id: 'rag',
    title: 'RAG Pipelines',
    subtitle: 'ChromaDB · FAISS · Pinecone',
    summary:
      'Building document question-answering pipelines with vector retrieval, Google Gemini reasoning, and persistent conversation state.',
    tools: ['RAG', 'Google Gemini', 'ChromaDB', 'FAISS', 'Pinecone'],
    projectRef: 'ShubEX',
  },
  {
    id: 'ml',
    title: 'Production ML & DL',
    subtitle: 'TensorFlow · PyTorch · Scikit-learn',
    summary:
      'End-to-end supervised and unsupervised workflows covering preprocessing, neural networks, cross-validation, and hyperparameter tuning.',
    tools: ['TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'Hugging Face'],
    projectRef: 'Cube AI & Cognifyz Internships',
  },
  {
    id: 'backend',
    title: 'Backend & CI/CD',
    subtitle: 'FastAPI · Docker · AWS',
    summary:
      'Deploying containerized AI services with REST APIs, SQLite storage, and automated GitHub Actions pipelines to AWS ECR and EC2.',
    tools: ['FastAPI', 'Docker', 'SQLite', 'GitHub Actions', 'AWS ECR/EC2'],
    projectRef: 'ShubEX Deployment',
  },
];

export const MARQUEE_ITEMS = [
  'Python',
  'Java',
  'SQL',
  'LangGraph',
  'LangChain',
  'RAG Pipelines',
  'Google Gemini',
  'ChromaDB',
  'FastAPI',
  'TensorFlow',
  'PyTorch',
  'Scikit-learn',
  'Docker',
  'AWS CI/CD',
  'Git & GitHub',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cube-ai',
    company: 'Cube AI Solution Pvt LTD',
    role: 'AIML Developer Intern',
    period: 'Jul 2026 – Present',
    location: 'Anantha Nagar, Bangalore, India',
    highlights: [
      'Working on end-to-end AI/ML solution development, including data preprocessing, model building, and evaluation for real-world business use cases.',
      'Collaborating with the engineering team to build and integrate ML/AI models into production workflows using Python and modern ML frameworks.',
    ],
  },
  {
    id: 'eduskills',
    company: 'Eduskills Foundation (Powered by Google – Remote)',
    role: 'AIML Virtual Intern',
    period: 'Jan 2026 – Mar 2026',
    location: 'India',
    highlights: [
      'Completed a 10-week AI/ML virtual internship jointly delivered by EduSkills Foundation and Google, applying supervised/unsupervised ML, deep learning, and NLP on real-world datasets.',
      'Gained exposure to Google Cloud AI services, responsible AI practices, and scalable ML deployment pipelines.',
    ],
  },
  {
    id: 'cognifyz',
    company: 'Cognifyz Technology Pvt Ltd',
    role: 'Machine Learning Intern',
    period: 'Nov 2025 – Dec 2025',
    location: 'Nagpur, India',
    highlights: [
      'Executed 5+ end-to-end ML/DL projects covering preprocessing, training, evaluation, and deployment using Python, TensorFlow, Keras, and Scikit-learn, improving accuracy through hyperparameter tuning and cross-validation.',
      'Collaborated with senior engineers in an Agile environment to deliver ML components on schedule with version-controlled code via Git.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tripmate',
    title: 'TripMate AI',
    period: 'Aug – Sep 2026',
    category: 'Multi-Agent Travel Assistant',
    summary:
      'A multi-agent travel planning assistant orchestrated with LangGraph, LangChain, and LLMs that turns budget and preference prompts into practical, weather-aware itineraries.',
    stack: [
      'Python',
      'Agentic AI',
      'LangGraph',
      'LangChain',
      'AviationStack API',
      'TavilySearch API',
      'OpenWeather API',
    ],
    repoUrl: 'https://github.com/shubhamkumarrk/Project.git/',
    highlights: [
      'Developed TripMate AI, a multi-agent travel planning assistant using LangGraph, LangChain, and LLMs, integrating AviationStack, Tavily Search, and OpenWeatherMap APIs for flight search, hotel discovery, and real-time weather information.',
      'Built an AI-powered itinerary generation workflow that combines travel data, weather conditions, budget, and user preferences to generate personalized, practical travel plans.',
    ],
    architectureSteps: [
      {
        stage: '01. User Preferences & Budget Intake',
        detail: 'Captures destination, travel dates, budget constraints, and personal preferences.',
        tech: 'Structured Prompt State',
      },
      {
        stage: '02. Multi-Agent Orchestration',
        detail: 'Routes subtasks across specialized agents for flights, lodging, and local forecasts.',
        tech: 'LangGraph · LangChain',
      },
      {
        stage: '03. Real-Time External Grounding',
        detail: 'Queries live flight schedules, hotel discovery results, and destination weather.',
        tech: 'AviationStack · Tavily · OpenWeather',
      },
      {
        stage: '04. Itinerary Synthesis',
        detail: 'Combines live travel signals, weather conditions, and budget into a day-by-day plan.',
        tech: 'LLM Synthesis',
      },
    ],
    apisAndInfra: ['AviationStack API', 'TavilySearch API', 'OpenWeatherMap API', 'LangGraph State Graph'],
  },
  {
    id: 'shubex',
    title: 'ShubEX',
    period: 'Sep 2026',
    category: 'Agentic AI Chatbot & AWS CI/CD',
    summary:
      'An agentic AI chatbot combining LangGraph, Google Gemini, and ChromaDB-backed RAG for document QA and live web search, shipped via automated Docker and AWS CI/CD.',
    stack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'Google Gemini',
      'RAG',
      'ChromaDB',
      'Tavily',
      'SQLite',
      'Docker',
    ],
    repoUrl: 'https://github.com/shubhamkumarrk/Personal-Agentic-AI-ChatBot.git',
    highlights: [
      'Engineered ShubEX, an agentic AI chatbot integrating LangGraph, Gemini, and RAG for intelligent document QA, real-time web search, and context-aware conversations.',
      'Implemented Docker-based AWS CI/CD using GitHub Actions, ECR, and EC2 to automate container image builds, publishing, and deployment.',
    ],
    architectureSteps: [
      {
        stage: '01. FastAPI Gateway',
        detail: 'Serves chat, document ingestion, and context-aware conversation endpoints.',
        tech: 'Python · FastAPI',
      },
      {
        stage: '02. Agentic Routing & Reasoning',
        detail: 'Selects between local RAG document QA, live web search, or direct synthesis.',
        tech: 'LangGraph · Google Gemini',
      },
      {
        stage: '03. Memory & Retrieval Layer',
        detail: 'Stores document embeddings in ChromaDB and preserves chat history in SQLite.',
        tech: 'ChromaDB · Tavily · SQLite',
      },
      {
        stage: '04. Automated Cloud Delivery',
        detail: 'Builds Docker images and automates container publishing and deployment to EC2.',
        tech: 'GitHub Actions · Docker · AWS ECR & EC2',
      },
    ],
    apisAndInfra: ['Google Gemini', 'ChromaDB Vector Store', 'Tavily Web Search', 'Docker · GitHub Actions · AWS ECR/EC2'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    title: 'Programming Languages',
    description: 'Core languages for backend services, algorithmic problem solving, and relational data.',
    items: ['Python', 'Java', 'SQL'],
  },
  {
    id: 'ml-dl',
    label: 'ML & DL',
    title: 'ML / DL Frameworks',
    description: 'Model training, neural architectures, and transformer workflows.',
    items: ['TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'Hugging Face Transformers'],
  },
  {
    id: 'genai',
    label: 'GenAI & Agents',
    title: 'Generative AI & Agentic AI',
    description: 'Retrieval-augmented systems, orchestration graphs, and vector storage.',
    items: [
      'LLM Fine-Tuning',
      'Prompt Engineering',
      'RAG Pipeline',
      'LangChain',
      'LangGraph',
      'Multi-Agent Systems',
      'Vector Databases (FAISS / Pinecone / Chroma)',
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Cloud',
    title: 'Libraries & Tools',
    description: 'Data analysis, computer vision, API engineering, containerization, and notebooks.',
    items: [
      'NumPy',
      'Pandas',
      'OpenCV',
      'NLTK',
      'Matplotlib',
      'Seaborn',
      'FastAPI',
      'Docker',
      'Git',
      'GitHub',
      'Jupyter Notebook',
      'Google Colab',
      'VS Code',
    ],
  },
  {
    id: 'concepts',
    label: 'ML Concepts',
    title: 'Core AI/ML Concepts',
    description: 'Foundational modeling, validation, and optimization methods.',
    items: [
      'Supervised & Unsupervised Learning',
      'Deep Neural Networks',
      'Transfer Learning',
      'NLP',
      'Model Optimization',
      'Cross Validation',
      'Hyperparameter Tuning',
    ],
  },
  {
    id: 'cs',
    label: 'Core CS',
    title: 'Core Computer Science',
    description: 'Engineering fundamentals supporting scalable software design.',
    items: [
      'Object-Oriented Programming (OOP)',
      'Data Structures and Algorithms (DSA)',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Sengunthar Engineering College, Tamil Nadu, India',
    degree: 'B.E in Computer Science and Engineering',
    period: 'Aug 2023 – Apr 2027',
  },
  {
    institution: 'R.K.D High School, Bihar, India',
    degree: 'Higher Secondary Certificate',
    period: 'Mar 2021 – Jan 2023',
  },
  {
    institution: 'R.K.D High School, Bihar, India',
    degree: 'Secondary School Certificate',
    period: 'Mar 2020 – Jan 2021',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'NPTEL Programming in Java',
    issuer: 'NPTEL',
    note: '85% — Elite Plus Silver',
  },
  {
    title: 'Machine Learning using Python',
    issuer: 'Simplilearn',
  },
  {
    title: 'Artificial Intelligence and Machine Learning',
    issuer: 'Reliance Foundation',
  },
  {
    title: 'Generate AI',
    issuer: 'SFJ Business Solution Pvt Ltd',
  },
];
