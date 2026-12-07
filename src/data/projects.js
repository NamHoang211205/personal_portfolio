// `featured` projects appear on the home page. Leave `demo` / `github`
// empty when there is no public link; the card hides the icon instead of
// pointing at "#".
export const projects = [
  {
    id: "dual-model-rag",
    title: "Dual-Model RAG Teaching Assistant",
    period: "Jan 2026 – Jul 2026",
    categories: ["research", "ai-data"],
    featured: true,
    description:
      "Local dual-model RAG system for real-time, course-aware Q&A on Discord. An orchestrator refines queries and runs hybrid BM25 + dense retrieval with RRF and reranking; a generator writes the grounded answer. Includes a MinIO → chunking → embeddings → Qdrant ingestion pipeline and a React + TypeScript dashboard tracking six stages. Best pairing reached 0.79 mean accuracy; published at CCSC Eastern 2026.",
    tags: ["Python", "LangChain", "Ollama", "Qdrant", "MinIO", "React", "TypeScript"],
    github: "https://github.com/WCU-AIR/tm_discord_rag",
  },
  {
    id: "guardianhelm",
    title: "GuardianHelm – Edge AI Fall Detection",
    period: "Jul 2026 – Aug 2026",
    categories: ["ai-data"],
    featured: true,
    description:
      "Edge-AI fall detection and emergency-assistance system for motorcyclists using a helmet-mounted camera and microphone. A two-branch model combines audio features (MFCC, spectral centroid, RMS, ZCR) with R3D-18 video embeddings, deployed on-device to a Qualcomm QCS8550 Hexagon NPU via Qualcomm AI Hub.",
    tags: ["Python", "PyTorch", "Scikit-learn", "Qualcomm AI Hub", "QNN"],
    github: "https://github.com/NamHoang211205/GuardianHelm",
  },
  {
    id: "tarot",
    title: "AI-Powered Tarot Reading Platform",
    period: "Aug 2026 – Sep 2026",
    categories: ["software", "ai-data"],
    featured: true,
    image: "/projects/Tarotweb.png",
    description:
      "Full-stack Next.js 16 + TypeScript app delivering interactive tarot readings across three spread formats, backed by a 78-card PostgreSQL database. Prompt-grounded Claude API workflows stream real-time interpretations constrained to stored card meanings, with 3D card-flip interactions, an animated SVG zodiac wheel, and Auth.js authentication enforcing per-user data isolation.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Claude API", "Auth.js"],
    demo: "/projects/Tarotweb.png",
    github: "https://github.com/NamHoang211205/tarotweb",
  },
  {
    id: "astronaut-analysis",
    title: "Astronaut Careers & Diversity Analysis",
    period: "Oct 2026 – Dec 2026",
    categories: ["ai-data"],
    featured: false,
    description:
      "R analysis of 1,277 spaceflight mission records (1961–2019), reshaped into mission and astronaut tables and deduplicated to 565 astronauts by name + birth year. Built summary statistics and 14 ggplot2 charts comparing military vs. civilian mission counts and women's share of spaceflight. The military–civilian gap was small (2.31 vs. 2.20 missions) and reversed by nationality; women's seat share peaked at ~15% in the 1990s, then ~13%.",
    tags: ["R", "tidyverse", "ggplot2", "R Markdown"],
  },
  {
    id: "vietnamese-card-games",
    title: "Vietnamese Card Games",
    categories: ["software"],
    featured: false,
    image: "/projects/vietnamese-card-games.png",
    description:
      "Real-time multiplayer platform for traditional Vietnamese card games. Engineered WebSocket-based game state synchronization with Socket.io, supporting concurrent players with a Node.js/Express backend and MongoDB for persistent sessions.",
    tags: ["React", "Node.js", "Socket.io", "Express", "MongoDB"],
  },
  {
    id: "spotify-recommender",
    title: "Spotify Songs Recommender",
    categories: ["software"],
    featured: false,
    image: "/projects/spotify-recommender.png",
    description:
      "Song recommendation web app built on the Spotify Web API with personalized recommendations based on user behavior. Led the front-end: a responsive Vue.js + Tailwind UI with real-time search, preference-based filtering, and interactive charts of listening patterns.",
    tags: ["Vue.js", "Tailwind CSS", "Spotify Web API"],
  },
  {
    id: "chinese-learning-saas",
    title: "AI-Powered Chinese Learning SaaS",
    categories: ["software"],
    featured: false,
    image: "/projects/ai-chinese-learning.png",
    description:
      "Chinese learning SaaS platform with a scalable Next.js App Router front-end built on reusable components. Architected for upcoming backend services (user accounts, progress tracking, content management) and an AI tutor with adaptive feedback and personalized lesson recommendations.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    id: "users-dashboard",
    title: "Users Dashboard",
    categories: ["software"],
    featured: false,
    image: "/projects/users-dashboard.png",
    description:
      "Full-stack analytics dashboard for managing user data and behavior insights. Features filterable tables, role-based access, and real-time data sync via a Django REST API backed by PostgreSQL.",
    tags: ["Vue.js", "Django", "PostgreSQL"],
  },
];
