import { db } from "../../../../lib/db";
import { checkAuth } from "../../../../lib/auth";

export async function POST(req: Request) {
  try {
    // 🔐 AUTH CHECK
    if (!checkAuth(req)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const body = await req.json();

    if (!body.id) {
      return new Response("Missing ID", { status: 400 });
    }

    await db.story.update({
      where: { id: body.id },
      data: { status: "approved" },
    });

    return new Response("Approved");
  } catch (err) {
    console.error("APPROVE ERROR:", err);
    return new Response("Server error", { status: 500 });
  }
}