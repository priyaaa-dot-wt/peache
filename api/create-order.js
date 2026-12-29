// POST /api/create-order  { items:[{id,qty,finish,variant}], customer:{name,phone,email} }
// Creates a Razorpay order for the server-validated total. Secret stays in env.
const { validateItems, readBody } = require("./_catalog");

module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const keyId = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !secret) return res.status(500).json({ error: "Payments are not configured yet." });
  try {
    const body = await readBody(req);
    const v = validateItems(body.items);
    const amount = v.totalRupees * 100; // paise
    const receipt = "PCH-" + Date.now().toString(36).toUpperCase();
    const r = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + Buffer.from(keyId + ":" + secret).toString("base64")
      },
      body: JSON.stringify({
        amount: amount,
        currency: "INR",
        receipt: receipt,
        notes: {
          items: v.items.map(function (i) { return i.name + " x" + i.qty; }).join(", ").slice(0, 250),
          phone: String((body.customer || {}).phone || "").slice(0, 20)
        }
      })
    });
    const j = await r.json().catch(function () { return {}; });
    if (!r.ok || !j.id) return res.status(502).json({ error: "Could not start payment. Please try again or message us on WhatsApp." });
    return res.status(200).json({ orderId: j.id, amount: amount, currency: "INR", keyId: keyId, subtotal: v.subtotalRupees, shipping: v.shippingRupees, total: v.totalRupees });
  } catch (e) {
    return res.status(e.status || 500).json({ error: e.status ? e.message : "Something went wrong. Please try again." });
  }
};

// redeploy preview with linked env vars

// live keys redeploy

// live keys production only

// env names fixed
