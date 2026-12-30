"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { z } from "zod";
import { ApiFetchError, submitContactMessage } from "@/lib/api";
import type { ContactSubmissionResponse } from "@/types/portfolio";

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(100),
  email: z.string().trim().email("Please provide a valid email address.").max(180),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters.").max(160),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(3000),
});

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [savedRecord, setSavedRecord] =
    useState<ContactSubmissionResponse | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setServerError(null);
    setSavedRecord(null);

    const parsed = contactFormSchema.safeParse({
      name,
      email,
      subject,
      message,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContactMessage(parsed.data);
      setSavedRecord(result);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      if (err instanceof ApiFetchError) {
        if (err.errors && err.errors.length > 0) {
          const nextErrors: FieldErrors = {};
          for (const item of err.errors) {
            const key = item.field as keyof FieldErrors;
            if (!nextErrors[key]) {
              nextErrors[key] = item.message;
            }
          }
          setFieldErrors(nextErrors);
        }
        setServerError(err.message);
      } else {
        setServerError(
          "Could not reach the backend API. Please confirm the Express server is running and try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 border border-ink/25 bg-paper p-6 sm:p-8"
    >
      <div className="border-b border-stone pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
          DIRECT DISPATCH // POSTGRESQL PERSISTENCE
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-ink">
          Send a Message
        </h2>
      </div>

      {savedRecord && (
        <div
          role="status"
          className="flex items-start gap-3 border border-moss bg-moss/10 p-4 text-sm text-ink"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-moss"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-semibold text-moss">
              Message saved to PostgreSQL successfully.
            </p>
            <p className="text-ink-muted">
              Thank you, {savedRecord.name}. Your inquiry has been recorded on
              the backend.
            </p>
            <p className="font-mono text-xs text-ink-muted">
              Ref ID: {savedRecord.id} ·{" "}
              {new Date(savedRecord.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-oxide bg-oxide/10 p-4 text-sm text-ink"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-oxide-ink"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-oxide-ink">Submission Failed</p>
            <p className="mt-0.5 text-ink">{serverError}</p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-ink"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            placeholder="e.g., Nadia Islam"
            className="w-full border border-stone bg-paper-alt px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65"
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="mt-1 font-mono text-xs text-oxide-ink">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-ink"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            placeholder="you@example.com"
            className="w-full border border-stone bg-paper-alt px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65"
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="mt-1 font-mono text-xs text-oxide-ink">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-ink"
        >
          Subject *
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
          placeholder="Project inquiry, internship, or collaboration"
          className="w-full border border-stone bg-paper-alt px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65"
        />
        {fieldErrors.subject && (
          <p id="contact-subject-error" className="mt-1 font-mono text-xs text-oxide-ink">
            {fieldErrors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-ink"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
          placeholder="Share context about your project, team, or question..."
          className="w-full border border-stone bg-paper-alt px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65"
        />
        {fieldErrors.message && (
          <p id="contact-message-error" className="mt-1 font-mono text-xs text-oxide-ink">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 border-t border-stone pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] text-ink-muted">
          Validated by Zod · Rate-limited via Express · Stored in PostgreSQL
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 border border-moss bg-moss px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:bg-moss-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
