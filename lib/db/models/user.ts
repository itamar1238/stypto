import { ObjectId } from "mongodb";
import { getDatabase } from "../client";

export interface User {
  _id: ObjectId;
  email: string;
  passwordHash: string;
  displayName: string;

  tier: "free" | "pro";
  subscriptionExpiresAt: Date | null;

  defaultCurrency: "USD" | "EUR" | "GBP";

  createdAt: Date;
  lastLoginAt: Date;
}

const COLLECTION_NAME = "users";

export async function getUser(userId: ObjectId): Promise<User | null> {
  const db = await getDatabase();
  const user = await db
    .collection<User>(COLLECTION_NAME)
    .findOne({ _id: userId });
  return user;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const db = await getDatabase();
  const user = await db.collection<User>(COLLECTION_NAME).findOne({ email });
  return user;
}
