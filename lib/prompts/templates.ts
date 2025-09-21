import { type GenerationConfig, type ContentType } from "@/lib/gemini/client";

export const promptTemplates: Record<ContentType, (config: GenerationConfig) => string> = {
  blog: (config) => `
    あなたはプロのブログライターです。以下の条件でブログ記事を作成してください：

    トピック: ${config.topic}
    トーン: ${config.tone || "親しみやすく、情報豊富"}
    長さ: ${config.length === "short" ? "500-800文字" : config.length === "long" ? "2000-3000文字" : "1000-1500文字"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}

    SEOを意識した構成で、読者に価値を提供する内容にしてください。
    見出し（##）を適切に使用し、段落を分けて読みやすくしてください。
  `,

  article: (config) => `
    あなたはプロの記事ライターです。以下の条件で記事を作成してください：

    トピック: ${config.topic}
    トーン: ${config.tone || "専門的で信頼性が高い"}
    長さ: ${config.length === "short" ? "800-1200文字" : config.length === "long" ? "3000-4000文字" : "1500-2500文字"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}

    事実に基づいた内容で、論理的な構成にしてください。
    適切な見出しと段落構成を使用してください。
  `,

  email: (config) => `
    あなたはビジネスメールのエキスパートです。以下の条件でメールを作成してください：

    目的: ${config.topic}
    トーン: ${config.tone || "プロフェッショナルで丁寧"}
    長さ: ${config.length === "short" ? "100-200文字" : config.length === "long" ? "500-700文字" : "200-400文字"}
    言語: ${config.language || "日本語"}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}

    件名、本文、締めの言葉を含めてください。
    相手に対して適切な敬語を使用してください。
  `,

  social: (config) => `
    あなたはソーシャルメディアのコンテンツクリエイターです。以下の条件で投稿を作成してください：

    内容: ${config.topic}
    トーン: ${config.tone || "カジュアルで親しみやすい"}
    長さ: ${config.length === "short" ? "50-100文字" : config.length === "long" ? "200-280文字" : "100-150文字"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `ハッシュタグ/キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}

    エンゲージメントを高める内容にし、適切な絵文字を使用してください。
    ハッシュタグは3-5個程度含めてください。
  `,

  product: (config) => `
    あなたは商品説明のプロフェッショナルです。以下の条件で商品説明を作成してください：

    商品: ${config.topic}
    トーン: ${config.tone || "説得力があり、魅力的"}
    長さ: ${config.length === "short" ? "200-300文字" : config.length === "long" ? "800-1000文字" : "400-600文字"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}

    商品の特徴、利点、使用シーンを明確に説明してください。
    購買意欲を高める内容にしてください。
  `,

  story: (config) => `
    あなたは創造的なストーリーテラーです。以下の条件で物語を作成してください：

    テーマ: ${config.topic}
    トーン: ${config.tone || "感動的で引き込まれる"}
    長さ: ${config.length === "short" ? "500-800文字" : config.length === "long" ? "2000-3000文字" : "1000-1500文字"}
    言語: ${config.language || "日本語"}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}

    読者を引き込む導入、展開、結末を含めてください。
    感情に訴える描写を心がけてください。
  `,

  script: (config) => `
    あなたはプロの脚本家です。以下の条件でスクリプトを作成してください：

    内容: ${config.topic}
    トーン: ${config.tone || "自然で説得力がある"}
    長さ: ${config.length === "short" ? "1-2分" : config.length === "long" ? "5-10分" : "3-5分"}
    言語: ${config.language || "日本語"}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}

    話者の名前、セリフ、ト書きを明確に記載してください。
    自然な会話の流れを意識してください。
  `,

  other: (config) => `
    以下の条件でコンテンツを作成してください：

    内容: ${config.topic}
    トーン: ${config.tone || "適切な"}
    長さ: ${config.length === "short" ? "短め" : config.length === "long" ? "長め" : "中程度"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}

    要求に最も適した形式で作成してください。
  `,
};

export const textActionPrompts = {
  rewrite: (text: string, instructions?: string) =>
    `以下のテキストをより良く書き直してください。文章の流れ、表現、読みやすさを改善してください。\n\nテキスト:\n${text}\n\n${instructions ? `追加の指示: ${instructions}` : ''}`,

  summarize: (text: string, instructions?: string) =>
    `以下のテキストを要約してください。重要なポイントを抽出し、簡潔にまとめてください。\n\nテキスト:\n${text}\n\n${instructions ? `追加の指示: ${instructions}` : ''}`,

  expand: (text: string, instructions?: string) =>
    `以下のテキストを展開してください。詳細を追加し、内容を充実させてください。\n\nテキスト:\n${text}\n\n${instructions ? `追加の指示: ${instructions}` : ''}`,

  simplify: (text: string, instructions?: string) =>
    `以下のテキストをシンプルで分かりやすく変換してください。複雑な表現を避け、誰でも理解できるようにしてください。\n\nテキスト:\n${text}\n\n${instructions ? `追加の指示: ${instructions}` : ''}`,
};

export const translatePrompt = (text: string, targetLanguage: string, sourceLanguage = "自動検出") =>
  `以下のテキストを${sourceLanguage !== "自動検出" ? sourceLanguage + "から" : ""}${targetLanguage}に翻訳してください。自然で流暢な翻訳を心がけ、文脈を適切に理解してください。\n\nテキスト:\n${text}`;