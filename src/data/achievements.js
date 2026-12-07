import { Award, BookOpen, Briefcase, ChartColumn, Gauge, Users } from "lucide-react";

export const achievements = [
  {
    icon: BookOpen,
    metric: "CCSC '26",
    title: "Peer-reviewed publication",
    description:
      "Co-author of \"Dual-model RAG for grounded student support\" in The Journal of Computing Sciences in Colleges, vol. 42 (CCSC Eastern 2026).",
    categories: ["research"],
  },
  {
    icon: Gauge,
    metric: "0.79",
    title: "Mean accuracy, best RAG pairing",
    description:
      "Across 4 model pairings × 5 chunk configurations on a 20-question course benchmark, with zero timeouts (H100, Pittsburgh Supercomputing Center).",
    categories: ["research", "ai-data"],
  },
  {
    icon: Users,
    metric: "7-person",
    title: "Team Lead, Qualcomm-sponsored program",
    description:
      "Led GuardianHelm at SoICT Summer School from model design to on-device deployment on a Qualcomm QCS8550 Hexagon NPU.",
    categories: ["ai-data"],
  },
  {
    icon: ChartColumn,
    metric: "250",
    title: "Market indicators in production reports",
    description:
      "Analyzed HoSE, HNX, and UPCOM data in Market360 for VNDirect's daily and weekly market reports, with an AI-assisted commentary pipeline on Microsoft Fabric.",
    categories: ["ai-data"],
  },
  {
    icon: Briefcase,
    metric: "3",
    title: "Software engineering internships",
    description:
      "Front-end and UI work at Luca Studio, Lotte Innovate Vietnam, and Alterea Inc., across Vue.js, Figma-to-production, and API integration.",
    categories: ["software"],
  },
  {
    icon: Award,
    metric: "4",
    title: "Oberlin awards & funding",
    description:
      "Oberlin Scholarship, Summer Experience Funding, Internship+ Funding, and Winter Internship Funding.",
    categories: [],
  },
];
