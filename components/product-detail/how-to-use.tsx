import { ExternalLinkIcon, CheckCircle2Icon, SparklesIcon, ShieldCheckIcon, LayersIcon, TerminalSquareIcon } from "lucide-react";

import { AgentPromptCard, CopySnippetButton } from "@/components/product-detail/agent-prompt-card";
import { Badge } from "@/components/ui/badge";
import { Prose } from "@/components/ui/prose";
import { getCatalogProductContent } from "@/lib/product/catalog-content";

export function HowToUse({
  descriptionHtml,
  handle,
  title,
}: {
  descriptionHtml?: string;
  handle?: string;
  title?: string;
}) {
  const richContent = handle ? getCatalogProductContent(handle) : undefined;

  if (richContent) {
    return (
      <div data-slot="how-to-use" className="grid gap-4">
        <AgentPromptCard
          prompt={richContent.agentPrompt}
          compatibility={richContent.compatibility}
          title={richContent.title}
        />
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Badge variant="outline" className="rounded-md font-medium">
            License: {richContent.license}
          </Badge>
          <a
            href={richContent.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
          >
            <span>Source repository</span>
            <ExternalLinkIcon className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <section
      data-slot="how-to-use"
      className="rounded-xl border border-border bg-card p-5"
    >
      <h2 className="mb-3 text-sm font-semibold tracking-tight text-foreground">
        How to use {title ?? ""}
      </h2>
      <Prose
        className="prose-sm text-foreground prose-pre:bg-[#0b0d12] prose-pre:text-zinc-100 prose-pre:rounded-lg prose-code:break-words"
        dangerouslySetInnerHTML={{ __html: descriptionHtml ?? "" }}
      />
    </section>
  );
}

export function ProductLongDescription({
  handle,
  descriptionHtml,
}: {
  handle: string;
  descriptionHtml?: string;
}) {
  const content = getCatalogProductContent(handle);

  if (!content) {
    return (
      <section className="mt-12 border-t border-border pt-10">
        <div className="max-w-3xl">
          <Prose dangerouslySetInnerHTML={{ __html: descriptionHtml ?? "" }} />
        </div>
      </section>
    );
  }

  return (
    <section
      data-slot="product-long-description"
      aria-labelledby="about-skill-heading"
      className="mt-12 border-t border-border pt-12"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          {/* Overview */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <LayersIcon className="size-3.5" aria-hidden="true" />
              <span>Detailed Overview</span>
            </div>
            <h2
              id="about-skill-heading"
              className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              About {content.title}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-zinc-700">
              {content.overview.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Key Capabilities */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Key Capabilities
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.capabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-zinc-300"
                >
                  <h4 className="text-sm font-semibold text-foreground">{cap.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Real-World Use Cases */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Real-World Engineering Use Cases
            </h3>
            <ul className="space-y-2.5">
              {content.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 sm:text-base"
                >
                  <CheckCircle2Icon
                    className="mt-1 size-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Example Prompts */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <SparklesIcon className="size-4 text-foreground" aria-hidden="true" />
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                Example Prompts to Try After Installing
              </h3>
            </div>
            <div className="grid gap-2.5">
              {content.examplePrompts.map((example) => (
                <div
                  key={example}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 px-4 py-3"
                >
                  <p className="font-mono text-xs leading-relaxed text-foreground sm:text-sm">
                    “{example}”
                  </p>
                  <CopySnippetButton
                    text={example}
                    label="Copy"
                    copiedLabel="Copied"
                    variant="outline"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Quick Config & Prerequisites */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/50 px-4 py-3">
              <div className="flex items-center gap-2">
                <TerminalSquareIcon className="size-4 text-muted-foreground" aria-hidden="true" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {content.quickConfigLabel}
                </h3>
              </div>
              <CopySnippetButton
                text={content.quickConfig}
                label="Copy"
                copiedLabel="Copied"
                variant="outline"
              />
            </div>
            <div className="bg-[#0b0d12] p-4">
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-100">
                <code>{content.quickConfig}</code>
              </pre>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="size-4 text-foreground" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-foreground">
                Prerequisites &amp; Setup Notes
              </h3>
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              {content.prerequisites.map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden="true" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-muted/30 p-5 space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Open-Source Metadata</h3>
            <dl className="space-y-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Category</dt>
                <dd className="font-medium text-foreground">
                  {content.type === "skills" ? "AI Agent Skills" : "MCP Server"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Price</dt>
                <dd className="font-medium text-foreground">Free ($0)</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">License</dt>
                <dd className="font-medium text-foreground">{content.license}</dd>
              </div>
            </dl>
            <a
              href={content.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span>View on GitHub</span>
              <ExternalLinkIcon className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
