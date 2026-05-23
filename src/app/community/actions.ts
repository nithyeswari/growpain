"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { upsertGardener } from "@/lib/identity";
import { createPost, createReply } from "@/lib/community";
import { saveUploadedImage } from "@/lib/uploads";

export async function createPostAction(formData: FormData) {
  const name = String(formData.get("gardener_name") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const plantName =
    String(formData.get("plant_name") ?? "").trim() || null;
  const photo = formData.get("photo");

  if (!name) throw new Error("a name, please — even a small one");
  if (!title) throw new Error("a short title, so others can find it");
  if (!body) throw new Error("say a little about what's happening");

  const gardener = await upsertGardener(name);

  let imagePath: string | null = null;
  if (photo instanceof File && photo.size > 0) {
    imagePath = await saveUploadedImage(photo);
  }

  const id = await createPost({
    gardenerId: gardener.id,
    gardenerName: gardener.name ?? name,
    plantName,
    title,
    body,
    imagePath,
  });

  revalidatePath("/community");
  redirect(`/community/${id}`);
}

export async function createReplyAction(formData: FormData) {
  const postId = String(formData.get("post_id") ?? "");
  const name = String(formData.get("gardener_name") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!postId) throw new Error("missing post");
  if (!name) throw new Error("a name, please");
  if (!body) throw new Error("say what you'd say");

  const gardener = await upsertGardener(name);
  await createReply({
    postId,
    gardenerId: gardener.id,
    gardenerName: gardener.name ?? name,
    body,
  });
  revalidatePath(`/community/${postId}`);
}
