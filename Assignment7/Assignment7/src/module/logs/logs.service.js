import { ObjectId } from "mongodb";
import { getDB } from "../../DB/connection.db.js";

// 7. Insert a new log. book_id is stored as an ObjectId so it can be joined with books._id
export async function insertLog(data) {
  if (!data || Object.keys(data).length === 0) {
    throw new Error("log data is required", { cause: { statusCode: 400 } });
  }
  const log = { ...data };
  if (typeof log.book_id === "string" && /^[0-9a-fA-F]{24}$/.test(log.book_id)) {
    log.book_id = new ObjectId(log.book_id);
  }
  return await getDB().collection("logs").insertOne(log);
}
