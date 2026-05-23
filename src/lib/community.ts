import "server-only";
import { randomUUID } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { getDb } from "./db";

export type Post = {
  id: string;
  gardenerId: string;
  gardenerName: string;
  plantName: string | null;
  title: string;
  body: string;
  imagePath: string | null;
  createdAt: number;
  replyCount?: number;
};

export type Reply = {
  id: string;
  postId: string;
  gardenerId: string;
  gardenerName: string;
  body: string;
  createdAt: number;
};

const POSTS = "posts";
const REPLIES = "replies";

function postFromDoc(
  id: string,
  data: FirebaseFirestore.DocumentData,
): Post {
  return {
    id,
    gardenerId: data.gardenerId,
    gardenerName: data.gardenerName,
    plantName: data.plantName ?? null,
    title: data.title,
    body: data.body,
    imagePath: data.imagePath ?? null,
    createdAt: data.createdAt,
    replyCount: data.replyCount ?? 0,
  };
}

function replyFromDoc(
  id: string,
  postId: string,
  data: FirebaseFirestore.DocumentData,
): Reply {
  return {
    id,
    postId,
    gardenerId: data.gardenerId,
    gardenerName: data.gardenerName,
    body: data.body,
    createdAt: data.createdAt,
  };
}

export async function createPost(input: {
  gardenerId: string;
  gardenerName: string;
  plantName: string | null;
  title: string;
  body: string;
  imagePath: string | null;
}): Promise<string> {
  const id = randomUUID();
  await getDb()
    .collection(POSTS)
    .doc(id)
    .set({
      gardenerId: input.gardenerId,
      gardenerName: input.gardenerName,
      plantName: input.plantName,
      title: input.title,
      body: input.body,
      imagePath: input.imagePath,
      createdAt: Date.now(),
      replyCount: 0,
    });
  return id;
}

export async function listPosts(limit = 50): Promise<Post[]> {
  const snap = await getDb()
    .collection(POSTS)
    .orderBy("createdAt", "desc")
    .limit(limit)
    .get();
  return snap.docs.map((d) => postFromDoc(d.id, d.data()));
}

export async function getPost(id: string): Promise<Post | null> {
  const doc = await getDb().collection(POSTS).doc(id).get();
  if (!doc.exists) return null;
  return postFromDoc(doc.id, doc.data() as FirebaseFirestore.DocumentData);
}

export async function listReplies(postId: string): Promise<Reply[]> {
  const snap = await getDb()
    .collection(POSTS)
    .doc(postId)
    .collection(REPLIES)
    .orderBy("createdAt", "asc")
    .get();
  return snap.docs.map((d) => replyFromDoc(d.id, postId, d.data()));
}

export async function createReply(input: {
  postId: string;
  gardenerId: string;
  gardenerName: string;
  body: string;
}): Promise<string> {
  const id = randomUUID();
  const db = getDb();
  const postRef = db.collection(POSTS).doc(input.postId);
  const replyRef = postRef.collection(REPLIES).doc(id);
  const batch = db.batch();
  batch.set(replyRef, {
    gardenerId: input.gardenerId,
    gardenerName: input.gardenerName,
    body: input.body,
    createdAt: Date.now(),
  });
  batch.update(postRef, { replyCount: FieldValue.increment(1) });
  await batch.commit();
  return id;
}

export function timeAgo(ts: number): string {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  const w = Math.floor(d / 7);
  if (w < 5) return `${w}w ago`;
  return new Date(ts).toLocaleDateString();
}
