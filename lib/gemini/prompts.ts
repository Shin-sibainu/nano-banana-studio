/**
 * AI Writing Assistant用のプロンプトテンプレート
 */

export const CONTENT_TYPES = {
  BLOG: 'blog',
  EMAIL: 'email',
  SOCIAL: 'social',
  PRODUCT: 'product',
  MARKETING: 'marketing',
  TECHNICAL: 'technical',
} as const

export type ContentType = typeof CONTENT_TYPES[keyof typeof CONTENT_TYPES]

/**
 * コンテンツ生成用プロンプト
 */
export const generateContentPrompt = (
  type: ContentType,
  topic: string,
  tone: string,
  length: string,
  additionalInstructions?: string
) => {
  const basePrompts = {
    blog: `あなたはプロのブログライターです。以下の条件でブログ記事を作成してください：
- トピック: ${topic}
- トーン: ${tone}
- 長さ: ${length}
- SEOを意識した構成
- 読者を引きつける導入文
- 明確な結論`,

    email: `あなたはビジネスメールのエキスパートです。以下の条件でメールを作成してください：
- 目的: ${topic}
- トーン: ${tone}
- 長さ: ${length}
- 適切な挨拶と締めの言葉
- 明確で簡潔な本文
- プロフェッショナルな文体`,

    social: `あなたはソーシャルメディアマーケターです。以下の条件でSNS投稿を作成してください：
- トピック: ${topic}
- トーン: ${tone}
- 長さ: ${length}
- エンゲージメントを促す内容
- 適切なハッシュタグ
- 絵文字を効果的に使用`,

    product: `あなたは商品説明のスペシャリストです。以下の条件で商品説明を作成してください：
- 商品: ${topic}
- トーン: ${tone}
- 長さ: ${length}
- 特徴と利点を明確に
- ターゲット顧客を意識
- 購買意欲を高める表現`,

    marketing: `あなたはマーケティングコピーライターです。以下の条件でマーケティングコピーを作成してください：
- キャンペーン: ${topic}
- トーン: ${tone}
- 長さ: ${length}
- 行動を促すCTA
- ベネフィットを強調
- 感情に訴える表現`,

    technical: `あなたは技術文書ライターです。以下の条件で技術文書を作成してください：
- トピック: ${topic}
- トーン: ${tone}
- 長さ: ${length}
- 正確で詳細な説明
- 段階的な手順
- 専門用語の適切な使用`,
  }

  let prompt = basePrompts[type] || basePrompts.blog

  if (additionalInstructions) {
    prompt += `\n\n追加の指示:\n${additionalInstructions}`
  }

  return prompt
}

/**
 * テキスト改善用プロンプト
 */
export const improveTextPrompt = (
  text: string,
  action: 'rewrite' | 'summarize' | 'expand' | 'simplify',
  additionalInstructions?: string
) => {
  const actionPrompts = {
    rewrite: `以下のテキストをより良く書き直してください。文章の流れ、表現、構成を改善し、読みやすくしてください：\n\n${text}`,
    
    summarize: `以下のテキストを要約してください。重要なポイントを維持しながら、簡潔にまとめてください：\n\n${text}`,
    
    expand: `以下のテキストを詳細に展開してください。具体例、説明、詳細を追加して、より充実した内容にしてください：\n\n${text}`,
    
    simplify: `以下のテキストをシンプルに書き直してください。専門用語を減らし、誰にでも理解しやすい表現にしてください：\n\n${text}`,
  }

  let prompt = actionPrompts[action]

  if (additionalInstructions) {
    prompt += `\n\n追加の指示:\n${additionalInstructions}`
  }

  return prompt
}

/**
 * 翻訳用プロンプト
 */
export const translatePrompt = (
  text: string,
  targetLanguage: string,
  sourceLanguage = '自動検出'
) => {
  return `以下のテキストを${sourceLanguage}から${targetLanguage}に翻訳してください。
自然で流暢な翻訳を心がけ、文化的なニュアンスも考慮してください：

${text}`
}

/**
 * 画像プロンプト生成用
 */
export const generateImagePrompt = (
  description: string,
  style: string,
  additionalDetails?: string
) => {
  return `Create an image with the following specifications:
Description: ${description}
Style: ${style}
${additionalDetails ? `Additional details: ${additionalDetails}` : ''}

Ensure the image is high quality, detailed, and matches the specified style.`
}