export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "travel-assistant",
    title: "AI Travel Assistant",
    description: "Production-grade travel chat system using LangGraph, Django, and PostgreSQL with semantic search.",
    longDescription: `Built a production-grade travel assistant chat system that handles structured intent recognition, multi-step data aggregation, and semantic search capabilities.

## Key Features
- **Intent Handling**: Structured intent recognition for travel queries
- **Semantic Search**: PostgreSQL vector embeddings for intelligent search
- **Multi-step Workflows**: Complex data aggregation across multiple sources
- **Real-time Chat**: WebSocket-based real-time communication

## Technical Implementation
The system uses LangGraph for orchestrating conversation flows, Django for the API layer, and PostgreSQL with pgvector for storing and querying embeddings. OpenAI's API powers the language understanding capabilities.`,
    techStack: ["LangGraph", "Django", "PostgreSQL", "OpenAI", "pgvector"],
    githubUrl: "https://github.com/sabrahul",
    liveUrl: "#",
    featured: true,
  },
  {
    id: "rag-platform",
    title: "RAG-Powered LLM Platform",
    description: "Microservices-based RAG chat platform with hybrid serverless and containerized architecture.",
    longDescription: `Architected and deployed a microservices-based RAG (Retrieval-Augmented Generation) powered LLM chat platform using AWS infrastructure.

## Architecture
- Hybrid serverless (AWS Lambda) and containerized (ECS) setup
- Event-driven architecture using EventBridge and SQS
- Vector storage with ChromaDB and FAISS

## Outcomes
- Reduced operational costs by leveraging serverless for variable workloads
- Achieved sub-second response times for most queries
- Scaled to handle thousands of concurrent users`,
    techStack: ["AWS Lambda", "ECS", "FastAPI", "ChromaDB", "FAISS", "S3"],
    githubUrl: "https://github.com/sabrahul",
    featured: true,
  },
  {
    id: "workflow-engine",
    title: "Graph-Based Workflow Engine",
    description: "Internal workflow engine using NetworkX for deterministic task orchestration, improving LLM throughput by 30-40%.",
    longDescription: `Developed an internal graph-based workflow engine that optimizes LLM execution through deterministic task orchestration.

## Problem
LLM pipelines were running sequentially, causing bottlenecks and wasted compute resources.

## Solution
Built a directed acyclic graph (DAG) based execution engine using NetworkX that:
- Analyzes task dependencies automatically
- Parallelizes independent tasks
- Handles failures gracefully with retry logic

## Results
- 30-40% improvement in throughput
- Significant reduction in end-to-end latency
- Better resource utilization`,
    techStack: ["Python", "NetworkX", "FastAPI", "Redis", "Celery"],
    githubUrl: "https://github.com/sabrahul",
    featured: true,
  },
  {
    id: "ai-automation",
    title: "AI Automation Suite",
    description: "WhatsApp bots, voice agents, and email assistants using Make.com, VAPI, and n8n.",
    longDescription: `Developed a suite of AI-driven automation workflows including WhatsApp bots, voice agents, and email assistants.

## Components
- **WhatsApp Bots**: Customer support automation with natural language understanding
- **Voice Agents**: VAPI-powered voice interactions for booking and inquiries
- **Email Assistants**: Intelligent email classification and response generation

## Integration
Leveraged Make.com and n8n for workflow orchestration, connecting various APIs and services seamlessly.`,
    techStack: ["Make.com", "VAPI", "n8n", "OpenAI", "Retell"],
    githubUrl: "https://github.com/sabrahul",
    featured: false,
  },
  {
    id: "cost-optimizer",
    title: "AWS Cost Dashboard",
    description: "Cost monitoring dashboards with Athena and Grafana, achieving 30% infrastructure cost reduction.",
    longDescription: `Built comprehensive cost monitoring dashboards that identified optimization opportunities and reduced AWS infrastructure costs by approximately 30%.

## Technical Implementation
- **Data Pipeline**: AWS Cost and Usage Reports → S3 → Athena
- **Visualization**: Grafana dashboards with custom metrics
- **Alerting**: Automated alerts for cost anomalies

## Optimizations Identified
- ECS/Batch workload hotspots migrated to Lambda
- Right-sizing recommendations for EC2 instances
- Unused resource identification and cleanup`,
    techStack: ["AWS Athena", "Grafana", "S3", "Lambda", "CloudWatch"],
    githubUrl: "https://github.com/sabrahul",
    featured: false,
  },
  {
    id: "api-migration",
    title: "Flask to FastAPI Migration",
    description: "Led migration from Flask to FastAPI with async I/O, reducing API latency by ~500ms.",
    longDescription: `Led the complete migration of a production API from Flask to FastAPI, achieving significant performance improvements.

## Migration Strategy
- Phased migration with parallel running
- Comprehensive test coverage before migration
- Zero-downtime deployment

## Technical Improvements
- Async I/O for database operations
- Optimized routing with path operations
- Pydantic models for validation

## Results
- ~500ms reduction in API latency
- Better error handling and documentation
- Improved developer experience with auto-generated OpenAPI docs`,
    techStack: ["FastAPI", "Flask", "PostgreSQL", "Docker", "asyncio"],
    githubUrl: "https://github.com/sabrahul",
    featured: false,
  },
];
