import type { ReactNode } from "react";

function inline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${keyPrefix}-b-${index}`} className="font-extrabold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-t-${index}`}>{part}</span>;
  });
}

export default function ArticleBody({ body }: { body: string }) {
  const blocks = body.split(/\n\n+/).map((block) => block.trim()).filter(Boolean);

  return (
    <div className="article-body">
      {blocks.map((block, index) => {
        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);

        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={`ul-${index}`}>
              {lines.map((line, lineIndex) => (
                <li key={`li-${index}-${lineIndex}`}>{inline(line.slice(2), `l-${index}-${lineIndex}`)}</li>
              ))}
            </ul>
          );
        }

        if (lines.length === 1 && lines[0].startsWith("## ")) {
          return <h2 key={`h2-${index}`}>{lines[0].slice(3)}</h2>;
        }

        if (lines.length === 1 && lines[0].startsWith("### ")) {
          return <h3 key={`h3-${index}`}>{lines[0].slice(4)}</h3>;
        }

        return (
          <p key={`p-${index}`} className="whitespace-pre-line">
            {inline(block, `p-${index}`)}
          </p>
        );
      })}
    </div>
  );
}
