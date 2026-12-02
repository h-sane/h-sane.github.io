/* =====================================================================
   content.js — the ONLY file you edit to update your portfolio.
   ---------------------------------------------------------------------
   • Add a PROJECT  → push an object to PINNED and/or REPOS
   • Add an EVENT   → push an object to EVENTS
   • Add a JOB      → push an object to EXPERIENCE
   • New milestone  → push an object to MILESTONES
   Nothing else needs to change — app.js renders whatever is here.
   To refresh the contribution calendar, run ./refresh.sh
   ===================================================================== */

const PROFILE = {
  name: "Hussain S",
  handle: "h-sane",
  avatar: "https://avatars.githubusercontent.com/u/146960030?v=4",
  status: "Open to full-time roles",
  bio: "I build products on top of language models, and the tools that check whether they work.",
  company: "AI Innovation Intern at Nirmaan Learning",
  education: "B.Tech in Computer Science, 2026",
  location: "Chennai, India (remote friendly)",
  email: "hussainpalan1282@gmail.com",
  phone: "+91 93616 60147",
  github: "https://github.com/h-sane",
  linkedin: "https://www.linkedin.com/in/hussain-s-dev/",
  followers: 1,
  following: 4,
  resume: "assets/resume/Hussain_S_CV_2026-12.pdf",
  achievements: ["Top committer at Nirmaan", "Startup co-founder", "Paper under review", "AWS data science course"],
};

const HELLO_SAHAY = { name:"hello-sahay", url:"https://github.com/h-sane/hello-sahay", lang:"TypeScript",
  desc:"Voice-AI helpline for rural patients in Tamil, Hindi and English: finds hospitals, books appointments and cites its answers. Team prototype for Dexathon 2026; I wrote most of the commits." };
const MEDIAMIND = { name:"MediaMind", url:"https://github.com/h-sane/MediaMind", lang:"C#",
  desc:"Solo-built, local-first Windows media manager on a fork of the Files app (WinUI 3, C#) with a Python engine: duplicate detection and face clustering, with review and undo before files change." };
const SARA = { name:"SARA-Hybrid-Assistant", url:"https://github.com/h-sane/SARA-Hybrid-Assistant", lang:"Python",
  desc:"Desktop copilot that routes tasks between cloud (Gemini) and local (Ollama) models, with ChromaDB retrieval and the Automation Tree GUI-automation engine." };
const COACH = { name:"communication-coach", url:"https://github.com/h-sane/communication-coach", lang:"Python",
  desc:"Scores a student's self-introduction and shows what to improve.", home:"https://communication-coach.onrender.com/" };
const STROKE = { name:"Brain_Stroke_Detection", url:"https://github.com/h-sane/Brain_Stroke_Detection", lang:"HTML",
  desc:"Brain stroke detection using deep learning.", home:"https://brain-stroke-detection-i87h.onrender.com/", stars:2 };
const ISL = { name:"ISL_Translator", url:"https://github.com/h-sane/ISL_Translator", lang:"Python",
  desc:"Translates Indian Sign Language into natural sentences." };

const PINNED = [MEDIAMIND, HELLO_SAHAY, SARA, COACH, STROKE, ISL];

const REPOS = [
  { ...MEDIAMIND, topics:["winui","csharp","fastapi","onnx","computer-vision"] },
  { ...HELLO_SAHAY, topics:["voice-ai","tool-calling","pgvector","fastapi"] },
  { ...SARA, topics:["langchain","gemini","ollama","rag","automation"] },
  { name:"aurum-v1", desc:"Gold price forecasting dashboard.", lang:"Python", topics:["forecasting","python"], url:"https://github.com/h-sane/aurum-v1" },
  { name:"kaleidoscope", desc:"Proactive retrieval-augmented generation experiment.", lang:"Python", topics:["rag","llm","retrieval"], url:"https://github.com/h-sane/kaleidoscope" },
  { ...COACH, topics:["ml","nlp","flask"] },
  { ...ISL, topics:["computer-vision","deep-learning","opencv"] },
  { ...STROKE, topics:["deep-learning","healthcare","flask"] },
  { name:"Idea-Catcher-AI-Floating-Notes", desc:"Floating notes for catching ideas, with AI help.", lang:"TypeScript", topics:["react","typescript","ai"], url:"https://github.com/h-sane/Idea-Catcher-AI-Floating-Notes", home:"https://nest-idea-bloom.vercel.app/" },
  { name:"Haven-html", desc:"Connects people with NGOs.", lang:"HTML", topics:["web","social-good"], url:"https://github.com/h-sane/Haven-html", home:"https://haven-ngo.netlify.app/" },
];

