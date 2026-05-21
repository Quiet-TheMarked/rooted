import Link from "next/link";

/* ---------------- DATA FETCH ---------------- */

async function getStories() {
  const res = await fetch("http://localhost:3000/api/stories/approved", {
    cache: "no-store",
  });

  return res.json();
}

/* ---------------- PAGE ---------------- */

export default async function Home() {
  const stories = await getStories();

  return (
    <main className="min-h-screen bg-[#f6f7f5] text-gray-800">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between max-w-6xl mx-auto px-8 py-6">
        <div className="flex items-center gap-2">
          <img
            src="/icons/leaf.svg"
            alt="Leaf"
            className="w-5 h-5"
          />
          <span className="font-semibold text-lg">Rooted</span>
        </div>

        <div className="hidden md:flex gap-8 text-sm text-gray-600">
          <Link href="/stories">Stories</Link>
          <span>About</span>
          <span>Learn</span>
          <span>Access</span>
        </div>

        <button className="bg-[#1f4f3f] text-white px-4 py-2 rounded-lg text-sm">
          Share Your Story
        </button>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <h1 className="text-5xl font-semibold leading-tight mb-6">
            Real Stories.<br />
            Anonymous.<br />
            <span className="text-[#1f4f3f]">Grounded.</span>
          </h1>

          <p className="text-gray-600 mb-8 text-lg">
            A space to share and explore honest experiences with CBD.
          </p>

          <div className="flex gap-4 mb-10">
            <Link href="/stories">
              <button className="bg-[#1f4f3f] text-white px-6 py-3 rounded-xl">
                Read Stories
              </button>
            </Link>

            <Link href="/submit">
              <button className="border border-gray-300 px-6 py-3 rounded-xl">
                Share Your Story
              </button>
            </Link>
          </div>

          <div className="flex gap-6 text-sm text-gray-600">
            <Badge icon={<ShieldIcon />} text="Anonymous" />
            <Badge icon={<CheckIcon />} text="Reviewed" />
            <Badge icon={<UserIcon />} text="Real people" />
          </div>
        </div>

        {/* HERO IMAGE */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm h-[420px] md:h-[500px] lg:h-[560px]">
          <img
            src="/images/hero/cbd-hero-leaf.jpg"
            alt="CBD leaf"
            className="w-full h-full object-cover object-[70%_center] scale-105 hover:scale-100 transition duration-700"
          />
        </div>

      </section>

      {/* STORIES */}
      <section className="max-w-6xl mx-auto px-8 pb-20">
        <h2 className="text-xl font-semibold mb-6">Featured Stories</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story: any) => (
            <Link key={story.id} href={`/story/${story.id}`}>
              <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between">

                <div>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <span>Anonymous • Experience</span>
                    <LeafIcon small />
                  </div>

                  <p className="text-lg mb-6">
                    “{story.why}”
                  </p>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Read full story</span>
                  <ArrowIcon />
                </div>

              </div>
            </Link>
          ))}
        </div>
      </section>

