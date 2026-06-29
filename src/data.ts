export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  image: string;
  year: string;
  liveUrl?: string;
  githubUrl?: string;
  devpostUrl?: string;
  featured?: boolean;
  award?: string;
  objectPosition?: string;
}

export const projects: Project[] = [
  {
    id: 'consilium',
    title: 'Consilium',
    tagline: 'Multi-agent medical deliberation',
    description:
      'You give CONSILIUM a patient case — symptoms, labs, history. Step 1: A triage agent classifies how complex the case is. A common cold doesn\'t need seven specialists arguing about it. Sepsis does. Step 2: The right specialists get invoked. Cardiology, Endocrinology, Neurology, Rheumatology, Infectious Disease, Gastroenterology, Psychiatry. Each one analyzes the case from their own lens and posts their hypothesis with citations to specific patient evidence. Step 3: The specialists cross-examine each other. If Cardiology proposes one thing and Endocrinology disagrees, they have to defend their position with evidence. They can\'t just back down because someone challenged them — they need to point to something real. Step 4: For complex cases, a Devil\'s Advocate agent argues against the leading diagnosis to surface what\'s being missed. Step 5: The moderator aggregates everything and returns a ranked top-3 differential. The whole thing runs as a graph. Patient at the center, evidence nodes around them, specialists traversing the graph, hypotheses connected to the evidence they cite. You can actually watch it happen.',
    tech: ['Jac', 'Gemini 2.5', 'byLLM', 'React', 'ReactFlow'],
    image: '/images/consilium.png',
    year: '2025',
    liveUrl: 'https://consilium-853h.vercel.app/',
    devpostUrl:
      'https://devpost.com/software/consilium-mqu6w3?ref_content=my-projects-tab&ref_feature=my_projects',
    featured: true,
    award: '1st place · JackHacks x Nvidia',
    objectPosition: 'center',
  },
  {
    id: 'anna',
    title: 'Anna',
    tagline: 'WhatsApp-native commerce for distributed families',
    description:
      'Anna is an AI-powered, WhatsApp-native commerce agent designed to eliminate the emotional and technical friction of cross-city caretaking for distributed families. By leveraging an LLM-driven reasoning layer, the platform processes vernacular voice notes from parents and dynamically structures them into digital shopping carts. The system orchestrates a localized, dual-language approval handshake with their children based on predefined thresholds before seamlessly executing the final order via quick-commerce integrations like Swiggy.',
    tech: ['LLM', 'WhatsApp', 'Python', 'React'],
    image: '/images/anna.png',
    year: '2025',
    liveUrl: 'https://anna-eight-sigma.vercel.app/',
    githubUrl: 'https://github.com/chinnuteja/AnnaSystem/',
    objectPosition: 'top',
  },
  {
    id: 'doubt',
    title: 'Doubt',
    tagline: 'Pre-execution verification for autonomous agents',
    description:
      'A deterministic, pre-execution verification gate for autonomous agents. Doubt intercepts an agent\'s claims and cross-checks them against CI/CD ground truth—blocking hallucinations before irreversible actions execute.',
    tech: ['TypeScript', 'CI/CD', 'LLM', 'React'],
    image: '/images/doubt.png',
    year: '2025',
    liveUrl: 'https://doubt-eight.vercel.app/',
    objectPosition: 'top',
  },
  {
    id: 'prompt-to-vfx',
    title: 'Prompt-to-VFX',
    tagline: 'Text-to-physics in the browser',
    description:
      'Interactive Prompt-to-VFX Engine A real-time physics engine that transforms text prompts into interactive, high-fidelity visual simulations directly in the browser. By bridging computer vision with custom fluid dynamics, it allows users to weave fire, shape orbital nebulas, and blast plasma beams using only their bare hands—bringing AAA game-feel to the open web.',
    tech: ['Computer Vision', 'WebGL', 'MediaPipe', 'React'],
    image: '/images/prompt-to-vfx.png',
    year: '2025',
    liveUrl: 'https://motions-prompt-arcade.vercel.app/vfx',
    objectPosition: 'top',
  },
  {
    id: 'chatlens',
    title: 'ChatLens Analytics',
    tagline: 'Conversation intelligence for e-commerce',
    description:
      'A conversation intelligence platform that helps e-commerce brands stop losing revenue to rogue AI bots. It acts as an automated auditor for your customer support—instantly analyzing thousands of chat logs to catch product hallucinations, flag customer frustration, and highlight the exact blind spots your AI is struggling with.',
    tech: ['Python', 'Streamlit', 'NLP', 'Analytics'],
    image: '/images/chatlens.png',
    year: '2025',
    liveUrl:
      'https://chinnuteja-conversation-intelligence-pipel-dashboardhome-yytkp2.streamlit.app/',
    objectPosition: 'top',
  },
  {
    id: 'veracity',
    title: 'Helio Veracity',
    tagline: 'Knowledge graphs for e-commerce',
    description:
      'Traditional e-commerce databases and basic search engines miss the deep, non-obvious relationships between products. This platform ingests any Shopify store and builds an AI-powered Knowledge Graph that uncovers these "missing links"—connecting products through shared attributes, complementary features, and cross-category compatibility. By exposing these rich, universal relationships, we ensure Generative AI agents can perfectly recommend the right products for highly specific user queries across any industry.',
    tech: ['Knowledge Graph', 'Shopify', 'AI', 'Python'],
    image: '/images/veracity.png',
    year: '2025',
    objectPosition: 'top',
  },
  {
    id: 'codearena',
    title: 'CodeArena',
    tagline: 'Real-time coding platform',
    description:
      'CodeArena is a full-stack coding platform featuring real-time code execution, live streaming verdicts, and multi-language support. It seamlessly handles complex code submissions and custom test cases in a secure, isolated cloud environment.',
    tech: ['React', 'Node.js', 'Docker', 'WebSockets'],
    image: '/images/codearena.png',
    year: '2025',
    objectPosition: 'top',
  },
];

