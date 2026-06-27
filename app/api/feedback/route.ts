import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

let redis: Redis | null = null;

try {
  redis = Redis.fromEnv();
} catch {
  redis = null;
}

export async function POST(request: NextRequest) {
  if (!redis) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Feedback backend is not configured. Please connect Upstash Redis in Vercel Dashboard.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const { context, content, url } = body;

    if (!content || typeof content !== "string" || content.trim().length < 5) {
      return NextResponse.json(
        { success: false, error: "Feedback content is too short" },
        { status: 400 }
      );
    }

    const feedback = {
      context: context || "",
      content: content.trim(),
      url: url || "",
      timestamp: new Date().toISOString(),
    };

    const id = `feedback:${Date.now()}:${Math.random().toString(36).slice(2)}`;
    await redis.set(id, JSON.stringify(feedback));

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Feedback error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save feedback" },
      { status: 500 }
    );
  }
}
