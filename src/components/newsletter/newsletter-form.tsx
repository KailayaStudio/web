"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { cx } from "@/lib/format";
import { MAILING_LIST_CONNECTED } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

export interface NewsletterFormProps {
  /** `dark` when the form sits on forest (the footer); `light` on paper. */
  tone?: "light" | "dark";
  className?: string;
}

/** Deliberately loose: the server has the final word, this only catches obvious slips. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * What the form says once /api/subscribe accepts an address. While no mailing service is
 * connected the endpoint validates the address and then discards it, so the form must not
 * claim the visitor is on a list (`MAILING_LIST_CONNECTED`, src/lib/site.ts).
 */
const SUCCESS_MESSAGE = MAILING_LIST_CONNECTED
  ? "Thank you. You are on the list."
  : "Thank you. Our mailing list opens with the shop — we can’t save addresses just yet, so please check back soon.";
const INVALID_MESSAGE = "That address looks incomplete. Enter it in full, like name@example.com, and try again.";
const OFFLINE_MESSAGE = "We could not reach the list just now. Check your connection and try again in a moment.";
const FAILED_MESSAGE = "Something went wrong on our side. Please try again in a moment.";

/**
 * The email sign-up: one ruled field and a button, on one line from `sm` up.
 * Posts `{ email }` (plus the honeypot value) as JSON to /api/subscribe and reports the outcome
 * in a live region.
 */
export function NewsletterForm({ tone = "light", className }: NewsletterFormProps) {
  const id = useId();
  const emailId = `${id}-email`;
  const trapId = `${id}-website`;
  const statusId = `${id}-status`;
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const dark = tone === "dark";

  // The form is replaced by the thank-you line; keep keyboard focus where the form was.
  useEffect(() => {
    if (status === "success") statusRef.current?.focus({ preventScroll: true });
  }, [status]);

  const fail = (text: string) => {
    setStatus("error");
    setMessage(text);
    inputRef.current?.focus();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    // The honeypot: people never see or reach this field, so only a script fills it in.
    // ("website" rather than "company": browsers do not autofill it from a saved address.)
    const website = String(data.get("website") ?? "");

    if (!EMAIL_PATTERN.test(email)) {
      fail(INVALID_MESSAGE);
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

      if (response.ok && result?.ok) {
        setStatus("success");
        setMessage(SUCCESS_MESSAGE);
      } else {
        fail(typeof result?.message === "string" && result.message ? result.message : FAILED_MESSAGE);
      }
    } catch {
      fail(OFFLINE_MESSAGE);
    }
  };

  return (
    <div className={className}>
      {status === "success" ? null : (
        <form
          onSubmit={onSubmit}
          noValidate
          className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:gap-6"
        >
          <div className="min-w-0 flex-1">
            <label htmlFor={emailId} className="sr-only">
              Email address
            </label>
            <input
              ref={inputRef}
              id={emailId}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="off"
              spellCheck={false}
              required
              placeholder="Email address"
              aria-invalid={status === "error" ? true : undefined}
              aria-describedby={statusId}
              onChange={() => {
                if (status === "error") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
              className={cx("field", dark && "border-b-bone/40 placeholder:text-bone/55 focus:border-b-gold-300")}
            />
          </div>

          {/* Honeypot — off-screen, out of the tab order and hidden from assistive technology. */}
          <div aria-hidden="true" className="absolute top-0 -left-[200vw] size-px overflow-hidden">
            <label htmlFor={trapId}>Website</label>
            <input id={trapId} name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button
            type="submit"
            aria-disabled={status === "sending" ? true : undefined}
            className={cx("btn shrink-0", dark ? "btn-outline-light" : "btn-primary")}
          >
            {status === "sending" ? "Sending" : "Subscribe"}
          </button>
        </form>
      )}

      <p
        ref={statusRef}
        id={statusId}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        tabIndex={-1}
        className={cx(
          "outline-hidden",
          status === "success" && cx("max-w-[52ch] text-[0.9375rem] leading-relaxed", dark ? "text-bone" : "text-ink"),
          status === "error" && cx("body-sm mt-4 max-w-[52ch]", dark ? "text-gold-200" : "text-ink"),
          status !== "success" && status !== "error" && "sr-only",
        )}
      >
        {status === "sending" ? "Sending your address." : message}
      </p>
    </div>
  );
}
