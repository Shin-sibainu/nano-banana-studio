'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  History,
  FileText,
  Languages,
  FileEdit,
  Clock,
  Search,
  Filter,
  Copy,
  Trash2,
  Eye,
  Download,
  ChevronDown,
  Sparkles,
  TrendingUp
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// ダミーデータ
const historyData = [
  {
    id: '1',
    type: 'blog',
    title: 'AIの未来について',
    input: 'AIの未来についてのブログ記事を書いてください',
    output: 'AIは急速に進化している技術であり、私たちの生活のあらゆる側面に大きな影響を与えています...',
    model: 'gemini-1.5-flash',
    tokensUsed: 1234,
    createdAt: '2024-01-15T10:30:00',
  },
  {
    id: '2',
    type: 'translate',
    title: '日本語 → 英語',
    input: 'こんにちは、元気ですか？',
    output: 'Hello, how are you?',
    model: 'gemini-1.5-flash',
    tokensUsed: 156,
    createdAt: '2024-01-15T09:15:00',
  },
  {
    id: '3',
    type: 'improve',
    title: 'ビジネスメールの改善',
    input: 'お世話になります。明日の会議についてですが...',
    output: 'お世話になっております。明日の会議につきまして、以下の点をご確認いただけますでしょうか...',
    model: 'gemini-1.5-pro',
    tokensUsed: 789,
    createdAt: '2024-01-14T16:45:00',
  },
  {
    id: '4',
    type: 'email',
    title: 'クライアント向け提案メール',
    input: '新サービスの提案メール',
    output: '拝啓 〇〇様\n\nいつもお世話になっております。この度は弊社の新サービスについてご提案させていただきたく...',
    model: 'gemini-1.5-flash',
    tokensUsed: 567,
    createdAt: '2024-01-14T14:20:00',
  },
  {
    id: '5',
    type: 'social',
    title: 'Twitter投稿文',
    input: '新製品発表のツイート',
    output: '🎉 ついに発表！革新的な新製品が登場。\n\n✨ 特徴\n・高速処理\n・直感的UI\n・手頃な価格\n\n詳細はこちら→ [URL]\n\n#新製品 #イノベーション',
    model: 'gemini-1.5-flash',
    tokensUsed: 234,
    createdAt: '2024-01-14T11:00:00',
  },
]

const typeLabels: { [key: string]: string } = {
  blog: 'ブログ',
  email: 'メール',
  social: 'SNS',
  product: '商品説明',
  marketing: 'マーケティング',
  technical: '技術文書',
  translate: '翻訳',
  improve: '改善',
}

const typeIcons: { [key: string]: any } = {
  blog: FileText,
  translate: Languages,
  improve: FileEdit,
  email: FileText,
  social: TrendingUp,
}

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterModel, setFilterModel] = useState('all')
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [showDetail, setShowDetail] = useState(false)

  const filteredHistory = historyData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.input.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.output.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filterType === 'all' || item.type === filterType
    const matchesModel = filterModel === 'all' || item.model === filterModel
    
    return matchesSearch && matchesType && matchesModel
  })

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('コピーしました')
  }

  const handleDelete = (id: string) => {
    toast.success('履歴を削除しました')
  }

  const handleViewDetail = (item: any) => {
    setSelectedItem(item)
    setShowDetail(true)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    
    if (date.toDateString() === today.toDateString()) {
      return `今日 ${date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}`
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `昨日 ${date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}`
    } else {
      return date.toLocaleDateString('ja-JP', { 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      blog: 'from-blue-500 to-cyan-500',
      translate: 'from-green-500 to-emerald-500',
      improve: 'from-purple-500 to-pink-500',
      email: 'from-orange-500 to-red-500',
      social: 'from-pink-500 to-rose-500',
    }
    return colors[type] || 'from-gray-500 to-gray-600'
  }

  // 統計情報
  const totalTokens = historyData.reduce((sum, item) => sum + item.tokensUsed, 0)
  const totalGenerations = historyData.length
  const mostUsedType = Object.entries(
    historyData.reduce((acc: { [key: string]: number }, item) => {
      acc[item.type] = (acc[item.type] || 0) + 1
      return acc
    }, {})
  ).sort((a, b) => b[1] - a[1])[0]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
          生成履歴
        </h1>
        <p className="text-muted-foreground mt-2">
          過去に生成したコンテンツを管理・再利用
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              総生成数
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalGenerations}</div>
            <p className="text-xs text-muted-foreground mt-1">
              コンテンツ
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              使用トークン
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTokens.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              合計
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              最も使用
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{typeLabels[mostUsedType?.[0]] || '-'}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {mostUsedType?.[1] || 0}回
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>フィルター</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">検索</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="キーワードで検索..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="type-filter">タイプ</Label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger id="type-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">すべて</SelectItem>
                  <SelectItem value="blog">ブログ</SelectItem>
                  <SelectItem value="email">メール</SelectItem>
                  <SelectItem value="social">SNS</SelectItem>
                  <SelectItem value="translate">翻訳</SelectItem>
                  <SelectItem value="improve">改善</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="model-filter">モデル</Label>
              <Select value={filterModel} onValueChange={setFilterModel}>
                <SelectTrigger id="model-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">すべて</SelectItem>
                  <SelectItem value="gemini-1.5-flash">Gemini 1.5 Flash</SelectItem>
                  <SelectItem value="gemini-1.5-pro">Gemini 1.5 Pro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* History List */}
      <div className="space-y-4">
        {filteredHistory.map((item, index) => {
          const Icon = typeIcons[item.type] || FileText
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="hover:border-muted-foreground/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${getTypeColor(item.type)} text-white`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{item.title}</h3>
                            <Badge variant="secondary">{typeLabels[item.type]}</Badge>
                            <Badge variant="outline">{item.model}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {item.input}
                          </p>
                          <div className="mt-2 p-3 bg-muted/30 rounded-lg">
                            <p className="text-sm line-clamp-3">{item.output}</p>
                          </div>
                          <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatDate(item.createdAt)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Sparkles className="h-3 w-3" />
                              {item.tokensUsed} トークン
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleViewDetail(item)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleCopy(item.output)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}

        {filteredHistory.length === 0 && (
          <Card>
            <CardContent className="py-12">
              <div className="text-center space-y-3">
                <History className="h-12 w-12 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground">
                  {searchQuery || filterType !== 'all' || filterModel !== 'all'
                    ? '検索条件に一致する履歴がありません'
                    : '生成履歴がまだありません'}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Detail Dialog */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {selectedItem.title}
                  <Badge>{typeLabels[selectedItem.type]}</Badge>
                </DialogTitle>
                <DialogDescription>
                  {formatDate(selectedItem.createdAt)} • {selectedItem.tokensUsed} トークン • {selectedItem.model}
                </DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="output" className="mt-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="input">入力</TabsTrigger>
                  <TabsTrigger value="output">出力</TabsTrigger>
                </TabsList>
                <TabsContent value="input" className="mt-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <p className="whitespace-pre-wrap">{selectedItem.input}</p>
                  </div>
                </TabsContent>
                <TabsContent value="output" className="mt-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <p className="whitespace-pre-wrap">{selectedItem.output}</p>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-end gap-2 mt-6">
                <Button
                  variant="outline"
                  onClick={() => handleCopy(selectedItem.output)}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  コピー
                </Button>
                <Button
                  variant="outline"
                  onClick={() => toast.info('ダウンロード機能は実装予定です')}
                >
                  <Download className="mr-2 h-4 w-4" />
                  ダウンロード
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}