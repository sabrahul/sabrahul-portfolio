import { Link } from "react-router-dom";
import { BlogPost } from "@/data/blog";
import { Calendar, Clock } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <article className="group rounded-lg border border-border bg-card p-6 shadow-card transition-all duration-200 hover:shadow-elevated hover:-translate-y-0.5">
      <Link to={`/blog/${post.id}`}>
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
          {post.title}
        </h3>
      </Link>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
        {post.excerpt}
      </p>
      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Calendar size={14} />
          {formatDate(post.date)}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock size={14} />
          {post.readTime}
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-accent text-accent-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
