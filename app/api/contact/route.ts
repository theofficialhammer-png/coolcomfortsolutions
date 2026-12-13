import { NextResponse } from "next/server";

/**
 * Contact form endpoint. Receives the "Schedule Quote or Service Request"
 * form from /contact and validates it server-side.
 *
 * NOTE: This starter intentionally contains no secrets — connect your email
 * provider or form service (e.g. Formspree) here via environment variables
 * configured on your host (Vercel: Project Settings → Environment Variables).
 */
export async function POST(request: Request): Promise<NextResponse> {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  const str = (value: unknown) =>
    typeof value === "string" ? value.trim().slice(0, 4000) : "";

  const firstName = str(body.firstName);
  const lastName = str(body.lastName);
  const email = str(body.email);
  const phone = str(body.phone);
  const service = str(body.service);
  const message = str(body.message);

  if (!firstName || !lastName || !phone || !message) {
    return NextResponse.json(
      { ok: false, error: "Please fill in the required fields." },
      { status: 400 }
    );
  }

  // Wire your delivery integration here. e.g. forward to an email service or
  // a Formspree endpoint stored in an environment variable:
  //   const endpoint = process.env.FORMSPREE_ENDPOINT;
  //   if (endpoint) { await fetch(endpoint, { ... }) }
  console.log("[contact] New service request:", {
    name: `${firstName} ${lastName}`,
    email,
    phone,
    service,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
