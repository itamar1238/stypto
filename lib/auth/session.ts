import { cookies } from "next/headers";
import { verifyToken, JWTPayload } from "./auth";
import { ObjectId } from "mongodb";

const SESSION_COOKIE_NAME = "session";

/**
 * Set session cookie with JWT token
 */
export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
}

/**
 * Clear session cookie
 */
export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Get current session from cookie
 */
export async function getSession(): Promise<JWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  return verifyToken(token);
}

/**
 * Get current user ID from session
 */
export async function getCurrentUserId(): Promise<ObjectId | null> {
  const session = await getSession();
  if (!session?.userId) {
    return null;
  }

  try {
    return new ObjectId(session.userId);
  } catch {
    return null;
  }
}

/**
 * Require authentication - throws if not authenticated
 */
export async function requireAuth(): Promise<{
  userId: ObjectId;
  email: string;
}> {
  const session = await getSession();

  if (!session?.userId) {
    throw new Error("Unauthorized");
  }

  try {
    return {
      userId: new ObjectId(session.userId),
      email: session.email,
    };
  } catch {
    throw new Error("Invalid user ID");
  }
}
