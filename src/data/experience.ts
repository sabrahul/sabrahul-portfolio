export interface Role {
  title: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export const experience: Role[] = [
  {
    title: "Independent Backend, AI & Cloud Engineer",
    company: "Self-employed",
    period: "Aug 2026 – Present",
    location: "Remote",
    bullets: [
      "Built voice and email AI agents used internally by sales and customer-success teams for event and workshop outreach and automated renewal follow-ups.",
      "Shipped a multi-tenant AI receptionist product end to end for appointment-based businesses such as clinics and salons: architecture, backend, voice agent, billing and deployment.",
      "Architect and manage cloud infrastructure across four to five AWS projects and one GCP project, including cost management, security and reliability.",
      "Took a Kubernetes-based product through AWS Marketplace onboarding, including container packaging and AWS License Manager entitlement integration.",
    ],
  },
  {
    title: "Backend & AI Engineer",
    company: "Snakescript Solutions LLP",
    period: "Nov 2023 – Jul 2026",
    location: "SAS Nagar, Punjab, India",
    bullets: [
      "Designed and built backend systems for LLM and generative AI applications with FastAPI, LangGraph, PostgreSQL and AWS.",
      "Architected and deployed a microservices-based RAG chat platform on a hybrid serverless (AWS Lambda) and containerised (ECS) setup.",
      "Built a graph-based workflow engine with NetworkX that improved LLM pipeline throughput by 30–40% through deterministic task orchestration.",
      "Lowered AWS infrastructure costs by about 30% by building Athena and Grafana cost dashboards, finding ECS and Batch hotspots and moving workloads to Lambda.",
      "Reduced API latency by about 500 ms by leading the migration from Flask to FastAPI with async I/O.",
      "Built AI automation workflows (WhatsApp bots, voice agents, email assistants) with Make.com, VAPI, Retell and n8n.",
      "Mentored 4+ engineers, ran code reviews and managed delivery.",
    ],
  },
  {
    title: "Python Developer",
    company: "Snakescript Solutions LLP",
    period: "Sep 2022 – Nov 2023",
    location: "SAS Nagar, Punjab, India",
    bullets: [
      "Built and maintained REST and GraphQL APIs with Django and Django REST Framework for client projects.",
      "Optimised relational and non-relational database performance through indexing, query tuning and schema refinement.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Languages & Frameworks",
    items: "Python, JavaScript, FastAPI, Django, Django REST Framework, Flask, Celery",
  },
  {
    title: "AI & LLM",
    items: "OpenAI, Anthropic, Gemini, LangChain, LangGraph, agentic workflows, RAG, vector embeddings",
  },
  {
    title: "Voice & Messaging",
    items: "Vapi, Retell AI, Twilio, WhatsApp automation, n8n, Make.com",
  },
  {
    title: "Databases",
    items: "PostgreSQL, MySQL, MongoDB, Redis, OpenSearch, Milvus, ChromaDB, FAISS, pgvector",
  },
  {
    title: "Cloud & DevOps",
    items: "AWS (Lambda, ECS, Batch, Step Functions, EventBridge, SQS, S3, Athena, CloudWatch, License Manager, Marketplace), GCP, Kubernetes, Docker, GitHub Actions",
  },
  {
    title: "Payments & Integrations",
    items: "Stripe, Google Calendar and Gmail APIs, OAuth",
  },
];
