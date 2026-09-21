export type ProjectCategory = "AI Agents" | "LLM & Backend" | "Cloud";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  category: ProjectCategory;
  /** Who the work was for and when, e.g. "Independent · 2026" */
  context: string;
  /** One headline result, shown on the card when present */
  outcome?: string;
  /** Only set when there is a real public repo or demo to open */
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "outreach-renewal-agents",
    title: "Voice & Email Outreach Agents for Sales Teams",
    description:
      "A multi-channel AI outreach platform: agents call and email a company's customers before events and workshops, and chase renewals automatically.",
    longDescription: `Sales and customer-success teams were working through spreadsheets by hand: calling customers about an upcoming workshop, chasing renewals, and losing track of who had been contacted. I built a campaign platform where AI agents do that outreach and the team only handles the conversations that need a person.

## What it does
- **Multi-step campaigns**: each campaign is a sequence of voice calls and emails, where the next step depends on what happened: no answer, no reply, email not opened, interested, asked for a quote, or rejected
- **Renewal campaigns that run themselves**: contacts are enrolled automatically a set number of days before their renewal date, every cycle, and anyone who said no is never contacted again
- **Voice agents**: outbound calls over Twilio, with a structured analysis of every call (interested, asked for a quote, wants information by email, rejected) driving what happens next
- **Email agents**: sequences sent through the team's own Gmail, Outlook or SMTP, with open and click tracking. Replies are read and answered by an AI agent, with escalation to a person on keywords or quote requests
- **Analytics**: a dashboard and daily stats per campaign

## Engineering details I care about
- **Provider abstraction for voice**: Vapi is the active provider and Retell is a hot standby at full parity, switched by one setting, so a provider outage does not stop campaigns
- **No duplicate calls**: due attempts are claimed atomically before dispatch, so two workers can never call the same contact
- **Billing that cannot double-charge**: a Stripe-funded credit wallet where every debit is idempotent per call or email, so webhook redelivery is harmless, and campaigns pause cleanly when credits run out
- **Guard rails on the AI**: a cap on automatic replies per thread and a fast keyword check before the LLM is involved
- **Multi-tenant from day one**: every model and query is scoped to an organisation, with roles and invitations, so it can become a white-label SaaS later
- **Encrypted credentials**: OAuth tokens and SMTP passwords are encrypted at field level

## Stack
Django and Django REST Framework on PostgreSQL, Celery and Redis for scheduling, OpenAI for email replies, Stripe for billing, Docker and nginx for deployment, Sentry for errors and Playwright for end-to-end tests.`,
    techStack: ["Python", "Django", "Celery", "Redis", "PostgreSQL", "Vapi", "Retell", "Twilio", "OpenAI", "Stripe"],
    category: "AI Agents",
    context: "Independent · 2026",
    featured: true,
  },
  {
    id: "ai-receptionist",
    title: "AI Receptionist for Clinics & Salons",
    description:
      "A multi-tenant voice agent SaaS: a business signs up, gets its own phone number and an AI receptionist that handles booking requests and customer questions.",
    longDescription: `Small clinics and salons miss calls when the front desk is busy or closed, and every missed call is a missed booking. I built an AI receptionist product, end to end, that picks up every call.

## What it does
- **Self-serve onboarding**: a business signs up, picks a plan, and an agent is created from a template for its type of business
- **Its own phone number**: a number is purchased and connected automatically, so the business can forward its line or publish the new number
- **Handles the front desk**: takes booking requests and answers customer questions from a knowledge base the business maintains
- **Call logs**: every call is recorded against the business for review

Clinics are the first product. The platform is built so salons and other appointment-based businesses get their own agent templates on the same foundation.

## Engineering details I care about
- **Nothing is provisioned before payment**: phone numbers and agents are only created once a subscription is active
- **Idempotent integrations**: every call to Stripe, Twilio and Retell can be retried safely, so a failed webhook never leaves a half-provisioned customer
- **Billing and agent logic stay separate**: provisioning is triggered after the billing transaction commits, never inside it
- **Strict tenant isolation**: every query is scoped to a business
- **Service layer**: business logic lives in service classes, and views only handle request and response

## Stack
Django and Django REST Framework with JWT auth and an OpenAPI schema, Retell AI for conversational voice, Twilio for numbers and SIP trunking, and Stripe for subscriptions. I owned product design, architecture, backend, prompts and deployment.`,
    techStack: ["Python", "Django", "DRF", "Retell AI", "Twilio", "Stripe", "OpenAPI"],
    category: "AI Agents",
    context: "Independent · 2026",
    featured: true,
  },
  {
    id: "aws-marketplace-kubernetes",
    title: "Kubernetes Product on AWS Marketplace",
    description:
      "Took a Kubernetes-based product through AWS Marketplace onboarding, including container packaging and AWS License Manager entitlements.",
    longDescription: `A software vendor wanted to sell a Kubernetes-based product through AWS Marketplace so enterprise buyers could purchase it on their existing AWS bill. I handled the Marketplace side from packaging to an approved listing.

## What I did
- **Container packaging**: the product's images and deployment prepared to AWS Marketplace requirements
- **License Manager integration**: the product checks entitlements with AWS License Manager at runtime, so licences bought on Marketplace are enforced in the cluster
- **Listing**: product details, pricing, usage instructions and the review cycle with the AWS Marketplace team

## Status
The listing is complete and currently in limited visibility ahead of public launch, so the product name stays private for now.`,
    techStack: ["Kubernetes", "AWS Marketplace", "AWS License Manager", "Docker"],
    category: "Cloud",
    context: "Independent · 2026",
    featured: true,
  },
  {
    id: "multi-cloud-management",
    title: "AWS & GCP Architecture and Cost Management",
    description:
      "Ongoing architecture, operations and cost control for five AWS environments and one GCP environment across several client projects.",
    longDescription: `Several of the teams I work with have no dedicated cloud engineer. I act as that person: I design the environment, keep it healthy, and make sure the bill matches what the product actually needs.

## What that covers
- **Architecture**: networking, IAM, containers and serverless, databases and storage for each project
- **Cost management**: spend visibility per project, right-sizing, budgets and alerts, and removing what is no longer used
- **Reliability**: monitoring, alerting, backups and deployment pipelines
- **Security baseline**: least-privilege access, secrets handling and environment separation

## Scope
Four to five AWS projects and one on GCP, ranging from early-stage products to systems in production with paying users.`,
    techStack: ["AWS", "GCP", "Cost Management", "IAM", "Monitoring"],
    category: "Cloud",
    context: "Independent · 2026",
    featured: false,
  },
  {
    id: "cost-optimizer",
    title: "AWS Cost Dashboards",
    description:
      "Cost monitoring with Athena and Grafana that found the expensive workloads and cut AWS infrastructure spend by about 30%.",
    longDescription: `The AWS bill was growing and nobody could say which workloads were responsible. I built the visibility first, then used it to decide what to change.

## What I built
- **Data pipeline**: AWS Cost and Usage Reports into S3, queried with Athena
- **Dashboards**: Grafana views of spend by service, workload and environment
- **Alerting**: notifications when spend moved outside the expected range

## What changed as a result
- ECS and Batch hotspots were identified and the bursty workloads moved to Lambda
- Oversized compute was right-sized
- Unused resources were found and removed

## Result
Roughly a 30% reduction in AWS infrastructure cost.`,
    techStack: ["AWS Athena", "Grafana", "S3", "Lambda", "CloudWatch"],
    category: "Cloud",
    context: "Snakescript Solutions · 2022–2026",
    outcome: "~30% lower AWS spend",
    featured: false,
  },
  {
    id: "workflow-engine",
    title: "Graph-Based LLM Workflow Engine",
    description:
      "An internal engine that runs LLM pipelines as a dependency graph instead of a sequence, improving throughput by 30–40%.",
    longDescription: `LLM pipelines were running step by step even when the steps did not depend on each other, which wasted time and compute.

## What I built
A directed acyclic graph execution engine on NetworkX that:
- Works out task dependencies automatically
- Runs independent tasks in parallel
- Retries failed tasks without restarting the whole pipeline
- Keeps execution deterministic, so runs are reproducible and debuggable

## Result
A 30–40% improvement in LLM pipeline throughput and lower end-to-end latency.`,
    techStack: ["Python", "NetworkX", "FastAPI", "Redis", "Celery"],
    category: "LLM & Backend",
    context: "Snakescript Solutions · 2022–2026",
    outcome: "30–40% higher throughput",
    featured: false,
  },
  {
    id: "rag-platform",
    title: "RAG-Powered LLM Chat Platform",
    description:
      "A microservices-based RAG chat platform on AWS, split between serverless (Lambda) and containers (ECS).",
    longDescription: `I architected and deployed a retrieval-augmented chat platform as a set of microservices on AWS.

## Architecture
- **Hybrid compute**: Lambda for spiky, event-driven work and ECS for long-running services
- **Event-driven**: EventBridge and SQS between services
- **Retrieval**: document ingestion, embeddings and vector search with ChromaDB and FAISS
- **APIs**: FastAPI services, with REST and GraphQL for web and agent clients

## Why the split
Serverless kept the cost of variable workloads down, while containers handled the services that needed to stay warm.`,
    techStack: ["AWS Lambda", "ECS", "FastAPI", "ChromaDB", "FAISS", "SQS", "EventBridge"],
    category: "LLM & Backend",
    context: "Snakescript Solutions · 2022–2026",
    featured: false,
  },
  {
    id: "travel-assistant",
    title: "AI Travel Assistant",
    description:
      "A production travel chat system with structured intent handling, multi-step data aggregation and semantic search on PostgreSQL.",
    longDescription: `A travel assistant that understands what the traveller is asking for, gathers data from several sources and answers in one conversation.

## What I built
- **Intent handling**: structured recognition of travel queries
- **Multi-step workflows**: LangGraph orchestrates lookups across multiple sources before answering
- **Semantic search**: vector embeddings stored and queried in PostgreSQL with pgvector

## Stack
LangGraph for conversation flow, Django for the API layer, PostgreSQL with pgvector for embeddings, and OpenAI for language understanding.`,
    techStack: ["LangGraph", "Django", "PostgreSQL", "pgvector", "OpenAI"],
    category: "LLM & Backend",
    context: "Snakescript Solutions · 2022–2026",
    featured: false,
  },
  {
    id: "api-migration",
    title: "Flask to FastAPI Migration",
    description:
      "Led the migration of a production API from Flask to FastAPI with async I/O, removing about 500 ms of latency.",
    longDescription: `I led the migration of a production API from Flask to FastAPI.

## Approach
- Migrated in phases with both versions running in parallel
- Test coverage in place before each endpoint moved
- Async I/O for database and network calls
- Pydantic models for validation and auto-generated OpenAPI docs

## Result
About 500 ms lower API latency, plus clearer errors and documentation for the teams consuming the API.`,
    techStack: ["FastAPI", "Flask", "PostgreSQL", "asyncio", "Docker"],
    category: "LLM & Backend",
    context: "Snakescript Solutions · 2022–2026",
    outcome: "~500 ms lower latency",
    featured: false,
  },
  {
    id: "rag-chatbot",
    title: "RAG Chatbot (open source)",
    description:
      "A compact, readable RAG chatbot backed by a ChromaDB vector store. The public example of how I structure retrieval code.",
    longDescription: `Most of my client work lives in private repositories, so this is a small public project that shows how I structure a retrieval-augmented chatbot.

## What it shows
- Document ingestion and chunking
- Embeddings stored in a ChromaDB vector store
- Retrieval wired into the chat loop`,
    techStack: ["Python", "ChromaDB", "RAG", "OpenAI"],
    category: "LLM & Backend",
    context: "Open source",
    githubUrl: "https://github.com/sabrahul/rag-chatbot",
    featured: false,
  },
];
