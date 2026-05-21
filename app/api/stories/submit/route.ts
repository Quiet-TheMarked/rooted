import { db } from "../../../../lib/db";
import { rateLimit } from "../../../../lib/rateLimit";

/* ---------------- VALIDATION ---------------- */

function validate(body: any) {
  if (!body.title || body.title.length < 5)
    return "Title must be at least 5 characters";

  if (!body.why || body.why.length < 10)
    return "“Why I started” must be at least 10 characters";

  if (!body.before || body.before.length < 10)
    return "“Before” must be at least 10 characters";

  if (!body.change || body.change.length < 10)
    return "“What changed” must be at least 10 characters";

  if (!body.final || body.final.length < 10)
    return "“Final thoughts” must be at least 10 characters";

  return null;
}

/* ---------------- ROUTE ---------------- */

export async function POST(req: Request) {
  try {
    // rate limit
    const ip = req.headers.get("x-forwarded-for") || "unknown";

    if (!rateLimit(ip)) {
      return new Response("Too many requests. Try again later.", { status: 429 });
    }

    const body = await req.json();

    // validate input
    const error = validate(body);
    if (error) {
      return new Response(error, { status: 400 });
    }

    // create story
    await db.story.create({
      data: {
        title: body.title,
        tags: body.tags || "",
        duration: body.duration || "",
        why: body.why,
        before: body.before,
        change: body.change,
        negative: body.negative || "",
        final: body.final,
        status: "pending",
      },
    });

    return new Response("Submitted for review.");
  } catch (err) {
    console.error("SUBMIT ERROR:", err);
    return new Response("Server error", { status: 500 });
  }
}