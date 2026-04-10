import { NextResponse } from "next/server";
import { clientes } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ ok: true, clientes });
}
