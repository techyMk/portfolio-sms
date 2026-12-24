"use client";

import { useActionState } from "react";
import { Send } from "lucide-react";
import { sendMessage, type ContactState } from "./actions";

const field =
  "mt-2 w-full rounded-2xl border border-[#6b6b6b] bg-background px-4 py-3 text-foreground aria-[invalid=true]:border-[#ff8a80]";

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, {
    status: "idle",
  });

  if (state.status === "sent") {
    return (
      <div role="status" className="panel p-8">
        <h2 className="text-2xl font-semibold">Message sent</h2>
        <p className="mt-3 text-muted">Thank you for getting in touch.</p>
      </div>
    );
  }

  const invalid = (key: "name" | "email" | "message") => ({
    "aria-invalid": Boolean(state.errors?.[key]),
    "aria-describedby": state.errors?.[key] ? `${key}-error` : undefined,
    defaultValue: state.values?.[key],
  });
  const error = (key: "name" | "email" | "message") =>
    state.errors?.[key] && (
      <p id={`${key}-error`} className="mt-2 text-sm text-[#ffa8a0]">
        {state.errors[key]}
      </p>
    );

  return (
    <form action={action} className="panel space-y-5 p-6 md:p-8">
      <h2 className="text-2xl font-semibold">Send a message</h2>
      <div>
        <label htmlFor="name" className="font-semibold">Name</label>
        <input id="name" name="name" autoComplete="name" required maxLength={100} className={field} {...invalid("name")} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="email" className="font-semibold">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={field} {...invalid("email")} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="message" className="font-semibold">Message</label>
        <textarea id="message" name="message" rows={6} required minLength={10} maxLength={5000} className={field} {...invalid("message")} />
        {error("message")}
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p role="alert" className="text-[#ffa8a0] empty:hidden">{state.message}</p>
      <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
        {pending ? "Sending…" : "Send message"}
        <Send className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
