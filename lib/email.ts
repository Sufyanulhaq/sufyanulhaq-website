import { Resend } from "resend";
import { site } from "./site";
import { getSiteSettings } from "./content";

type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  message: string;
};

export async function sendContactEmail(payload: ContactPayload) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const settings = await getSiteSettings();
  const resend = new Resend(apiKey);

  // The Resend SDK reports API failures in a returned `error` field rather
  // than throwing. Ignoring it meant the form could show "Thanks for
  // reaching out" when no email was ever delivered — lost enquiries with
  // no trace. Surface the failure so the API route returns an error and
  // the visitor is told to email directly instead.
  const { error } = await resend.emails.send({
    from: `${site.name} Website <hello@sufyanulhaq.com>`,
    to: settings.email,
    replyTo: payload.email,
    subject: `New contact form message from ${payload.name}`,
    text: [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.company ? `Company: ${payload.company}` : null,
      "",
      payload.message,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (error) {
    console.error("Resend failed to send contact email:", error);
    throw new Error("Failed to send contact email");
  }
}
