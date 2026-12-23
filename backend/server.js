import dotenv from "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./src/db/connect.js";
import { handleGenerateShortId } from "./src/controllers/url.controller.js";

const app = express();

// CORS configuration
app.use( 
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);

app.get("/", (req, res) => {
    res.send("URL Shortener server running");
})

app.use("/url", handleGenerateShortId);

connectDB();

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
});
