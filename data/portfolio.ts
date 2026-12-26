// Edit your content here.
export const site = {
  name: "Pavithra G",
  role: "Full Stack Developer (AI/ML Integration)",
  email: "pavithrags.dev@gmail.com",
  location: "Puducherry, India",
  availability: "Open to remote roles and Chennai opportunities",
  github: "https://github.com/PavithraGobi",
  linkedin: "https://www.linkedin.com/in/pavithra-g-6a54a1416/",
  url: process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
};

export type Project = {
  name: string; image: string; problem: string; built: string; proves: string;
  stack: string[]; repo?: string; live?: string; note?: string; liveLabel?: string; challenge?: string;
};

export const projects: Project[] = [
  { name: "Campus Genius", image: "campus-genius.png",
    problem: "Students study in a mix of Tamil and English, and answers need to be traceable to their own notes.",
    built: "A multilingual RAG study assistant: PDF upload, chunking, vector search, cited answers and viva-question generation.",
    stack: ["React", "FastAPI", "Supabase", "pgvector", "Multilingual embeddings"],
    proves: "I can build a retrieval pipeline from document upload to cited answer.",
    challenge: "Multi-part questions returned ‘Insufficient context’, so I added query decomposition and compared it with the baseline on an 18-question set. Tanglish questions could get Chinese replies; an explicit language-matching rule fixed that.",
    repo: "https://github.com/PavithraGobi/campus-genius",
    live: "https://campus-genius-ten.vercel.app/", note: "Backend may take ~30–60s to wake up." },
  { name: "CareerCopilot", image: "career-copilot.png",
    problem: "Students often don't know which roles they fit or which skills they are missing.",
    built: "A career readiness platform with eligibility matching, skill-gap analysis, a Gemini roadmap, resume and job description matching, GitHub evidence and mock interviews.",
    stack: ["Next.js", "TypeScript", "FastAPI", "Supabase", "Gemini"],
    proves: "I can connect an AI model to a full-stack product with a clear user journey.",
    repo: "https://github.com/PavithraGobi/career-copilot", live: "https://career-copilot-five-lyart.vercel.app/", note: "Backend may take ~30–60s to wake up." },
  { name: "CyberShield Tanglish", image: "cybershield.png",
    problem: "Toxic comments written in Tanglish are hard to flag and harder to explain.",
    built: "An explainable toxicity dashboard with categories, TF-IDF and scikit-learn models, lexicons and human review.",
    stack: ["Python", "scikit-learn", "TF-IDF", "NLP"],
    proves: "I evaluate models and keep a human in the decision.",
    challenge: "A public Tanglish dataset had only one yes/no label, which could not honestly produce five categories, so I did not merge it into training.",
    repo: "https://github.com/PavithraGobi/cybershield-toxicity",
    live: "https://cybershield-ai12.streamlit.app/", note: "Free hosting: the app may take a moment to wake up." },
  { name: "WEC Noticeboard", image: "wec-noticeboard.png",
    problem: "College notices need one reliable place, with the right access for each role.",
    built: "A notice app with role-based access, AI drafting, summarising and moderation, analytics and notifications.",
    stack: ["Flutter", "Supabase"],
    proves: "I can ship mobile features around permissions and real workflows.",
    live: "https://wec-notice.netlify.app/", liveLabel: "Live (college sign-in required)" },
  { name: "Workforce Attendance & Salary Management", image: "workforce.png",
    problem: "A manpower contractor at a steel furnace needs daily attendance, overtime, salary and expense approvals in one place.",
    built: "A mobile-first web app with daily attendance and overtime, monthly salary calculation, month locking, wallet-based expense approvals, PDF reports and role-based access for Admin, Manager and Finance.",
    stack: ["HTML", "CSS", "JavaScript", "Next.js", "Supabase", "PostgreSQL", "Row Level Security", "Google OAuth", "PWA"],
    proves: "I can turn a business workflow into a role-based web app." },
];

export const skills: Record<string, string> = {
  Frontend: "Next.js, React, TypeScript, Tailwind CSS, Flutter",
  "Design and UX": "Responsive UI, Dark UI, Framer Motion, Accessibility basics, Lucide icons",
  Backend: "Python, FastAPI, PHP, REST APIs",
  "AI/ML": "RAG, embeddings, pgvector, NLP, Text classification, scikit-learn, TF-IDF, Gemini API",
  "Data and tools": "Supabase, MySQL, Git, GitHub",
  Deployment: "Vercel, Netlify, Streamlit",
};
export const topSkills = [["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Python", "FastAPI"], ["RAG", "pgvector", "scikit-learn", "NLP", "Gemini API", "Supabase", "Vercel"]];

export const experience = [
  { org: "Askan Technologies", role: "AI/ML Intern", when: "Jun – Jul 2026", text: "Studied neural networks, LLMs, RAG and AI safety. Practised structured prompt engineering and analysed LLM risks such as hallucinations, prompt injection, jailbreaks and PII leakage, along with guardrail design." },
  { org: "Netkathir Technologies", role: "Web Development Intern", when: "Jun – Jul 2025", text: "Built a Student Management Portal with PHP and MySQL: Admin and Student dashboards, assignments, announcements and exams, secure session login, password hashing and input validation." },
];

// Hero card: sample values only, not a real student result.
export const demo = { role: "Full Stack Intern", score: 72, gaps: ["Testing", "Docker", "System design"],
  week: "Week 2: write API tests for a FastAPI project" };
