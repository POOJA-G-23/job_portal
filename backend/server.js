const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const path = require("path");

const app = express();

// ---------- MIDDLEWARE ----------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- STATIC UPLOADS ----------
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ---------- DB CONNECTION ----------
global.db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "POOJAGANESAN",
  database: "job_portal"
});

db.connect(err => {
  if (err) {
    console.error("DB Error:", err);
    return;
  }
  console.log("MySQL Connected");
});

// ---------- ROUTES ----------
const userRoutes = require("./routes/user");
app.use("/api/user", userRoutes);

// ---------- START SERVER ----------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});




