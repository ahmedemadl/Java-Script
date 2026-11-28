import { getDB } from "../../DB/connection.db.js";

// 1. Explicit collection "books" with validation: title must be a non-empty string
export async function createBooksCollection() {
  await getDB().createCollection("books", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["title"],
        properties: {
          title: {
            bsonType: "string",
            minLength: 1,
            description: "title is required and must be a non-empty string",
          },
        },
      },
    },
  });
  return { ok: 1 };
}

// 2. Implicit collection "authors": created automatically by the first insert
export async function createAuthor(data) {
  if (!data || Object.keys(data).length === 0) {
    throw new Error("author data is required", { cause: { statusCode: 400 } });
  }
  return await getDB().collection("authors").insertOne(data);
}

// 3. Capped collection "logs" with a 1MB size limit
export async function createCappedLogsCollection() {
  await getDB().createCollection("logs", { capped: true, size: 1024 * 1024 });
  return { ok: 1 };
}

// 4. Index on books.title
export async function createBooksTitleIndex() {
  return await getDB().collection("books").createIndex({ title: 1 });
}
