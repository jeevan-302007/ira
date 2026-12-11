# SECURITY RULES

1. **Auth:** Sessions only in `HttpOnly`, `Secure`, `SameSite=Lax` cookies; never `localStorage`. Verify the session on the server in every Server Action, route handler, and middleware. Check resource ownership and role even when the UI hides the option.
2. **Authorization:** Deny by default. Admin routes require an admin role checked on the server.
3. **Brute force:** Rate-limit login, signup, OTP, and reset by IP and identifier; use generic error messages; allowlist OAuth redirects.
4. **Pricing:** Compute amounts, tax, currency, and discounts on the server from the database. Ignore client-sent prices.
5. **Payments:** Verify Razorpay payment signatures and webhook signatures on the raw body with HMAC-SHA256 and timing-safe comparison. Reject bad signatures with 400/401. Never unlock anything from a frontend callback or query string.
6. **Idempotency:** Store every gateway `event_id`/`payment_id` in `payment_events` with a `UNIQUE` constraint; duplicates return 200 and do nothing. Enforce order state transitions inside DB transactions.
7. **Card data:** Never accept, log, or store PAN, CVV, or PINs. Use Razorpay Checkout only.
8. **Secrets:** Keep `.env*` out of git; no private key in `NEXT_PUBLIC_*`; keep service keys server-only.
9. **Input:** Validate every input on the server with `zod`; avoid `dangerouslySetInnerHTML`, `eval`, `new Function`, and raw SQL strings.
10. **Headers:** `HSTS`, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'`, `Referrer-Policy`, a tight CSP; never `Access-Control-Allow-Origin: *` with credentials.
11. **Logging:** Scrub tokens, passwords, cookies, PII, and payment payloads from logs; return generic errors with request IDs.
12. **India compliance (DPDP Act):** Collect minimal data; link the Privacy Policy and Terms at signup and checkout; support data access, correction, and deletion; show a grievance officer / support email in the footer; show itemised pricing, GST, refund, and cancellation terms before checkout.

## Pre-completion Checklist
Before finishing any task, check:
- Auth and ownership on every route
- `zod` validation on every input
- Server-side prices
- Verified and idempotent webhooks
- No secrets in client code or logs
