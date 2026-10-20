import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      platform: "DocumentGuide India",
      version: "0.1.0",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development",
      servicesCount: 10,
      disclaimer: "Independent citizen guidance platform. Not a government agency.",
    },
    { status: 200 }
  );
}
