// server/index.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello nik from backend root route!");
});

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Aman" },
    { id: 2, name: "Ravi" },
    { id: 3, name: "Priya" },
  ]);
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
