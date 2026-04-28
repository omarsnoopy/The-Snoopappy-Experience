import { ExperienceSection } from '@/components/ExperienceSection';

const labSections = [
  {
    id: 'barra',
    title: 'Barra',
    intro: 'Barra explores motion and rhythm through fast visual studies.',
    cards: [
      { title: 'Motion Notes', summary: 'Short studies captured in streets and stations.' },
      { title: 'Pulse Frames', summary: 'High-energy clips built for kinetic storytelling.' },
      { title: 'Field Journal', summary: 'Observations from moving through the city at night.' }
    ]
  },
  {
    id: 'nafas',
    title: 'Nafas',
    intro: 'Nafas is the quieter room for breathing, stillness, and reflection.',
    cards: [
      { title: 'Quiet Portraits', summary: 'Faces, pauses, and light studies with minimal setup.' },
      { title: 'Breath Audio', summary: 'Ambient experiments shaped from subtle room tone.' },
      { title: 'Soft Notes', summary: 'Short writing fragments centered on presence and calm.' }
    ]
  },
  {
    id: 'gowa',
    title: 'Gowa',
    intro: 'Gowa focuses on place, memory, and long-form visual narratives.',
    cards: [
      { title: 'Archive Cuts', summary: 'Documentary edits connecting old footage with new context.' },
      { title: 'Local Atlas', summary: 'A growing map of locations that drive the project.' },
      { title: 'Studio Logs', summary: 'Production notes from concept to release.' }
    ]
  }
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
      <header className="space-y-6 border-b border-zinc-800 pb-10">
        <p className="text-sm uppercase tracking-[0.18em] text-zinc-400">Creative Lab Experience</p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">The Snoopappy Experience</h1>
        <p className="max-w-2xl text-zinc-300">
          A modular creative lab built around three states: Barra, Nafas, and Gowa.
        </p>
        <nav className="flex flex-wrap gap-3 text-sm">
          {labSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full border border-zinc-700 px-4 py-2 text-zinc-200"
            >
              {section.title}
            </a>
          ))}
        </nav>
      </header>

      {labSections.map((section) => (
        <ExperienceSection
          key={section.id}
          id={section.id}
          title={section.title}
          intro={section.intro}
          cards={section.cards}
        />
      ))}
    </main>
  );
}
