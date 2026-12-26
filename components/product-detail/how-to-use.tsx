export function HowToUse({ descriptionHtml }: { descriptionHtml: string }) {
  return (
    <section
      data-slot="how-to-use"
      className="rounded-xl border border-[#FF5A26]/40 bg-[#0b0d12] p-5 text-white"
    >
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-[#FF5A26]">How to use</h2>
      {descriptionHtml ? (
        <div
          className="text-sm leading-6 text-white/85 [&_a]:text-[#FF5A26] [&_a]:underline [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_p]:mb-3 [&_pre]:mb-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-white/10 [&_pre]:bg-black/60 [&_pre]:p-3 [&_pre]:font-mono [&_pre]:text-xs [&_pre]:leading-5 [&_pre]:text-white"
          dangerouslySetInnerHTML={{ __html: descriptionHtml }}
        />
      ) : (
        <p className="text-sm text-white/70">Installation instructions are not available yet.</p>
      )}
    </section>
  );
}
