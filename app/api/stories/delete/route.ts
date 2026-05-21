import { db } from "../../../../lib/db";
import { checkAuth } from "../../../../lib/auth";

export async function POST(req: Request) {
  try {
    if (!checkAuth(req)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const body = await req.json();

    await db.story.delete({
      where: { id: body.id },
    });

    return new Response("Deleted");
  } catch (err) {
    console.error("DELETE ERROR:", err);
    return new Response("Server error", { status: 500 });
  }
}