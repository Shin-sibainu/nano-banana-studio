'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ImageIcon,
  Download,
  Loader2,
  Sparkles,
  Settings2,
  RefreshCw,
  Zap,
  Palette,
  Frame,
  Wand2,
  Share2,
  Heart,
  Clock,
  TrendingUp,
  Image as ImageLucide
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import Image from 'next/image';
import { generateImageWithGemini } from '@/app/actions/image';
import { AuthDialog } from '@/components/AuthDialog';

const imageStyles = [
  {
    value: 'realistic',
    label: 'リアル',
    icon: '📷',
    description: '写真のようなリアルな画像',
    gradient: 'from-gray-500 to-slate-600'
  },
  {
    value: 'anime',
    label: 'アニメ',
    icon: '🎌',
    description: '日本のアニメスタイル',
    gradient: 'from-pink-500 to-purple-600'
  },
  {
    value: 'illustration',
    label: 'イラスト',
    icon: '🎨',
    description: 'アート風のイラスト',
    gradient: 'from-orange-500 to-yellow-500'
  },
  {
    value: 'watercolor',
    label: '水彩画',
    icon: '🖌️',
    description: '柔らかい水彩画風',
    gradient: 'from-blue-400 to-cyan-500'
  },
  {
    value: 'oil-painting',
    label: '油絵',
    icon: '🎭',
    description: 'クラシックな油絵風',
    gradient: 'from-amber-600 to-orange-700'
  },
  {
    value: '3d-render',
    label: '3Dレンダー',
    icon: '🎮',
    description: '3DCGのような表現',
    gradient: 'from-purple-500 to-indigo-600'
  },
  {
    value: 'minimalist',
    label: 'ミニマル',
    icon: '⚪',
    description: 'シンプルでモダン',
    gradient: 'from-gray-400 to-gray-600'
  },
  {
    value: 'abstract',
    label: '抽象画',
    icon: '🌀',
    description: '抽象的な芸術作品',
    gradient: 'from-red-500 to-pink-600'
  },
];

const aspectRatios = [
  { value: '1:1', label: '1:1', description: '正方形', width: 1024, height: 1024 },
  { value: '16:9', label: '16:9', description: 'ワイド', width: 1344, height: 768 },
  { value: '9:16', label: '9:16', description: '縦長', width: 768, height: 1344 },
  { value: '4:3', label: '4:3', description: '標準', width: 1024, height: 768 },
];

const promptExamples = [
  {
    category: 'ファンタジー',
    prompts: [
      '魔法の森、輝く蝶々、月光、幻想的',
      '浮遊する島、雲の上、夕焼け空',
      'ドラゴン、炎、古代の城、壮大な'
    ]
  },
  {
    category: '風景',
    prompts: [
      '桜満開、富士山、春の朝',
      'オーロラ、雪山、星空、神秘的',
      '熱帯のビーチ、夕日、ヤシの木'
    ]
  },
  {
    category: 'サイバーパンク',
    prompts: [
      'ネオン街、雨の夜、未来都市',
      'ロボット、ホログラム、暗い路地',
      'サイバー忍者、日本、テクノロジー'
    ]
  }
];

interface ImageGenerationClientProps {
  initialCredits?: number;
}

