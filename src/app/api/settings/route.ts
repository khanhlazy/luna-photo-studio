import { NextResponse } from "next/server";
import { getContactSettings } from "@/lib/contact-settings";
import { getSettingsMap } from "@/lib/public-data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getSettingsMap();

    return NextResponse.json(
      { success: true, data, contact: getContactSettings(data) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "Could not load settings" } },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
