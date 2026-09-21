import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Mail, Printer } from "lucide-react";
import { experience, skillGroups } from "@/data/experience";
import { site } from "@/data/site";

export default function Resume() {
  return (
    <Layout>
      <div className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12">
              <div>
                <h1 className="text-3xl md:text-5xl font-bold mb-2">Resume</h1>
                <p className="text-muted-foreground">{site.role} · {site.location}</p>
              </div>
              <div className="flex gap-3 print:hidden">
                <Button variant="outline" size="lg" onClick={() => window.print()}>
                  <Printer size={18} />
                  Print / save PDF
                </Button>
                <Button asChild size="lg">
                  <Link to="/contact">
                    <Mail size={18} />
                    Contact
                  </Link>
                </Button>
              </div>
            </div>

            {/* Summary */}
            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">Summary</h2>
              <p className="text-muted-foreground leading-relaxed">
                Independent backend, AI and cloud engineer with 4+ years of experience shipping
                production systems. I build voice and messaging AI agents, LLM-powered products
                and the AWS and GCP infrastructure behind them. Previously at a software
                consultancy, where I cut AWS costs by about 30%, removed about 500 ms of API
                latency with a Flask to FastAPI migration and raised LLM pipeline throughput by
                30–40%.
              </p>
            </section>

            {/* Experience */}
            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">Experience</h2>
              {experience.map((role) => (
                <div key={role.title + role.period} className="mb-8 last:mb-0">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-1">
                    <h3 className="text-lg font-semibold">{role.title}</h3>
                    <span className="text-sm text-muted-foreground">{role.period}</span>
                  </div>
                  <p className="text-primary font-medium mb-3">
                    {role.company} · {role.location}
                  </p>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    {role.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Skills */}
            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">Skills</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="font-medium mb-1.5">{group.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{group.items}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">Education</h2>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Bachelor of Computer Applications (BCA)</h3>
                  <p className="text-muted-foreground text-sm">Guru Nanak Dev University, Amritsar</p>
                </div>
                <div className="text-sm text-muted-foreground">2018 – 2021 · Top 1% of the program</div>
              </div>
            </section>

            {/* Certifications */}
            <section>
              <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">Certifications</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>Google AI Essentials, Coursera</li>
                <li>Machine Learning A-Z, Udemy</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
