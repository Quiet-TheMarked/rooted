import { db } from "../../../../lib/db";
import { checkAuth } from "../../../../lib/auth";

export async function POST(req: Request) {
  try {
    if (!checkAuth(req)) {
      return new Response("Unauthorized", { status: 401 });
    }

    const body = await req.json();

    await db.story.update({
      where: { id: body.id },
      data: { status: "rejected" },
    });

    return new Response("Rejected");
  } catch (err) {
    console.error("REJECT ERROR:", err);
    return new Response("Server error", { status: 500 });
  }
}