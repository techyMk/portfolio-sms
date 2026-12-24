"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { site } from "@/lib/data";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: { name?: string; email?: string; message?: string };
  /** Echoed back so a failed submit never loses what was typed. */
  values?: { name: string; email: string; message: string };
};

// Best effort: serverless instances do not share memory, so this slows down
// repeat senders rather than strictly capping them.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (times.every((t) => now - t > WINDOW_MS)) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((t) => now - t <= WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const text = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
};

export async function sendMessage(_prev: ContactState, data: FormData): Promise<ContactState> {
  const values = {
    // One line only: the name goes into the subject header
    name: text(data, "name").replace(/\s+/g, " "),
    email: text(data, "email"),
    message: text(data, "message"),
  };

  const errors: ContactState["errors"] = {};
  if (!values.name || values.name.length > 100) errors.name = "Enter your name (up to 100 characters).";
  if (values.email.length > 200 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(values.email))
    errors.email = "Enter a valid email address, such as name@example.com.";
  if (values.message.length < 10 || values.message.length > 5000)
    errors.message = "Write a message of 10 to 5,000 characters.";
  if (Object.keys(errors).length) {
    return { status: "error", message: "Check the highlighted fields.", errors, values };
  }

  // Hidden field that people never see; bots fill it in. Pretend it worked.
  if (text(data, "website")) return { status: "sent" };

  const fallback = `Please email ${site.email} directly.`;
  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error("Contact form: GMAIL_USER and GMAIL_APP_PASSWORD are not set.");
    return { status: "error", message: `Your message was not sent. ${fallback}`, values };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return {
      status: "error",
      message: `Too many messages in a short time. Try again in 10 minutes, or email ${site.email}.`,
      values,
    };
  }

  try {
    await nodemailer
      .createTransport({
        service: "gmail",
        auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000,
      })
      .sendMail({
        from: { name: `${site.name} website`, address: GMAIL_USER },
        to: CONTACT_TO || site.email,
        replyTo: { name: values.name, address: values.email },
        subject: `Website message from ${values.name}`,
        text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
      });
  } catch (error) {
    console.error("Contact form: sending failed.", error);
    return { status: "error", message: `Your message was not sent. ${fallback}`, values };
  }
  return { status: "sent" };
}
