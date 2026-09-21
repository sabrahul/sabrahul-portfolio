import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactCta } from "@/components/ContactCta";
import { projects } from "@/data/projects";
import { services, stats, process, site } from "@/data/site";
import { ArrowRight, Check } from "lucide-react";

const techStack = [
  "Python",
  "FastAPI",
  "Django",
  "AWS",
  "GCP",
  "Kubernetes",
  "Docker",
  "LangGraph",
  "OpenAI",
  "Retell",
  "Vapi",
  "Twilio",
  "PostgreSQL",
  "Redis",
  "Celery",
];

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="container py-20 md:py-28">
          <div className="max-w-3xl animate-fade-in">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-medium text-muted-foreground shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {site.availability}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance leading-[1.08]">
              I build AI agents and the cloud they run on.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
              I'm Rahul, an independent backend, AI and cloud engineer. I ship voice and
              messaging agents, LLM-powered products and the AWS and GCP infrastructure
              behind them, from a blank page to production.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">
                  Start a project
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button asChild variant="hero-outline" size="xl">
                <Link to="/projects">See my work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="border-b border-border bg-muted/30">
        <div className="container py-10">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
            {stats.map((stat) => (
              <div key={stat.value}>
                <dt className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </dt>
                <dd className="mt-1.5 text-sm text-muted-foreground leading-snug">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services */}
      <section className="py-20" id="services">
        <div className="container">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">
              What I do
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Four things you can hire me for
            </h2>
            <p className="text-lg text-muted-foreground">
              Small, well-scoped engagements with clear deliverables. I can own a
              project end to end, or plug into your team to unblock one specific problem.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="rounded-xl border border-border bg-card p-7 shadow-card"
              >
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <service.icon size={22} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-5">
                  {service.summary}
                </p>
                <ul className="space-y-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-foreground/80">
                      <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="py-20 bg-muted/30 border-y border-border">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">
                Selected work
              </p>
              <h2 className="text-3xl md:text-4xl font-bold">Recent things I've shipped</h2>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link to="/projects">
                All case studies
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">
              How I work
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">Simple, and visible the whole way</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {process.map((item) => (
              <div key={item.step} className="border-t-2 border-foreground pt-5">
                <p className="font-mono text-sm text-muted-foreground mb-2">{item.step}</p>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Tech stack */}
          <div className="mt-16 pt-10 border-t border-border">
            <p className="text-sm text-muted-foreground mb-4">Tools I work with every week</p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-md text-sm font-medium border border-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </Layout>
  );
}
