import express from "express";
import { prisma } from "@repo/db/client";
console.log(process.env.DATABASE_URL);

const app = express();
app.use(express.json());
app.get("/users", (req, res) => {
  prisma.user
    .findMany()
    .then((users) => {
      res.json(users);
    })
    .catch((err) => {
      res.status(500).json({ error: err });
    });
});

app.post("/user", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({
      error: "username and password is required",
    });
  prisma.user
    .create({
      data: {
        username,
        password,
      },
    })
    .then((user) => {
      res.status(200).json(user);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

app.listen(8080);
