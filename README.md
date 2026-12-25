# ~/personal-lab (Personal Site)

Astro + React + Tailwind CSS + MDX で構築した、テック・ターミナル風（ダークモード）の個人サイトです。  
GitHub Pages（`https://<ユーザー名>.github.io`）で完全無料・自動デプロイ運用できます。

## ディレクトリ構成

- `src/data/stack.ts` — 技術スタック一覧（ここに追記するだけでトップに反映）
- `src/content/apps/` — 自作アプリの紹介記事（`.md` / `.mdx`）
- `src/content/notes/` — 思考方法・設計メモ・開発ログ（`.md` / `.mdx`）
- `src/components/` — ページ内で動かせる React Web アプリ部品（`.tsx`）
- `src/pages/playground.astro` — 動く Web アプリの実験場
- `src/pages/privacy.astro` — アプリ公開用プライバシーポリシー雛形
- `.github/workflows/deploy.yml` — GitHub Pages 自動デプロイ設定

## ローカル起動コマンド

```bash
npm run dev      # 開発サーバー起動 (http://localhost:4321)
npm run build    # 本番ビルド確認 (./dist に出力)
npm run preview  # ビルド結果のプレビュー
```

## GitHub Pages への公開手順

1. `astro.config.mjs` の `site` を自分の URL（`https://<ユーザー名>.github.io`）に変更する
2. GitHub で `<ユーザー名>.github.io` という **Public** リポジトリを作成する
3. このフォルダで Git 初期化＆ push する:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial personal site"
   git remote add origin https://github.com/<ユーザー名>/<ユーザー名>.github.io.git
   git push -u origin main
   ```
4. GitHub リポジトリの **Settings → Pages → Source** を **GitHub Actions** に変更する
5. 以降、`main` に push するたびに自動でビルド＆公開されます！
