import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { TechBadge } from "@/components/TechBadge";
import { RichText } from "@/components/RichText";
import { ContactCta } from "@/components/ContactCta";
import { projects } from "@/data/projects";
import { ArrowLeft, ExternalLink, Github, Lock } from "lucide-react";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <Layout>
        <div className="py-16 md:py-24">
          <div className="container">
            <h1 className="text-2xl font-bold mb-4">Project not found</h1>
            <Button asChild variant="outline">
              <Link to="/projects">
                <ArrowLeft size={16} />
                Back to work
              </Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            {/* Back Link */}
            <Button asChild variant="ghost" size="sm" className="mb-8 -ml-3">
              <Link to="/projects">
                <ArrowLeft size={16} />
                All work
              </Link>
            </Button>

            {/* Header */}
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="font-medium uppercase tracking-wider text-primary">
                {project.category}
              </span>
              <span className="text-muted-foreground">{project.context}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">{project.title}</h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {project.description}
            </p>

            {project.outcome && (
              <p className="mb-6 inline-flex items-center rounded-md bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary">
                Result: {project.outcome}
              </p>
            )}

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.techStack.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-4 mb-10 pb-8 border-b border-border">
              {project.githubUrl && (
                <Button asChild variant="default">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github size={16} />
                    View on GitHub
                  </a>
                </Button>
              )}
              {project.liveUrl && (
                <Button asChild variant="outline">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} />
                    Live demo
                  </a>
                </Button>
              )}
              {!project.githubUrl && !project.liveUrl && (
                <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <Lock size={15} />
                  Private repository. Happy to walk through the architecture on a call.
                </p>
              )}
            </div>

            {/* Content */}
            <RichText content={project.longDescription} />
          </div>
        </div>
      </div>
      <ContactCta
        title="Want something similar?"
        text="Tell me what you are trying to build and I will tell you how I would approach it."
      />
    </Layout>
  );
}
