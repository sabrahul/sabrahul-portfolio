import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="print:hidden border-t border-border bg-muted/30">
      <div className="container py-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-sm">
            <p className="font-semibold mb-1">{site.name}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {site.role}. AI agents, LLM backends and the AWS &amp; GCP
              infrastructure they run on.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <Link to="/projects" className="hover:text-foreground transition-colors">Work</Link>
            <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link to="/resume" className="hover:text-foreground transition-colors">Resume</Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
          </nav>
          <div className="flex items-center gap-4">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {site.name}. {site.location}.
        </p>
      </div>
    </footer>
  );
}
