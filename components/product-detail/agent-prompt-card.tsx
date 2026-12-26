"use client";

import { CheckIcon, CopyIcon, TerminalIcon } from "lucide-react";
import { useState } from "react";

import { useDictionary } from "@/components/i18n/dictionary-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { interpolate } from "@/lib/i18n/dictionaries";

export function CopySnippetButton({
  text,
  label,
  copiedLabel,
  variant = "default",
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: "default" | "outline";
}) {
  const [copied, setCopied] = useState(false);
  const { dictionary } = useDictionary();
  const effectiveLabel = label ?? dictionary.product.copy;
  const effectiveCopied = copiedLabel ?? dictionary.product.copied;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <Button
      type="button"
      size="sm"
      variant={variant}
      onClick={handleCopy}
      className="h-8 gap-1.5 rounded-md px-3 text-xs font-medium"
    >
      {copied ? (
        <>
          <CheckIcon className="size-3.5 text-emerald-500" aria-hidden="true" />
          <span>{effectiveCopied}</span>
        </>
      ) : (
        <>
          <CopyIcon className="size-3.5" aria-hidden="true" />
          <span>{effectiveLabel}</span>
        </>
      )}
    </Button>
  );
}

const DEFAULT_COMPATIBILITY = ["Cursor", "Claude Code", "Claude Desktop", "Windsurf", "VS Code"];

export function AgentPromptCard({
  prompt,
  compatibility = DEFAULT_COMPATIBILITY,
  title,
}: {
  prompt: string;
  compatibility?: string[];
  title: string;
}) {
  const { dictionary } = useDictionary();

  return (
    <section
      data-slot="agent-prompt-card"
      aria-labelledby="paste-to-agent-heading"
      className="overflow-hidden rounded-xl border border-zinc-300 bg-card shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/60 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-md bg-zinc-900 text-zinc-50">
            <TerminalIcon className="size-3.5" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="paste-to-agent-heading"
              className="text-sm font-semibold tracking-tight text-foreground"
            >
              {dictionary.product.pasteHeading}
            </h2>
            <p className="text-xs text-muted-foreground">
              {interpolate(dictionary.product.pasteSubtitle, { title })}
            </p>
          </div>
        </div>
        <CopySnippetButton
          text={prompt}
          label={dictionary.product.copyPrompt}
          copiedLabel={dictionary.product.copied}
        />
      </div>

      <div className="bg-[#0b0d12] p-4" dir="ltr">
        <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-zinc-100 sm:text-[13px]">
          <code>{prompt}</code>
        </pre>
      </div>

      {compatibility.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-border bg-muted/30 px-4 py-2.5">
          <span className="me-1 text-[11px] font-medium text-muted-foreground">
            {dictionary.product.worksWith}
          </span>
          {compatibility.map((client) => (
            <Badge
              key={client}
              variant="outline"
              className="rounded-md bg-background px-2 py-0.5 text-[11px] font-medium text-zinc-700"
            >
              {client}
            </Badge>
          ))}
        </div>
      ) : null}
    </section>
  );
}
