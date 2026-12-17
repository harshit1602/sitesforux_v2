"use client";

import { useState } from "react";
import { MagicWandIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

/** FormBold endpoint that collects newsletter sign-ups. */
const NEWSLETTER_FORM_ACTION = "https://formbold.com/s/3wMAk";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter email form, shared by the navbar's newsletter popup (light card)
 * and the footer (dark background).
 */
export default function NewsletterForm({
  variant,
  location,
}: {
  variant: "light" | "dark";
  /** Where the form is shown — sent with the analytics event. */
  location: string;
}) {
  const [email, setEmail] = useState("");
  const isValid = EMAIL_PATTERN.test(email);
  const isDark = variant === "dark";

  return (
    <form
      action={NEWSLETTER_FORM_ACTION}
      method="POST"
      onSubmit={() => trackEvent("newsletter_submit", { location })}
      className={cn(
        "flex gap-2 w-full",
        isDark ? "flex-col sm:flex-row" : "flex-col items-center justify-center"
      )}
    >
      <input
        className={cn(
          "font-geist text-sm p-2 rounded-md w-full focus:outline-none",
          isDark
            ? "sm:flex-1 bg-white/5 border border-white/15 text-white placeholder:text-white/40 px-3 focus:ring-1 focus:ring-main focus:border-main"
            : "border border-grayborder text-graytext focus:ring-1 focus:ring-main"
        )}
        type="email"
        placeholder="yourname@email.com"
        name="email"
        aria-label="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button
        className={cn(
          "flex gap-2 items-center justify-center rounded-md font-geist text-sm px-4 py-2 transition-all",
          isDark ? "w-full sm:w-auto shrink-0" : "w-full",
          isValid
            ? "bg-main text-white hover:bg-main/80 cursor-pointer"
            : isDark
              ? "bg-white/10 text-white/40 cursor-not-allowed"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
        )}
        type="submit"
        disabled={!isValid}
      >
        <MagicWandIcon className={isValid ? "visible" : "hidden"} size={16} weight="fill" color="#fff" />
        Subscribe
      </button>
    </form>
  );
}
