import { useEffect, useState } from "react";

const WEB3FORMS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY;
const GA_ID = import.meta.env.PUBLIC_GA_ID;

/**
 * GA4 enhanced measurement sees form_start but not our JavaScript (fetch)
 * submits, so a sent order is recorded with one custom generate_lead event.
 * Sent only when GA is configured and loaded.
 */
function trackLead(params) {
  if (GA_ID && typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", params);
  }
}

const field =
  "mt-1 block w-full rounded-2xl border-2 border-rose bg-cream px-4 py-3 text-berry placeholder:text-berry/75 focus:border-hotpink focus:outline-none focus:ring-4 focus:ring-hotpink/40";
const label = "block font-bold";
const optional = <span className="font-normal"> (optional)</span>;

/**
 * Order / contact form. Sends to Web3Forms, which emails the owner.
 * Props:
 *  - products: product names for the "what would you like" select
 *  - instagram: Instagram URL for the fallback message
 */
export default function ContactForm({ products = [], instagram }) {
  // idle | sending | success | error
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Local date (not UTC), set in the browser so it never goes stale from the build.
  const [today, setToday] = useState(undefined);
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA")), []);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real people never fill this hidden field.
    if (data.get("botcheck")) {
      setStatus("success");
      return;
    }

    if (!WEB3FORMS_KEY) {
      setErrorMsg("The order form isn't connected yet. Please DM us on Instagram instead.");
      setStatus("error");
      return;
    }

    data.append("access_key", WEB3FORMS_KEY);
    // Web3Forms only sets Reply-To from a field named "replyto" or "email".
    const contact = String(data.get("contact") || "").trim();
    if (contact.includes("@")) data.append("replyto", contact);
    data.append("subject", `New KD Delights order request from ${data.get("name")}`);
    data.append("from_name", "KD Delights website");

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || `Request failed (${res.status})`);
      // Only after Web3Forms confirms the message was sent.
      trackLead({ form: "contact", item: data.get("item") });
      form.reset();
      setStatus("success");
    } catch (err) {
      console.error(err);
      setErrorMsg("Sorry, your message didn't go through. Please try again, or DM us on Instagram.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border-2 border-rose bg-cream p-8 text-center">
        <p className="text-4xl" aria-hidden="true">&#9829;</p>
        <h2 className="mt-2 text-2xl">Thank you!</h2>
        <p className="mt-2">We got your message and will get back to you soon to confirm your order.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-secondary mt-6">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border-2 border-rose bg-cream p-6 sm:p-8">
      {/* Honeypot, hidden from people and screen readers */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {!WEB3FORMS_KEY && (
        <p className="rounded-2xl border-2 border-dashed border-berry bg-blush p-4 font-semibold">
          Online ordering is coming soon. For now, please{" "}
          {instagram ? (
            <a href={instagram} target="_blank" rel="noopener" data-ig-link="form-notice" className="link">
              DM us on Instagram
            </a>
          ) : (
            "DM us on Instagram"
          )}
          .
        </p>
      )}

      <div>
        <label htmlFor="cf-name" className={label}>Your name</label>
        <input id="cf-name" name="name" type="text" required autoComplete="name" className={field} />
      </div>

      <div>
        <label htmlFor="cf-contact" className={label}>Email or phone</label>
        <input
          id="cf-contact"
          name="contact"
          type="text"
          required
          placeholder="So we can reply to you"
          className={field}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-item" className={label}>What would you like?{optional}</label>
          <select id="cf-item" name="item" className={field} defaultValue="">
            <option value="" disabled>Choose one</option>
            {products.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
            <option value="Mix / not sure">Mix / not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="cf-date" className={label}>Date needed{optional}</label>
          <input id="cf-date" name="date_needed" type="date" min={today} className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className={label}>Message</label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          placeholder="How many, which flavors, event details..."
          className={field}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-2xl border-2 border-berry bg-blush p-4 font-semibold">
          {errorMsg}{" "}
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener" data-ig-link="form-error" className="link">
              Open Instagram
            </a>
          )}
        </p>
      )}

      <button type="submit" disabled={status === "sending" || !WEB3FORMS_KEY} className="btn-primary w-full disabled:opacity-70 sm:w-auto">
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
