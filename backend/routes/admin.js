const express = require("express");
const router = express.Router();
const db = require("../db");

/* GET ALL USER REQUESTS */
router.get("/requests", (req, res) => {
  const sql = `
    SELECT requests.id, users.name, requests.job_title, requests.status
    FROM requests
    JOIN users ON requests.user_id = users.id
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* UPDATE REQUEST STATUS */
router.put("/request/:id", (req, res) => {
  const { status } = req.body;
  const id = req.params.id;

  const sql = "UPDATE requests SET status=? WHERE id=?";
  db.query(sql, [status, id], (err) => {
    if (err) return res.status(500).json(err);

    res.json({
      success: true,
      message: "Status updated"
    });
  });
});

module.exports = router;
