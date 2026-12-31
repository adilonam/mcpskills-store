import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { HOME_FAQS } from "@/lib/seo/home-faq";

export function HomeFaq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
      name: faq.question,
    })),
  };
  const posts = getAllBlogPosts();

  return (
    <Container>
      <section aria-labelledby="home-guide" className="border-t border-border pt-12" lang="en">
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="home-guide"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            MCP Servers and AI Agent Skills: Frequently Asked Questions
          </h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {HOME_FAQS.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-base font-semibold text-foreground">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
        <nav aria-label="Browse by type" className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
          <Link href="/collections/all?type=mcp" className="underline underline-offset-4">
            Browse free MCP servers
          </Link>
          <Link href="/collections/all?type=skills" className="underline underline-offset-4">
            Browse free AI Agent Skills
          </Link>
        </nav>
        <h3 className="mt-8 text-lg font-semibold text-foreground">
          All MCP and Agent Skills guides
        </h3>
        <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
