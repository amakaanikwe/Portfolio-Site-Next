import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactFields = {
  name: string;
  email: string;
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function validateContactFields(value: unknown): ContactFields | null {
  if (!isRecord(value)) {
    return null;
  }

  const { name, email, message } = value;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return null;
  }

  const fields = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  };

  if (
    fields.name.length === 0 ||
    fields.name.length > MAX_NAME_LENGTH ||
    fields.email.length === 0 ||
    fields.email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(fields.email) ||
    fields.message.length === 0 ||
    fields.message.length > MAX_MESSAGE_LENGTH
  ) {
    return null;
  }

  return fields;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Please submit a valid form." }, { status: 400 });
  }

  const fields = validateContactFields(body);
  if (!fields) {
    return Response.json(
      {
        message:
          "Please provide a name, a valid email address, and a message within the allowed length.",
      },
      { status: 400 },
    );
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_PASS;
  if (!user || !pass) {
    return Response.json(
      {
        message:
          "The contact form is temporarily unavailable. Please email directly.",
      },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: user,
      to: user,
      replyTo: { name: fields.name, address: fields.email },
      subject: "New message from portfolio contact form",
      text: `${fields.name} (${fields.email}) wrote:\n\n${fields.message}`,
    });
  } catch (error) {
    console.error(
      "Contact message delivery failed",
      error instanceof Error ? error.name : "Unknown transport error",
    );
    return Response.json(
      { message: "Your message could not be delivered. Please try again later." },
      { status: 502 },
    );
  }

  return Response.json({
    message: "Thanks for reaching out. Your message has been sent.",
  });
}
