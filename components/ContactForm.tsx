"use client";

import { useState, FormEvent } from "react";
import posthog from "posthog-js";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
      });

      if (!res.ok) throw new Error("Failed to send");

      posthog.capture("contact_form_submitted");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {/* Spam trap, hidden from people and assistive technology. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        style={{ display: "none" }}
      />
      <div className="form-field">
        <label className="mono" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label className="mono" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label className="mono" htmlFor="message">
          What are you trying to solve?
        </label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={5000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button type="submit" className="submit-btn" disabled={status === "submitting"}>
        <span>{status === "submitting" ? "Sending…" : "Send message"}</span>
        <span aria-hidden="true">→</span>
      </button>
      {status === "success" && (
        <p className="form-status" role="status">
          Message sent. Prestron will be in touch.
        </p>
      )}
      {status === "error" && (
        <p className="form-status" role="alert">
          Something went wrong. Please try again, or write to contact@prestron.com.
        </p>
      )}
    </form>
  );
}
