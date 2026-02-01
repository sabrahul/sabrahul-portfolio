import { Link } from "react-router-dom";
import { Project } from "@/data/projects";
import { TechBadge } from "./TechBadge";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group rounded-lg border border-border bg-card p-6 shadow-card transition-all duration-200 hover:shadow-elevated hover:-translate-y-0.5">
      <Link to={`/projects/${project.id}`}>
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
          {project.title}
        </h3>
      </Link>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.techStack.slice(0, 4).map((tech) => (
          <TechBadge key={tech} name={tech} />
        ))}
        {project.techStack.length > 4 && (
          <TechBadge name={`+${project.techStack.length - 4}`} />
        )}
      </div>
      <div className="flex items-center gap-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <Github size={16} />
          <span>Code</span>
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ExternalLink size={16} />
            <span>Demo</span>
          </a>
        )}
      </div>
    </div>
  );
}