{/* ---------------- BROWSE BY TOPIC ---------------- */}

      <section className="max-w-5xl mx-auto px-6 pb-20">

        <h2 className="text-xl font-semibold mb-6">
          Browse by topic
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {/* Anxiety */}
          <Link
            href="/stories?tag=Anxiety"
            className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition flex flex-col items-center text-center"
          >
            <div className="mb-3">
              <img src="/icons/brain.svg" alt="Anxiety" className="w-6 h-6 opacity-80" />
            </div>

            <span className="text-sm font-medium text-gray-700">
              Anxiety
            </span>
          </Link>

          {/* Sleep */}
          <Link
            href="/stories?tag=Sleep"
            className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition flex flex-col items-center text-center"
          >
            <div className="mb-3">
              <img src="/icons/moon.svg" alt="Sleep" className="w-6 h-6 opacity-80" />
            </div>

            <span className="text-sm font-medium text-gray-700">
              Sleep
            </span>
          </Link>

          {/* Daily */}
          <Link
            href="/stories?tag=Daily"
            className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition flex flex-col items-center text-center"
          >
            <div className="mb-3">
              <img src="/icons/user.svg" alt="Daily use" className="w-6 h-6 opacity-80" />
            </div>

            <span className="text-sm font-medium text-gray-700">
              Daily
            </span>
          </Link>

          {/* Pain (Pulse icon inline since it's in code) */}
          <Link
            href="/stories?tag=Pain"
            className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition flex flex-col items-center text-center"
          >
            <div className="mb-3">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4b5563"
                strokeWidth="1.8"
              >
                <path d="M3 12H7L10 6L14 18L17 12H21" />
              </svg>
            </div>

            <span className="text-sm font-medium text-gray-700">
              Pain
            </span>
          </Link>

        </div>

      </section>

      {/* WHY THIS EXISTS */}
      <section className="max-w-6xl mx-auto px-8 pb-20">
        <div className="bg-white rounded-2xl p-8 md:p-10 grid md:grid-cols-3 gap-6 md:gap-8 shadow-sm">

          {/* IMAGE */}
          <div className="flex items-center justify-center -mr-4 md:-mr-6">
            <img
              src="/images/decorative/leaf-minimal.png"
              alt="Leaf"
              className="w-[260px] md:w-[320px] lg:w-[380px] opacity-90"
            />
          </div>

          {/* TEXT */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Why this exists
            </h2>

            <p className="text-gray-600 mb-4">
              Many people still lack access to clear, reliable information about CBD.
            </p>

            <p className="text-gray-600 mb-6">
              By sharing real experiences, we help others understand what to expect.
            </p>

            <button className="bg-[#1f4f3f] text-white px-5 py-3 rounded-lg">
              Learn more
            </button>
          </div>

          {/* LIST */}
          <div className="flex flex-col gap-4 text-gray-600">
            <div className="flex items-center gap-3">
              <DotIcon />
              <span>Education over judgment</span>
            </div>

            <div className="flex items-center gap-3">
              <DotIcon />
              <span>Real experiences matter</span>
            </div>

            <div className="flex items-center gap-3">
              <DotIcon />
              <span>Access should be understandable</span>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

/* COMPONENTS */

function Badge({ icon, text }: any) {
  return <div className="flex items-center gap-2">{icon}{text}</div>;
}

/* ICONS */

function HeroPlant() {
  return (
    <svg width="220" height="220" viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="90" fill="#e6f2ec" />
      <line x1="100" y1="120" x2="100" y2="60" stroke="#1f4f3f" strokeWidth="3" />
      <ellipse cx="100" cy="70" rx="30" ry="12" fill="#2e6f58" transform="rotate(-30 100 70)" />
      <ellipse cx="100" cy="70" rx="30" ry="12" fill="#2e6f58" transform="rotate(30 100 70)" />
    </svg>
  );
}

function LeafIcon({ small }: any) {
  return (
    <svg width={small ? 14 : 18} height={small ? 14 : 18} viewBox="0 0 24 24">
      <path d="M12 2C8 8 6 12 12 22C18 12 16 8 12 2Z" fill="#1f4f3f" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path d="M5 12H19M13 6L19 12L13 18" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.8">
      <path d="M12 3L4 7V12C4 17 7.5 20 12 21C16.5 20 20 17 20 12V7L12 3Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.8">
      <path d="M5 13L9 17L19 7" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.8">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20C4 16 8 14 12 14C16 14 20 16 20 20" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.8">
      <path d="M8 12C6 10 6 6 10 6C11 4 14 4 15 6C19 6 19 10 17 12C19 14 19 18 15 18C14 20 11 20 10 18C6 18 6 14 8 12Z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.8">
      <path d="M21 12.79A9 9 0 1 1 11.21 3A7 7 0 0 0 21 12.79Z" />
    </svg>
  );
}

function PulseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.8">
      <path d="M3 12H7L10 6L14 18L17 12H21" />
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.8">
      <circle cx="5" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="19" cy="12" r="1.5" />
    </svg>
  );
}

function DotIcon() {
  return <div className="w-2 h-2 bg-[#1f4f3f] rounded-full" />;
}