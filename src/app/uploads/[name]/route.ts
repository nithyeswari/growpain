import { NextResponse } from "next/server";
import { getUploadSignedUrl } from "@/lib/uploads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ name: string }> },
) {
  const { name } = await ctx.params;
  const url = await getUploadSignedUrl(name);
  if (!url) return new NextResponse("not found", { status: 404 });
  // Redirect to a short-lived signed URL — keeps bytes off Cloud Run egress.
  return NextResponse.redirect(url, 302);
}
