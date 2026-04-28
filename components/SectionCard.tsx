type SectionCardProps = {
  title: string;
  summary: string;
};

export function SectionCard({ title, summary }: SectionCardProps) {
  return (
    <article className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
      <h3 className="text-xl font-semibold tracking-wide">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-zinc-300">{summary}</p>
    </article>
  );
}
