"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { Octokit } from "@octokit/rest";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

const REPO_OWNER = process.env.GITHUB_REPO_OWNER || "Shin-sibainu";
const REPO_NAME = process.env.GITHUB_REPO_NAME || "speed-build-ai-template";

// Zodバリデーションスキーマ
const LinkGithubSchema = z.object({
  sessionId: z.string().min(1, "セッションIDは必須です"),
  githubUsername: z
    .string()
    .min(1, "GitHubユーザー名は必須です")
    .max(39, "GitHubユーザー名は39文字以内である必要があります")
    .regex(
      /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/,
      "無効なGitHubユーザー名です。英数字とハイフンのみ使用できます。"
    ),
  githubEmail: z
    .string()
    .email("無効なメールアドレスです")
    .optional()
    .or(z.literal("")),
});

const SubmitGithubUsernameSchema = z.object({
  sessionId: z.string().min(1, "セッションIDは必須です"),
  githubUsername: z
    .string()
    .min(1, "GitHubユーザー名は必須です")
    .max(39, "GitHubユーザー名は39文字以内である必要があります")
    .regex(
      /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/,
      "無効なGitHubユーザー名です。英数字とハイフンのみ使用できます。"
    ),
});

const VerifyPurchaseSchema = z.object({
  sessionId: z.string().min(1, "セッションIDは必須です"),
});

const RevokeAccessSchema = z.object({
  purchaseId: z.string().uuid("無効な購入IDです"),
});

/**
 * GitHub認証後、自動的にリポジトリアクセス権を付与
 */
