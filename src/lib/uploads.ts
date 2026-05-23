import "server-only";
import { randomUUID } from "node:crypto";
import { getStorageBucket } from "./db";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const EXT_FOR_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};
const STORAGE_PREFIX = "uploads/";

export async function saveUploadedImage(file: File): Promise<string | null> {
  if (!file || file.size === 0) return null;
  if (file.size > MAX_BYTES) {
    throw new Error("photo too large — keep it under 5 MB");
  }
  if (!ALLOWED.has(file.type)) {
    throw new Error("photo must be a jpg, png, webp, or gif");
  }
  const ext = EXT_FOR_MIME[file.type] ?? ".bin";
  const name = `${randomUUID()}${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  const bucket = getStorageBucket();
  const obj = bucket.file(`${STORAGE_PREFIX}${name}`);
  await obj.save(buf, {
    resumable: false,
    contentType: file.type,
    metadata: { cacheControl: "public, max-age=31536000, immutable" },
  });
  // /uploads/[name] route resolves this to a signed URL at request time.
  return `/uploads/${name}`;
}

export async function getUploadSignedUrl(name: string): Promise<string | null> {
  if (!/^[\w.-]+$/.test(name)) return null;
  const bucket = getStorageBucket();
  const obj = bucket.file(`${STORAGE_PREFIX}${name}`);
  const [exists] = await obj.exists();
  if (!exists) return null;
  const [url] = await obj.getSignedUrl({
    action: "read",
    expires: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });
  return url;
}
