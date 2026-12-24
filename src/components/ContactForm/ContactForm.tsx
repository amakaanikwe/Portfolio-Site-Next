"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import styles from "./ContactForm.module.css";

type ContactResponse = {
  message: string;
};

function isContactResponse(value: unknown): value is ContactResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof value.message === "string"
  );
}

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSending(true);
    setFeedback(null);

    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        setFeedback({
          type: "error",
          message: isContactResponse(result)
            ? result.message
            : "Your message could not be sent. Please try again.",
        });
        return;
      }

      if (!isContactResponse(result)) {
        throw new Error("The contact endpoint returned an unexpected response.");
      }

      setFeedback({ type: "success", message: result.message });
      form.reset();
    } catch (error) {
      console.error("Contact form submission failed", error);
      setFeedback({
        type: "error",
        message: "Your message could not be sent. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={5000}
          required
        />
      </div>
      <div className={styles.footer}>
        <button
          className="button button--primary"
          type="submit"
          disabled={isSending}
        >
          {isSending ? "Sending..." : "Send message"}
        </button>
        {feedback && (
          <p
            className={`${styles.feedback} ${
              feedback.type === "success"
                ? styles.feedbackSuccess
                : styles.feedbackError
            }`}
            role={feedback.type === "error" ? "alert" : "status"}
            aria-live={feedback.type === "error" ? "assertive" : "polite"}
          >
            {feedback.message}
          </p>
        )}
      </div>
    </form>
  );
}
