
import { NextResponse } from "next/server";

function getDemoResponse(question: string): string {
  const text = question.toLowerCase();

  if (text.includes("iphone") || text.includes("compatible")) {
    return (
      "Many newer iPhone models support eSIM, but compatibility " +
      "depends on the exact model and region. In the full version, " +
      "I'll check our knowledge base and cite a device guide."
    );
  }

  if (text.includes("activate") || text.includes("install")) {
    return (
      "eSIM activation typically involves installing a mobile " +
      "plan using a QR code or your provider's app. The exact " +
      "steps depend on your device and carrier."
    );
  }

  if (text.includes("roaming") || text.includes("travel")) {
    return (
      "A travel eSIM can provide mobile data abroad without " +
      "replacing your physical SIM. Coverage, pricing and " +
      "activation rules vary by provider."
    );
  }

  return (
    "I'm currently running in demo mode. In the next stages, " +
    "I'll search a real eSIM knowledge base and generate an " +
    "answer with source citations."
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { error: "Request body must be an object." },
      { status: 400 }
    );
  }

  const { message } = body as Record<string, unknown>;

  if (typeof message !== "string" || !message.trim()) {
    return NextResponse.json(
      { error: "A non-empty message is required." },
      { status: 400 }
    );
  }

  if (message.length > 2000) {
    return NextResponse.json(
      { error: "Message must be 2000 characters or fewer." },
      { status: 400 }
    );
  }

  const reply = getDemoResponse(message.trim());

  return NextResponse.json({
    reply,
    mode: "demo",
  });
}
