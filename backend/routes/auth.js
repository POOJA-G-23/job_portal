const express = require("express");
const router = express.Router();
const db = require("../db");
/* USER REGISTER */
router.post("/user/register", (req, res) => {
  const { name, email, password } = req.body;

  const checkSql = "SELECT * FROM users WHERE email=?";
  db.query(checkSql, [email], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length > 0) {
      return res.json({
        success: false,
        message: "User already exists"
      });
    }

    const insertSql =
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

    db.query(insertSql, [name, email, password], (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Registration successful"
      });
    });
  });
});

/* USER LOGIN */
router.post("/user/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length > 0) {
      res.json({
        success: true,
        message: "User login successful",
        user: result[0]
      });
    } else {
      res.json({
        success: false,
        message: "Invalid user credentials"
      });
    }
  });
});

/* ADMIN LOGIN */
router.post("/admin/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM admin WHERE email=? AND password=?";
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length > 0) {
      res.json({
        success: true,
        message: "Admin login successful",
        admin: result[0]
      });
    } else {
      res.json({
        success: false,
        message: "Invalid admin credentials"
      });
    }
  });
});

module.exports = router;
