# JavaScriptのルール

前提：JavaScriptは明示的な指示があるときだけ使う（AGENTS.mdの鉄則）。指示がない限り、このファイルの出番はない。

## 役割分担

- HTMLとCSSで実現できることをJavaScriptで実装しない
- JavaScriptの仕事は状態の切り替えまで。見た目の変化はCSS側で定義する
- 状態はHTML要素の `data-*` 属性で表す（バリエーションの `data-variant` と同じ考え方）

```js
/* Good：JSは状態を切り替えるだけ */
header.toggleAttribute("data-scrolled", window.scrollY > 0);

/* Bad：JSで直接スタイルを書き換える */
header.style.backgroundColor = "#ffffff";
```

## ファイルと読み込み

- すべて js/site.js の1ファイルに書く。各HTMLから `<script src="js/site.js" defer></script>` で読み込む
- 機能ごとに、コメントで目的を書いてから記述する
