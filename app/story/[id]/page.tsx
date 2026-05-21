import Link from "next/link";
import { db } from "../../../lib/db";
import Section from "./section";

/* ---------------- PAGE ---------------- */

export default async function StoryPage(props: any) {
  const { id } = await props.params;
  const numericId = Number(id);

  if (isNaN(numericId)) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f6f7f5] text-gray-600">
        Invalid story ID
      </main>
    );
  }

  const story = await db.story.findUnique({
    where: { id: numericId },
  });

  if (!story) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f6f7f5] text-gray-600">
        Story not found
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f7f5] text-gray-800">

      {/* NAVBAR */}
      <nav className="max-w-3xl mx-auto px-6 py-6 flex justify-between items-center">
        <span className="font-semibold text-lg">Rooted</span>

        <Link
          href="/stories"
          className="text-sm text-gray-500 hover:text-black transition"
        >
          ← Back
        </Link>
      </nav>

      {/* CONTENT */}
      <article className="max-w-xl mx-auto px-6 pb-24">

        {/* HEADER */}
        <header className="mb-12">

          <p className="text-xs text-gray-500 mb-3 tracking-wide uppercase">
            {story.tags || "General"} • {story.duration || "Experience"}
          </p>

          <h1 className="text-3xl md:text-4xl font-semibold leading-tight mb-5">
            {story.title}
          </h1>

          <div className="text-sm text-gray-500">
            Anonymous • Reviewed
          </div>

        </header>

        {/* DIVIDER */}
        <div className="border-t border-gray-200 mb-12" />

        {/* SECTIONS */}

        <Section title="Why I started" text={story.why} delay={0} />

        <Section title="Before" text={story.before} delay={0.1} />

        <Section title="What changed" text={story.change} delay={0.2} />

        {story.negative && (
          <Section title="Anything negative" text={story.negative} delay={0.3} subtle />
        )}

        <Section title="Final thoughts" text={story.final} delay={0.4} highlight />

      </article>
    </main>
  );
}