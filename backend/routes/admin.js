const express = require("express");
const db = require("../database/db");

const router = express.Router();

const requireAdmin = (req, res, next) => {
  const token = req.header("x-admin-token");
  if (!token || token !== process.env.ADMIN_SECRET) {
    return res.status(403).json({ success: false, error: "Forbidden" });
  }
  next();
};

router.post("/login", (req, res) => {
  const { token } = req.body;
  if (!token || token !== process.env.ADMIN_SECRET) {
    return res.status(401).json({ success: false, error: "Invalid credentials" });
  }
  return res.json({ success: true, message: "Autenticado" });
});

router.get("/donations", requireAdmin, async (req, res) => {
  try {
    const { rows } = await db.query("SELECT * FROM donations ORDER BY created_at DESC");
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Erro interno" });
  }
});

router.get("/messages", requireAdmin, async (req, res) => {
  try {
    const { rows } = await db.query("SELECT * FROM messages ORDER BY created_at DESC");
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Erro interno" });
  }
});

router.get("/volunteers", requireAdmin, async (req, res) => {
  try {
    const { rows } = await db.query("SELECT * FROM volunteers ORDER BY created_at DESC");
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Erro interno" });
  }
});

module.exports = router;
