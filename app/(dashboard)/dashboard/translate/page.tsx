'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Languages,
  Globe,
  Copy,
  Download,
  Loader2,
  ArrowRightLeft,
  Volume2,
  Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'

const languages = [
  { code: 'auto', label: '自動検出', flag: '🌐' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'en', label: '英語', flag: '🇺🇸' },
  { code: 'zh', label: '中国語', flag: '🇨🇳' },
  { code: 'ko', label: '韓国語', flag: '🇰🇷' },
  { code: 'es', label: 'スペイン語', flag: '🇪🇸' },
  { code: 'fr', label: 'フランス語', flag: '🇫🇷' },
  { code: 'de', label: 'ドイツ語', flag: '🇩🇪' },
  { code: 'it', label: 'イタリア語', flag: '🇮🇹' },
  { code: 'pt', label: 'ポルトガル語', flag: '🇵🇹' },
  { code: 'ru', label: 'ロシア語', flag: '🇷🇺' },
  { code: 'ar', label: 'アラビア語', flag: '🇸🇦' },
  { code: 'hi', label: 'ヒンディー語', flag: '🇮🇳' },
  { code: 'th', label: 'タイ語', flag: '🇹🇭' },
  { code: 'vi', label: 'ベトナム語', flag: '🇻🇳' },
]

const popularPairs = [
  { from: 'ja', to: 'en', label: '日本語 → 英語' },
  { from: 'en', to: 'ja', label: '英語 → 日本語' },
  { from: 'ja', to: 'zh', label: '日本語 → 中国語' },
  { from: 'ja', to: 'ko', label: '日本語 → 韓国語' },
]

export default function TranslatePage() {
  const [sourceLanguage, setSourceLanguage] = useState('auto')
  const [targetLanguage, setTargetLanguage] = useState('en')
  const [inputText, setInputText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [isTranslating, setIsTranslating] = useState(false)
  const [detectedLanguage, setDetectedLanguage] = useState('')

  const handleTranslate = async () => {
    if (!inputText) {
      toast.error('翻訳したいテキストを入力してください')
      return
    }

    if (sourceLanguage === targetLanguage && sourceLanguage !== 'auto') {
      toast.error('異なる言語を選択してください')
      return
    }

    setIsTranslating(true)
    
    // ここでGemini APIを呼び出す（実装予定）
    setTimeout(() => {
      setTranslatedText(`This is a sample translated text from ${sourceLanguage} to ${targetLanguage}. When the API is implemented, the actual translation will appear here.`)
      if (sourceLanguage === 'auto') {
        setDetectedLanguage('日本語')
      }
      setIsTranslating(false)
      toast.success('翻訳が完了しました！')
    }, 2000)
  }

  const handleSwapLanguages = () => {
    if (sourceLanguage === 'auto') {
      toast.error('自動検出モードでは言語を入れ替えられません')
      return
    }
    const temp = sourceLanguage
    setSourceLanguage(targetLanguage)
    setTargetLanguage(temp)
    
    // テキストも入れ替え
    if (translatedText) {
      const tempText = inputText
      setInputText(translatedText)
      setTranslatedText(tempText)
    }
  }

  const handleQuickPair = (from: string, to: string) => {
    setSourceLanguage(from)
    setTargetLanguage(to)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(translatedText)
    toast.success('翻訳結果をコピーしました')
  }

  const getLanguageLabel = (code: string) => {
    const lang = languages.find(l => l.code === code)
    return lang ? `${lang.flag} ${lang.label}` : code
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
          翻訳
        </h1>
        <p className="text-muted-foreground mt-2">
          AIを使って自然な翻訳を生成します
        </p>
      </div>

      {/* Quick Language Pairs */}
      <Card>
        <CardHeader>
          <CardTitle>よく使う翻訳</CardTitle>
          <CardDescription>クリックして言語ペアを選択</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {popularPairs.map((pair) => (
              <Button
                key={`${pair.from}-${pair.to}`}
                variant="outline"
                size="sm"
                onClick={() => handleQuickPair(pair.from, pair.to)}
                className={`${
                  sourceLanguage === pair.from && targetLanguage === pair.to
                    ? 'border-orange-500 bg-gradient-to-r from-orange-500/10 to-red-500/10'
                    : ''
                }`}
              >
                {pair.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Language Selection */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 space-y-2">
              <Label htmlFor="source-lang">翻訳元の言語</Label>
              <Select value={sourceLanguage} onValueChange={setSourceLanguage}>
                <SelectTrigger id="source-lang">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {detectedLanguage && sourceLanguage === 'auto' && (
                <p className="text-xs text-muted-foreground">
                  検出された言語: {detectedLanguage}
                </p>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleSwapLanguages}
              disabled={sourceLanguage === 'auto'}
              className="mt-8"
            >
              <ArrowRightLeft className="h-4 w-4" />
            </Button>

            <div className="flex-1 space-y-2">
              <Label htmlFor="target-lang">翻訳先の言語</Label>
              <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                <SelectTrigger id="target-lang">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.filter(l => l.code !== 'auto').map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Translation Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>元のテキスト</CardTitle>
                <CardDescription>{getLanguageLabel(sourceLanguage)}</CardDescription>
              </div>
              {inputText && (
                <Badge variant="secondary">
                  {inputText.length}文字
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="翻訳したいテキストを入力..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={12}
              className="min-h-[300px]"
            />
            
            <Button
              onClick={handleTranslate}
              disabled={isTranslating || !inputText}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
            >
              {isTranslating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  翻訳中...
                </>
              ) : (
                <>
                  <Languages className="mr-2 h-4 w-4" />
                  翻訳する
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
                <CardTitle>翻訳結果</CardTitle>
                <CardDescription>{getLanguageLabel(targetLanguage)}</CardDescription>
              </div>
              {translatedText && (
                <Badge variant="secondary">
                  {translatedText.length}文字
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {translatedText ? (
              <div className="space-y-4">
                <div className="min-h-[300px] p-4 bg-muted/30 rounded-lg">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="whitespace-pre-wrap">{translatedText}</p>
                  </motion.div>
                </div>
                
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
                      // 音声読み上げ機能（実装予定）
                      toast.info('音声読み上げ機能は実装予定です')
                    }}
                  >
                    <Volume2 className="mr-2 h-4 w-4" />
                    読み上げ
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
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleTranslate}
                    disabled={isTranslating || !inputText}
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    再翻訳
                  </Button>
                </div>
              </div>
            ) : (
              <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center space-y-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-full blur-3xl"></div>
                    <Globe className="relative h-12 w-12 text-muted-foreground mx-auto" />
                  </div>
                  <p className="text-muted-foreground">
                    テキストを入力して翻訳ボタンを押してください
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