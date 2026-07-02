import express from "express";
import redis, { createClient } from "redis";

import "dotenv/config";
import { prisma } from "./src/prisma";

const client = await createClient();
client.connect();

const app = express();
app.use(express.json());

app.post("/submit", async (req, res) => {
  const { userId } = req.body;
  const { code } = req.body;
  const { lang } = req.body;
  const response = await prisma.submit.create({
    data: {
      userId,
      lang,
      code,
      status: "Processing"
    }
  })
  client.lPush("problems", JSON.stringify({submissionId: response.id, userId, code, lang }));
  res.json({ message: "processing",
    id: response.id
   });
});

app.get("/submit/:id", async (req, res) => {

})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
