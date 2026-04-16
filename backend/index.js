import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.post("/enhance", (req, res) => {
  const { text } = req.body;
  res.json({ enhanced: "Enhanced: " + text });
});

app.post("/generate-image", (req, res) => {
  res.json({ image: "https://via.placeholder.com/300" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
