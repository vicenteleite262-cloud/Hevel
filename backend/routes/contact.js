const express = require("express");
const { z } = require("zod");
const db = require("../database/db");

const router = express.Router();

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().optional(),
  message: z.string().min(1),
});

router.post("/contact", async (req, res) => {
  const result = contactSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ success: false, error: result.error.format() });
  }

  const { name, email, subject, message } = result.data;

  try {
    await db.query(
      "INSERT INTO messages (name, email, subject, message, created_at) VALUES ($1, $2, $3, $4, NOW())",
      [name, email, subject || "", message],
    );

    return res.json({ success: true });
  } catch (error) {
    console.error("Contact insert error", error);
    return res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

module.exports = router;
