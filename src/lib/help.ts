import "server-only";
import { randomUUID } from "node:crypto";
import { getDb } from "./db";

export type HelpRequest = {
  id: string;
  gardenerId: string;
  gardenerName: string;
  body: string;
  email: string | null;
  status: "pending" | "answered";
  createdAt: number;
};

export type CuratorResponse = {
  id: string;
  helpRequestId: string;
  note: string;
  plantSlugs: string[];
  createdAt: number;
};

const HELP = "help_requests";
const RESP = "curator_responses";

function helpFromDoc(
  id: string,
  data: FirebaseFirestore.DocumentData,
): HelpRequest {
  return {
    id,
    gardenerId: data.gardenerId,
    gardenerName: data.gardenerName,
    body: data.body,
    email: data.email ?? null,
    status: data.status ?? "pending",
    createdAt: data.createdAt,
  };
}

function respFromDoc(
  id: string,
  data: FirebaseFirestore.DocumentData,
): CuratorResponse {
  return {
    id,
    helpRequestId: data.helpRequestId,
    note: data.note,
    plantSlugs: Array.isArray(data.plantSlugs) ? data.plantSlugs : [],
    createdAt: data.createdAt,
  };
}

export async function createHelpRequest(input: {
  gardenerId: string;
  gardenerName: string;
  body: string;
  email: string | null;
}): Promise<string> {
  const id = randomUUID();
  await getDb()
    .collection(HELP)
    .doc(id)
    .set({
      gardenerId: input.gardenerId,
      gardenerName: input.gardenerName,
      body: input.body,
      email: input.email,
      status: "pending",
      createdAt: Date.now(),
    });
  return id;
}

export async function getHelpRequest(id: string): Promise<HelpRequest | null> {
  const doc = await getDb().collection(HELP).doc(id).get();
  if (!doc.exists) return null;
  return helpFromDoc(doc.id, doc.data() as FirebaseFirestore.DocumentData);
}

export async function listPendingHelp(): Promise<HelpRequest[]> {
  const snap = await getDb()
    .collection(HELP)
    .where("status", "==", "pending")
    .orderBy("createdAt", "asc")
    .get();
  return snap.docs.map((d) => helpFromDoc(d.id, d.data()));
}

export async function listAnsweredHelp(limit = 20): Promise<HelpRequest[]> {
  const snap = await getDb()
    .collection(HELP)
    .where("status", "==", "answered")
    .orderBy("createdAt", "desc")
    .limit(limit)
    .get();
  return snap.docs.map((d) => helpFromDoc(d.id, d.data()));
}

export async function getCuratorResponse(
  helpRequestId: string,
): Promise<CuratorResponse | null> {
  // doc id == helpRequestId enforces the UNIQUE constraint from the old schema.
  const doc = await getDb().collection(RESP).doc(helpRequestId).get();
  if (!doc.exists) return null;
  return respFromDoc(doc.id, doc.data() as FirebaseFirestore.DocumentData);
}

export async function saveCuratorResponse(input: {
  helpRequestId: string;
  note: string;
  plantSlugs: string[];
}): Promise<void> {
  const db = getDb();
  const helpRef = db.collection(HELP).doc(input.helpRequestId);
  const respRef = db.collection(RESP).doc(input.helpRequestId);
  await db.runTransaction(async (tx) => {
    const help = await tx.get(helpRef);
    if (!help.exists) throw new Error("help request not found");
    tx.set(respRef, {
      helpRequestId: input.helpRequestId,
      note: input.note,
      plantSlugs: input.plantSlugs,
      createdAt: Date.now(),
    });
    tx.update(helpRef, { status: "answered" });
  });
}
