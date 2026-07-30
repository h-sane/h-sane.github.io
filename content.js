/* =====================================================================
   content.js — the ONLY file you edit to update your portfolio.
   ---------------------------------------------------------------------
   • Add a PROJECT  → push an object to PINNED and/or REPOS
   • Add an EVENT   → push an object to EVENTS
   • Add a BLOG post→ push an object to POSTS
   • Add a JOB      → push an object to EXPERIENCE
   • New milestone  → push an object to MILESTONES
   Nothing else needs to change — app.js renders whatever is here.
   To refresh the contribution calendar, run ./refresh.sh
   ===================================================================== */

const PROFILE = {
  name: "Hussain S",
  handle: "h-sane",
  avatar: "https://avatars.githubusercontent.com/u/146960030?v=4",
  status: "Available for opportunities",
  bio: "Software engineer focused on backend systems, LLM agents, and computer vision. AI Innovation Intern. Published researcher. I love learning.",
  company: "Nirmaan Learning · Verde Solutions",
  education: "B.Tech CSE, Dr. MGR ERI (2022–2026)",
  location: "Chennai, India",
  email: "hussainpalan1282@gmail.com",
  phone: "+91 93616 60147",
  website: "https://hussaindev.xyz",
  github: "https://github.com/h-sane",
  linkedin: "https://www.linkedin.com/in/hussain-s-dev/",
  followers: 1,
  following: 4,
  // primary résumé + role-tailored variants (files live in assets/resume/)
  resume: "assets/resume/Hussain_S_Resume_Final.pdf",
  resumeVariants: [
    { label: "AI / ML", file: "assets/resume/Hussain_S_Resume_AI_ML.pdf" },
    { label: "Backend", file: "assets/resume/Hussain_S_Resume_Backend.pdf" },
    { label: "Data Science", file: "assets/resume/Hussain_S_Resume_DataScience.pdf" },
    { label: "Full-Stack", file: "assets/resume/Hussain_S_Resume_FullStack.pdf" },
  ],
  achievements: [
    { icon: "📄", label: "Published" },
    { icon: "☁️", label: "AWS Certified" },
    { icon: "🚀", label: "Co-Founder" },
    { icon: "⭐", label: "Top Contributor" },
    { icon: "🏛️", label: "Govt-Funded" },
  ],
};

// Most-used languages across public repos (excludes vendored deps). Percentages, GitHub colors auto-applied.
const LANGUAGES = [
  { name: "TypeScript", pct: 45.2 },
  { name: "Python",     pct: 37.1 },
  { name: "HTML",       pct: 7.3 },
  { name: "CSS",        pct: 3.6 },
  { name: "JavaScript", pct: 3.4 },
  { name: "Kotlin",     pct: 3.2 },
];

const STATS = [
  { value: "1,515", label: "contributions this year" },
  { value: "618",   label: "commits this year" },
  { value: "30",    label: "public repositories" },
  { value: "1,025+",label: "commits on production LMS" },
];

const PINNED = [
  { name:"aurum-v1", desc:"Latest build — actively developed. AI/backend systems in Python.", lang:"Python", url:"https://github.com/h-sane/aurum-v1", vis:"Public" },
  { name:"MediaMind", desc:"Filesystem-first desktop media manager. Zero-training face recognition (ONNX, InsightFace, DBSCAN) with a safety-first file-ops layer.", lang:"Python", url:"https://github.com/h-sane/MediaMind", vis:"Public" },
  { name:"SARA", desc:"Hybrid AI desktop copilot routing between Cloud (Gemini) & Edge (Ollama) LLMs, with RAG and the Automation Tree engine.", lang:"Python", url:"https://github.com/h-sane/SARA", vis:"Public" },
  { name:"kaleidoscope", desc:"Proactive RAG model — retrieval that anticipates rather than reacts.", lang:"Python", url:"https://github.com/h-sane/kaleidoscope", vis:"Public" },
  { name:"communication-coach", desc:"Scores a student's self-introduction with data-driven insights. Live demo available.", lang:"Python", url:"https://github.com/h-sane/communication-coach", vis:"Public", home:"https://communication-coach.onrender.com/" },
  { name:"ISL_Translator", desc:"Indian Sign Language → natural-language sentence translation interface.", lang:"Python", url:"https://github.com/h-sane/ISL_Translator", vis:"Public" },
];

