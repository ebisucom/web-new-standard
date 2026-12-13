// 固定ヘッダーの背景切り替え：ページの一番上以外ではdata-scrolled属性を付ける（見た目はCSS側で定義）
const header = document.querySelector(".site-header");
const onScroll = () => {
	header.toggleAttribute("data-scrolled", window.scrollY > 0);
};
onScroll();
window.addEventListener("scroll", onScroll);

// フルスクリーンメニュー：メニューボタンで開閉する
const menu = document.querySelector(".fullscreen-menu");
const openButton = document.querySelector(".site-header > .menu-button");
openButton.addEventListener("click", () => {
	menu.showModal();
});
// 閉じるボタンかメニュー内のリンクをクリックしたら閉じる
menu.addEventListener("click", (event) => {
	if (event.target.closest("a, .menu-button")) {
		menu.close();
	}
});
