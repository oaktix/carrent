import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      channel = "whatsapp",
      to,
      title,
      message,
    }: {
      channel?: "whatsapp" | "email" | "push";
      to?: string;
      title?: string;
      message: string;
    } = body;

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    if (channel === "whatsapp") {
      const apiKey = process.env.RIMBRA_API_KEY;
      const apiUrl = process.env.RIMBRA_API_URL || "https://api.rimbra.app/v1/messages";

      if (apiKey && to) {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({ to, text: message }),
        });

        if (!res.ok) {
          return NextResponse.json(
            { error: "Rimbra WhatsApp delivery failed", status: res.status },
            { status: 502 }
          );
        }
      }

      return NextResponse.json({
        delivered: true,
        provider: "rimbra.app",
        channel: "whatsapp",
        mode: apiKey ? "live" : "demo",
        title: title ?? "Carrent WhatsApp Alert",
      });
    }

    return NextResponse.json({
      delivered: true,
      channel,
      mode: "demo",
      title: title ?? "Carrent Notification",
    });
  } catch {
    return NextResponse.json({ error: "Invalid notification payload" }, { status: 400 });
  }
}
