import Link from "next/link";
import { Zap, Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/40 border-t">
      <div className="container max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <Zap className="h-5 w-5 text-primary" />
              <span>Speed Build</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              包括的なスターターキットで、モダンなWebアプリケーションを短時間で構築できます。
            </p>
          </div>
          
          <div>
            <h3 className="font-medium text-sm mb-4">製品情報</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  機能
                </Link>
              </li>
              <li>
                <Link href="#benefits" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  メリット
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  料金プラン
                </Link>
              </li>
              <li>
                <Link href="#faqs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  よくある質問
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-sm mb-4">リソース</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ドキュメント
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  GitHubリポジトリ
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  スターターテンプレート
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  チュートリアル
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-sm mb-4">お問い合わせ</h3>
            <div className="flex space-x-4 mb-4">
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              ご質問がありますか？<br />
              <Link href="mailto:contact@speedbuild.dev" className="underline hover:text-foreground">
                contact@speedbuild.dev
              </Link>
            </p>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Speed Build. 無断転載を禁じます。
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground">
              プライバシーポリシー
            </Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground">
              利用規約
            </Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground">
              Cookieポリシー
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}