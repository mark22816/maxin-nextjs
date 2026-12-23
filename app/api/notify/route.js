import { NextResponse } from "next/server";

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

async function sendEmail({ formName, fullName, email, mobile }) {
  const safeName = escapeHtml(fullName);
  const safeForm = escapeHtml(formName);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.NOTIFY_FROM_EMAIL,
      to: process.env.NOTIFY_ADMIN_EMAIL,
      subject: `New Prospective ${safeForm}  Client: ${safeName}`,
      html: `<p>A new ${safeForm} form was submitted by:.</p>
             <p><b>Name:</b> ${safeName}<br/>
             <b>Email:</b> ${escapeHtml(email)}<br/>
             <b>Mobile:</b> ${escapeHtml(mobile)}</p>`,
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${await res.text()}`);
  }
}

async function sendSms({ formName, fullName, email, mobile }) {
  const params = {
    apikey: process.env.SEMAPHORE_API_KEY,
    number: process.env.NOTIFY_ADMIN_MOBILE,
    message: `New Prospective ${formName}  client: ${fullName} - ${mobile} - ${email}`,
  };

  // Only send a custom sender name if it is set (it must be approved by Semaphore).
  if (process.env.SEMAPHORE_SENDER_NAME) {
    params.sendername = process.env.SEMAPHORE_SENDER_NAME;
  }

  const res = await fetch("https://api.semaphore.co/api/v4/messages", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params),
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Semaphore ${res.status}: ${text}`);
  }
  console.log("Semaphore response:", text);
}

export async function POST(req) {
  try {
    const body = await req.json();

    if (!body.fullName || !body.email || !body.mobile) {
      return NextResponse.json({ success: false }, { status: 400 });
    }

    const data = {
      formName: String(body.formName || "Insurance").slice(0, 50),
      fullName: String(body.fullName).slice(0, 100),
      email: String(body.email).slice(0, 100),
      mobile: String(body.mobile).slice(0, 30),
    };

    const results = await Promise.allSettled([sendEmail(data), sendSms(data)]);

    results.forEach((r, i) => {
      if (r.status === "rejected") {
        console.error(i === 0 ? "Email failed:" : "SMS failed:", r.reason.message);
      }
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}