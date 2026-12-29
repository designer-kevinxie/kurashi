# KURASHI

架空のライフスタイルブランド「KURASHI」の公式サイトを想定した、自主制作のポートフォリオ作品です。
企画・デザイン（Figma）・コーディングまで一人で担当しました。
This is a self-produced portfolio piece simulating the official website for a fictional lifestyle brand, 'KURASHI'. I handled everything from planning and design (Figma) to coding by myself.

**デモ:** https://designer-kevinxie.github.io/kurashi/

## 概要

- 陶器やリネンなどの日用品を扱うブランドサイトのトップページ（1ページ構成）(The top page (single-page layout) of a brand website dealing in everyday goods such as pottery and linen.)
- セクション: ヘッダー / ヒーローカルーセル / ブランド紹介 / 特徴 / FAQ / フッター (Sections: Header / Hero Carousel / Brand Introduction / Features / FAQ / Footer)
- デスクトップとスマートフォン（390px）の両方に対応したレスポンシブデザイン (Responsive design supporting both desktop and smartphones (390px))

## 使用技術

- HTML / CSS / Vanilla JavaScript（フレームワーク不使用）
- Figma（デザインシステム・コンポーネント設計）
- Google Fonts（Noto Serif JP / Noto Sans JP）

## デザインのポイント

- オフホワイトを基調とした落ち着いた配色と、明朝体の見出しで「静かで長く使える道具」というブランドの世界観を表現(Expressing the brand's worldview of 'quiet, long-lasting tools' through a calm color scheme based on off-white and Mincho-style headings.)
- 余白と文字の階層を大切にし、影・角丸・グラデーションを使わないフラットな表現に統一(Valuing whitespace and typographic hierarchy, unified in a flat aesthetic without shadows, rounded corners, or gradients.)
- カラーや文字サイズは CSS カスタムプロパティで一元管理し、デザインシステムとして運用(Manage colors and font sizes centrally using CSS custom properties, and operate them as a design system.)

## 実装のポイント

- **ヒーローカルーセル**: 自動再生・インジケーター連動・クリックで切り替え・ホバーで一時停止。CSS Grid の同セル重ねでフェードを実現(Hero Carousel: Auto-play, indicator synchronization, click-to-switch, and pause on hover. Fade effects are achieved by stacking cells in the same CSS Grid.)
- **ハンバーガーメニュー**: アイコンが × に変形し、メニュー項目が順に浮かび上がるアニメーション。`aria-expanded` の同期、Esc キー・リンククリックでのクローズ、背景スクロールのロックに対応(Hamburger menu: An animation where the icon transforms into an "X" and menu items fade in sequentially. Supports aria-expanded synchronization, closing via the Escape key or link clicks, and background scroll locking.)
- **FAQ アコーディオン**: 同時に開くのは1つだけ。`grid-template-rows: 0fr → 1fr` で高さアニメーションを実装(FAQ Accordion: Only one can be open at a time. Height animation implemented using grid-template-rows: 0fr → 1fr)
- **スクロールフェードイン**: IntersectionObserver で要素が画面に入ったタイミングを検知し、一度だけ再生(Scroll fade-in: Uses IntersectionObserver to detect when elements enter the screen, playing only once.)
- **レスポンシブ**: 768px 以下でヒーローは画像上・テキスト下の縦積みに切り替え、About は `display: contents` と `order` で要素順を変更(Responsive: Below 768px, the hero section switches to a vertical layout with the image on top and text below, while the About section uses display: contents and order to change the element sequence.)

## 制作期間

約2週間（企画・デザイン・コーディング）

## ディレクトリ構成

```
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
```
