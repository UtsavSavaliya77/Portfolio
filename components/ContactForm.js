"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  CircleNotch,
  PaperPlaneTilt,
  WarningCircle,
} from "@phosphor-icons/react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import StarBorder from "@/components/reactbits/StarBorder";
import AnimatedButton from "@/components/ui/AnimatedButton";

const INITIAL_VALUES = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (trimmedSubject.length < 3) {
    errors.subject = "Please enter a brief subject (at least 3 characters).";
  }

  if (trimmedMessage.length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setServerMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setStatus("error");
        setServerMessage(
          data.message || "Unable to send your message right now. Please try again."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message || "Thank you! Your message has been received."
      );
      setReferenceId(data.referenceId || "");
      setValues(INITIAL_VALUES);
      setFieldErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while sending your message. Please try again or email directly."
      );
    }
  };

  return (
    <SpotlightCard aria-live="polite" className="p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success-state"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="flex flex-col items-start gap-4 py-6"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/45 bg-accent/14 text-accent-text">
              <CheckCircle size={26} weight="duotone" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-text">
                Message sent successfully
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {serverMessage}
              </p>
              {referenceId && (
                <p className="mt-3 inline-flex items-center rounded-full border border-border-subtle bg-bg-secondary px-3 py-1 font-mono text-xs text-accent-text">
                  Reference: {referenceId}
                </p>
              )}
            </div>
            <StarBorder
              as="button"
              type="button"
              onClick={() => {
                setStatus("idle");
                setServerMessage("");
                setReferenceId("");
              }}
              radius={999}
              stars={1}
              duration={4}
              glow={0.55}
              hover="lap"
              clickPulse
              backgroundColor="var(--bg-secondary)"
              borderColor="color-mix(in srgb, var(--accent) 45%, transparent)"
              className="mt-2 px-5 py-2.5 text-xs font-semibold transition-colors hover:!text-accent-text"
            >
              Send another message
            </StarBorder>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >
            {/* Honeypot field for automated bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text/90"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "error-name" : undefined}
                  className={`w-full rounded-xl border bg-bg-secondary px-4 py-3 text-sm text-text placeholder-muted/65 transition-all focus:outline-none focus:ring-2 ${
                    fieldErrors.name
                      ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/20"
                      : "border-border-subtle focus:border-accent focus:ring-accent/25"
                  }`}
                />
                {fieldErrors.name && (
                  <p id="error-name" className="mt-1.5 text-xs text-red-500">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text/90"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "error-email" : undefined}
                  className={`w-full rounded-xl border bg-bg-secondary px-4 py-3 text-sm text-text placeholder-muted/65 transition-all focus:outline-none focus:ring-2 ${
                    fieldErrors.email
                      ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/20"
                      : "border-border-subtle focus:border-accent focus:ring-accent/25"
                  }`}
                />
                {fieldErrors.email && (
                  <p id="error-email" className="mt-1.5 text-xs text-red-500">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text/90"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="Full Stack Developer role, project inquiry..."
                value={values.subject}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? "error-subject" : undefined}
                className={`w-full rounded-xl border bg-bg-secondary px-4 py-3 text-sm text-text placeholder-muted/65 transition-all focus:outline-none focus:ring-2 ${
                  fieldErrors.subject
                    ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/20"
                    : "border-border-subtle focus:border-accent focus:ring-accent/25"
                }`}
              />
              {fieldErrors.subject && (
                <p id="error-subject" className="mt-1.5 text-xs text-red-500">
                  {fieldErrors.subject}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text/90"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder="Tell me about the role, project scope, or how we can work together..."
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "error-message" : undefined}
                className={`w-full resize-y rounded-xl border bg-bg-secondary px-4 py-3 text-sm text-text placeholder-muted/65 transition-all focus:outline-none focus:ring-2 ${
                  fieldErrors.message
                    ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/20"
                    : "border-border-subtle focus:border-accent focus:ring-accent/25"
                }`}
              />
              {fieldErrors.message && (
                <p id="error-message" className="mt-1.5 text-xs text-red-500">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {/* Error Banner */}
            {status === "error" && serverMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs text-red-500"
              >
                <WarningCircle size={18} weight="duotone" className="shrink-0" />
                <span>{serverMessage}</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-1">
              <AnimatedButton
                type="submit"
                disabled={status === "submitting"}
                variant="primary"
                className="w-full sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <CircleNotch size={18} weight="bold" className="animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <PaperPlaneTilt size={18} weight="bold" />
                    <span>Send Message</span>
                  </>
                )}
              </AnimatedButton>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </SpotlightCard>
  );
}
