"use server";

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

export async function submitFeedback(data: FeedbackData) {
  try {
    const supabase = await createClient();

    // Get current user (optional - feedback can be anonymous)
    let userEmail = data.email || "匿名ユーザー";
    let userId = "N/A";

    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        userEmail = user.email || data.email || "匿名ユーザー";
        userId = user.id;
      }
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
