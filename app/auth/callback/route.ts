import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";
  const sessionId = searchParams.get("session_id");

  if (code) {
    const supabase = await createClient();
    if (!supabase) {
      return NextResponse.redirect(`${origin}/thank-you?error=config`);
    }

    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data?.user) {
      // セッションが正常に作成されたことを確認
      console.log("Auth session created for user:", data.user.email);

      // セッションIDがある場合はサンクスページへ
      if (sessionId) {
        // GitHubユーザー名とメールを取得
        const username = data.user.user_metadata?.user_name ||
                        data.user.user_metadata?.preferred_username ||
                        data.user.identities?.[0]?.identity_data?.user_name;

        const email = data.user.user_metadata?.email ||
                     data.user.email;

        // URLエンコードしてパラメータとして渡す
        const redirectUrl = new URL(`${origin}/thank-you`);
        redirectUrl.searchParams.set("session_id", sessionId);
        redirectUrl.searchParams.set("github_auth", "success");
        if (username) {
          redirectUrl.searchParams.set("github_username", username);
        }
        if (email) {
          redirectUrl.searchParams.set("github_email", email);
        }

        return NextResponse.redirect(redirectUrl.toString());
      }
      return NextResponse.redirect(`${origin}${next}`);
    } else {
      console.error("Auth error:", error);
    }
  }

  // エラーがある場合
  return NextResponse.redirect(`${origin}/thank-you?error=auth`);
}