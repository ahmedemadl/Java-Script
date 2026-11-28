import { getDB } from "../../DB/connection.db.js";

const books = () => getDB().collection("books");

function badRequest(msg) {
  return new Error(msg, { cause: { statusCode: 400 } });
}

// 5. Insert one book
export async function insertBook(data) {
  if (!data || Object.keys(data).length === 0) throw badRequest("book data is required");
  return await books().insertOne(data);
}

// 6. Insert many books (at least three in the assignment example)
export async function insertBooksBatch(data) {
  if (!Array.isArray(data) || data.length === 0) {
    throw badRequest("body must be a non-empty array of books");
  }
  return await books().insertMany(data);
}

// 8. Update the book with the given title -> year (defaults to 2022)
export async function updateBookYear(title, year = 2022) {
  const result = await books().updateOne({ title }, { $set: { year: Number(year) } });
  if (result.matchedCount === 0) {
    throw new Error(`book "${title}" not found`, { cause: { statusCode: 404 } });
  }
  return result;
}

// 9. Find a book by title
export async function findBookByTitle(title) {
  if (!title) throw badRequest("title query param is required");
  const book = await books().findOne({ title });
  if (!book) throw new Error(`book "${title}" not found`, { cause: { statusCode: 404 } });
  return book;
}

// 10. Books published between two years (inclusive)
export async function findBooksBetweenYears(from, to) {
  const f = Number(from);
  const t = Number(to);
  if (Number.isNaN(f) || Number.isNaN(t)) throw badRequest("from and to must be numbers");
  return await books().find({ year: { $gte: f, $lte: t } }).toArray();
}

// 11. Books whose genres array includes the given genre
export async function findBooksByGenre(genre) {
  if (!genre) throw badRequest("genre query param is required");
  return await books().find({ genres: genre }).toArray();
}

// 12. Skip the first two, limit to the next three, sorted by year desc
export async function findBooksSkipLimit() {
  return await books().find().sort({ year: -1 }).skip(2).limit(3).toArray();
}

// 13. Books where year is stored as an integer (BSON int32)
export async function findBooksYearInteger() {
  return await books().find({ year: { $type: "int" } }).toArray();
}

// 14. Books whose genres include neither "Horror" nor "Science Fiction"
export async function findBooksExcludeGenres() {
  return await books()
    .find({ genres: { $nin: ["Horror", "Science Fiction"] } })
    .toArray();
}

// 15. Delete all books published before the given year
export async function deleteBooksBeforeYear(year) {
  const y = Number(year);
  if (Number.isNaN(y)) throw badRequest("year query param must be a number");
  return await books().deleteMany({ year: { $lt: y } });
}

// 16. Aggregation: year > 2000, sorted by year desc
export async function aggregate1() {
  return await books()
    .aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }])
    .toArray();
}

// 17. Aggregation: year > 2000, only title / author / year
export async function aggregate2() {
  return await books()
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { _id: 0, title: 1, author: 1, year: 1 } },
    ])
    .toArray();
}

// 18. Aggregation: unwind the genres array
export async function aggregate3() {
  return await books()
    .aggregate([
      { $unwind: "$genres" },
      { $project: { _id: 0, title: 1, genres: 1 } },
    ])
    .toArray();
}

// 19. Aggregation: join books with logs ($lookup on logs.book_id = books._id)
export async function aggregate4() {
  return await books()
    .aggregate([
      {
        $lookup: {
          from: "logs",
          localField: "_id",
          foreignField: "book_id",
          as: "logs",
        },
      },
      { $match: { "logs.0": { $exists: true } } },
      { $project: { title: 1, author: 1, year: 1, logs: 1 } },
    ])
    .toArray();
}
