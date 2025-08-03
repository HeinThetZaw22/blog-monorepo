import { BACKEND_URL } from "@/lib/constants";
import { createSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, res: NextResponse) {
  const { searchParams } = new URL(req.url);
  const accessToken = searchParams.get("accessToken");
  const userId = searchParams.get("userId");
  const name = searchParams.get("name");
  const email = searchParams.get("email");
  const avatar = searchParams.get("avatar");

  if (!accessToken || !userId || !name || !email)
    return NextResponse.json({ error: "Google Oauth failed" }, { status: 400 });

  const verifiedResponse = await fetch(`${BACKEND_URL}/auth/verify-token`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (verifiedResponse.status === 401)
    return NextResponse.json(
      { error: "Jwt verification failed" },
      { status: 401 }
    );

  await createSession({
    user: {
      id: Number(userId),
      name,
      email,
      avatar: avatar || "",
    },
    accessToken,
  });
  redirect("/");
}
