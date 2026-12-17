"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { products } from "@/lib/content";
import { validateEnquiry, type EnquiryErrors } from "@/lib/enquiry";
export function EnquiryForm({ product = "" }: { product?: string }) {
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [loading, setLoading] = useState(false);
  const started = useRef(0);
  const requestId = useRef("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const checked = validateEnquiry(values);
    setErrors(checked.errors);
    setStatus(null);
    if (Object.keys(checked.errors).length) {
      form
        .querySelector<HTMLInputElement>(
          `[name="${Object.keys(checked.errors)[0]}"]`,
        )
        ?.focus();
      return;
    }
    setLoading(true);
    if (!requestId.current) requestId.current = crypto.randomUUID();
    try {
      const r = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": requestId.current,
        },
        body: JSON.stringify({
          ...checked.data,
          website: values.website,
          startedAt: started.current,
        }),
      });
      const body = await r.json();
      setStatus({
        ok: r.ok,
        message:
          body.message || "Unable to submit. Please contact us directly.",
      });
      if (r.ok) {
        form.reset();
        started.current = 0;
        requestId.current = "";
      } else if (body.errors) setErrors(body.errors);
    } catch {
      setStatus({
        ok: false,
        message:
          "The connection was interrupted. Please try again, or email our team directly.",
      });
    } finally {
      setLoading(false);
    }
  }
  return (
    <form
      onChange={() => {
        requestId.current = "";
      }}
      onSubmit={submit}
      onFocusCapture={() => {
        if (!started.current) started.current = Date.now();
      }}
      className="form-grid"
      aria-label="Request a quotation"
    >
      {(["name", "email", "phone", "company", "country"] as const).map(
        (name) => (
          <label key={name}>
            {
              {
                name: "Full name",
                email: "Business email",
                phone: "Phone number",
                company: "Company",
                country: "Country",
              }[name]
            }{" "}
            *
            <input
              name={name}
              type={
                name === "email" ? "email" : name === "phone" ? "tel" : "text"
              }
              autoComplete={
                {
                  name: "name",
                  email: "email",
                  phone: "tel",
                  company: "organization",
                  country: "country-name",
                }[name]
              }
              required
              maxLength={name === "email" ? 254 : 150}
              aria-invalid={!!errors[name]}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
            />
            {errors[name] && (
              <span id={`${name}-error`} role="alert">
                {errors[name]}
              </span>
            )}
          </label>
        ),
      )}
      <label>
        Product of interest *
        <input
          name="product"
          list="product-options"
          defaultValue={product}
          required
          maxLength={150}
          aria-invalid={!!errors.product}
          aria-describedby={errors.product ? "product-error" : undefined}
        />
        <datalist id="product-options">
          {products.map((p) => (
            <option value={p.name} key={p.slug} />
          ))}
        </datalist>
        {errors.product && (
          <span id="product-error" role="alert">
            {errors.product}
          </span>
        )}
      </label>
      <label className="full">
        How can we help? *
        <textarea
          name="message"
          placeholder="Tell us about the product, quantity, packaging and destination you have in mind."
          required
          minLength={10}
          maxLength={4000}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <span id="message-error" role="alert">
            {errors.message}
          </span>
        )}
      </label>
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this blank
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="form-note full">
        By submitting, you ask our team to contact you about this enquiry. Read
        our <Link href="/privacy">privacy & enquiry information</Link>. Fields
        marked * are required.
      </p>
      {status && (
        <div
          className={`full form-status ${status.ok ? "success" : ""}`}
          role="status"
          aria-live="polite"
        >
          {status.message}
        </div>
      )}
      <div className="full">
        <button className="button" type="submit" disabled={loading}>
          {loading ? (
            <>
              <LoaderCircle size={17} />
              Sending enquiry…
            </>
          ) : (
            <>
              Send enquiry <ArrowUpRight size={17} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
