import { Router } from "express";
import { insertLog } from "./logs.service.js";

const logsRouter = Router();

// POST /logs
logsRouter.post("/", async (req, res) => {
  return res.status(201).json(await insertLog(req.body));
});

export default logsRouter;
