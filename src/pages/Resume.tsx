import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function Resume() {
  return (
    <Layout>
      <div className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Resume</h1>
                <p className="text-muted-foreground">
                  Backend & AI Engineer with 3+ years of experience
                </p>
              </div>
              <Button asChild variant="default" size="lg">
                <a href="/Rahul_Kumar_Resume.pdf" download>
                  <Download size={18} />
                  Download PDF
                </a>
              </Button>
            </div>

            {/* Summary */}
            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">
                Professional Summary
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Dynamic Backend and AI Engineer specializing in scalable API platforms, cloud-native 
                architectures, and LLM-based automation solutions. Delivered measurable impact including 
                a 30% AWS cost reduction and latency improvements through async migrations and optimized 
                deployments. Proficient in Python and AWS, with strong collaboration skills, driving 
                efficient execution in fast-paced product environments.
              </p>
            </section>

            {/* Experience */}
            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">
                Experience
              </h2>
              <div className="mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-lg font-semibold">Backend & AI Engineer</h3>
                  <span className="text-sm text-muted-foreground">Sept 2022 – Present</span>
                </div>
                <p className="text-primary font-medium mb-3">Snakescript Solutions LLP, SAS Nagar, Punjab</p>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    Designed and developed scalable backend systems for LLM and generative AI applications using FastAPI, LangGraph, Postgres, AWS.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    Built RESTful and GraphQL APIs, enabling efficient cross-service communication for web and agent systems.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    Architected and deployed a microservices-based RAG Powered LLM chat platform using a hybrid serverless (AWS Lambda) and containerized (ECS) setup.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    Reduced API latency by ~500ms by migrating from Flask to FastAPI with async I/O.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    Lowered AWS infrastructure costs by ~30% through cost dashboards and workload optimization.
                  </li>
                </ul>
              </div>
            </section>

            {/* Skills */}
            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">
                Skills
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-2">Languages & Frameworks</h3>
                  <p className="text-sm text-muted-foreground">
                    Python, JavaScript, FastAPI, Django, Flask
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">AI & LLM Ecosystem</h3>
                  <p className="text-sm text-muted-foreground">
                    OpenAI APIs, LangChain, LangGraph, Agentic AI, Vector Embeddings
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Databases</h3>
                  <p className="text-sm text-muted-foreground">
                    PostgreSQL, MySQL, MongoDB, Redis, OpenSearch, Milvus, ChromaDB
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Cloud & DevOps</h3>
                  <p className="text-sm text-muted-foreground">
                    AWS (Lambda, ECS, S3, SQS, Step Functions), Docker, GitHub Actions, CI/CD
                  </p>
                </div>
              </div>
            </section>

            {/* Education */}
            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">
                Education
              </h2>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">BCA</h3>
                  <p className="text-muted-foreground text-sm">Guru Nanak Dev University</p>
                </div>
                <div className="text-sm text-muted-foreground">
                  2018 – 2021 • Top 1%
                </div>
              </div>
            </section>

            {/* Certifications */}
            <section>
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">
                Certifications
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>Google AI Essentials — Coursera</li>
                <li>Machine Learning A-Z — Udemy</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
