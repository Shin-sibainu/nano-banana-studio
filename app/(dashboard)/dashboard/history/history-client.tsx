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
  TrendingUp,
  Mail,
  Hash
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
import { deleteGenerationHistory, getGenerationHistory } from '@/app/actions/generation-history'

// タイプのラベルと設定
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
  email: Mail,
  social: Hash,
  product: FileText,
  marketing: TrendingUp,
  technical: FileText,
}

interface GenerationHistory {
  id: string;
  user_id: string;
  content_type: string;
  topic: string;
  content: string;
  tokens_used: number | null;
  credits_used: number | null;
  config: any;
  created_at: string;
}

interface GenerationStats {
  totalGenerations: number;
  totalTokensUsed: number;
  totalCreditsUsed: number;
  mostUsedType: { type: string; count: number } | null;
  typeBreakdown: { [key: string]: number };
}

interface HistoryClientProps {
  initialHistory: GenerationHistory[];
  initialStats: GenerationStats | null;
}

export default function HistoryClient({ initialHistory, initialStats }: HistoryClientProps) {
  const [history, setHistory] = useState<GenerationHistory[]>(initialHistory);
  const [stats, setStats] = useState<GenerationStats | null>(initialStats);
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [selectedItem, setSelectedItem] = useState<GenerationHistory | null>(null)
  const [showDetail, setShowDetail] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  // フィルタリング
  const filteredHistory = history.filter(item => {
    const matchesSearch = searchQuery === '' ||
                         item.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filterType === 'all' || item.content_type === filterType

    return matchesSearch && matchesType
  })

  // データの再取得
  const refreshData = async () => {
    setIsLoading(true);
    try {
      const result = await getGenerationHistory(50, 0, {
        contentType: filterType === 'all' ? undefined : filterType,
        searchQuery: searchQuery || undefined
      });
      if (!result.error) {
        setHistory(result.data);
      }
    } catch (error) {
      toast.error('データの取得に失敗しました');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('コピーしました')
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const result = await deleteGenerationHistory(id);
      if (result.success) {
        setHistory(prev => prev.filter(item => item.id !== id));
        toast.success('履歴を削除しました');
      } else {
        toast.error('削除に失敗しました');
      }
    } catch (error) {
      toast.error('エラーが発生しました');
    } finally {
      setDeletingId(null);
    }
  }

  const handleViewDetail = (item: GenerationHistory) => {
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
      product: 'from-yellow-500 to-orange-500',
      marketing: 'from-indigo-500 to-purple-500',
      technical: 'from-gray-500 to-gray-600',
    }
    return colors[type] || 'from-gray-500 to-gray-600'
  }

  return (
    <div className="space-y-8">
      {/* Statistics */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                総生成数
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalGenerations}</div>
              <p className="text-xs text-muted-foreground mt-1">
                コンテンツ
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                使用クレジット
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCreditsUsed.toLocaleString()}</div>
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
              <div className="text-2xl font-bold">
                {stats.mostUsedType ? typeLabels[stats.mostUsedType.type] || stats.mostUsedType.type : '-'}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.mostUsedType ? `${stats.mostUsedType.count}回` : '0回'}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>フィルター</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  <SelectItem value="product">商品説明</SelectItem>
                  <SelectItem value="marketing">マーケティング</SelectItem>
                  <SelectItem value="technical">技術文書</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                onClick={refreshData}
                disabled={isLoading}
                className="w-full"
                variant="outline"
              >
                <Search className="mr-2 h-4 w-4" />
                {isLoading ? '検索中...' : '検索'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* History List */}
      <div className="space-y-4">
        {filteredHistory.map((item, index) => {
          const Icon = typeIcons[item.content_type] || FileText

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="hover:border-muted-foreground/50 transition-colors">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${getTypeColor(item.content_type)} text-white flex-shrink-0`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="font-semibold truncate">{item.topic}</h3>
                            <Badge variant="secondary" className="flex-shrink-0">{typeLabels[item.content_type] || item.content_type}</Badge>
                            {item.config?.model && (
                              <Badge variant="outline" className="hidden sm:inline-flex flex-shrink-0">{item.config.model}</Badge>
                            )}
                            {item.config?.language && (
                              <Badge variant="outline" className="hidden sm:inline-flex flex-shrink-0">{item.config.language}</Badge>
                            )}
                          </div>
                          {item.config && (
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              設定: {item.config.tone && `トーン: ${item.config.tone}`} {item.config.length && `・長さ: ${item.config.length}`}
                            </p>
                          )}
                          <div className="mt-2 p-3 bg-muted/30 rounded-lg">
                            <p className="text-sm line-clamp-3 whitespace-pre-wrap">{item.content}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatDate(item.created_at)}
                            </span>
                            {item.tokens_used && (
                              <span className="flex items-center gap-1">
                                <Sparkles className="h-3 w-3" />
                                <span className="hidden sm:inline">{item.tokens_used} トークン</span>
                                <span className="sm:hidden">{item.tokens_used}T</span>
                              </span>
                            )}
                            {item.credits_used && (
                              <span className="flex items-center gap-1">
                                <TrendingUp className="h-3 w-3" />
                                <span className="hidden sm:inline">{item.credits_used} クレジット</span>
                                <span className="sm:hidden">{item.credits_used}C</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 sm:h-10 sm:w-10"
                        onClick={() => handleViewDetail(item)}
                      >
                        <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 sm:h-10 sm:w-10"
                        onClick={() => handleCopy(item.content)}
                      >
                        <Copy className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 sm:h-10 sm:w-10"
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                      >
                        <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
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
                  {searchQuery || filterType !== 'all'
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
        <DialogContent className="max-w-[95vw] sm:max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {selectedItem.topic}
                  <Badge>{typeLabels[selectedItem.content_type] || selectedItem.content_type}</Badge>
                </DialogTitle>
                <DialogDescription>
                  {formatDate(selectedItem.created_at)} • {selectedItem.credits_used} クレジット使用
                  {selectedItem.config?.model && ` • ${selectedItem.config.model}`}
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="output" className="mt-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="config">設定</TabsTrigger>
                  <TabsTrigger value="output">生成結果</TabsTrigger>
                </TabsList>
                <TabsContent value="config" className="mt-4">
                  <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                    <p><strong>タイプ:</strong> {typeLabels[selectedItem.content_type] || selectedItem.content_type}</p>
                    <p><strong>トピック:</strong> {selectedItem.topic}</p>
                    {selectedItem.config && (
                      <>
                        {selectedItem.config.tone && <p><strong>トーン:</strong> {selectedItem.config.tone}</p>}
                        {selectedItem.config.language && <p><strong>言語:</strong> {selectedItem.config.language}</p>}
                        {selectedItem.config.length && <p><strong>長さ:</strong> {selectedItem.config.length}</p>}
                      </>
                    )}
                    {selectedItem.tokens_used && <p><strong>使用トークン:</strong> {selectedItem.tokens_used}</p>}
                  </div>
                </TabsContent>
                <TabsContent value="output" className="mt-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <p className="whitespace-pre-wrap">{selectedItem.content}</p>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-end gap-2 mt-6">
                <Button
                  variant="outline"
                  onClick={() => handleCopy(selectedItem.content)}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  コピー
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const blob = new Blob([selectedItem.content], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${selectedItem.topic}_${selectedItem.content_type}.txt`;
                    a.click();
                    URL.revokeObjectURL(url);
                    toast.success('ダウンロードしました');
                  }}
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