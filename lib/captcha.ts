// Cloudflare Turnstile site key. Empty = CAPTCHA off: no widget, no token sent.
// Must stay a literal process.env.NEXT_PUBLIC_* read so Next inlines it.
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";

/** Options for supabase.auth.signInWithOtp; adds captchaToken only when Turnstile is configured. */
export function otpOptions(
  emailRedirectTo: string,
  captchaToken: string | null,
  siteKey: string = TURNSTILE_SITE_KEY,
): { emailRedirectTo: string; captchaToken?: string } {
  return siteKey && captchaToken ? { emailRedirectTo, captchaToken } : { emailRedirectTo };
}
