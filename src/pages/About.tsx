import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { TechBadge } from "@/components/TechBadge";
import { ContactCta } from "@/components/ContactCta";
import { experience } from "@/data/experience";

const expertise = [
  {
    title: "AI Agents & LLM Applications",
    description:
      "Voice and messaging agents, RAG systems and multi-step LLM workflows that run in production, with the guard rails, billing and monitoring that a real product needs.",
    skills: ["Vapi", "Retell AI", "Twilio", "LangGraph", "OpenAI", "RAG", "Vector DBs"],
  },
  {
    title: "Backend Systems",
    description:
      "Scalable APIs, event-driven microservices and data pipelines in Python. Multi-tenant by default, idempotent where money or external providers are involved.",
    skills: ["FastAPI", "Django", "Celery", "PostgreSQL", "Redis", "GraphQL", "REST APIs"],
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "Designing, running and cost-controlling cloud environments on AWS and GCP, plus Kubernetes packaging for AWS Marketplace.",
    skills: ["AWS", "GCP", "Kubernetes", "Docker", "ECS", "Lambda", "CI/CD"],
  },
];

export default function About() {
  return (
    <Layout>
      <div className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-8">About me</h1>

            {/* Bio */}
            <div className="mb-14 space-y-5">
              <p className="text-xl text-foreground leading-relaxed">
                I'm an independent engineer who builds AI products end to end and runs
                the cloud they live on.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I spent four years at Snakescript Solutions, a software consultancy, building
                production backends and LLM systems for client products. That is where I led a
                Flask to FastAPI migration that removed about 500 ms of API latency, built a
                workflow engine that raised LLM throughput by 30–40%, and cut an AWS bill by
                roughly 30% after building the dashboards that showed where the money went.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Since August 2026 I work directly with companies. Most of that work is AI
                agents that talk to customers, by voice, email and messaging, for sales
                outreach, renewals and appointment booking. The rest is cloud: I architect and
                look after several AWS and GCP environments, and recently took a
                Kubernetes-based product through AWS Marketplace with License Manager.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I like small, well-scoped engagements with clear deliverables. I care about the
                unglamorous parts that decide whether an AI product survives contact with real
                users: retries, idempotent billing, tenant isolation, provider failover and
                knowing what it costs to run. You can see how that plays out in{" "}
                <Link to="/projects" className="text-primary underline underline-offset-2 hover:text-primary/80">
                  my case studies
                </Link>
                .
              </p>
            </div>

            {/* Experience */}
            <div className="mb-14">
              <h2 className="text-2xl font-semibold mb-6">Experience</h2>
              <ol className="relative border-l border-border ml-1.5 space-y-8">
                {experience.map((role) => (
                  <li key={role.title + role.period} className="pl-6">
                    <span className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-primary" />
                    <p className="text-sm text-muted-foreground">{role.period}</p>
                    <h3 className="text-lg font-semibold">{role.title}</h3>
                    <p className="text-muted-foreground">
                      {role.company} · {role.location}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-muted-foreground">
                Full details are on the{" "}
                <Link to="/resume" className="text-primary underline underline-offset-2 hover:text-primary/80">
                  resume page
                </Link>
                .
              </p>
            </div>

            {/* Areas of Expertise */}
            <div className="mb-14">
              <h2 className="text-2xl font-semibold mb-6">Areas of expertise</h2>
              <div className="grid gap-5">
                {expertise.map((area) => (
                  <div key={area.title} className="rounded-xl border border-border bg-card p-6">
                    <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {area.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {area.skills.map((skill) => (
                        <TechBadge key={skill} name={skill} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-2xl font-semibold mb-2">Education</h2>
              <p className="text-muted-foreground">
                BCA, Guru Nanak Dev University, Amritsar (2018–2021)
              </p>
              <p className="text-sm text-muted-foreground">Graduated in the top 1% of the program</p>
            </div>
          </div>
        </div>
      </div>
      <ContactCta />
    </Layout>
  );
}
