const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

// ---------- MULTER CONFIG ----------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = /pdf|doc|docx/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    if (ext) cb(null, true);
    else cb("Only PDF/DOC/DOCX allowed");
  }
});

// ---------- REGISTER ----------
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const sql =
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')";

  db.query(sql, [name, email, password], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Registration failed" });
    }
    res.json({ success: true, message: "Registered successfully" });
  });
});

// ---------- LOGIN ----------
router.post("/login", (req, res) => {
  const { email, password, role } = req.body;

  const sql =
    "SELECT * FROM users WHERE email=? AND password=? AND role=?";

  db.query(sql, [email, password, role], (err, result) => {
    if (err) return res.status(500).json({ message: "Login error" });

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      role: result[0].role,
      user: {
        id: result[0].id,
        name: result[0].name,
        email: result[0].email
      }
    });
  });
});

// ---------- APPLY JOB ----------
router.post("/apply", upload.single("resume"), (req, res) => {
  const { userId, role, about } = req.body;

  if (!req.file) {
    return res.status(400).json({ message: "Resume required" });
  }

  const resume = req.file.filename;

  const sql = `
    INSERT INTO applications (user_id, role, about, resume, status)
    VALUES (?, ?, ?, ?, 'pending')
  `;

  db.query(sql, [userId, role, about, resume], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Application failed" });
    }
    res.json({ success: true });
  });
});

// ---------- USER APPLICATIONS ----------
router.get("/applications/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql =
    "SELECT role, status FROM applications WHERE user_id=?";

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Fetch failed" });
    }
    res.json(results);
  });
});

// ---------- ADMIN: VIEW ALL ----------
router.get("/admin/applications", (req, res) => {
  const sql = `
    SELECT a.id, u.name, u.email, a.role, a.status, a.resume
    FROM applications a
    JOIN users u ON a.user_id = u.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Admin fetch failed" });
    res.json(results);
  });
});

// ---------- ADMIN: UPDATE STATUS ----------
router.put("/admin/update/:id", (req, res) => {
  const { status } = req.body;
  const id = req.params.id;

  const sql = "UPDATE applications SET status=? WHERE id=?";

  db.query(sql, [status, id], (err) => {
    if (err) return res.status(500).json({ message: "Update failed" });
    res.json({ success: true });
  });
});

module.exports = router;



