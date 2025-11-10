import express from "express";
import { pool } from "./db.js";  // ✅ curly braces because it's a named export

const app = express();
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("✅ Backend running successfully!");
});

// DB test route
app.get("/dbtest", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ db_time: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send("DB error");
  }
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
