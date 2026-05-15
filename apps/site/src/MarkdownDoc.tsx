import type { ReactNode } from "react";

export function MarkdownDoc({ text }: { text: string }) {
  return <>{blocks(text).map((block, index) => renderBlock(block, index))}</>;
}

function blocks(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function renderBlock(block: string, index: number): ReactNode {
  if (block.startsWith("### ")) return <h3 key={index}>{inline(block.slice(4))}</h3>;
  if (block.startsWith("#### ")) return <h4 key={index}>{inline(block.slice(5))}</h4>;
  if (block.startsWith("- ")) {
    return (
      <ul key={index}>
        {block.split("\n").map((line) => (
          <li key={line}>{inline(line.replace(/^- /, ""))}</li>
        ))}
      </ul>
    );
  }
  return <p key={index}>{inline(block.replace(/\n/g, " "))}</p>;
}

function inline(text: string): ReactNode[] {
  const parts = text
    .split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean);

  return parts.map((part, index) => {
    const code = part.match(/^`([^`]+)`$/);
    if (code) return <code key={index}>{code[1]}</code>;

    const strong = part.match(/^\*\*([^*]+)\*\*$/);
    if (strong) return <strong key={index}>{strong[1]}</strong>;

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={index} href={link[2]}>
          {link[1]}
        </a>
      );
    }

    return part;
  });
}
