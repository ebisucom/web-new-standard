# BOARDS コーポレートサイト

文具・事務用品を扱う会社「BOARDS」のコーポレートサイト。ネイティブなHTMLとCSSで構築する（フレームワーク・ビルドツールは使わない）。

## 鉄則（常に守ること）

- HTMLとCSSのみで実装する。JavaScriptは明示的な指示があるときだけ使う
- Sass等のプリプロセッサは使わない。ネスト・変数はネイティブCSSの機能を使う
- 使用するHTML/CSSの機能は Baseline「Widely available」を基準に判断する。満たさない機能を使いたい場合は提案の形で確認をとる

## 詳細ルール（該当する作業の前に必ず読むこと）

- HTMLを書く・変更する → docs/rules/html.md
- CSSを書く・変更する → docs/rules/css.md
- JavaScriptを書く・変更する → docs/rules/js.md

## プロジェクトの文書（何を作るかに迷ったら読むこと）

- サイトの目的・ゴール・要件 → docs/requirements.md
- サイトマップ・伝える順序・セクション構成・見出し構造 → docs/information-architecture.md
- デザインカンプ → Figma　※実装の構造や手段はカンプの見た目から推測せず、docs/rules の既定に従う

## ファイル構成

- HTML：ページ単位で1ファイル（*.html）
- CSS：css/style.css の1ファイルに記述
- JavaScript：js/site.js の1ファイルに記述
- 画像：images/ 以下
- 文書：docs/ 以下（要件定義・情報設計は直下、コードのルールは docs/rules/）
