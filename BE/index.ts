import express from "express";
import redis, { createClient } from "redis";

const client = await createClient();
client.connect();

const app = express();

app.post("/submit", async (req, res) => {
  const { userId } = req.body;
  const { probId } = req.body;
  const { code } = req.body;
  const { lang } = req.body;
  client.lPush("problems", JSON.stringify(userId, probId, code, lang));
  res.json({ message: "processing" });
});
