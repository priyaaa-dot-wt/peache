// Sends an email and a WhatsApp alert when a new order is added.
// Keys are stored as Supabase secrets, never in this file.
const env = (k: string) => Deno.env.get(k) ?? "";

Deno.serve(async (req) => {
  if (!env("HOOK_SECRET") || req.headers.get("x-hook-secret") !== env("HOOK_SECRET")) {
    return new Response("Not allowed", { status: 401 });
  }
  const { record: o } = await req.json();
  const total = o.total ? "Rs " + o.total : "Price to confirm";
  const items = (o.items ?? []).map((i: any) => `${i.name} x${i.qty ?? "-"} ${i.options ?? ""}`).join("\n");
  const jobs: Promise<Response>[] = [];

  if (env("RESEND_API_KEY")) {
    jobs.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + env("RESEND_API_KEY"), "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "PEACHE Orders <onboarding@resend.dev>",
        to: env("ALERT_EMAIL"),
        subject: `New order ${o.ref} - ${total}`,
        text: `${o.name}\n${o.phone}\n${items}\n${o.note ?? ""}\n${total}`,
      }),
    }));
  }
  if (env("CALLMEBOT_KEY")) {
    // Only the order number and total go to this third-party service, no customer details.
    const q = new URLSearchParams({ phone: env("ALERT_PHONE"), apikey: env("CALLMEBOT_KEY"), text: `New PEACHE order ${o.ref}, ${total}. Open admin to view.` });
    jobs.push(fetch("https://api.callmebot.com/whatsapp.php?" + q));
  }
  const results = await Promise.allSettled(jobs);
  results.forEach((r) => console.log(r.status === "fulfilled" ? r.value.status : String(r.reason)));
  return new Response("ok");
});
