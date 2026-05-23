"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdmin, signInAdmin } from "@/lib/identity";
import { saveCuratorResponse, getHelpRequest } from "@/lib/help";
import { plantBySlug } from "@/lib/plants";

export async function adminLoginAction(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const ok = await signInAdmin(password);
  if (!ok) throw new Error("wrong password (or ADMIN_PASSWORD not set)");
  redirect("/admin/curator");
}

export async function respondAction(formData: FormData) {
  if (!(await isAdmin())) throw new Error("not signed in as curator");

  const helpRequestId = String(formData.get("help_request_id") ?? "");
  const note = String(formData.get("note") ?? "").trim();
  const slugsRaw = String(formData.get("plant_slugs") ?? "");

  if (!helpRequestId) throw new Error("missing request id");
  if (!note) throw new Error("write a note");

  const slugs = slugsRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((s) => plantBySlug(s));

  if (slugs.length === 0) {
    throw new Error("pick at least one plant slug from the catalogue");
  }

  if (!(await getHelpRequest(helpRequestId))) {
    throw new Error("help request not found");
  }

  await saveCuratorResponse({ helpRequestId, note, plantSlugs: slugs });
  revalidatePath(`/help-me-choose/${helpRequestId}`);
  revalidatePath(`/admin/curator`);
  redirect("/admin/curator");
}
