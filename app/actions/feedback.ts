"use server";

import { z } from "zod";
import { Resend } from "resend";
import { createClient } from "@/lib/supabase/server";

const resend = new Resend(process.env.RESEND_API_KEY);

interface FeedbackData {
  type: "bug" | "feature" | "improvement" | "other";
  title: string;
  description: string;
  email?: string;
}

const feedbackTypeLabels = {
  bug: "🐛 バグ報告",
  feature: "✨ 機能リクエスト",
  improvement: "🚀 改善提案",
  other: "💬 その他",
};

// Zodバリデーションスキーマ
const FeedbackSchema = z.object({
  type: z.enum(["bug", "feature", "improvement", "other"], {
    errorMap: () => ({ message: "無効なフィードバックタイプです" }),
  }),
  title: z
    .string()
    .min(1, "タイトルは必須です")
    .max(200, "タイトルは200文字以内である必要があります"),
  description: z
    .string()
    .min(10, "詳細は10文字以上である必要があります")
    .max(5000, "詳細は5000文字以内である必要があります"),
  email: z.string().email("無効なメールアドレスです").optional().or(z.literal("")),
});

// シンプルなメモリベースのレート制限（再起動でリセット）
const feedbackAttempts = new Map<
  string,
  { count: number; resetAt: number }
>();

function checkRateLimit(identifier: string): boolean {
  const now = Date.now();
  const attempts = feedbackAttempts.get(identifier);

  if (!attempts || now > attempts.resetAt) {
    // 新しいウィンドウを開始: 5分間で3回まで
    feedbackAttempts.set(identifier, {
      count: 1,
      resetAt: now + 5 * 60 * 1000,
    });
    return true;
  }

  if (attempts.count >= 3) {
    return false; // レート制限超過
  }

  attempts.count++;
  return true;
}

export async function submitFeedback(data: FeedbackData) {
  try {
    // 入力バリデーション
    const validation = FeedbackSchema.safeParse(data);

    if (!validation.success) {
      return {
        success: false,
        error: validation.error.errors[0].message,
      };
    }

    const supabase = await createClient();

    // ユーザー識別子を取得（レート制限用）
    let identifier = "anonymous";
    let userEmail = data.email || "匿名ユーザー";
    let userId = "N/A";

    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        identifier = user.id;
        userEmail = user.email || data.email || "匿名ユーザー";
        userId = user.id;
      }
    }

    // レート制限チェック
    if (!checkRateLimit(identifier)) {
      return {
        success: false,
        error:
          "フィードバックの送信回数が制限を超えました。5分後に再度お試しください。",
      };
    }

    // Send feedback email via Resend
    const appName = process.env.NEXT_PUBLIC_APP_NAME || "Speed Build AI";
    const fromEmail = "onboarding@resend.dev";

    await resend.emails.send({
      from: `${appName} <${fromEmail}>`,
      to: process.env.FEEDBACK_EMAIL || "shincodeinc@gmail.com",
      subject: `[${feedbackTypeLabels[data.type]}] ${data.title}`,
      html: `
        <h2>新しいフィードバックが届きました</h2>

        <h3>基本情報</h3>
        <ul>
          <li><strong>種類:</strong> ${feedbackTypeLabels[data.type]}</li>
          <li><strong>タイトル:</strong> ${data.title}</li>
          <li><strong>送信者メール:</strong> ${userEmail}</li>
          <li><strong>ユーザーID:</strong> ${userId}</li>
          <li><strong>送信日時:</strong> ${new Date().toLocaleString(
            "ja-JP"
          )}</li>
        </ul>

        <h3>詳細</h3>
        <p style="white-space: pre-wrap;">${data.description}</p>

        ${data.email ? `<p><strong>返信先:</strong> ${data.email}</p>` : ""}
      `,
    });

    return {
      success: true,
    };
  } catch (error) {
    console.error("Error submitting feedback:", error);
    return {
      success: false,
      error: "フィードバックの送信に失敗しました",
    };
  }
}
