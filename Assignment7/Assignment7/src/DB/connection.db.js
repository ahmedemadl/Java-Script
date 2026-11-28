import { MongoClient } from "mongodb";
import { DB_URI, DB_NAME } from "../config/config.js";

const client = new MongoClient(DB_URI);
let db;

export async function connectDB() {
  await client.connect();
  db = client.db(DB_NAME);
  console.log(`MongoDB connected to "${DB_NAME}"`);
  return db;
}

export function getDB() {
  if (!db) {
    throw new Error("Database is not connected", { cause: { statusCode: 500 } });
  }
  return db;
}
