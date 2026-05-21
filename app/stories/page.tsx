import Link from "next/link";
import { db } from "../../lib/db";

export default async function StoriesPage() {
  const stories = await db.story.findMany({
    where: { status: "approved" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-[#f6f7f5] text-gray-800 px-6 py-16">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-2xl font-semibold mb-8">
          All stories
        </h1>

        {stories.length === 0 ? (
          <p className="text-gray-500">No stories yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">

            {stories.map((story) => (
              <Link
                key={story.id}
                href={`/story/${story.id}`}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer"
              >

                <div className="text-sm text-gray-500 mb-2">
                  {(story.tags || "General")} • {(story.duration || "")}
                </div>

                <h2 className="text-lg font-semibold mb-2">
                  {story.title || "Untitled"}
                </h2>

                <p className="text-gray-600 line-clamp-3">
                  {story.why || ""}
                </p>

              </Link>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}