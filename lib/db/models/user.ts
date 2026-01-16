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

  favorites: string[]; // Array of asset symbols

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

export async function createUser(
  email: string,
  passwordHash: string,
  displayName: string
): Promise<User> {
  const db = await getDatabase();
  const now = new Date();

  const newUser: Omit<User, "_id"> = {
    email,
    passwordHash,
    displayName,
    tier: "free",
    subscriptionExpiresAt: null,
    defaultCurrency: "USD",
    favorites: [],
    createdAt: now,
    lastLoginAt: now,
  };

  const result = await db
    .collection<User>(COLLECTION_NAME)
    .insertOne(newUser as User);

  return {
    _id: result.insertedId,
    ...newUser,
  };
}

export async function updateLastLogin(userId: ObjectId): Promise<void> {
  const db = await getDatabase();
  await db
    .collection<User>(COLLECTION_NAME)
    .updateOne({ _id: userId }, { $set: { lastLoginAt: new Date() } });
}

export async function getUserFavorites(userId: ObjectId): Promise<string[]> {
  const db = await getDatabase();
  const user = await db
    .collection<User>(COLLECTION_NAME)
    .findOne({ _id: userId }, { projection: { favorites: 1 } });
  return user?.favorites || [];
}

export async function addFavorite(
  userId: ObjectId,
  symbol: string
): Promise<void> {
  const db = await getDatabase();
  await db
    .collection<User>(COLLECTION_NAME)
    .updateOne({ _id: userId }, { $addToSet: { favorites: symbol } });
}

export async function removeFavorite(
  userId: ObjectId,
  symbol: string
): Promise<void> {
  const db = await getDatabase();
  await db
    .collection<User>(COLLECTION_NAME)
    .updateOne({ _id: userId }, { $pull: { favorites: symbol } });
}
