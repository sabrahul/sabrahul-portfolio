import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blog";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <Layout>
        <div className="py-16 md:py-24">
          <div className="container">
            <h1 className="text-2xl font-bold mb-4">Post not found</h1>
            <Button asChild variant="outline">
              <Link to="/blog">
                <ArrowLeft size={16} />
                Back to Blog
              </Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    const elements: JSX.Element[] = [];
    let inCodeBlock = false;
    let codeContent = "";
    let inTable = false;
    let tableRows: string[][] = [];

    lines.forEach((line, index) => {
      // Code blocks
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre key={index} className="bg-muted p-4 rounded-lg overflow-x-auto mb-4 text-sm font-mono">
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

      // Tables
      if (line.startsWith("|")) {
        if (!inTable) {
          inTable = true;
          tableRows = [];
        }
        if (!line.includes("---")) {
          const cells = line.split("|").filter((cell) => cell.trim());
          tableRows.push(cells.map((c) => c.trim()));
        }
        return;
      } else if (inTable) {
        // End of table
        elements.push(
          <div key={`table-${index}`} className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-border rounded-lg">
              <thead className="bg-muted">
                <tr>
                  {tableRows[0]?.map((cell, i) => (
                    <th key={i} className="px-4 py-2 text-left font-medium border-b border-border">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.slice(1).map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-border last:border-0">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-2">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        inTable = false;
        tableRows = [];
      }

      // Headers
      if (line.startsWith("## ")) {
        elements.push(
          <h2 key={index} className="text-2xl font-semibold mt-10 mb-4">
            {line.replace("## ", "")}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3 key={index} className="text-xl font-semibold mt-8 mb-3">
            {line.replace("### ", "")}
          </h3>
        );
      } else if (line.startsWith("- **")) {
        // Bold list items
        const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/);
        if (match) {
          elements.push(
            <li key={index} className="mb-2 text-muted-foreground ml-4">
              <strong className="text-foreground">{match[1]}</strong>
              {match[2] && `: ${match[2]}`}
            </li>
          );
        }
      } else if (line.startsWith("- ")) {
        elements.push(
          <li key={index} className="mb-2 text-muted-foreground ml-4">
            {line.replace("- ", "")}
          </li>
        );
      } else if (/^\d+\.\s/.test(line)) {
        elements.push(
          <li key={index} className="mb-2 text-muted-foreground ml-4 list-decimal">
            {line.replace(/^\d+\.\s/, "")}
          </li>
        );
      } else if (line.trim()) {
        // Process inline code
        const parts = line.split(/(`[^`]+`)/);
        const content = parts.map((part, i) => {
          if (part.startsWith("`") && part.endsWith("`")) {
            return (
              <code key={i} className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                {part.slice(1, -1)}
              </code>
            );
          }
          return part;
        });

        elements.push(
          <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
            {content}
          </p>
        );
      }
    });

    // Handle end of content table
    if (inTable && tableRows.length > 0) {
      elements.push(
        <div key="table-end" className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-border rounded-lg">
            <thead className="bg-muted">
              <tr>
                {tableRows[0]?.map((cell, i) => (
                  <th key={i} className="px-4 py-2 text-left font-medium border-b border-border">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.slice(1).map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-border last:border-0">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 py-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    return elements;
  };

  return (
    <Layout>
      <article className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            {/* Back Link */}
            <Button asChild variant="ghost" size="sm" className="mb-8">
              <Link to="/blog">
                <ArrowLeft size={16} />
                Back to Blog
              </Link>
            </Button>

            {/* Header */}
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
            
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
              <span className="inline-flex items-center gap-1">
                <Calendar size={14} />
                {formatDate(post.date)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={14} />
                {post.readTime}
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8 pb-8 border-b border-border">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-accent text-accent-foreground rounded-md text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Content */}
            <div className="prose-custom">{renderContent(post.content)}</div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
