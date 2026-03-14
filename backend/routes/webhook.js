const express = require("express");
const db = require("../database/db");

const router = express.Router();

router.post("/mercadopago", async (req, res) => {
  const { external_reference, status, transaction_amount } = req.body;

  if (!external_reference) {
    return res.status(400).json({ success: false, error: "external_reference obrigatória" });
  }

  if (status !== "approved") {
    return res.status(200).json({ success: true, message: "status não pagou" });
  }

  try {
    await db.query("UPDATE donations SET status = 'paid' WHERE id = $1", [external_reference]);
    return res.json({ success: true });
  } catch (error) {
    console.error("Webhook MercadoPago error", error);
    return res.status(500).json({ success: false, error: "Erro interno" });
  }
});

router.post("/stripe", async (req, res) => {
  const { data } = req.body;

  if (!data || !data.object) {
    return res.status(400).json({ success: false, error: "payload inválido" });
  }

  const event = data.object;
  if (event.object === "charge" && event.paid) {
    const donationId = event.metadata?.donation_id;
    if (!donationId) {
      return res.status(400).json({ success: false, error: "metadata.donation_id faltando" });
    }

    try {
      await db.query("UPDATE donations SET status = 'paid' WHERE id = $1", [donationId]);
      return res.json({ success: true });
    } catch (error) {
      console.error("Webhook Stripe error", error);
      return res.status(500).json({ success: false, error: "Erro interno" });
    }
  }

  return res.status(200).json({ success: true, message: "evento ignorado" });
});

module.exports = router;