const EXPERIENCE = [
  { role:"AI Innovation Intern", org:"Nirmaan Learning LLP", date:"Jan 2026 – Present", loc:"Remote", points:[
    "Top contributor by commit volume (950+ commits on the main development branch) on a 6-engineer team building an AI learning platform for K-12 schools: backend, student and teacher apps, and admin web portals.",
    "Bootstrapped the FastAPI backend and became its top committer: REST APIs, PostgreSQL models, Alembic migrations, and JWT/OTP sign-in delivered over WhatsApp.",
    "Built the React Native student app for Android, iOS and iPad with the team, including Apple In-App Purchase with server-side verification and Razorpay checkout; also worked on the teacher app.",
    "Built class chat over WebSockets, announcements, claim-code enrollment, attendance, timetables and calendar.",
    "Extended the AI tutor: live whiteboard visuals, post-session insight and drift-detection agents, Gemini grading, Whisper voice input and a CrewAI assessment pipeline.",
    "Designed and built Simulation Lab, a roughly 5,000-line Python engine for LLM evaluation and prompt optimization.",
    "Shipped the Curriculum and Boards module alone in a 2-day sprint: 8 endpoints, 2 tables and 23 tests.",
  ]},
  { role:"Co-Founder and Lead Computer Vision Engineer", org:"Verde Solutions", date:"Oct 2024 – Oct 2025", loc:"Chennai · Newgen IEDC funded startup", points:[
    "Architected the visual navigation stack for an autonomous drone charging station, securing government funding from Newgen IEDC.",
    "Engineered a precision landing system (OpenCV, ArUco markers) with sub-10 cm accuracy, integrated with Pixhawk 4 flight controllers.",
  ]},
  { role:"Data Science Intern", org:"Plasmid Innovation", date:"Jan 2025 – Mar 2025", loc:"Remote", points:[
    "Built an e-commerce recommendation system on 7,000+ products, with 70%+ click-through and 40% conversion on recommended sections.",
  ]},
];

const SKILLS = [
  { label:"Languages", items:["Python","TypeScript / JavaScript","SQL","C#","C++"] },
  { label:"AI and LLMs", items:["LLM evaluation","Prompt optimization","Tool calling","RAG","AWS Bedrock","Gemini","pgvector","ChromaDB","CrewAI","LangChain","LiteLLM","Whisper","ONNX Runtime","scikit-learn","TensorFlow","PyTorch","OpenCV"] },
  { label:"Backend", items:["FastAPI","SQLAlchemy 2.0","Alembic","Pydantic v2","Celery","REST","WebSockets","JWT auth"] },
  { label:"Frontend and mobile", items:["React","React Native (Expo)","Vite","Tailwind CSS","Zustand"] },
  { label:"Data and cloud", items:["PostgreSQL","Redis","MongoDB","AWS (ECS Fargate, RDS, S3)","Docker","Terraform","Sentry","Git"] },
];

const EDU = [
  { name:"Dr. MGR Educational and Research Institute", desc:"B.Tech in Computer Science and Engineering, 2022 – 2026, CGPA 8.0/10" },
  { name:"CSI Bishop Corrie AIHSS", desc:"Higher Secondary Certificate, 2022, 76/100" },
  { name:"AWS Data Science, 60-hour course", desc:"Certificate of completion, Nov 2024" },
  { name:"NPTEL: Cloud Computing", desc:"Certification" },
  { name:"freeCodeCamp: Machine Learning with Python", desc:"Certification" },
];

const MILESTONES = [
  { date:"Oct – Nov 2026", title:"Built Hello Sahay for Dexathon 2026", body:"A multilingual voice-AI helpline prototype, built as a team." },
  { date:"2026", title:"Released MediaMind as open source", body:"A local-first Windows media manager." },
  { date:"2026", title:"Finished B.Tech in Computer Science", body:"Dr. MGR Educational and Research Institute, Chennai." },
  { date:"March 2026", title:"Submitted a paper to CIIR 2026", body:"Automation Tree: A Persistent Hierarchical UI Execution Framework. Under review." },
  { date:"January 2026", title:"Joined Nirmaan Learning as AI Innovation Intern", body:"Working across the backend, the AI layer and the mobile app." },
  { date:"October 2024", title:"Co-founded Verde Solutions", body:"Government funding from Newgen IEDC for an autonomous drone charging station." },
];

// Hackathons, workshops, symposiums, community
const EVENTS = [
  { date:"Nov 2026", title:"Dexathon 2026", role:"Participant", desc:"Built Hello Sahay with my team.", url:"https://github.com/h-sane/hello-sahay" },
  { date:"June 2026", title:"Google AI Day Chennai hackathon", role:"Participant", desc:"Built and pitched an AI project.", url:"https://github.com/h-sane/Google-AI-Day---2026" },
  { date:"Nov 2025", title:"Git and GitHub workshop", role:"Conducted", desc:"Ran a hands-on Git workflow workshop with open materials.", url:"https://github.com/h-sane/git-workshop" },
  { date:"Sep 2025", title:"Techastra '25 symposium", role:"Organizer", desc:"Technical symposium assets and event tooling.", url:"https://github.com/h-sane/Techastra25" },
];

window.PORTFOLIO = { PROFILE, PINNED, REPOS, EXPERIENCE, SKILLS, EDU, MILESTONES, EVENTS };
