import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Check, Github, Linkedin, Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { site } from "@/data/site";

const projectTypes = [
  "AI voice / messaging agent",
  "LLM app or backend",
  "AWS / GCP architecture or cost",
  "Kubernetes / AWS Marketplace",
  "Something else",
];

const helpfulDetails = [
  "What you are trying to get done, in plain words",
  "What exists today (nothing, a prototype, a live system)",
  "Your timeline and rough budget range",
];

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: projectTypes[0],
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Project enquiry: ${formData.projectType} (${formData.name})`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject type: ${formData.projectType}\n\n${formData.message}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;

    toast({
      title: "Opening your email app…",
      description: `If nothing opens, email me directly at ${site.email}.`,
    });
  };

  return (
    <Layout>
      <div className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl">
            {/* Header */}
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Start a project</h1>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed">
              Tell me what you are trying to build. I reply within a day, and the first call
              is free and comes with an honest opinion, even if that opinion is that you do
              not need me.
            </p>

            <div className="grid md:grid-cols-5 gap-12">
              {/* Contact Form */}
              <div className="md:col-span-3">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name
                      </label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        autoComplete="name"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium mb-2">
                      What do you need?
                    </label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      {projectTypes.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      About the project
                    </label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="What are you trying to get done?"
                      rows={6}
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Send size={16} />
                    Send enquiry
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    This opens your email app with the message filled in.
                  </p>
                </form>
              </div>

              {/* Side column */}
              <div className="md:col-span-2 space-y-8">
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    Helpful to include
                  </h2>
                  <ul className="space-y-3">
                    {helpfulDetails.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-relaxed">
                        <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    Or reach me directly
                  </h2>
                  <div className="space-y-3">
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors"
                    >
                      <Mail size={20} className="text-primary" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-muted-foreground">{site.email}</p>
                      </div>
                    </a>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors"
                    >
                      <Linkedin size={20} className="text-primary" />
                      <div>
                        <p className="font-medium">LinkedIn</p>
                        <p className="text-sm text-muted-foreground">linkedin.com/in/sab-rahul</p>
                      </div>
                    </a>
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors"
                    >
                      <Github size={20} className="text-primary" />
                      <div>
                        <p className="font-medium">GitHub</p>
                        <p className="text-sm text-muted-foreground">github.com/sabrahul</p>
                      </div>
                    </a>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">{site.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
