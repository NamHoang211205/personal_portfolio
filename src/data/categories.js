import { ChartColumn, CodeXml, FlaskConical } from "lucide-react";

// The three focus areas. Every experience, project, and achievement can be
// tagged with one or more of these ids via its `categories` array.
export const categories = [
  {
    id: "ai-data",
    label: "AI & Data",
    path: "/ai-data",
    icon: ChartColumn,
    heading: "Turning data into",
    accent: "decisions & models.",
    summary:
      "Data pipelines, analytics, and machine learning, from ETL on Microsoft Fabric to edge-AI on a Qualcomm NPU.",
    intro:
      "Data pipelines, analytics, and machine learning: ETL and AI-assisted reporting on Microsoft Fabric, statistical analysis in R, and multimodal models deployed on-device to a Qualcomm NPU.",
    skills: [
      "Python", "SQL", "R", "PySpark", "Delta Lake", "Microsoft Fabric",
      "PostgreSQL", "Qdrant", "Random Forest", "R3D-18", "MFCC features",
      "Qualcomm AI Hub", "OpenAI Assistants API", "Claude API", "Jupyter Notebooks",
    ],
  },
  {
    id: "software",
    label: "Software",
    path: "/software",
    icon: CodeXml,
    heading: "Building products",
    accent: "people actually use.",
    summary:
      "Full-stack and front-end engineering across internships in the US and Vietnam and personal projects.",
    intro:
      "Full-stack and front-end engineering across internships in the US and Vietnam and personal projects: React, Vue, and Next.js front-ends backed by Node.js, Django, and PostgreSQL.",
    skills: [
      "TypeScript", "JavaScript", "React", "Next.js", "Vue.js", "Node.js",
      "Express", "Django", "PostgreSQL", "MongoDB", "Socket.io", "Tailwind CSS", "Git",
    ],
  },
  {
    id: "research",
    label: "Research",
    path: "/research",
    icon: FlaskConical,
    heading: "Research that is",
    accent: "grounded & measured.",
    summary:
      "Retrieval-augmented generation for student support, built with West Chester University faculty and published at CCSC Eastern 2026.",
    intro:
      "Undergraduate research on retrieval-augmented generation for student support with West Chester University faculty, from system design and ingestion pipelines to benchmarking on an H100 and publication.",
    skills: [
      "RAG", "LangChain", "Ollama", "BM25", "Dense Retrieval", "RRF",
      "Reranking", "Qdrant", "MinIO", "Benchmarking", "React", "TypeScript",
    ],
  },
];

export const getCategory = (id) => categories.find((c) => c.id === id);

export const inCategory = (items, id) =>
  id ? items.filter((item) => item.categories?.includes(id)) : items;
