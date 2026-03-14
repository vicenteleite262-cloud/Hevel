const express = require("express");
const { z } = require("zod");
const db = require("../database/db");

const router = express.Router();

const donationSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  amount: z.number().positive(),
  method: z.enum(["Stripe", "PayPal", "MercadoPago", "Pix"]),
  message: z.string().optional(),
});

router.post("/donate", async (req, res) => {
  const result = donationSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ success: false, error: result.error.format() });
  }

  const { name, email, amount, method, message } = result.data;

  try {
    await db.query(
      "INSERT INTO donations (name, email, amount, method, message, status, created_at) VALUES ($1, $2, $3, $4, $5, $6, NOW())",
      [name, email, amount, method, message || "", "pending"],
    );

    // Placeholder para integração com Stripe / MercadoPago
    const paymentIntent = {
      process: "mock",
      provider: method,
      locale: "BRL",
      qr_code: method === "Pix" ? "https://example.com/mock-pix-qr" : null,
    };

    return res.json({ success: true, paymentIntent });
  } catch (error) {
    console.error("Donation insert error", error);
    return res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

module.exports = router;
