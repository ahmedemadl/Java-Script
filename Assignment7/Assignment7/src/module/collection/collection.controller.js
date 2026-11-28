import { Router } from "express";
import {
  createAuthor,
  createBooksCollection,
  createBooksTitleIndex,
  createCappedLogsCollection,
} from "./collection.service.js";

const collectionRouter = Router();

// POST /collection/books
collectionRouter.post("/books", async (req, res) => {
  const result = await createBooksCollection();
  return res.status(201).json(result);
});

// POST /collection/authors
collectionRouter.post("/authors", async (req, res) => {
  const result = await createAuthor(req.body);
  return res.status(201).json(result);
});

// POST /collection/logs/capped
collectionRouter.post("/logs/capped", async (req, res) => {
  const result = await createCappedLogsCollection();
  return res.status(201).json(result);
});

// POST /collection/books/index
collectionRouter.post("/books/index", async (req, res) => {
  const indexName = await createBooksTitleIndex();
  return res.status(201).json({ index: indexName });
});

export default collectionRouter;