export function ImageGenerationClient({ initialCredits = 0 }: ImageGenerationClientProps) {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [style, setStyle] = useState('realistic');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [quality, setQuality] = useState([80]);
  const [creativity, setCreativity] = useState([50]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [enhancePrompt, setEnhancePrompt] = useState(true);
  const [creditsRemaining, setCreditsRemaining] = useState(initialCredits);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) {
      toast.error('プロンプトを入力してください');
      return;
    }

    setIsGenerating(true);

    try {
      const result = await generateImageWithGemini(prompt, {
        style,
        aspectRatio,
        quality: quality[0],
        negativePrompt: negativePrompt || undefined,
        enhancePrompt,
        numberOfImages: 1,
      });

      if (result.success && result.images) {
        setGeneratedImages(result.images);
        setCreditsRemaining(result.creditsRemaining || 0);
        toast.success('画像を生成しました！');
        // ヘッダーのクレジット表示を更新
        router.refresh();
      } else {
        // ログインが必要な場合は認証ダイアログを表示
        if (result.error === "ログインが必要です") {
          setAuthDialogOpen(true);
        } else {
          toast.error(result.error || '画像生成に失敗しました');
        }
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async (imageUrl: string, index: number) => {
    try {
      // ファイル名を生成（日本語対応）
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').substring(0, 19);
      const fileName = `AI生成画像_${timestamp}_${index + 1}.png`;

      // Data URLの場合の処理
      if (imageUrl.startsWith('data:')) {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        // APIプロキシ経由でダウンロード（CORS回避）
        const response = await fetch(`/api/download/image?url=${encodeURIComponent(imageUrl)}`);

        if (!response.ok) {
          throw new Error('Download failed');
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }
      toast.success(`画像${index + 1}をダウンロードしました`);
    } catch (error) {
      console.error('Download error:', error);
      toast.error('ダウンロードに失敗しました');
    }
  };

  const handlePromptExample = (example: string) => {
    setPrompt(example);
  };

  return (
    <div className="space-y-8">
      {/* Header Section with gradient background */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl blur-3xl" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
                AI画像生成
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                Gemini 2.5 Flash Imageで高品質な画像を生成
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                variant="outline"
                className="border-purple-500/20 px-4 py-2"
              >
                <Zap className="h-4 w-4 mr-2 text-purple-500" />
                <span className="text-sm font-medium">
                  残り {creditsRemaining} クレジット
                </span>
              </Badge>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Style Selection Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-purple-500" />
              画像スタイルを選択
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {imageStyles.map((s) => (
                <motion.button
                  key={s.value}
                  onClick={() => setStyle(s.value)}
                  className={`relative p-4 rounded-xl border-2 transition-all ${
                    style === s.value
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-border hover:border-purple-500/50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-2xl">{s.icon}</span>
                    <span className="font-medium">{s.label}</span>
                    <span className="text-xs text-muted-foreground">
                      {s.description}
                    </span>
                  </div>
                  {style === s.value && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-10 rounded-xl`} />
                  )}
                </motion.button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section - 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-purple-500" />
                  プロンプト入力
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Main Prompt */}
                <div className="space-y-2">
                  <Label htmlFor="prompt" className="text-base font-medium">
                    描きたい画像の説明 <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="prompt"
                    placeholder="例：夕暮れの富士山、桜の花びらが舞う、幻想的な雰囲気、高解像度、プロフェッショナル写真..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] resize-none border-border/50 focus:border-purple-500/50"
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      詳細に描写するほど、より良い結果が得られます
                    </p>
                    <div className="flex items-center gap-2">
                      <Switch
                        id="enhance"
                        checked={enhancePrompt}
                        onCheckedChange={setEnhancePrompt}
                      />
                      <Label htmlFor="enhance" className="text-xs cursor-pointer">
                        プロンプト自動強化
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Aspect Ratio Selection */}
                <div className="space-y-2">
                  <Label className="text-base font-medium flex items-center gap-2">
                    <Frame className="h-4 w-4" />
                    アスペクト比
                  </Label>
                  <div className="grid grid-cols-4 gap-2">
                    {aspectRatios.map((ratio) => (
                      <Button
                        key={ratio.value}
                        variant={aspectRatio === ratio.value ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setAspectRatio(ratio.value)}
                        className="flex flex-col items-center gap-1 h-auto py-2"
                      >
                        <span className="font-semibold">{ratio.label}</span>
                        <span className="text-xs opacity-70">{ratio.description}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Advanced Settings */}
                <div className="space-y-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="flex items-center gap-2"
                  >
                    <Settings2 className="h-4 w-4" />
                    詳細設定 {showAdvanced ? '▲' : '▼'}
                  </Button>

                  {showAdvanced && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4 pl-6 border-l-2 border-purple-500/20"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="negative" className="text-sm">
                          ネガティブプロンプト（除外したい要素）
                        </Label>
                        <Textarea
                          id="negative"
                          placeholder="例：低品質、ぼやけた、歪んだ、テキスト、ウォーターマーク..."
                          value={negativePrompt}
                          onChange={(e) => setNegativePrompt(e.target.value)}
                          className="min-h-[60px] resize-none text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm">
                            品質: {quality[0]}%
                          </Label>
                          <Slider
                            value={quality}
                            onValueChange={setQuality}
                            max={100}
                            min={50}
                            step={10}
                            className="w-full"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm">
                            創造性: {creativity[0]}%
                          </Label>
                          <Slider
                            value={creativity}
                            onValueChange={setCreativity}
                            max={100}
                            min={0}
                            step={10}
                            className="w-full"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Generate Button */}
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt}
                  size="lg"
                  className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 hover:from-purple-600 hover:via-pink-600 hover:to-indigo-600 text-white shadow-lg"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      画像を生成中...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      画像を生成
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Generated Images */}
          {generatedImages.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <ImageLucide className="h-5 w-5 text-purple-500" />
                      生成結果
                    </span>
                    <Button
                      onClick={handleGenerate}
                      variant="outline"
                      size="sm"
                    >
                      <RefreshCw className="mr-2 h-4 w-4" />
                      再生成
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4">
                    {generatedImages.map((image, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="relative group"
                      >
                        <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                          <Image
                            src={image}
                            alt={`Generated image ${index + 1}`}
                            width={512}
                            height={512}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                          <Button
                            onClick={() => handleDownload(image, index)}
                            size="sm"
                            variant="secondary"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>

        {/* Sidebar - 1 column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-6"
        >
          {/* Prompt Examples */}
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-500" />
                インスピレーション
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="ファンタジー" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="ファンタジー">ファンタジー</TabsTrigger>
                  <TabsTrigger value="風景">風景</TabsTrigger>
                  <TabsTrigger value="サイバーパンク">サイバー</TabsTrigger>
                </TabsList>
                {promptExamples.map((category) => (
                  <TabsContent
                    key={category.category}
                    value={category.category}
                    className="space-y-2 mt-4"
                  >
                    {category.prompts.map((example, i) => (
                      <button
                        key={i}
                        onClick={() => handlePromptExample(example)}
                        className="text-left text-sm p-3 rounded-lg hover:bg-purple-500/10 transition-colors w-full border border-transparent hover:border-purple-500/20"
                      >
                        <span className="text-purple-500 mr-2">→</span>
                        {example}
                      </button>
                    ))}
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>

          {/* Usage Stats */}
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-purple-500" />
                今日の使用状況
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <ImageLucide className="h-3 w-3" />
                  生成枚数
                </span>
                <span className="text-sm font-medium">12 / 100</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: '12%' }} />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  最後の生成
                </span>
                <span className="text-sm font-medium">2分前</span>
              </div>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="border-purple-500/20 bg-purple-500/5">
            <CardHeader>
              <CardTitle className="text-base">💡 プロのヒント</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>• Gemini 2.5 Flash Imageは詳細な説明が効果的</p>
              <p>• 「masterpiece, best quality」を追加で品質向上</p>
              <p>• 照明：「golden hour」「studio lighting」</p>
              <p>• アングル：「wide shot」「close-up」「aerial view」</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Auth Dialog */}
      <AuthDialog
        open={authDialogOpen}
        onOpenChange={setAuthDialogOpen}
        redirectTo="/dashboard/image"
        preventRedirect={false}
      />
    </div>
  );
}