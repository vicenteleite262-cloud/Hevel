const express = require("express");
const { z } = require("zod");
const db = require("../database/db");

const router = express.Router();

const volunteerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  area: z.string().min(1),
  motivation: z.string().min(1),
});

router.post("/volunteer", async (req, res) => {
  const result = volunteerSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ success: false, error: result.error.format() });
  }

  const { name, email, area, motivation } = result.data;

  try {
    await db.query(
      "INSERT INTO volunteers (name, email, area, motivation, status, created_at) VALUES ($1, $2, $3, $4, $5, NOW())",
      [name, email, area, motivation, "pending"],
    );

    return res.json({ success: true });
  } catch (error) {
    console.error("Volunteer insert error", error);
    return res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

module.exports = router;
