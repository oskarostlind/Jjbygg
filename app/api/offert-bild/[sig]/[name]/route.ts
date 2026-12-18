import { get } from "@vercel/blob";
import { offertBildSecret, verifyOffertBild } from "@/lib/offert-bild-link";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const INLINE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
  "application/pdf",
]);

const SECURITY_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox",
};

function notFound(): Response {
  return new Response("Hittades inte", {
    status: 404,
    headers: { ...SECURITY_HEADERS, "Cache-Control": "no-store" },
  });
}

/**
 * Visar en offertbild ur den privata Blob-butiken för den som har en signerad
 * länk (skickas i notismejlet till info@). Se lib/offert-bild-link.ts.
 */
export async function GET(
  request: Request,
  { params }: { params: { sig: string; name: string } }
): Promise<Response> {
  const secret = offertBildSecret();
  const name = params.name;
  if (!secret || !verifyOffertBild(name, params.sig, secret)) return notFound();

  let result;
  try {
    result = await get(`offert/${name}`, {
      access: "private",
      ifNoneMatch: request.headers.get("if-none-match") ?? undefined,
    });
  } catch (error) {
    console.error("offert-bild: Blob get failed:", error);
    return notFound();
  }
  if (!result) return notFound();

  const common = {
    ...SECURITY_HEADERS,
    "Cache-Control": "private, max-age=3600",
    ...(result.blob.etag ? { ETag: result.blob.etag } : {}),
  };

  if (result.statusCode === 304) {
    return new Response(null, { status: 304, headers: common });
  }

  const type = (result.blob.contentType ?? "").toLowerCase();
  const inline = INLINE_TYPES.has(type);
  return new Response(result.stream, {
    status: 200,
    headers: {
      ...common,
      "Content-Type": inline ? type : "application/octet-stream",
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${name}"`,
    },
  });
}
