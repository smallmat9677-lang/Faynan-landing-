"use server";

import { site } from "@/content/site";

const FIELDS = ["name", "company", "email", "website", "message"] as const;
type Field = (typeof FIELDS)[number];

export type ContactState = {
  status: "idle" | "success" | "failure" | "invalid";
  values: Partial<Record<Field, string>>;
  invalid: Field[];
};

/** Emails a contact request to site.email through Resend. Needs RESEND_API_KEY and CONTACT_FROM. */
export async function requestCall(_previous: ContactState, form: FormData): Promise<ContactState> {
  const values = Object.fromEntries(
    FIELDS.map((field) => [
      field,
      String(form.get(field) ?? "")
        .trim()
        .slice(0, field === "message" ? 5000 : 200),
    ]),
  ) as Record<Field, string>;

  // People never see this field; automated senders fill it in.
  if (form.get("fax")) return { status: "success", values: {}, invalid: [] };

  const invalid = (["name", "company", "email", "message"] as const).filter((field) =>
    field === "email" ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) : !values[field],
  );
  if (invalid.length > 0) return { status: "invalid", values, invalid };

  const { RESEND_API_KEY, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) {
    console.error("Contact form: set RESEND_API_KEY and CONTACT_FROM. The request was not delivered.");
    return { status: "failure", values, invalid: [] };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [site.email],
        reply_to: values.email,
        subject: `Call request: ${values.name}, ${values.company}`.replace(/[\r\n]+/g, " "),
        text: [
          `Name: ${values.name}`,
          `Company: ${values.company}`,
          `Email: ${values.email}`,
          `Website: ${values.website || "-"}`,
          "",
          values.message,
          "",
          `Sent from ${site.url}`,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}`);
    return { status: "success", values: {}, invalid: [] };
  } catch (error) {
    console.error("Contact form: the request was not delivered.", error);
    return { status: "failure", values, invalid: [] };
  }
}
