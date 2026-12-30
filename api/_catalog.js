// Shared server-side catalogue + validation for Razorpay checkout.
// Prices are validated here so the client can never tamper with amounts.
const CATALOG = {
  "merlot":       { name: "Merlot",           price: 8999, lining: 299 },
  "onyx":         { name: "Onyx",             price: 4999, lining: 299 },
  "ivy":          { name: "Ivy",              price: 6999, lining: 299 },
  "selene":       { name: "Selene",           price: 6599, lining: 299 },
  "viola":        { name: "Viola",            price: 4999, lining: 299 },
  "solitaire":    { name: "Solitaire",        price: 9999, lining: 299 },
  "crystal-cube": { name: "The Crystal Cube", price: 2499, lining: 249 },
  "pearl-curve":  { name: "The Pearl Curve",  price: 2999, lining: 249 }
};
const COLOURS = ["Amber", "Pink", "Yellow"];
const SHIPPING_RUPEES = 199; // flat shipping on all orders, across India

// finish strings come from the product pages, e.g.
// "Without fabric", "With fabric (inner lining)", "With fabric (satin pouch inside)"
function hasLining(finish) {
  return /^with fabric/i.test(String(finish || "").trim());
}

// Returns { items, subtotalRupees, shippingRupees, totalRupees } (total includes flat shipping) or throws Error with .status
function validateItems(raw) {
  if (!Array.isArray(raw) || !raw.length) throw err("Your bag is empty.", 400);
  if (raw.length > 20) throw err("Too many items.", 400);
  let total = 0;
  const items = raw.map(function (i) {
    const p = CATALOG[i && i.id];
    if (!p) throw err("Unknown product.", 400);
    const qty = Number(i.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) throw err("Invalid quantity.", 400);
    const finish = String(i.finish || "").slice(0, 80);
    let variant = String(i.variant || "").slice(0, 80);
    if (i.id === "crystal-cube" && variant) {
      const m = variant.match(/Colour:\s*(\w+)/i);
      if (!m || COLOURS.indexOf(cap(m[1])) === -1) throw err("Invalid colour.", 400);
      variant = "Colour: " + cap(m[1]);
    }
    const unit = p.price + (hasLining(finish) ? p.lining : 0);
    total += unit * qty;
    return {
      id: i.id, name: p.name, qty: qty, price: unit,
      finish: finish, variant: variant,
      options: [variant, finish].filter(Boolean).join(" · ")
    };
  });
  return { items: items, subtotalRupees: total, shippingRupees: SHIPPING_RUPEES, totalRupees: total + SHIPPING_RUPEES };
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); }
function err(msg, status) { const e = new Error(msg); e.status = status || 400; return e; }

function readBody(req) {
  return new Promise(function (resolve, reject) {
    if (req.body && typeof req.body === "object") return resolve(req.body);
    let data = "";
    req.on("data", function (c) { data += c; if (data.length > 100000) req.destroy(); });
    req.on("end", function () {
      try { resolve(data ? JSON.parse(data) : {}); } catch (e) { reject(err("Invalid request.", 400)); }
    });
    req.on("error", reject);
  });
}

module.exports = { CATALOG, validateItems, readBody, err };
