"use client";

import { useId, useState } from "react";

/**
 * Prepares an email in the visitor's own mail app. Nothing is sent by this
 * website: there is no backend. We never show a "message sent" confirmation.
 */
export function MailtoForm({ email }: { email: string }) {
  const id = useId();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("subject", subject.trim() || "Question about Concrete Calculator");
    if (message.trim()) params.set("body", message.trim());
    // URLSearchParams encodes spaces as "+", which some mail apps show literally.
    const query = params.toString().replace(/\+/g, "%20");
    window.location.href = `mailto:${email}?${query}`;
    setOpened(true);
  };

  const inputClass =
    "mt-1.5 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-base shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

  return (
    <form onSubmit={handleSubmit} className="card grid gap-4 p-5">
      <div>
        <label htmlFor={`${id}-subject`} className="block text-sm font-medium text-ink">
          Subject
        </label>
        <input
          id={`${id}-subject`}
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={inputClass}
          maxLength={150}
        />
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
          maxLength={1500}
        />
      </div>
      <div>
        <button type="submit" className="btn-primary">
          Open in my email app
        </button>
      </div>
      <p className="text-xs text-stone-500" role="status" aria-live="polite">
        {opened
          ? "We tried to open your email app with this message filled in. The message has not been sent — review it and press Send in your email app. If nothing opened, email us directly at the address above."
          : "This does not send anything from the website. It opens your own email app with the message filled in, and you send it from there."}
      </p>
    </form>
  );
}
