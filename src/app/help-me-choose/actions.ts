"use server";

import { redirect } from "next/navigation";
import { upsertGardener } from "@/lib/identity";
import { createHelpRequest } from "@/lib/help";

export async function createHelpRequestAction(formData: FormData) {
  const name = String(formData.get("gardener_name") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim() || null;

  if (!name) throw new Error("a name, please");
  if (!body || body.length < 10) {
    throw new Error("tell us a little more — just a few lines");
  }

  const gardener = await upsertGardener(name);
  const id = await createHelpRequest({
    gardenerId: gardener.id,
    gardenerName: gardener.name ?? name,
    body,
    email,
  });

  redirect(`/help-me-choose/${id}`);
}
