import { Router } from "express";
import {
  aggregate1,
  aggregate2,
  aggregate3,
  aggregate4,
  deleteBooksBeforeYear,
  findBookByTitle,
  findBooksBetweenYears,
  findBooksByGenre,
  findBooksExcludeGenres,
  findBooksSkipLimit,
  findBooksYearInteger,
  insertBook,
  insertBooksBatch,
  updateBookYear,
} from "./books.service.js";

const booksRouter = Router();

// POST /books
booksRouter.post("/", async (req, res) => {
  return res.status(201).json(await insertBook(req.body));
});

// POST /books/batch
booksRouter.post("/batch", async (req, res) => {
  return res.status(201).json(await insertBooksBatch(req.body));
});

// PATCH /books/Future   (body: { "year": 2022 } - defaults to 2022)
booksRouter.patch("/:title", async (req, res) => {
  return res.status(200).json(await updateBookYear(req.params.title, req.body?.year));
});

// GET /books/title?title=Brave New World
booksRouter.get("/title", async (req, res) => {
  return res.status(200).json(await findBookByTitle(req.query.title));
});

// GET /books/year?from=1990&to=2010
booksRouter.get("/year", async (req, res) => {
  return res.status(200).json(await findBooksBetweenYears(req.query.from, req.query.to));
});

// GET /books/genre?genre=Science Fiction
booksRouter.get("/genre", async (req, res) => {
  return res.status(200).json(await findBooksByGenre(req.query.genre));
});

// GET /books/skip-limit
booksRouter.get("/skip-limit", async (req, res) => {
  return res.status(200).json(await findBooksSkipLimit());
});

// GET /books/year-integer
booksRouter.get("/year-integer", async (req, res) => {
  return res.status(200).json(await findBooksYearInteger());
});

// GET /books/exclude-genres
booksRouter.get("/exclude-genres", async (req, res) => {
  return res.status(200).json(await findBooksExcludeGenres());
});

// DELETE /books/before-year?year=2000
booksRouter.delete("/before-year", async (req, res) => {
  return res.status(200).json(await deleteBooksBeforeYear(req.query.year));
});

// GET /books/aggregate1 .. aggregate4
booksRouter.get("/aggregate1", async (req, res) => res.status(200).json(await aggregate1()));
booksRouter.get("/aggregate2", async (req, res) => res.status(200).json(await aggregate2()));
booksRouter.get("/aggregate3", async (req, res) => res.status(200).json(await aggregate3()));
booksRouter.get("/aggregate4", async (req, res) => res.status(200).json(await aggregate4()));

export default booksRouter;
