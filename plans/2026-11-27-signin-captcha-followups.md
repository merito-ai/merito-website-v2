# Sign-in CAPTCHA (Turnstile) follow-ups

Commit 6bcf359 on feat/signin-captcha. Not done:

- Browser smoke test with a key set: not run. Verify on a Preview deploy (rollout step c), or locally with Cloudflare's dummy test site key.
- ClaimForm without a key still shows "sent" even when signInWithOtp errors (kept as-is to keep behaviour identical). With a key set it shows an error. Consider showing the error in both cases.
- If a script-src / frame-src CSP is added later, allow https://challenges.cloudflare.com.
- No component test (vitest is node-only); only the otpOptions helper is tested.
