import "server-only";
import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";

const ID_COOKIE = "growpain_gid";
const NAME_COOKIE = "growpain_gname";
const ADMIN_COOKIE = "growpain_admin";

export type Gardener = {
  id: string;
  name: string | null;
};

export async function getGardener(): Promise<Gardener | null> {
  const c = await cookies();
  const id = c.get(ID_COOKIE)?.value;
  if (!id) return null;
  const name = c.get(NAME_COOKIE)?.value ?? null;
  return { id, name };
}

/** Use only from server actions or route handlers — sets cookies. */
export async function upsertGardener(name?: string): Promise<Gardener> {
  const c = await cookies();
  let id = c.get(ID_COOKIE)?.value;
  if (!id) {
    id = randomUUID();
    c.set(ID_COOKIE, id, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365 * 2,
      path: "/",
    });
  }
  let storedName = c.get(NAME_COOKIE)?.value ?? null;
  if (name && name.trim()) {
    storedName = name.trim().slice(0, 40);
    c.set(NAME_COOKIE, storedName, {
      httpOnly: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365 * 2,
      path: "/",
    });
  }
  return { id, name: storedName };
}

export async function isAdmin(): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const c = await cookies();
  return c.get(ADMIN_COOKIE)?.value === expected;
}

/** Use only from server actions or route handlers. */
export async function signInAdmin(password: string): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || password !== expected) return false;
  const c = await cookies();
  c.set(ADMIN_COOKIE, expected, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 8,
    path: "/",
  });
  return true;
}