const REPOS = [
  { name:"aurum-v1", desc:"Newest project, actively developed.", lang:"Python", topics:["ai","backend","python"], url:"https://github.com/h-sane/aurum-v1", updated:"Jul 2026" },
  { name:"MediaMind", desc:"Open-source, filesystem-first desktop media manager (Electron + React + FastAPI). Zero-training face recognition across photos, GIFs and video; copy-then-delete moves with dry-run previews and undo.", lang:"Python", topics:["electron","react","fastapi","onnx","computer-vision"], url:"https://github.com/h-sane/MediaMind", updated:"Jul 2026" },
  { name:"SARA", desc:"Hybrid AI desktop copilot — Cloud/Edge LLM routing, ChromaDB RAG, and the published Automation Tree GUI-automation engine (77.6% task success across 6 apps).", lang:"Python", topics:["langchain","gemini","ollama","rag","automation"], url:"https://github.com/h-sane/SARA", updated:"Jan 2026" },
  { name:"kaleidoscope", desc:"Proactive RAG model.", lang:"Python", topics:["rag","llm","retrieval"], url:"https://github.com/h-sane/kaleidoscope", updated:"Sep 2025" },
  { name:"communication-coach", desc:"Communication coach that scores a student's self-introduction with data-driven insights.", lang:"Python", topics:["ml","nlp","flask"], url:"https://github.com/h-sane/communication-coach", updated:"Nov 2025", home:"https://communication-coach.onrender.com/" },
  { name:"ISL_Translator", desc:"Indian Sign Language translation interface — sign to natural-language sentences.", lang:"Python", topics:["computer-vision","deep-learning","opencv"], url:"https://github.com/h-sane/ISL_Translator", updated:"May 2025" },
  { name:"Brain_Stroke_Detection", desc:"Brain stroke detection using deep learning. Live demo hosted on Render.", lang:"HTML", topics:["deep-learning","healthcare","flask"], url:"https://github.com/h-sane/Brain_Stroke_Detection", updated:"Dec 2025", home:"https://brain-stroke-detection-i87h.onrender.com/", stars:2 },
  { name:"Idea-Catcher-AI-Floating-Notes", desc:"Nest Idea Bloom — an AI floating-notes idea catcher.", lang:"TypeScript", topics:["react","typescript","ai"], url:"https://github.com/h-sane/Idea-Catcher-AI-Floating-Notes", updated:"Aug 2025", home:"https://nest-idea-bloom.vercel.app/" },
  { name:"Haven-html", desc:"Haven — connecting people with NGOs for a sustainable tomorrow.", lang:"HTML", topics:["web","social-good","frontend"], url:"https://github.com/h-sane/Haven-html", updated:"Feb 2025", home:"https://haven-ngo.netlify.app/" },
];

const EXPERIENCE = [
  { role:"AI Innovation Intern", org:"Nirmaan Learning LLP", date:"Jan 2026 – Present", loc:"Remote", points:[
    "Top contributor by commit volume (1,025+ commits in 6.5 months) on a 6-engineer team building a full-stack AI-powered LMS (FastAPI, React, React Native, PostgreSQL) for K-12 schools; bootstrapped the original FastAPI skeleton and now own 46 REST endpoint modules, 75 SQLAlchemy models, and 54 Alembic migrations.",
    "Designed and built a 6,400-line LLM prompt-optimization engine (Simulation Lab) from scratch — simulating tutoring sessions across 5 AWS Bedrock teacher models, auto-scoring transcripts with an LLM judge, and surfacing failure patterns via a human-in-the-loop release pipeline.",
    "Shipped the Curriculum & Boards module solo in a 2-day sprint: 8 REST endpoints, 2 tables, content across 4 boards (CBSE, ICSE, SSLC, NIOS), 23 pytest tests at 100% endpoint coverage; plus a CrewAI PDF→assessment pipeline and cross-app JWT auth with Whisper voice input.",
  ]},
  { role:"Co-Founder & Lead Computer Vision Engineer", org:"Verde Solutions", date:"Oct 2025 – Present", loc:"Chennai, India · Newgen IEDC-funded startup", points:[
    "Architected the visual navigation stack for an autonomous drone charging station, securing government funding from Newgen IEDC.",
    "Engineered a precision-landing system (OpenCV, ArUco markers) achieving sub-10cm accuracy, integrated with Pixhawk 4 flight controllers.",
  ]},
  { role:"Data Science Intern", org:"Plasmid Innovation", date:"Jan 2025 – Mar 2025", loc:"Remote", points:[
    "Built an e-commerce recommendation system (collaborative filtering, matrix factorization) over 7,000+ products, achieving 70%+ click-through and 40% conversion on recommended sections.",
  ]},
];

