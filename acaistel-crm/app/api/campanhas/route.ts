import { NextResponse } from "next/server";
import { campanhas } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ ok: true, campanhas });
}

export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({ ok: true, message: "Campanha recebida. Agora é só conectar Firebase/WhatsApp.", body });
}
