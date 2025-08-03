"use server";

import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type SessionUser = {
  id?: number;
  name?: string;
  email?: string;
  avatar?: string;
};

export type SessionPayload = {
  user: SessionUser;
  accessToken: string;
};

const secret_key = process.env.SESSION_SECRET_KEY;
const encoded_key = new TextEncoder().encode(secret_key);

export async function createSession(payload: SessionPayload) {
  const session = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(encoded_key);

  const expiredAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
  (await cookies()).set("session", session, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    expires: expiredAt,
    path: "/",
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  if (!session) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(session, encoded_key, {
      algorithms: ["HS256"],
    });

    return payload as SessionPayload;
  } catch (error) {
    console.error("Session verification failed:", error);
    // If token is invalid or expired, delete the session cookie
    await deleteSession();
    return null;
  }
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}
