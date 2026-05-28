import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const urlPath = req.nextUrl.searchParams.get("path");
  
  if (!urlPath || !urlPath.startsWith("/uploads/")) {
    return new NextResponse("Invalid path", { status: 400 });
  }

  try {
    // Prevent directory traversal attacks
    const normalizedPath = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, '');
    const fullPath = path.join(process.cwd(), "public", normalizedPath);
    
    const buffer = await readFile(fullPath);
    
    const ext = urlPath.split('.').pop()?.toLowerCase();
    const contentType = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : ext === 'gif' ? 'image/gif' : 'image/jpeg';

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    return new NextResponse("Not Found", { status: 404 });
  }
}
