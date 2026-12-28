// POST /api/verify-payment
// { razorpay_order_id, razorpay_payment_id, razorpay_signature,
//   order:{ name,phone,email,address,event,notes,items } }
// Verifies signature, re-validates total, saves paid order to Supabase (admin dashboard).
const crypto = require("crypto");
const { validateItems, readBody } = require("./_catalog");

// Public Supabase values (same publishable key already shipped in config.js)
const SB_URL = "https://tazklgtlufelqdnnbjoj.supabase.co";
const SB_KEY = "sb_publishable_hKUbEbaejkWw6J4Dk2pafw_RVPpNhkP";

function ref() {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const r = crypto.randomBytes(6);
  let s = "";
  for (let i = 0; i < 6; i++) s += a[r[i] % a.length];
  return "PCH-" + s;
}

module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return res.status(500).json({ error: "Payments are not configured yet." });
  try {
    const body = await readBody(req);
    const orderId = String(body.razorpay_order_id || "");
    const paymentId = String(body.razorpay_payment_id || "");
    const signature = String(body.razorpay_signature || "");
    if (!orderId || !paymentId || !signature) return res.status(400).json({ error: "Missing payment details." });

    const expected = crypto.createHmac("sha256", secret)
      .update(orderId + "|" + paymentId).digest("hex");
    const a = Buffer.from(expected), b = Buffer.from(signature);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return res.status(400).json({ error: "Payment could not be verified. Please message us on WhatsApp with your payment ID." });
    }

    const o = body.order || {};
    const v = validateItems(o.items);
    const myRef = ref();
    const note = [
      o.notes || "",
      "Paid online via Razorpay. Payment ID: " + paymentId + " · Razorpay order: " + orderId
    ].filter(Boolean).join("\n");

    // RLS only lets anon insert status='under_review'. With a service-role
    // key in env we can insert as 'paid'; otherwise insert under_review
    // with the paid note so it still lands in the admin dashboard.
    const svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
    let saved = true;
    try {
      const r = await fetch(SB_URL + "/rest/v1/orders", {
        method: "POST",
        headers: { apikey: svc || SB_KEY, Authorization: "Bearer " + (svc || SB_KEY), "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({
          ref: myRef,
          name: String(o.name || "").slice(0, 120),
          phone: String(o.phone || "").slice(0, 20),
          email: String(o.email || "").slice(0, 160) || null,
          address: String(o.address || "").slice(0, 500),
          event_date: o.event || null,
          note: note,
          items: v.items,
          total: v.totalRupees,
          status: svc ? "paid" : "under_review"
        })
      });
      if (!r.ok) saved = false;
    } catch (e) { saved = false; }

    // Payment is taken and verified either way — never tell the customer it failed.
    return res.status(200).json({ ok: true, ref: myRef, saved: saved, total: v.totalRupees });
  } catch (e) {
    return res.status(e.status || 500).json({ error: e.status ? e.message : "Something went wrong verifying payment. Please message us on WhatsApp." });
  }
};
