---
title: この個人サイトの技術構成と選んだ理由
summary: GitHub Pages × Astro × React × Tailwind CSS を選んだ判断基準と、日々の運用フローのメモ。
publishedAt: 2026-12-24
tags:
  - Astro
  - GitHub Pages
  - 設計メモ
stage: evergreen
---

## なぜこの構成にしたか

個人サイトを長く楽しく続けるために、以下の4つを軸に技術を選定しました。

- **無料かつ安全性が高い**: GitHub Pages（静的サイト）なのでサーバー管理不要、意図しない課金リスクもゼロ
- **構築そのものを楽しめる**: コードベースで自由にカスタマイズできる
- **AI と相性が良い**: Astro + TypeScript + Tailwind CSS + Markdown の構造はシンプルで AI が全体像を把握しやすい
- **Web アプリをページ内で動かせる**: React コンポーネントを `.mdx` や専用ページに差し込むだけで動くデモを公開できる

## 日々の更新フロー

1. 技術スタックの追記 → `src/data/stack.ts` を編集
2. 思考ログの追加 → `src/content/notes/` に `.md` / `.mdx` を追加
3. アプリ紹介の追加 → `src/content/apps/` に `.md` / `.mdx` を追加
4. 動く Web アプリの追加 → `src/components/` に `.tsx` を作り、記事や `/playground` に配置

`main` ブランチへ push するだけで GitHub Actions が自動ビルド＆デプロイしてくれます。
