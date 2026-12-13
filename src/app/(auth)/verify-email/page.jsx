"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/app/components/auth/AuthShell";
import { authClient } from "@/app/lib/auth-client";

const LENGTH = 6;
const RESEND_SECONDS = 60;

function VerifyForm() {
  const router = useRouter();
  const email = useSearchParams().get("email") || "";

  const [digits, setDigits] = useState(Array(LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);
  const inputs = useRef([]);

  // count down the resend timer once per second
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  // put several digits into the boxes, starting at box `start`
  const fillFrom = (start, text) => {
    const next = [...digits];
    text.split("").slice(0, LENGTH - start).forEach((d, k) => {
      next[start + k] = d;
    });
    setDigits(next);
    inputs.current[Math.min(start + text.length, LENGTH - 1)]?.focus();
  };

  const handleChange = (i, value) => {
    const clean = value.replace(/\D/g, "");
    setError("");
    if (clean.length > 1) return fillFrom(i, clean); // autofill on phones

    const next = [...digits];
    next[i] = clean;
    setDigits(next);
    if (clean && i < LENGTH - 1) inputs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) inputs.current[i - 1]?.focus();
    if (e.key === "ArrowLeft" && i > 0) inputs.current[i - 1]?.focus();
    if (e.key === "ArrowRight" && i < LENGTH - 1) inputs.current[i + 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (pasted) fillFrom(0, pasted);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const otp = digits.join("");
    if (otp.length !== LENGTH) {
      setError("Enter all 6 digits of the code.");
      return;
    }

    setLoading(true);
    setError("");
    const { error } = await authClient.emailOtp.verifyEmail({ email, otp });
    setLoading(false);

    if (error) {
      setError(error.message || "Invalid or expired code.");
      setDigits(Array(LENGTH).fill(""));
      inputs.current[0]?.focus();
      return;
    }
    // the user is signed in automatically; /dashboard sends each role to its page
    router.push("/dashboard");
    router.refresh();
  };

  const resend = async () => {
    setError("");
    setMessage("");
    const { error } = await authClient.emailOtp.sendVerificationOtp({
      email,
      type: "email-verification",
    });
    if (error) {
      setError(error.message || "Could not send a new code.");
      return;
    }
    setMessage("A new code has been sent to your email.");
    setDigits(Array(LENGTH).fill(""));
    setCooldown(RESEND_SECONDS);
    inputs.current[0]?.focus();
  };

  // opened without an email in the link
  if (!email) {
    return (
      <AuthShell title="Verify your email">
        <p className="text-sm text-gray-600">
          We could not find your email address. Please{" "}
          <Link href="/sign-up" className="font-semibold text-[#E8692D]">sign up</Link> or{" "}
          <Link href="/sign-in" className="font-semibold text-[#E8692D]">sign in</Link> again.
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Verify your email">
      <form onSubmit={onSubmit} className="space-y-5">
        <p className="text-sm text-gray-600">
          We sent a 6-digit code to{" "}
          <span className="font-semibold text-[#0B1F33]">{email}</span>. It expires in 5 minutes.
        </p>

        <div>
          <span className="mb-2 block text-xs font-semibold text-[#0B1F33]">Verification code</span>
          <div className="flex justify-between gap-2" onPaste={handlePaste}>
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => (inputs.current[i] = el)}
                value={d}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                inputMode="numeric"
                autoComplete={i === 0 ? "one-time-code" : "off"}
                autoFocus={i === 0}
                maxLength={LENGTH}
                aria-label={`Digit ${i + 1}`}
                className={`h-14 w-full rounded-md border text-center text-xl font-semibold text-[#0B1F33] outline-none focus:ring-2 focus:ring-[#E8692D]/30 ${
                  error ? "border-red-500" : "border-[#E8692D]/70"
                }`}
              />
            ))}
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {message && <p className="text-sm text-green-700">{message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-[#E8692D] py-3 text-sm font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Verifying..." : "Verify email"}
        </button>

        <p className="text-center text-xs text-gray-500">
          Didn&apos;t get the code? Check your spam folder or{" "}
          {cooldown > 0 ? (
            <span>resend in {cooldown}s</span>
          ) : (
            <button type="button" onClick={resend} className="font-semibold text-[#E8692D]">
              resend code
            </button>
          )}
        </p>
      </form>
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyForm />
    </Suspense>
  );
}