export interface Experience {
  id: string;
  type?: 'job' | 'hackathon';
  role: string;
  company: string;
  location?: string;
  duration: string;
  description: string;
  link?: { url: string; label: string };
  tech: string[];
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    id: 'tribli',
    role: 'AI Software Engineer',
    company: 'TRIBLI',
    duration: 'Feb 2026 — Present',
    description: 'Building the core feed and search systems to help creators get discovered and connect for work. Focused on developing fast and reliable backend services for content discovery.',
    tech: ['Backend Development', 'Search Systems', 'System Design', 'APIs'],
    current: true,
  },
  {
    id: 'consilium-hackathon',
    type: 'hackathon',
    role: '1st Place Winner ($)',
    company: 'JackHacks 2026',
    duration: '4 Days',
    description: 'Built CONSILIUM solo—a medical AI evaluation system that benchmarks diagnostic reasoning against the DDXPlus dataset. Architected the evaluation pipeline, baseline comparisons, and failure analysis for complex medical cases.',
    link: { url: 'https://devpost.com/software/consilium-mqu6w3', label: 'View on Devpost' },
    tech: ['System Architecture', 'LLM Benchmarking', 'Evaluation Design', 'Failure Analysis'],
    current: false,
  },
  {
    id: 'svata',
    role: 'Co-Founder & Founding Engineer',
    company: 'Svata',
    duration: 'Oct 2025 — Feb 2026',
    description: 'Built the core architecture for a geo-intelligence startup. Engineered a brand visibility engine and automated audit platform to analyze and optimize online presence across SEO, GEO, and AIO (AI Overviews). Spoke with some clients and marketing agencies to understand their core issues, using their feedback to continuously improve the platform.',
    tech: ['System Architecture', 'Data Analytics', 'Web Scraping', 'React', 'SEO/AIO'],
    current: false,
  },
  {
    id: 'aarambh',
    role: 'AI & NLP Engineer',
    company: 'Aarambh AI',
    duration: 'Jan 2025 — Oct 2025',
    description: 'Co-architected a hierarchical document parsing pipeline for intelligent document understanding, implementing layout-aware semantic chunking and complex graph construction. Engineered a production-grade RAG (Retrieval-Augmented Generation) system from design to deployment, integrating advanced reranking and rigorous evaluation frameworks to ensure high-fidelity, traceable AI responses across enterprise search APIs.',
    tech: ['Python', 'NLP', 'RAG', 'Knowledge Graphs', 'Semantic Search'],
    current: false,
  },
  {
    id: 'blockverse',
    role: 'AI Intern',
    company: 'BlockVerse Institute',
    location: 'Remote',
    duration: 'Dec 2023 — Feb 2024',
    description: 'Engineered an automated Generative AI pipeline that instantly generates tailored, interactive video content from simple text prompts. Integrated OpenAI APIs for script and asset generation, and orchestrated a Python-based synthesis engine using MoviePy and pyttsx3 to assemble fully subtitled videos with synthetic audio.',
    tech: ['Python', 'OpenAI', 'Generative AI', 'MoviePy', 'pyttsx3'],
    current: false,
  }
];

export interface Achievement {
  title: string;
  event: string;
  description: string;
  year: string;
}

export const achievements: Achievement[] = [
  {
    title: 'World Wide Hackathon Winner',
    event: 'JackHacks x Nvidia',
    description:
      'Built Consilium — a multi-agent medical deliberation system — in 4 days using Jac. 1st place worldwide.',
    year: '2025',
  },
];

export const socialLinks = {
  github: 'https://github.com/chinnuteja',
  linkedin: 'https://linkedin.com/in/teja-gudavalli-6a2a49282',
  email: 'mailto:gudavallitejaa@gmail.com',
  resume: '#',
};

export const personalInfo = {
  name: 'Gudavalli Teja',
  title: 'AI & Full Stack Engineer',
  location: 'Hyderabad',
  bio: 'Building intelligent systems and crafting seamless digital experiences — from AI-powered backends to polished user interfaces.',
};
