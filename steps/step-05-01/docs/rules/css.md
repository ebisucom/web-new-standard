# CSSのルール

## ファイルの構造

- すべて css/style.css の1ファイルに書く
- 冒頭で `@layer theme, base;` とレイヤー順を宣言する
- 記述順：`@layer theme`（トークン）→ `@layer base`（リセット・ベーススタイル）→ コンポーネント（@layerなし）
- コンポーネントのスタイルは@layerの中に入れない（レイヤーなし＝カスケード最上位を保つ）
- コンポーネントは書いた順にファイル末尾へ追加する。並び順に意味は持たせない（追加のたびに置き場所を判断しなくて済むように）

## トークン（CSS変数）

- 色・フォント・文字サイズ・余白は `@layer theme` の `:root` に定義したトークンを使う。コンポーネント内に生の値を書かない
- トークンは名前空間（接頭辞）で分類する：
	- 色 `--color-*`／書体 `--font-*`／文字の太さ `--font-weight-*`／文字サイズ `--text-*`／行間 `--leading-*`／余白 `--space-*`／角丸 `--radius-*`／線の太さ `--border-*`／アスペクト比 `--aspect-*`
	- 単発の値は説明的な名前（例：`--space-side` `--content-max` `--grid-content`）
- 新しいトークンの追加は勝手に行わず、提案の形で確認をとる

```css
/* Good */
.about {
	padding-block: var(--space-48);
}

/* Bad：生の値 */
.about {
	padding-block: 48px;
}
```

## コンポーネントの書き方

- 1コンポーネント＝1ブロック。コメントでコンポーネント名を書いてから記述する
- ネストには子コンビネータ `>` を使い、子要素だけに効かせる（内包される別コンポーネントへの漏れを防ぐ）
- 階層は原則2階層（コンポーネントのクラス → 子要素）。ul > li > a のようにHTML構造上中間要素が必須の場合は、`>` で連結されている限り3階層まで可
- BEMなどの命名規則は使わない。コンポーネント名の重複禁止と `>` ルールで代替する

```css
/* Good */
/* CTA */
.cta {
	> p { font-size: var(--text-16); }
}

/* Bad：> がないと .cta 内に置いた別のコンポーネントの p にも効いてしまう */
.cta {
	p { font-size: var(--text-16); }
}
```

- 最大幅＋中央配置などのレイアウトは共通クラス（.container等）にせず、コンポーネントごとに都度書く（値はトークンを使う）

```css
/* Good：コンポーネントごとに書く */
.about {
	display: grid;
	grid-template-columns: var(--grid-content);
}

.services {
	display: grid;
	grid-template-columns: var(--grid-content);
}
```

## バリエーション

- コンポーネントの見た目のバリエーションは data-variant 属性で表す（例：`<ul class="menu-list" data-variant="stacked">`）
- BEM的なモディファイアのクラス（.menu-list--stacked 等）は作らない
- デフォルトの見た目はコンポーネントのクラスに直接書き、属性なしで使えるようにする
- バリエーションのスタイルは `&[data-variant="…"]` のネストで書く（`&` は同じ要素を指すため、ネストの階層には数えない）

```css
/* Good */
/* Menu list */
.menu-list {
	/* デフォルトのスタイル */
	display: flex;

	/* バリエーションのスタイル */
	&[data-variant="stacked"] {
		flex-direction: column;
	}
}

/* Bad：BEM的なモディファイアのクラス */
.menu-list--stacked { ... }
```

## 用途ごとの既定手段

Baselineは「使える機能か」の判定基準であり、「何を使うか」は決めてくれない。用途ごとの手段を以下に固定する。

- 要素の並びは grid を基本にし、flex の機能のほうが適切な場合だけ flex を使う
- position は、要素を通常のフローから外すときだけ使う（画面上部に固定するヘッダーなど）
- 要素の並びを float・table で組まない
- 中央配置は grid（`place-items: center`）または flex で行う
- 画像・ボックスの比率固定は `aspect-ratio` を使う（paddingによる比率ハックを使わない）
- 要素間の間隔は `gap` を優先する

## セクションの左右余白とコンテンツ幅

- 画面の端まで広げる要素（左右の余白部分も使って表示する要素）がないセクションは、左右のpaddingを `var(--space-side)` にする（デフォルト）
- 画面の端まで広げる要素があるセクションは3列グリッドで組む。2列目（コンテンツ）を最大幅（--content-max）に制限するなら `var(--grid-content)`、制限しないなら `var(--grid-screen)` を grid-template-columns に使う。子はデフォルトで2列目（`grid-column: 2 / -2`）に配置し、画面の端まで広げる要素だけ配置先を変える（`1 / -2` `2 / -1` など）
- この3列グリッドに column-gap は足さない（左右の余白が --space-side より広くなる。縦方向の間隔は row-gap で取る）
- どの形にも当てはまらない場合は、別設定を提案の形で確認してから採用する

## レスポンシブ

- モバイルファーストで書く。モバイル用のスタイルをデフォルトとし、デスクトップ用は `@media (width >= 768px)` で上書きする
- メディアクエリは範囲記法（`width >= 768px`、`width < 375px`）で統一する。接頭辞記法（`min-width: 768px` など）は使わない
- ブレークポイントは原則768pxのみ。追加が必要な場合は提案の形で確認をとる
- コンテナクエリは使わない

## アクセシビリティ

- 位置・大きさ・回転など動きを伴うアニメーション・トランジション（色・不透明度だけの変化は除く）は `@media (prefers-reduced-motion: no-preference)` の中に書く
- フォーカスリングを消さない（`outline: none` を書かない）
- フォーカス表示を調整するときは `:focus-visible` に対して行う（`:focus` に直接書かない）

## 禁止事項

- `!important` を使わない
- idセレクタでスタイルを当てない
- HTML側にインラインスタイル（style属性）を書かない
