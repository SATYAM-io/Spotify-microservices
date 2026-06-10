import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());

const port = process.env.PORT || 7000;

app.get("/", (req, res) => {
  res.json({
    message: "server is working",
  });
});

app.listen(port, () => {
  console.log(`server is running on port http://localhost:${port}`);
});
