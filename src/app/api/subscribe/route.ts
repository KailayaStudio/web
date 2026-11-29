/* ========================================================================================== *
 *                                                                                            *
 *   NO EMAIL PROVIDER IS CONNECTED.                                                          *
 *                                                                                            *
 *   This endpoint VALIDATES a newsletter sign-up and then DISCARDS it.                       *
 *   Nothing is stored, forwarded or emailed. Every address submitted through the site        *
 *   today is lost — do not treat the form as live until a provider is wired in below.        *
 *                                                                                            *
 *   To connect one (Klaviyo, Mailchimp, Resend Audiences, Shopify Customers, …):             *
 *     1. Put the API key and list / audience id in environment variables (never in git).     *
 *     2. Replace the block marked  ▼ CONNECT A PROVIDER HERE ▼  with the provider call,      *
 *        using `email` (already trimmed, lower-cased and shape-checked).                     *
 *     3. Return the 502 response there if the provider refuses or cannot be reached, so      *
 *        the form tells the visitor to try again instead of thanking them.                   *
 *     4. Add rate limiting (per IP) before launch — there is none here.                      *
 *     5. Set MAILING_LIST_CONNECTED to true in src/lib/site.ts: until then the form tells    *
 *        the visitor, honestly, that their address could not be saved yet.                  *
 *                                                                                            *
 *   The form that posts here: src/components/newsletter/newsletter-form.tsx                  *
 *                                                                                            *
 * ========================================================================================== */

interface SubscribeBody {
  email?: unknown;
  /** Honeypot. The form keeps this field off-screen; a person never fills it in. */
  website?: unknown;
}

const MAX_BODY_BYTES = 2048;
/** RFC 5321 caps an address at 254 characters. */
const MAX_EMAIL_LENGTH = 254;
/** One "@", no spaces, a dot in the domain, a top-level domain of two or more characters. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;

function refuse(message: string, status = 400) {
  return Response.json({ ok: false, message }, { status });
}

export async function POST(request: Request) {
  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return refuse("We could not read that request. Please try again.");
  }
  if (raw.length > MAX_BODY_BYTES) {
    return refuse("That request is too large. Enter only your email address and try again.", 413);
  }

  let body: SubscribeBody;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as SubscribeBody;
  } catch {
    return refuse("We could not read that request. Please try again.");
  }

  // A filled honeypot means a script, not a person.
  if (typeof body.website === "string" ? body.website.trim() !== "" : body.website != null) {
    return refuse("This sign-up could not be accepted. Reload the page, enter only your email address and try again.");
  }

  if (typeof body.email !== "string") {
    return refuse("Enter your email address and try again.");
  }
  const email = body.email.trim().toLowerCase();
  if (email === "") {
    return refuse("Enter your email address and try again.");
  }
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return refuse("That address looks incomplete. Enter it in full, like name@example.com, and try again.");
  }

  // ▼ CONNECT A PROVIDER HERE ▼ ------------------------------------------------------------
  // Until then the address goes no further than this line. It is deliberately not written to
  // the log either: a log is not a mailing list, and it is not a place for personal data.
  console.info("[subscribe] sign-up validated and DISCARDED — no email provider is connected (see route.ts).");
  // ▲ CONNECT A PROVIDER HERE ▲ ------------------------------------------------------------

  return Response.json({ ok: true });
}
