/**
 * GET /api/certs/:hotelId
 *
 * Returns the signed certificate for a hotel.
 * The Print Bridge binary fetches this on startup and every 24h.
 *
 * Certificates are stored in the HOTEL_CERTS environment variable as JSON:
 * { "godawari-resort": { "payload": {...}, "signature": "..." }, ... }
 *
 * Or fetched from a database in the future.
 */

import { NextRequest, NextResponse } from "next/server";

interface CertPayload {
  hotel_id: string;
  hotel_name: string;
  allowed_origins: string[];
  issued_at: string;
  expires_at: string;
}

interface SignedCert {
  payload: CertPayload;
  signature: string;
}

function getCerts(): Record<string, SignedCert> {
  const raw = process.env.HOTEL_CERTS;
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ hotelId: string }> }
) {
  const { hotelId } = await params;

  const certs = getCerts();
  const cert = certs[hotelId];

  if (!cert) {
    return NextResponse.json(
      { success: false, error: `No certificate found for hotel: ${hotelId}` },
      { status: 404 }
    );
  }

  // Check expiry
  const expiresAt = new Date(cert.payload.expires_at);
  if (new Date() > expiresAt) {
    return NextResponse.json(
      { success: false, error: "Certificate expired" },
      { status: 410 }
    );
  }

  return NextResponse.json({ success: true, data: cert });
}
