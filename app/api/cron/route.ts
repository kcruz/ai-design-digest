export const runtime = "edge";

import { NextRequest, NextResponse } from "next/server";

// GET /api/cron — called by Vercel/Cloudflare cron every hour
// Checks each user's schedule and triggers digests when due
export async function GET(request: NextRequest) {
  // Verify the request is from our cron scheduler
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const now = new Date();
    const currentHour = now.getUTCHours();
    const currentDay = now.toLocaleDateString("en-US", { weekday: "short" }); // e.g. "Mon"

    // TODO: Query Supabase for all users whose scheduled delivery time matches now
    // Example query:
    // const { data: usersToNotify } = await supabase
    //   .from("settings")
    //   .select("*")
    //   .eq("delivery_hour", currentHour)
    //   .or(`frequency.eq.daily,and(frequency.eq.weekly,weekday.eq.${currentDay})`);

    // For each matching user, trigger their digest fetch and store results
    // usersToNotify?.forEach(async (user) => {
    //   await triggerDigestForUser(user);
    // });

    console.log(`Cron ran at UTC ${currentHour}:00 on ${currentDay}`);

    return NextResponse.json({
      ok: true,
      message: `Cron executed at UTC ${currentHour}:00`,
    });
  } catch (error) {
    console.error("Cron error:", error);
    return NextResponse.json({ error: "Cron failed" }, { status: 500 });
  }
}
