# New order alerts

## Email
1. Sign up at resend.com with the email where you want alerts, and create an API key.
   (The test sender onboarding@resend.dev only delivers to your own Resend account email.)

## WhatsApp (optional)
2. Follow https://www.callmebot.com/blog/free-api-whatsapp-messages/ to get your key.
   It is a free third-party service meant for personal use.

## Supabase
3. Edge Functions > Deploy a new function > Via editor. Name it `new-order`,
   paste supabase/functions/new-order/index.ts, and deploy.
4. In that function's settings, turn "Verify JWT" off.
5. Edge Functions > Secrets. Add:
   - HOOK_SECRET: any long random text
   - RESEND_API_KEY and ALERT_EMAIL
   - CALLMEBOT_KEY and ALERT_PHONE (919994410224)
6. Database > Webhooks > Create. Table: orders. Event: Insert.
   Type: Supabase Edge Function, `new-order`, method POST.
   Add the HTTP header x-hook-secret with the same value as HOOK_SECRET.
7. Place a test order. If nothing arrives, check the function's Logs.
