const express = require("express");
const Redis = require("ioredis");
const app = express();
const redis = new Redis({ host: "127.0.0.1", port: 6380 }); // adjust if different
app.use(express.json());

// test connection
redis.on("connect", () => console.log("✅ Connected to Redis"));

app.post("/user", async (req, res) => {
  const { id, name } = req.body;
  await redis.set(`user:${id}`, name);
  res.send({ message: "User created", id, name });
});
app.get("/user/:id", async (req, res) => {
  const name = await redis.get(`user:${req.params.id}`);
  if (!name) return res.status(404).send({ message: "User not found" });
  res.send({ id: req.params.id, name });
});
app.put("/user/:id", async (req, res) => {
  const { name } = req.body;
  await redis.set(`user:${req.params.id}`, name);
  res.send({ message: "User updated", id: req.params.id, name });
});
app.delete("/user/:id", async (req, res) => {
  await redis.del(`user:${req.params.id}`);
  res.send({ message: "User deleted", id: req.params.id });
});
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
