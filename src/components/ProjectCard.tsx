import { Link } from "react-router-dom";
import { Project } from "@/data/projects";
import { TechBadge } from "./TechBadge";
import { ArrowUpRight, Github, Lock } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:shadow-elevated hover:-translate-y-0.5">
      <div className="mb-4 flex items-center justify-between gap-3 text-xs">
        <span className="font-medium uppercase tracking-wider text-primary">
          {project.category}
        </span>
        <span className="text-muted-foreground">{project.context}</span>
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-2 leading-snug">
        <Link
          to={`/projects/${project.id}`}
          className="after:absolute after:inset-0 group-hover:text-primary transition-colors"
        >
          {project.title}
        </Link>
      </h3>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
        {project.description}
      </p>

      {project.outcome && (
        <p className="mb-4 inline-flex w-fit items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
          {project.outcome}
        </p>
      )}

      <div className="mt-auto">
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.slice(0, 4).map((tech) => (
            <TechBadge key={tech} name={tech} />
          ))}
          {project.techStack.length > 4 && (
            <TechBadge name={`+${project.techStack.length - 4}`} />
          )}
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            Read case study
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={15} />
              Code
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lock size={13} />
              Private repository
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
