require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const Stripe = require("stripe");

const { uploadJsonToPinata } = require("./ipfs");
const { hashPayload } = require("./hash");
const { getContract } = require("./blockchain");

const app = express();
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || true, credentials: true }));
app.use(rateLimit({ windowMs: 60 * 1000, limit: 120 }));

app.use("/webhook", express.raw({ type: "application/json" }));
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ ok: true, service: "data-recycle-chain-backend" });
});

app.post("/api/records", async (req, res) => {
  try {
    const payload = req.body;
    const dataHash = hashPayload(payload);
    const cid = await uploadJsonToPinata(payload);

    const contract = getContract();
    const tx = await contract.createRecord(cid, dataHash);
    await tx.wait();

    res.json({
      ok: true,
      cid,
      dataHash,
      txHash: tx.hash
    });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.get("/api/records/:id", async (req, res) => {
  try {
    const contract = getContract();
    const record = await contract.getRecord(req.params.id);

    res.json({
      ok: true,
      record: {
        id: record.id.toString(),
        cid: record.cid,
        dataHash: record.dataHash,
        version: record.version.toString(),
        owner: record.owner,
        timestamp: record.timestamp.toString(),
        exists: record.exists
      }
    });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.post("/api/stripe/create-checkout-session", async (req, res) => {
  try {
    if (!stripe) throw new Error("STRIPE_SECRET_KEY is missing");
    const { priceId, successUrl, cancelUrl, customerEmail } = req.body;
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      customer_email: customerEmail,
      success_url: successUrl,
      cancel_url: cancelUrl
    });
    res.json({ ok: true, url: session.url });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.post("/webhook", express.raw({ type: "application/json" }), (req, res) => {
  res.status(200).json({ received: true });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend running on ${port}`);
});
