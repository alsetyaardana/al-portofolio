"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugifyHeading } from "@/lib/slug";

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return props?.children ? extractText(props.children) : "";
  }
  return "";
}

export function MarkdownRenderer({ content }: { content: string }) {
  const headingCounts = new Map<string, number>();

  function nextHeadingId(children: ReactNode): string {
    const base = slugifyHeading(extractText(children));
    const count = headingCounts.get(base) ?? 0;
    headingCounts.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  }

  return (
    <div className="space-y-5 text-[15.5px] leading-[1.8] text-text-dim">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => {
            const id = nextHeadingId(children);
            return (
              <h2
                id={id}
                className="scroll-mt-24 pt-6 font-display text-2xl font-semibold text-text"
              >
                {children}
              </h2>
            );
          },
          h3: ({ children }) => {
            const id = nextHeadingId(children);
            return (
              <h3
                id={id}
                className="scroll-mt-24 pt-4 font-display text-lg font-semibold text-text"
              >
                {children}
              </h3>
            );
          },
          h4: ({ children }) => (
            <h4 className="pt-2 font-display text-base font-semibold text-text">
              {children}
            </h4>
          ),
          p: ({ children }) => <p className="leading-[1.8] text-text-dim">{children}</p>,
          strong: ({ children }) => (
            <strong className="font-semibold text-text">{children}</strong>
          ),
          em: ({ children }) => <em className="italic text-text/90">{children}</em>,
          ul: ({ children }) => (
            <ul className="list-disc space-y-2 pl-6 text-text-dim marker:text-signal">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-2 pl-6 text-text-dim marker:font-mono marker:text-xs marker:text-signal">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-[1.75]">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="rounded-r-lg border-l-2 border-accent bg-surface px-5 py-3 text-sm italic text-text-dim">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-8 border-border" />,
          a: ({ href, children }) => {
            const url = href ?? "";
            if (url.startsWith("/")) {
              return (
                <Link
                  href={url}
                  className="border-b border-accent/60 text-signal transition-colors hover:text-accent"
                >
                  {children}
                </Link>
              );
            }
            return (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-accent/60 text-signal transition-colors hover:text-accent"
              >
                {children}
              </a>
            );
          },
          code: ({ className, children, ...props }) => {
            const isBlock = Boolean(className?.startsWith("language-"));
            if (isBlock) {
              return (
                <code className={`font-mono text-xs text-text ${className ?? ""}`} {...props}>
                  {children}
                </code>
              );
            }
            return (
              <code
                className="rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[13px] text-signal"
                {...props}
              >
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="overflow-x-auto rounded-lg border border-border-strong bg-surface p-4 font-mono text-xs leading-relaxed">
              {children}
            </pre>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full border-collapse text-left text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-border bg-surface-2 font-mono text-xs uppercase tracking-wider text-text">
              {children}
            </thead>
          ),
          th: ({ children }) => <th className="px-4 py-2.5 font-semibold">{children}</th>,
          td: ({ children }) => (
            <td className="border-t border-border px-4 py-2.5 text-text-dim">{children}</td>
          ),
          img: ({ src, alt }) => {
            if (!src) return null;
            return (
              <figure className="my-6 overflow-hidden rounded-lg border border-border-strong bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt ?? ""}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
                {alt ? (
                  <figcaption className="border-t border-border px-4 py-2 font-mono text-xs text-text-faint">
                    {alt}
                  </figcaption>
                ) : null}
              </figure>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
