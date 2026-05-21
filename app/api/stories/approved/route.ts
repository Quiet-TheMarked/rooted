import { db } from "../../../../lib/db";

export async function GET() {
  const stories = await db.story.findMany({
    where: { status: "approved" },
    orderBy: { createdAt: "desc" },
  });

  return Response.json(stories);
}