export async function linkGithubAccount(
  sessionId: string,
  githubUsername: string,
  githubEmail?: string
): Promise<{ success: boolean; error?: string }> {
  // 入力バリデーション
  const validation = LinkGithubSchema.safeParse({
    sessionId,
    githubUsername,
    githubEmail,
  });

  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0].message,
    };
  }

  try {
    const supabase = createAdminClient();
    if (!supabase) {
      return { success: false, error: "データベース接続エラー" };
    }

    // 購入情報を確認
    const { data: purchase, error: fetchError } = await supabase
      .from("template_purchases")
      .select("*")
      .eq("stripe_session_id", sessionId)
      .single();

    if (fetchError || !purchase) {
      console.error("Purchase not found:", fetchError);
      return { success: false, error: "購入情報が見つかりません" };
    }

    // 既に招待済みの場合は成功として扱う
    if (purchase.github_username && purchase.invitation_sent_at) {
      return { success: true };
    }

    try {
      // リポジトリへのコラボレーター追加
      await octokit.repos.addCollaborator({
        owner: REPO_OWNER,
        repo: REPO_NAME,
        username: githubUsername,
        permission: "pull", // read権限
      });

      // 購入情報を更新（GitHub認証情報を含む）
      const updateData: any = {
        github_username: githubUsername,
        invitation_sent_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // GitHubメールアドレスがあれば追加
      if (githubEmail) {
        updateData.github_email = githubEmail;
      }

      const { error: updateError } = await supabase
        .from("template_purchases")
        .update(updateData)
        .eq("id", purchase.id);

      if (updateError) {
        console.error("Update error:", updateError);
        return { success: false, error: "情報の更新に失敗しました" };
      }

      return { success: true };
    } catch (githubError: any) {
      console.error("GitHub API error:", githubError);

      if (githubError.status === 404) {
        return { success: false, error: "GitHubユーザーが見つかりません" };
      }

      if (githubError.status === 422) {
        // 既にコラボレーターの場合も成功とする
        const updateData: any = {
          github_username: githubUsername,
          invitation_sent_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        // GitHubメールアドレスがあれば追加
        if (githubEmail) {
          updateData.github_email = githubEmail;
        }

        const { error: updateError } = await supabase
          .from("template_purchases")
          .update(updateData)
          .eq("id", purchase.id);

        return { success: true };
      }

      return { success: false, error: "GitHubへの招待送信に失敗しました" };
    }
  } catch (error) {
    console.error("Link GitHub account error:", error);
    return { success: false, error: "予期しないエラーが発生しました" };
  }
}

/**
 * GitHubユーザー名を登録してリポジトリアクセス権を付与
 */
export async function submitGithubUsername(
  sessionId: string,
  githubUsername: string
): Promise<{ success: boolean; error?: string }> {
  // 入力バリデーション
  const validation = SubmitGithubUsernameSchema.safeParse({
    sessionId,
    githubUsername,
  });

  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0].message,
    };
  }

  try {
    const supabase = createAdminClient();
    if (!supabase) {
      return { success: false, error: "データベース接続エラー" };
    }

    // 購入情報を確認
    const { data: purchase, error: fetchError } = await supabase
      .from("template_purchases")
      .select("*")
      .eq("stripe_session_id", sessionId)
      .single();

    if (fetchError || !purchase) {
      console.error("Purchase not found:", fetchError);
      return { success: false, error: "購入情報が見つかりません" };
    }

    // 既に招待済みの場合
    if (purchase.github_username && purchase.invitation_sent_at) {
      return { success: false, error: "既に招待を送信済みです" };
    }

    try {
      // GitHubユーザーの存在確認
      await octokit.users.getByUsername({
        username: githubUsername,
      });

      // リポジトリへのコラボレーター追加
      await octokit.repos.addCollaborator({
        owner: REPO_OWNER,
        repo: REPO_NAME,
        username: githubUsername,
        permission: "pull", // read権限
      });

      // 購入情報を更新
      const { error: updateError } = await supabase
        .from("template_purchases")
        .update({
          github_username: githubUsername,
          invitation_sent_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", purchase.id);

      if (updateError) {
        console.error("Update error:", updateError);
        return { success: false, error: "情報の更新に失敗しました" };
      }

      // TODO: メール通知を送信（Resend/SendGrid実装後）

      return { success: true };
    } catch (githubError: any) {
      console.error("GitHub API error:", githubError);

      if (githubError.status === 404) {
        return { success: false, error: "GitHubユーザーが見つかりません" };
      }

      if (githubError.status === 422) {
        // 既にコラボレーターの場合
        const { error: updateError } = await supabase
          .from("template_purchases")
          .update({
            github_username: githubUsername,
            invitation_sent_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq("id", purchase.id);

        return { success: true };
      }

      return { success: false, error: "GitHubへの招待送信に失敗しました" };
    }
  } catch (error) {
    console.error("Submit GitHub username error:", error);
    return { success: false, error: "予期しないエラーが発生しました" };
  }
}

/**
 * 購入情報を確認
 */
export async function verifyPurchase(
  sessionId: string
): Promise<{ success: boolean; data?: any; error?: string }> {
  // 入力バリデーション
  const validation = VerifyPurchaseSchema.safeParse({ sessionId });

  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0].message,
    };
  }

  try {
    const supabase = createAdminClient();
    if (!supabase) {
      return { success: false, error: "データベース接続エラー" };
    }

    const { data: purchase, error } = await supabase
      .from("template_purchases")
      .select("*")
      .eq("stripe_session_id", sessionId)
      .single();

    if (error || !purchase) {
      return { success: false, error: "購入情報が見つかりません" };
    }

    return { success: true, data: purchase };
  } catch (error) {
    console.error("Verify purchase error:", error);
    return { success: false, error: "確認中にエラーが発生しました" };
  }
}

/**
 * GitHubアクセス権を取り消し（返金時などに使用）
 */
export async function revokeGithubAccess(
  purchaseId: string
): Promise<{ success: boolean; error?: string }> {
  // 入力バリデーション
  const validation = RevokeAccessSchema.safeParse({ purchaseId });

  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0].message,
    };
  }

  try {
    const supabase = createAdminClient();
    if (!supabase) {
      return { success: false, error: "データベース接続エラー" };
    }

    const { data: purchase, error: fetchError } = await supabase
      .from("template_purchases")
      .select("*")
      .eq("id", purchaseId)
      .single();

    if (fetchError || !purchase || !purchase.github_username) {
      return { success: false, error: "購入情報が見つかりません" };
    }

    try {
      // GitHubからコラボレーター削除
      await octokit.repos.removeCollaborator({
        owner: REPO_OWNER,
        repo: REPO_NAME,
        username: purchase.github_username,
      });

      // 購入情報を更新
      const { error: updateError } = await supabase
        .from("template_purchases")
        .update({
          access_revoked_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", purchaseId);

      if (updateError) {
        console.error("Update error:", updateError);
        return { success: false, error: "情報の更新に失敗しました" };
      }

      return { success: true };
    } catch (githubError: any) {
      console.error("GitHub API error:", githubError);
      return { success: false, error: "アクセス権の取り消しに失敗しました" };
    }
  } catch (error) {
    console.error("Revoke access error:", error);
    return { success: false, error: "予期しないエラーが発生しました" };
  }
}