const SKILLS = [
  { label:"Languages", items:["Python","JavaScript / TypeScript","SQL","C++"] },
  { label:"Backend & APIs", items:["FastAPI","Celery","SQLAlchemy 2.0","Alembic","Pydantic v2","REST","WebSockets","JWT Auth"] },
  { label:"AI, LLMs & Agents", items:["CrewAI","LangChain","LiteLLM","OpenAI SDK","AWS Bedrock","Gemini","RAG","ChromaDB","Whisper","TensorFlow","PyTorch","OpenCV"] },
  { label:"Frontend & Mobile", items:["React","React Native (Expo)","Vite","Tailwind CSS","Radix UI","Zustand"] },
  { label:"Databases & Cloud", items:["PostgreSQL","Redis","MongoDB","AWS (ECS Fargate, RDS, S3)","Terraform","Docker","Git"] },
];

const EDU = [
  { name:"Dr. MGR Educational and Research Institute", desc:"B.Tech. in Computer Science and Engineering · 2022 – 2026 · CGPA 8.0 / 10.0", icon:"🎓" },
  { name:"CSI Bishop Corrie AIHSS", desc:"Higher Secondary Certificate (Class XII) · June 2022 · 76 / 100", icon:"🏫" },
  { name:"AWS Certified: Data Science", desc:"Certification", icon:"☁️" },
  { name:"NPTEL: Cloud Computing", desc:"Certification", icon:"📜" },
  { name:"Code Camp: ML with Python", desc:"Certification", icon:"🤖" },
];

const MILESTONES = [
  { date:"July 2026", title:"Started a new build — aurum-v1", body:"Latest project, actively developed in Python." },
  { date:"2026", title:"MediaMind — solo open-source release", body:"Electron + React + FastAPI desktop media manager with a zero-training face-recognition pipeline." },
  { date:"March 2026", title:"Paper under review at CIIR 2026", body:"Automation Tree: A Persistent Hierarchical UI Execution Framework — Springer LNNS, Scopus-indexed." },
  { date:"January 2026", title:"Joined Nirmaan Learning as AI Innovation Intern", body:"Now top contributor with 1,025+ commits on a production AI LMS." },
  { date:"October 2025", title:"Co-founded Verde Solutions", body:"Secured government funding from Newgen IEDC for an autonomous drone charging station." },
];

// Hackathons, workshops, symposiums, community
const EVENTS = [
  { date:"June 2026", title:"Google AI Day Chennai — Hackathon", role:"Participant", desc:"Built and pitched an AI project at Google AI Day 2026, Chennai.", url:"https://github.com/h-sane/Google-AI-Day---2026" },
  { date:"Nov 2025", title:"Git & GitHub Workshop", role:"Conducted", desc:"Ran a hands-on Git workflow workshop, materials open-sourced.", url:"https://github.com/h-sane/git-workshop" },
  { date:"Sep 2025", title:"Techastra '25 Symposium", role:"Organizer / Contributor", desc:"Technical symposium — assets and event tooling.", url:"https://github.com/h-sane/Techastra25" },
];

// Blog / writing. Add posts here; set url to an external article or a local page.
const POSTS = [
  { date:"Mar 2026", title:"Automation Tree: making GUI automation deterministic", tags:["research","llm","automation"],
    excerpt:"Why stateless re-discovery fails at UI automation, and how a persistent hierarchical GUI representation with exposure-path traversal hit 77.6% task success across 6 Windows apps.",
    url:"https://github.com/h-sane/SARA" },
];

window.PORTFOLIO = { PROFILE, LANGUAGES, STATS, PINNED, REPOS, EXPERIENCE, SKILLS, EDU, MILESTONES, EVENTS, POSTS };
