"use client";

import { useState } from "react";

export default function SubmitPage() {
  const [form, setForm] = useState({
    title: "",
    tags: "",
    duration: "",
    why: "",
    before: "",
    change: "",
    negative: "",
    final: "",
  });

  const [status, setStatus] = useState("");

  function update(field: string, value: string) {
    setForm({ ...form, [field]: value });
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    setStatus("");

    const res = await fetch("/api/stories/submit", {
      method: "POST",
      body: JSON.stringify(form),
    });

    const text = await res.text();

    if (res.ok) {
      setStatus("Submitted for review.");
      setForm({
        title: "",
        tags: "",
        duration: "",
        why: "",
        before: "",
        change: "",
        negative: "",
        final: "",
      });
    } else {
      setStatus(text);
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f7f5] text-gray-800 px-6 py-20 flex justify-center">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl w-full max-w-2xl shadow-sm"
      >

        <h1 className="text-2xl font-semibold mb-4">
          Share your experience
        </h1>

        <p className="text-gray-500 mb-6">
          Your story will be reviewed before being published.
          No personal information is required.
        </p>

        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <input
          placeholder="Tags"
          value={form.tags}
          onChange={(e) => update("tags", e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <input
          placeholder="Duration"
          value={form.duration}
          onChange={(e) => update("duration", e.target.value)}
          className="w-full mb-6 p-3 border rounded-lg"
        />

        <textarea
          placeholder="Why you started"
          value={form.why}
          onChange={(e) => update("why", e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <textarea
          placeholder="Before"
          value={form.before}
          onChange={(e) => update("before", e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <textarea
          placeholder="What changed"
          value={form.change}
          onChange={(e) => update("change", e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <textarea
          placeholder="Anything negative"
          value={form.negative}
          onChange={(e) => update("negative", e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <textarea
          placeholder="Final thoughts"
          value={form.final}
          onChange={(e) => update("final", e.target.value)}
          className="w-full mb-6 p-3 border rounded-lg"
        />

        <button className="bg-[#1f4f3f] text-white px-6 py-3 rounded-xl w-full transition hover:opacity-90 active:scale-[0.98]">
          Submit anonymously
        </button>

        {status && (
          <p className="mt-4 text-sm text-gray-600">
            {status}
          </p>
        )}

      </form>

    </main>
  );
}