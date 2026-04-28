import { SectionCard } from './SectionCard';

type ExperienceSectionProps = {
  id: string;
  title: string;
  intro: string;
  cards: Array<{
    title: string;
    summary: string;
  }>;
};

export function ExperienceSection({ id, title, intro, cards }: ExperienceSectionProps) {
  return (
    <section id={id} className="space-y-6 py-10">
      <header className="space-y-3">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="max-w-2xl text-zinc-300">{intro}</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <SectionCard key={card.title} title={card.title} summary={card.summary} />
        ))}
      </div>
    </section>
  );
}
