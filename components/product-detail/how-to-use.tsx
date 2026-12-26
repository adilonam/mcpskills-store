import { AgentPromptCard } from "@/components/product-detail/agent-prompt-card";
import { Prose } from "@/components/ui/prose";
import { parseShopifyDescription } from "@/lib/product/parse-shopify-description";

/**
 * Top of the product info column: the 1-click copy "What to paste to your agent" card,
 * sourced only from the `<pre data-agent-prompt>` block in the Shopify descriptionHtml.
 */
export function HowToUse({
  descriptionHtml,
  title,
}: {
  descriptionHtml?: string;
  handle?: string;
  title?: string;
}) {
  const { agentPrompt, bodyHtml } = parseShopifyDescription(descriptionHtml);

  if (agentPrompt) {
    return (
      <div data-slot="how-to-use" className="grid gap-4">
        <AgentPromptCard prompt={agentPrompt} title={title ?? "this tool"} />
      </div>
    );
  }

  // No prompt marker: the long description below already renders the body for free products,
  // so only show the raw description here when there is nothing else to show.
  if (!bodyHtml) return null;
  return null;
}

/**
 * Long-form description below the product hero, rendered from the Shopify descriptionHtml
 * with the agent-prompt block removed.
 */
export function ProductLongDescription({
  descriptionHtml,
}: {
  handle?: string;
  descriptionHtml?: string;
}) {
  const { bodyHtml } = parseShopifyDescription(descriptionHtml);
  if (!bodyHtml) return null;

  return (
    <section
      data-slot="product-long-description"
      className="mt-12 border-t border-border pt-10"
    >
      <div className="max-w-3xl">
        <Prose
          className="text-zinc-700 prose-headings:text-foreground prose-pre:rounded-lg prose-pre:bg-[#0b0d12] prose-pre:text-zinc-100 prose-code:break-words prose-a:text-foreground"
          // oxlint-disable-next-line react/no-danger -- Product descriptions pass through sanitizeShopifyHtml when fetched.
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />
      </div>
    </section>
  );
}
