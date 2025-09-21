import { genAI, model as defaultModel, ContentType as GeminiContentType, GenerationConfig } from '@/lib/gemini/client'
import {
  generateContentPrompt,
  improveTextPrompt,
  translatePrompt,
  ContentType
} from '@/lib/gemini/prompts'
import { createClient } from '@/lib/supabase/server'

// モデル定数
export const MODELS = {
  GEMINI_1_5_FLASH: 'gemini-1.5-flash' as const,
  GEMINI_1_5_PRO: 'gemini-1.5-pro' as const,
}

// モデルタイプの定義
export type ModelType = typeof MODELS[keyof typeof MODELS]

// 生成設定
const generationConfig = {
  temperature: 0.7,
  topK: 40,
  topP: 0.95,
  maxOutputTokens: 8192,
}

// 安全設定
const safetySettings = [
  {
    category: 'HARM_CATEGORY_HARASSMENT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_HATE_SPEECH',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
]

// モデルを取得する関数
function getModel(modelName: ModelType = MODELS.GEMINI_1_5_FLASH) {
  return genAI.getGenerativeModel({ 
    model: modelName,
    generationConfig,
  })
}

export interface GeneratedContent {
  id?: string
  user_id?: string
  type: ContentType | 'improve' | 'translate'
  input: string
  output: string
  model: ModelType
  tokens_used?: number
  created_at?: string
}

export interface GenerationOptions {
  type: ContentType
  topic: string
  tone: string
  length: string
  additionalInstructions?: string
  modelName?: ModelType
}

export interface ImproveOptions {
  text: string
  action: 'rewrite' | 'summarize' | 'expand' | 'simplify'
  additionalInstructions?: string
  modelName?: ModelType
}

export interface TranslateOptions {
  text: string
  targetLanguage: string
  sourceLanguage?: string
  modelName?: ModelType
}

/**
 * コンテンツ生成
 */
export async function generateContent(options: GenerationOptions): Promise<GeneratedContent> {
  const model = getModel(options.modelName || MODELS.GEMINI_1_5_FLASH)
  
  const prompt = generateContentPrompt(
    options.type,
    options.topic,
    options.tone,
    options.length,
    options.additionalInstructions
  )

  try {
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig,
      safetySettings: safetySettings as any,
    })

    const response = await result.response
    const text = response.text()

    const content: GeneratedContent = {
      type: options.type,
      input: prompt,
      output: text,
      model: options.modelName || MODELS.GEMINI_1_5_FLASH,
      created_at: new Date().toISOString(),
    }

    // 履歴をデータベースに保存
    await saveContentToHistory(content)

    return content
  } catch (error) {
    console.error('Content generation error:', error)
    throw new Error('コンテンツの生成に失敗しました')
  }
}

/**
 * テキスト改善
 */
export async function improveText(options: ImproveOptions): Promise<GeneratedContent> {
  const model = getModel(options.modelName || MODELS.GEMINI_1_5_FLASH)
  
  const prompt = improveTextPrompt(
    options.text,
    options.action,
    options.additionalInstructions
  )

  try {
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig,
      safetySettings: safetySettings as any,
    })

    const response = await result.response
    const text = response.text()

    const content: GeneratedContent = {
      type: 'improve',
      input: options.text,
      output: text,
      model: options.modelName || MODELS.GEMINI_1_5_FLASH,
      created_at: new Date().toISOString(),
    }

    await saveContentToHistory(content)

    return content
  } catch (error) {
    console.error('Text improvement error:', error)
    throw new Error('テキストの改善に失敗しました')
  }
}

/**
 * 翻訳
 */
export async function translateText(options: TranslateOptions): Promise<GeneratedContent> {
  const model = getModel(options.modelName || MODELS.GEMINI_1_5_FLASH)
  
  const prompt = translatePrompt(
    options.text,
    options.targetLanguage,
    options.sourceLanguage
  )

  try {
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig,
      safetySettings: safetySettings as any,
    })

    const response = await result.response
    const text = response.text()

    const content: GeneratedContent = {
      type: 'translate',
      input: options.text,
      output: text,
      model: options.modelName || MODELS.GEMINI_1_5_FLASH,
      created_at: new Date().toISOString(),
    }

    await saveContentToHistory(content)

    return content
  } catch (error) {
    console.error('Translation error:', error)
    throw new Error('翻訳に失敗しました')
  }
}

/**
 * 生成履歴をデータベースに保存
 */
async function saveContentToHistory(content: GeneratedContent) {
  const supabase = await createClient()
  
  if (!supabase) {
    console.warn('Supabase client not configured, skipping history save')
    return
  }

  try {
    // 現在のユーザーを取得
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      const { error } = await supabase
        .from('ai_content_history')
        .insert({
          user_id: user.id,
          type: content.type,
          input: content.input,
          output: content.output,
          model: content.model,
          tokens_used: content.tokens_used || 0,
          created_at: content.created_at,
        })

      if (error) {
        console.error('Error saving to history:', error)
      }
    }
  } catch (error) {
    console.error('Error saving content history:', error)
  }
}

/**
 * ユーザーの生成履歴を取得
 */
export async function getUserContentHistory(
  userId: string,
  limit = 50,
  offset = 0
) {
  const supabase = await createClient()
  
  if (!supabase) {
    return { history: [], error: 'Supabase not configured' }
  }

  try {
    const { data, error, count } = await supabase
      .from('ai_content_history')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) {
      return { history: [], error: error.message }
    }

    return { 
      history: data || [], 
      total: count || 0,
      error: null 
    }
  } catch (error) {
    return { 
      history: [], 
      error: error instanceof Error ? error.message : '履歴の取得に失敗しました' 
    }
  }
}

/**
 * 使用統計を取得
 */
export async function getUsageStatistics(userId: string) {
  const supabase = await createClient()
  
  if (!supabase) {
    return { stats: null, error: 'Supabase not configured' }
  }

  try {
    // 今日の使用量
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const { data: todayUsage } = await supabase
      .from('ai_content_history')
      .select('tokens_used')
      .eq('user_id', userId)
      .gte('created_at', today.toISOString())

    // 今月の使用量
    const thisMonth = new Date()
    thisMonth.setDate(1)
    thisMonth.setHours(0, 0, 0, 0)
    
    const { data: monthUsage } = await supabase
      .from('ai_content_history')
      .select('tokens_used')
      .eq('user_id', userId)
      .gte('created_at', thisMonth.toISOString())

    // 全期間の使用量
    const { data: totalUsage, count } = await supabase
      .from('ai_content_history')
      .select('tokens_used', { count: 'exact' })
      .eq('user_id', userId)

    const stats = {
      todayTokens: todayUsage?.reduce((sum, item) => sum + (item.tokens_used || 0), 0) || 0,
      monthTokens: monthUsage?.reduce((sum, item) => sum + (item.tokens_used || 0), 0) || 0,
      totalTokens: totalUsage?.reduce((sum, item) => sum + (item.tokens_used || 0), 0) || 0,
      totalGenerations: count || 0,
    }

    return { stats, error: null }
  } catch (error) {
    return { 
      stats: null, 
      error: error instanceof Error ? error.message : '統計の取得に失敗しました' 
    }
  }
}