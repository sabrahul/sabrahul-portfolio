import { Bot, Cloud, Boxes, Server, type LucideIcon } from "lucide-react";

export const site = {
  name: "Rahul Kumar",
  role: "Independent Backend, AI & Cloud Engineer",
  url: "https://www.sabrahul.com",
  email: "sabrk99@gmail.com",
  github: "https://github.com/sabrahul",
  linkedin: "https://www.linkedin.com/in/sab-rahul/",
  location: "Punjab, India · Remote worldwide",
  availability: "Available for part-time & contract work",
};

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  deliverables: string[];
}

export const services: Service[] = [
  {
    id: "ai-agents",
    icon: Bot,
    title: "AI Voice & Messaging Agents",
    summary:
      "Agents that call, message and email your customers for you: event and workshop outreach, renewal reminders, follow-ups and appointment booking.",
    deliverables: [
      "Outbound and inbound voice agents (Vapi, Retell, Twilio)",
      "WhatsApp, SMS and email follow-up flows",
      "Calendar booking and CRM / sheet sync",
      "Call analytics and hand-off to a human",
    ],
  },
  {
    id: "llm-backends",
    icon: Server,
    title: "LLM Apps & Backends",
    summary:
      "Production backends for AI products: RAG, multi-step reasoning pipelines, semantic search and the APIs around them, shipped end to end.",
    deliverables: [
      "Python, FastAPI and Django APIs",
      "RAG and vector search (pgvector, OpenSearch, Milvus, ChromaDB)",
      "LangGraph / agent orchestration",
      "Async workers, queues and event-driven services",
    ],
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Architecture & Cost",
    summary:
      "Design, run and tidy up AWS and GCP environments. I look after several production accounts and keep the bill under control.",
    deliverables: [
      "Architecture reviews and migrations",
      "Cost dashboards, right-sizing and budget alerts",
      "Containers and serverless workloads",
      "CI/CD, monitoring and security baselines",
    ],
  },
  {
    id: "kubernetes-marketplace",
    icon: Boxes,
    title: "Kubernetes & AWS Marketplace",
    summary:
      "Package a Kubernetes-based product for AWS Marketplace, including container listing and AWS License Manager entitlement checks.",
    deliverables: [
      "Container packaging for Kubernetes",
      "Marketplace listing and review process",
      "License Manager integration",
      "Deployment guides for buyers",
    ],
  },
];

export const stats = [
  { value: "4+ yrs", label: "building production backends and AI systems" },
  { value: "~30%", label: "AWS cost cut with Athena + Grafana dashboards" },
  { value: "30–40%", label: "higher LLM throughput from a custom workflow engine" },
  { value: "~500 ms", label: "API latency removed in a Flask → FastAPI migration" },
];

export const process = [
  {
    step: "01",
    title: "Scope",
    text: "A short call, then a written scope with deliverables, timeline and a fixed price or weekly rate. No surprises later.",
  },
  {
    step: "02",
    title: "Build",
    text: "Small, reviewable increments. You get a working demo early and see progress every week, not at the end.",
  },
  {
    step: "03",
    title: "Hand over",
    text: "Deployed to your cloud, documented, with monitoring in place. I stay available for support and iterations.",
  },
];
