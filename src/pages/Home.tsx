import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";

const techStack = [
  "Python",
  "Django",
  "FastAPI",
  "AWS",
  "Docker",
  "LangChain",
  "LLMs",
  "RAG",
  "PostgreSQL",
];

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Rahul Kumar
            </h1>
            <p className="text-xl text-primary font-medium mb-4">
              Backend & AI Engineer
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              I build scalable backend systems and AI-powered applications. 
              3+ years of experience turning complex requirements into production-ready solutions.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <Button asChild variant="hero" size="xl">
                <Link to="/projects">
                  View Projects
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button asChild variant="hero-outline" size="xl">
                <Link to="/contact">Contact Me</Link>
              </Button>
            </div>

            {/* Tech Stack */}
            <div className="pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">
                Technologies I work with
              </p>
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
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold">Featured Projects</h2>
            <Button asChild variant="ghost" size="sm">
              <Link to="/projects">
                View all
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
    </Layout>
  );
}
