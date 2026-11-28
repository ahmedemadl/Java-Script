import dotenv from "dotenv";
import path from "node:path";

dotenv.config({
  path: process.env.NODE_ENV == "PROD"
    ? path.resolve("./.env.prod")
    : path.resolve("./.env.dev"),
});
export const PORT = Number(process.env.PORT) || 3000;
export const USER_NAME = process.env.USER_NAME || "user";
export const USER_PASSWORD = process.env.USER_PASSWORD || "user";
export const DB_URI = process.env.DB_URI ;
export const DB_NAME = process.env.DB_NAME || "";
