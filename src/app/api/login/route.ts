import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const { name, role, password } = await req.json();

    if (!process.env.LOGIN_PASSWORD || password !== process.env.LOGIN_PASSWORD) {
        return NextResponse.json({ error: "Incorrect password" }, { status: 401 })
    }

    const maxAge = 7*24*60*60;
    const res = NextResponse.json({ ok: true })

    res.cookies.set("name", String(name ?? ""), { path: "/", maxAge })
    res.cookies.set("role", String(role ?? ""), { path: "/", maxAge })

    return res;
}