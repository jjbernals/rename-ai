import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    const body = await req.json().catch(()=>({}));
    // Aquí podrías integrar nodemailer/Sendgrid. Por ahora solo OK.
    console.log("[contact]", body);
    return NextResponse.json({ ok: true });
}