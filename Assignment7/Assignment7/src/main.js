import express from "express";
import collectionController from "./module/collection/collection.controller.js";
import booksController from "./module/books/books.controller.js";
import logsController from "./module/logs/logs.controller.js";
import globalErrorMiddleware from "./middleware/error.middleware.js";
import notFoundMiddleware from "./middleware/notfound.middleware.js";
import { connectDB } from "./DB/connection.db.js";
import { PORT } from "./config/config.js";


import dns from "node:dns/promises";
dns.setServers(["1.1.1.1"]);

async function bootstrap() {
  const app = express();

  app.use(express.json());

  await connectDB();

  app.use("/collection", collectionController);
  app.use("/books", booksController);
  app.use("/logs", logsController);

  app.all("{/*dummy}", notFoundMiddleware);

  app.use(globalErrorMiddleware);

  app.listen(PORT, () => console.log(`listening on port ${PORT}!`));
}
bootstrap();
