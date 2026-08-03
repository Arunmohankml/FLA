import { readFile } from "fs/promises";
import path from "path";
import { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CERT_FILE = "937612731263tgvh1d2we1.pdf";

export async function GET(req: NextRequest) {
  try {
    const pdf = await readFile(path.join(process.cwd(), "public", CERT_FILE));
    const download = req.nextUrl.searchParams.get("download") === "1";

    return new Response(pdf, {
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Disposition": `${download ? "attachment" : "inline"}; filename="cert198276.pdf"`,
        "Content-Length": String(pdf.byteLength),
        "Content-Type": "application/pdf",
      },
    });
  } catch {
    return new Response("Certificate not found", { status: 404 });
  }
}
