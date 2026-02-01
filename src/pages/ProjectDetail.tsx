import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { TechBadge } from "@/components/TechBadge";
import { projects } from "@/data/projects";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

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
                Back to Projects
              </Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    const elements: JSX.Element[] = [];
    let inCodeBlock = false;
    let codeContent = "";

    lines.forEach((line, index) => {
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre key={index} className="bg-muted p-4 rounded-lg overflow-x-auto mb-4 text-sm">
              <code>{codeContent}</code>
            </pre>
          );
          codeContent = "";
        }
        inCodeBlock = !inCodeBlock;
        return;
      }

      if (inCodeBlock) {
        codeContent += line + "\n";
        return;
      }

      if (line.startsWith("## ")) {
        elements.push(
          <h2 key={index} className="text-xl font-semibold mt-8 mb-4">
            {line.replace("## ", "")}
          </h2>
        );
      } else if (line.startsWith("- ")) {
        elements.push(
          <li key={index} className="mb-2 text-muted-foreground ml-4">
            {line.replace("- ", "")}
          </li>
        );
      } else if (line.trim()) {
        elements.push(
          <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
            {line}
          </p>
        );
      }
    });

    return elements;
  };

  return (
    <Layout>
      <div className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            {/* Back Link */}
            <Button asChild variant="ghost" size="sm" className="mb-8">
              <Link to="/projects">
                <ArrowLeft size={16} />
                Back to Projects
              </Link>
            </Button>

            {/* Header */}
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{project.title}</h1>
            <p className="text-lg text-muted-foreground mb-6">{project.description}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.techStack.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </div>

            {/* Links */}
            <div className="flex gap-4 mb-12 pb-8 border-b border-border">
              <Button asChild variant="default">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github size={16} />
                  View on GitHub
                </a>
              </Button>
              {project.liveUrl && (
                <Button asChild variant="outline">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </Button>
              )}
            </div>

            {/* Content */}
            <div className="prose-custom">{renderContent(project.longDescription)}</div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
