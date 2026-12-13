// 固定ヘッダーの背景切り替え：ページの一番上以外ではdata-scrolled属性を付ける（見た目はCSS側で定義）
const header = document.querySelector(".site-header");
const onScroll = () => {
	header.toggleAttribute("data-scrolled", window.scrollY > 0);
};
onScroll();
window.addEventListener("scroll", onScroll);

// フルスクリーンメニュー：リンククリックで閉じる
// （開閉はHTMLのcommandfor・command属性で行う）
const menu = document.querySelector(".fullscreen-menu");
menu.addEventListener("click", (event) => {
	if (event.target.closest("a")) {
		menu.close();
	}
});
