"use client";

import { useEffect, useState } from "react";

export default function ModPage() {
  const [password, setPassword] = useState("");
  const [savedPassword, setSavedPassword] = useState<string | null>(null);
  const [stories, setStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("mod_password");
    if (stored) setSavedPassword(stored);
  }, []);

  async function fetchStories() {
    setLoading(true);
    const res = await fetch("/api/stories/list");
    const data = await res.json();
    setStories(data);
    setLoading(false);
  }

  function handleLogin() {
    localStorage.setItem("mod_password", password);
    setSavedPassword(password);
  }

  async function approve(id: number) {
    await fetch("/api/stories/approve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${savedPassword}`,
      },
      body: JSON.stringify({ id }),
    });
    fetchStories();
  }

  async function reject(id: number) {
    await fetch("/api/stories/reject", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${savedPassword}`,
      },
      body: JSON.stringify({ id }),
    });
    fetchStories();
  }

  async function remove(id: number) {
    await fetch("/api/stories/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${savedPassword}`,
      },
      body: JSON.stringify({ id }),
    });
    fetchStories();
  }

  useEffect(() => {
    if (savedPassword) fetchStories();
  }, [savedPassword]);

  if (!savedPassword) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f6f7f5] text-gray-800">
        <div className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-sm">

          <h1 className="text-xl font-semibold mb-4">
            Moderator Login
          </h1>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 p-3 border rounded-lg"
          />

          <button
            onClick={handleLogin}
            className="bg-[#1f4f3f] text-white w-full py-3 rounded-lg"
          >
            Enter
          </button>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f7f5] text-gray-800 px-6 py-10">

      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-semibold">
            Moderation Panel
          </h1>

          <button
            onClick={() => {
              localStorage.removeItem("mod_password");
              location.reload();
            }}
            className="text-sm text-gray-500"
          >
            Logout
          </button>
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="space-y-6">

            {stories.map((story) => (
              <div key={story.id} className="bg-white p-6 rounded-2xl shadow-sm">

                <div className="text-sm text-gray-500 mb-2">
                  <span className={`font-medium ${
                    story.status === "approved"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}>
                    {story.status.toUpperCase()}
                  </span>{" "}
                  • {story.tags} • {story.duration}
                </div>

                <h2 className="font-semibold mb-2">
                  {story.title}
                </h2>

                <h3 className="text-sm text-gray-500 mb-1">
                  Why this person started
                </h3>

                <p className="text-gray-700 mb-4">
                  {story.why}
                </p>

                <div className="flex gap-3 flex-wrap">

                  <button
                    disabled={story.status === "approved"}
                    onClick={() => approve(story.id)}
                    className={`px-4 py-2 rounded-lg text-white ${
                      story.status === "approved"
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-green-600"
                    }`}
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => reject(story.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() => remove(story.id)}
                    className="bg-gray-800 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </main>
  );
}