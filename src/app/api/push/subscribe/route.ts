import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const subscription = await req.json();
    if (!subscription || (!subscription.endpoint && !subscription.demo)) {
      return NextResponse.json({ error: "Invalid push subscription" }, { status: 400 });
    }

    // In production, persist `subscription` in Supabase `push_subscriptions` for the authenticated user
    return NextResponse.json({ subscribed: true });
  } catch {
    return NextResponse.json({ error: "Failed to save push subscription" }, { status: 400 });
  }
}
