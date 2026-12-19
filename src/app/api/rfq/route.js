import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name = "", phone = "", type = "quotation" } = body;

    if (!String(name).trim()) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!/^[6-9]\d{9}$/.test(String(phone).trim())) {
      return NextResponse.json({ error: "Please enter a valid 10-digit Indian mobile number." }, { status: 400 });
    }

    const prefix = type === "painter" ? "RJP" : "RJQ";
    const ref = `${prefix}-${Math.floor(100000 + Math.random() * 899999)}`;

    return NextResponse.json({ ok: true, ref });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
