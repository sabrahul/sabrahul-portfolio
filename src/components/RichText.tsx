import { Fragment } from "react";

/** Renders **bold** segments inside a line of text. */
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-foreground">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

interface RichTextProps {
  content: string;
}

/** Minimal markdown-style renderer: "## " headings, "- " lists, **bold**, paragraphs. */
export function RichText({ content }: RichTextProps) {
  const elements: JSX.Element[] = [];
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (listItems.length === 0) return;
    elements.push(
      <ul key={key} className="mb-6 space-y-2.5">
        {listItems.map((item, i) => (
          <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{renderInline(item)}</span>
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  content.split("\n").forEach((line, index) => {
    if (line.startsWith("- ")) {
      listItems.push(line.slice(2));
      return;
    }
    flushList(`list-${index}`);
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={index} className="text-xl font-semibold mt-10 mb-4">
          {line.slice(3)}
        </h2>
      );
    } else if (line.trim()) {
      elements.push(
        <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
          {renderInline(line)}
        </p>
      );
    }
  });
  flushList("list-end");

  return <div>{elements}</div>;
}
