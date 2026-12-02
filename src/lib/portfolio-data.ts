export const projects = [
  {
    slug: "fraudlens-ai",
    name: "FraudLens AI",
    category: "GENERATIVE AI · FINTECH",
    number: "01",
    visual: "fraud",
    description: "Making invoice fraud visible. Before it becomes a problem.",
    summary:
      "An AI-powered invoice fraud detection platform that combines semantic search, machine learning and explainable recommendations.",
    technologies: ["Python", "FastAPI", "Qdrant", "Gemini", "PostgreSQL"],
    problem:
      "Duplicate invoices, vendor impersonation, bank account manipulation and GST inconsistencies can hide in financial documents. FraudLens AI brings these signals into focus.",
    approach:
      "Combine a retrieval-augmented generation pipeline with semantic search and machine learning to identify suspicious invoice patterns.",
    architecture: [
      "Invoice data",
      "Vector embeddings",
      "Qdrant semantic search",
      "ML anomaly detection",
      "Explainable risk recommendations",
    ],
    implementation:
      "Built an end-to-end RAG pipeline and vector-embedding-based anomaly detection. FastAPI REST APIs serve explainable, risk-scored recommendations, with PostgreSQL and Qdrant supporting the platform.",
    achievement: "1st Prize — Hackathon Winner",
  },
  {
    slug: "knowledgeos-ai",
    name: "KnowledgeOS AI",
    category: "GENERATIVE AI · KNOWLEDGE SYSTEMS",
    number: "02",
    visual: "knowledge",
    description: "Your documents. Connected knowledge. Grounded answers.",
    summary:
      "An enterprise RAG knowledge platform for uploading, processing and querying documents in natural language.",
    technologies: ["Python", "FastAPI", "Qdrant", "Gemini", "PostgreSQL"],
    problem:
      "Useful knowledge is often scattered across documents. Teams need a way to ask questions and receive answers grounded in their own information.",
    approach:
      "Turn uploaded documents into searchable knowledge using PDF parsing, semantic chunking and embeddings, then retrieve relevant context for natural-language answers.",
    architecture: [
      "PDF documents",
      "Parsing & semantic chunking",
      "Embedding generation",
      "Qdrant retrieval",
      "Gemini grounded answers",
    ],
    implementation:
      "Designed the document upload, processing and query pipeline with Python and FastAPI. Implemented semantic chunking and embedding generation to deliver context-grounded, hallucination-resistant answers.",
    achievement: "",
  },
  {
    slug: "cancer-detection",
    name: "Seeing beyond the image",
    category: "MACHINE LEARNING · MEDICAL IMAGING",
    number: "03",
    visual: "medical",
    description: "Ensemble learning meets interpretable medical imaging.",
    summary:
      "Colorectal cancer detection using pre-trained ensemble algorithms and explainable AI.",
    technologies: ["Python", "TensorFlow", "PyTorch", "SHAP", "Grad-CAM"],
    problem:
      "Medical image classification needs more than a prediction. Clinical interpretability is an important part of understanding a model’s decision.",
    approach:
      "Combine convolutional neural networks and Vision Transformers, and use explainable AI to interpret their predictions.",
    architecture: [
      "Medical image datasets",
      "CNN & transformer ensemble",
      "Cancer classification",
      "SHAP & Grad-CAM explanations",
    ],
    implementation:
      "Developed an ensemble of ResNet-50, Inception-v3, EfficientNet-B7, ViT and Swin models. Applied SHAP and Grad-CAM for clinical interpretability and validated on TCIA and Histopathologic Cancer Detection datasets.",
    achievement: "",
  },
] as const;
export const skillGroups = {
  "Generative AI": [
    "LLMs",
    "RAG Architecture",
    "Prompt Engineering",
    "AI Agents",
    "Embeddings",
    "Semantic Search",
    "LangChain",
    "LlamaIndex",
    "OpenAI API",
    "Google Gemini",
    "Hugging Face",
    "Ollama",
  ],
  "Machine Learning": [
    "PyTorch",
    "TensorFlow",
    "Scikit-learn",
    "Computer Vision",
    "NLP",
    "SHAP",
    "Grad-CAM",
    "Pandas",
    "NumPy",
  ],
  Backend: [
    "Python",
    "FastAPI",
    "REST APIs",
    "SQL",
    "PostgreSQL",
    "Qdrant",
    "FAISS",
    "Chroma",
    "MongoDB",
    "MySQL",
  ],
  Frontend: ["React.js", "JavaScript", "TypeScript", "HTML", "CSS", "Node.js", "Express.js"],
  Tools: ["Docker", "Git", "Azure", "Firebase", "n8n", "Cursor AI", "GitHub Copilot"],
} as const;
export type SkillCategory = keyof typeof skillGroups;
export function portfolioHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Masood Shaik` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Masood Shaik` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
