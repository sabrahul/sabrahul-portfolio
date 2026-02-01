import { Layout } from "@/components/Layout";
import { TechBadge } from "@/components/TechBadge";

const expertise = [
  {
    title: "Backend Systems",
    description: "Designing and building scalable APIs, microservices, and data pipelines using Python, FastAPI, and Django.",
    skills: ["FastAPI", "Django", "Flask", "GraphQL", "REST APIs"],
  },
  {
    title: "AI Applications",
    description: "Building LLM-powered applications, RAG systems, and AI automation workflows for production use.",
    skills: ["LangChain", "LangGraph", "OpenAI", "Vector DBs", "RAG"],
  },
  {
    title: "Cloud & Infrastructure",
    description: "Deploying and managing cloud-native applications on AWS with a focus on cost optimization and reliability.",
    skills: ["AWS", "Docker", "ECS", "Lambda", "CI/CD"],
  },
];

export default function About() {
  return (
    <Layout>
      <div className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            {/* Header */}
            <h1 className="text-3xl md:text-4xl font-bold mb-6">About Me</h1>
            
            {/* Bio */}
            <div className="prose-custom mb-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I'm a Backend and AI Engineer with over 3 years of experience specializing in scalable API platforms, 
                cloud-native architectures, and LLM-based automation solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Snakescript Solutions LLP, I've delivered measurable impact including a 30% AWS cost reduction 
                and significant latency improvements through async migrations and optimized deployments. I'm passionate 
                about building systems that are both performant and maintainable.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My current focus is on building AI-powered SaaS applications, particularly leveraging LLMs and RAG 
                architectures to create intelligent, context-aware systems. I'm interested in the intersection of 
                backend engineering and AI, where robust infrastructure meets cutting-edge ML capabilities.
              </p>
            </div>

            {/* Experience */}
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-2">
                <h2 className="text-2xl font-semibold">Experience</h2>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  3+ years
                </span>
              </div>
              <p className="text-muted-foreground">
                Backend & AI Engineer at Snakescript Solutions LLP (Sept 2022 – Present)
              </p>
            </div>

            {/* Education */}
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-2">Education</h2>
              <p className="text-muted-foreground">
                BCA — Guru Nanak Dev University (2018–2021)
              </p>
              <p className="text-sm text-muted-foreground">
                Graduated Top 1% of the program
              </p>
            </div>

            {/* Areas of Expertise */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">Areas of Expertise</h2>
              <div className="grid gap-6">
                {expertise.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-lg border border-border bg-card p-6"
                  >
                    <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">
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
          </div>
        </div>
      </div>
    </Layout>
  );
}
