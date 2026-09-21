import { useState } from "react";
import { Layout } from "@/components/Layout";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactCta } from "@/components/ContactCta";
import { projects, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

const filters: Array<"All" | ProjectCategory> = ["All", "AI Agents", "LLM & Backend", "Cloud"];

export default function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <Layout>
      <div className="py-16 md:py-24">
        <div className="container">
          {/* Header */}
          <div className="max-w-2xl mb-10">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Work</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Case studies from my independent work and from four years at a software
              consultancy. Most of the code is in private repositories, so each one
              explains the problem, what I built and what came of it.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter work by type">
            {filters.map((filter) => (
              <button
                key={filter}
                role="tab"
                aria-selected={active === filter}
                onClick={() => setActive(filter)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  active === filter
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
                )}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
      <ContactCta
        title="Need something like this?"
        text="If one of these looks close to what you need, tell me about it. I can usually say within one call whether it is a two-week job or a two-month one."
      />
    </Layout>
  );
}
