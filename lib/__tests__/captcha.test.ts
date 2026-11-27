import { describe, it, expect } from "vitest";
import { otpOptions } from "../captcha";

describe("otpOptions", () => {
  it("omits captchaToken when no site key is configured", () => {
    expect(otpOptions("https://x/cb", "tok", "")).toEqual({ emailRedirectTo: "https://x/cb" });
    expect(otpOptions("https://x/cb", null, "")).toEqual({ emailRedirectTo: "https://x/cb" });
  });

  it("includes captchaToken when a site key is configured", () => {
    expect(otpOptions("https://x/cb", "tok", "site-key")).toEqual({
      emailRedirectTo: "https://x/cb",
      captchaToken: "tok",
    });
  });
});
