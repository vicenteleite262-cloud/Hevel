const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const dotenv = require("dotenv");

dotenv.config();

const contactRoutes = require("./routes/contact");
const volunteerRoutes = require("./routes/volunteer");
const donateRoutes = require("./routes/donate");
const webhookRoutes = require("./routes/webhook");
const adminRoutes = require("./routes/admin");

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "*" }));
app.use(express.json());

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

app.use("/api", contactRoutes);
app.use("/api", volunteerRoutes);
app.use("/api", donateRoutes);
app.use("/webhook", webhookRoutes);
app.use("/admin", adminRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error("Unhandled error", err);
  res.status(500).json({ success: false, error: "Internal Server Error" });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend started on http://localhost:${port}`));
