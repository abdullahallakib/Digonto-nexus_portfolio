"use client";
import * as React from "react";

interface Heading {
  id: string;
  text: string;
}

/** Parses h2 headings out of rendered article HTML to build an in-page table of contents. */
export function TableOfContents({ contentHtml }: { contentHtml: string }) {
  const headings = React.useMemo<Heading[]>(() => {
    const matches = [...contentHtml.matchAll(/<h2>(.*?)<\/h2>/g)];
    return matches.map((m, i) => ({ id: `section-${i}`, text: m[1]?.replace(/<[^>]+>/g, "") ?? "" }));
  }, [contentHtml]);

  if (headings.length < 2) return null;

  return (
    <nav className="rounded-xl border border-border bg-card p-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">On this page</p>
      <ul className="flex flex-col gap-2 text-sm">
        {headings.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className="text-muted-foreground transition-colors hover:text-primary">
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
