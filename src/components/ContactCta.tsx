import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/data/site";

interface ContactCtaProps {
  title?: string;
  text?: string;
}

export function ContactCta({
  title = "Have something you want built?",
  text = "Tell me what you are trying to do. I reply within a day with an honest take on scope, timeline and whether I am the right person for it.",
}: ContactCtaProps) {
  return (
    <section className="py-20">
      <div className="container">
        <div className="rounded-2xl bg-foreground text-background px-8 py-12 md:px-14 md:py-16">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{title}</h2>
            <p className="text-background/70 text-lg leading-relaxed mb-8">{text}</p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
              >
                <Link to="/contact">
                  Start a project
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background"
              >
                <a href={`mailto:${site.email}`}>
                  <Mail size={18} />
                  {site.email}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
