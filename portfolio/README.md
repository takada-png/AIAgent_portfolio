# IT専門学校 学生向けポートフォリオサイト

就職活動用のポートフォリオサイトです。Supabaseからプロジェクト実績を動的に取得して表示します。

## 📁 ファイル構成

```
portfolio/
├── index.html      # メインHTMLファイル
├── style.css       # スタイルシート
├── script.js       # JavaScript（Supabase連携）
└── README.md       # このファイル
```

## 🚀 使い方

### 1. ローカルで開く

ブラウザで `index.html` を開くだけで動作します。

```bash
# ブラウザで開く（例: Chrome）
google-chrome portfolio/index.html

# または、簡易HTTPサーバーを起動
cd portfolio
python3 -m http.server 8000
# http://localhost:8000 にアクセス
```

### 2. カスタマイズ

#### プロフィール情報の変更

`index.html` の以下のセクションを編集してください：

- **名前**: `.hero-title` （現在: 高田 天）
- **自己紹介**: `.hero-description`, `.about-text`
- **学校情報**: `.about-info`
- **連絡先**: `.contact-item` のメールアドレス、GitHub、LinkedInのURL

#### スキルの追加・削除

`index.html` の `#skills` セクションで、`.skill-tag` を追加・削除できます。

#### デザインの変更

`style.css` の `:root` セクションでカラーテーマを変更できます：

```css
:root {
    --primary-color: #2563eb;    /* メインカラー */
    --secondary-color: #1e40af;  /* セカンダリカラー */
    /* ...他の色設定 */
}
```

## 🗄️ Supabase連携

プロジェクト実績は、Supabase の `portfolio_20260128` テーブルから自動的に取得されます。

### データベース構造

| カラム名 | 型 | 説明 |
|---------|-----|------|
| id | integer | 主キー |
| no | integer | プロジェクト番号 |
| project_name | text | プロジェクト名 |
| period | text | 期間 |
| overview | text | 概要 |
| technologies | text | 使用技術（改行またはカンマ区切り） |
| role | text | 担当役割 |
| team_size | text | チーム規模 |
| achievements | text | 成果・成果物 |
| created_at | timestamp | 作成日時 |

### APIキーの変更

別のSupabaseプロジェクトを使用する場合は、`script.js` の設定を変更してください：

```javascript
const SUPABASE_URL = 'あなたのSupabaseプロジェクトURL';
const SUPABASE_ANON_KEY = 'あなたのanon公開キー';
```

## 🌐 デプロイ

### GitHub Pages

1. GitHubリポジトリを作成
2. `portfolio/` フォルダの内容をリポジトリにプッシュ
3. リポジトリの Settings > Pages で公開

### Netlify / Vercel

1. `portfolio/` フォルダをドラッグ&ドロップでアップロード
2. 自動的にデプロイされます

## ✨ 特徴

- **レスポンシブデザイン**: スマートフォン、タブレット、PCに対応
- **モダンなUI**: グラデーション、シャドウ、アニメーション
- **動的データ読み込み**: Supabaseから最新のプロジェクト情報を取得
- **スムーススクロール**: ナビゲーションクリックで滑らかにスクロール
- **アニメーション**: スクロールに応じた要素の表示アニメーション

## 🎨 デザインコンセプト

- **プロフェッショナル**: 就職活動に適した落ち着いたデザイン
- **見やすさ重視**: 情報が整理されて読みやすいレイアウト
- **技術力のアピール**: モダンな技術を使用した実装

## 📝 カスタマイズのヒント

1. **写真の追加**: プロフィールセクションに顔写真や作品のスクリーンショットを追加
2. **SNSアイコン**: Font Awesomeなどのアイコンライブラリを追加
3. **ブログセクション**: 技術ブログへのリンクを追加
4. **ダークモード**: CSS変数を使用してダークモードを実装
5. **多言語対応**: 英語版のポートフォリオを作成

## 🔒 セキュリティ

- XSS対策として、ユーザー入力データは `escapeHtml()` 関数でエスケープ処理されています
- Supabaseの公開キー（anon key）を使用しているため、読み取り専用のアクセスのみが可能です

## 📱 対応ブラウザ

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## 🤝 貢献

改善提案やバグ報告は大歓迎です！

## 📄 ライセンス

個人利用・商用利用ともに自由に使用できます。

---

**Built with ❤️ using Claude Code and Supabase**
