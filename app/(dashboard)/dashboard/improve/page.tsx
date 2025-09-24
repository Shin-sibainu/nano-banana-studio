'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Sparkles,
  FileEdit,
  Expand,
  Minimize2,
  RefreshCcw,
  Copy,
  Download,
  Loader2,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { improveText } from '@/app/actions/generate'

const improveActions = [
  { 
    id: 'rewrite', 
    label: '書き直し', 
    icon: RefreshCcw, 
    description: '文章全体を改善して書き直します',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'summarize',
    label: '要約',
    icon: Minimize2,
    description: '重要なポイントを抽出して要約します',
    color: 'from-purple-500 to-pink-500'
  },
  { 
    id: 'expand', 
    label: '展開', 
    icon: Expand, 
    description: '詳細を追加して内容を充実させます',
    color: 'from-green-500 to-emerald-500'
  },
  { 
    id: 'simplify', 
    label: 'シンプル化', 
    icon: FileEdit, 
    description: '複雑な表現を分かりやすく変換します',
    color: 'from-orange-500 to-red-500'
  },
]

export default function ImprovePage() {
  const router = useRouter()
  const [selectedAction, setSelectedAction] = useState<'rewrite' | 'summarize' | 'expand' | 'simplify'>('rewrite')
  const [inputText, setInputText] = useState('')
  const [improvedText, setImprovedText] = useState('')
  const [additionalInstructions, setAdditionalInstructions] = useState('')
  const [isImproving, setIsImproving] = useState(false)
  const [creditsRemaining, setCreditsRemaining] = useState<number | null>(null)

  const handleImprove = async () => {
    if (!inputText) {
      toast.error('改善したいテキストを入力してください')
      return
    }

    setIsImproving(true)

    try {
      const result = await improveText(
        inputText,
        selectedAction,
        additionalInstructions || undefined
      )

      if (result.success && result.content) {
        setImprovedText(result.content)
        setCreditsRemaining(result.creditsRemaining || null)
        toast.success('テキストを改善しました！')
        // ヘッダーのクレジット表示を更新
        router.refresh()
      } else {
        toast.error(result.error || '改善に失敗しました')
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'エラーが発生しました')
    } finally {
      setIsImproving(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(improvedText)
    toast.success('クリップボードにコピーしました')
  }

  const getCharDifference = () => {
    const original = inputText.length
    const improved = improvedText.length
    const diff = improved - original
    const percentage = original > 0 ? Math.round((Math.abs(diff) / original) * 100) : 0
    
    if (diff > 0) return `+${diff}文字 (${percentage}%増)`
    if (diff < 0) return `${diff}文字 (${percentage}%減)`
    return '変更なし'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
          テキスト改善
        </h1>
        <p className="text-muted-foreground mt-2">
          既存のテキストを様々な方法で改善・最適化します
        </p>
      </div>

      {/* Action Selection */}
      <Card>
        <CardHeader>
          <CardTitle>改善方法を選択</CardTitle>
          <CardDescription>どのようにテキストを改善しますか？</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {improveActions.map((action) => (
              <motion.button
                key={action.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedAction(action.id as 'rewrite' | 'summarize' | 'expand' | 'simplify')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedAction === action.id
                    ? 'border-orange-500 bg-gradient-to-r from-orange-500/10 to-red-500/10'
                    : 'border-border hover:border-muted-foreground'
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${action.color} text-white`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <span className="font-medium text-sm">{action.label}</span>
                  <span className="text-xs text-muted-foreground text-center">
                    {action.description}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Input and Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <Card>
          <CardHeader>
            <CardTitle>元のテキスト</CardTitle>
            <CardDescription>改善したいテキストを入力</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="input-text">テキスト *</Label>
              <Textarea
                id="input-text"
                placeholder="改善したいテキストをここに入力してください..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={10}
                className="min-h-[250px]"
              />
              {inputText && (
                <p className="text-xs text-muted-foreground">
                  {inputText.length}文字
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructions">追加の指示（オプション）</Label>
              <Textarea
                id="instructions"
                placeholder="特定の要望や注意点があれば入力..."
                value={additionalInstructions}
                onChange={(e) => setAdditionalInstructions(e.target.value)}
                rows={3}
              />
            </div>

            <Button
              onClick={handleImprove}
              disabled={isImproving || !inputText}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
            >
              {isImproving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  改善中...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  テキストを改善
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Panel */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>改善結果</CardTitle>
                <CardDescription>AIが改善したテキスト</CardDescription>
              </div>
              {improvedText && (
                <Badge variant="secondary">
                  {getCharDifference()}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {improvedText ? (
              <div className="space-y-4">
                <div className="min-h-[250px] p-4 bg-muted/30 rounded-lg">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="whitespace-pre-wrap">{improvedText}</p>
                  </motion.div>
                </div>
                
                {/* Comparison View */}
                {inputText && (
                  <Tabs defaultValue="improved" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="original">元のテキスト</TabsTrigger>
                      <TabsTrigger value="improved">改善後</TabsTrigger>
                    </TabsList>
                    <TabsContent value="original" className="mt-4">
                      <div className="p-3 bg-muted/20 rounded-lg">
                        <p className="text-sm whitespace-pre-wrap">{inputText}</p>
                      </div>
                    </TabsContent>
                    <TabsContent value="improved" className="mt-4">
                      <div className="p-3 bg-muted/20 rounded-lg">
                        <p className="text-sm whitespace-pre-wrap">{improvedText}</p>
                      </div>
                    </TabsContent>
                  </Tabs>
                )}
                
                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopy}
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    コピー
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setInputText(improvedText)
                      setImprovedText('')
                      toast.success('改善結果を入力欄に移動しました')
                    }}
                  >
                    <ArrowRight className="mr-2 h-4 w-4" />
                    さらに改善
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      toast.info('ダウンロード機能は実装予定です')
                    }}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    ダウンロード
                  </Button>
                </div>
              </div>
            ) : (
              <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center space-y-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-full blur-3xl"></div>
                    <FileEdit className="relative h-12 w-12 text-muted-foreground mx-auto" />
                  </div>
                  <p className="text-muted-foreground">
                    テキストを入力して改善方法を選択してください
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}