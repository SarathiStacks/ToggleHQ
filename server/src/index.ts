import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.get("/", (req, res) => {
  res.json({ message: "ToggleHQ API is running" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});