# 侧边栏布局 / Sidebar layouts

ID: sidebar-styles
分类: 设计技巧
标签: 导航, 分割式, 悬浮式, 内嵌式, 折叠, 移动端抽屉

表格需要让出一列放导航，地图需要保持原位。先决定侧边栏收起时，主内容要不要跟着变宽。

## 来源媒体
- [视频 · @Kubai087](https://x.com/Kubai087/status/2135538377545900439)

## 解释（本站整理）
分割式把导航和内容并排放在同一层，用细线隔开，常见于控制台。悬浮式把导航盖在画布上，收起后露出原位的地图或画布。内嵌式让导航留在背景上，列表和详情各占一张并排的内容卡片。

## 适用场景
设计桌面应用的主导航，或要在同一屏中兼顾导航、列表和详情。

## 怎么用
- 用一张真实页面测试展开和收起。表格可以多显示几列，地图上的目标则应留在原位。
- 让折叠按钮在两种状态下保持同一高度。打开详情空间不足时，先收起导航，再决定是否把详情切到单独页面。
- 在手机上优先保留几个高频入口，可用底部标签栏。其余导航按数量放进抽屉或全屏菜单，关闭后把焦点还给触发按钮。

## 应避免的问题
直接把桌面三栏等比缩窄，导致用户打开详情后连列表标题也读不完整。

## 作者原帖指令与提示词（@Kubai087）
Rework the sidebar in my product. Most are a grey column with a border, whatever the page beside them holds; they jump when folded and are an afterthought on a phone. Decide one thing first: which layer is on top, the sidebar or the page? That answer sets its surface, its edges, how it folds and how a second pane opens. There are three: Floating (the sidebar lies on the page), Divided (both share one level) and Inset (the page is a card on top of the sidebar's ground).

Work only on my product, with what it already has. This is a change to my code, not a demo or a redesign:
- Keep my navigation items, their order, names, icons and routes. Use my components, colours, fonts and tokens; no new dependency unless I ask.
- Change the shared layout once, not each page.
- The values below come from a working demo at desktop size. They are defaults; where my product has a spacing or radius scale, use its nearest step and keep the relations.

0. Look first, then ask
- Find the layout that holds the sidebar, every page inside it, and what each page is: a canvas, a table, a form, a document, a dashboard, a list with a detail.
- Note how it folds now, where the fold button goes, what the page does meanwhile, whether the state survives a reload, how a detail opens, and what happens on a phone.
- Report in a few lines: what is there, which of the three you suggest and why, and the faults you found from section 8.
- Then ask me, one at a time, with the recommended answer marked: 1. Which of the three. 2. What folding leaves: icons, a title bar or nothing. 3. Which faults to fix. Change only what I approve.

1. Which layer is on top
Judge by what fills most pages, not by taste. One product uses one style; a full-window editor inside it may use Floating.
- Floating, sidebar on top: content that runs edge to edge and is panned or zoomed, such as a canvas, a map, a flow or an image editor. Not for tables, forms or text: it covers their first column.
- Divided, one level: dense pages read edge to edge, such as tables, consoles, inboxes and code. One 1px line does the separating; both sides keep the same background.
- Inset, page on top: work that opens side by side, such as a list with a detail, a document with a chat, a dashboard with a run. The sidebar has no edge of its own; it is the ground, and the page is a card on it.
If two fit, take Divided: it costs the least space.

2. Geometry
- Sidebar 240px wide. Rows, buttons, fields and the logo are all 36px high with 18px icons, so everything lines up on one grid.
- What sits in a corner keeps the same distance to both edges, and inner radius = outer radius - gap. Window 28: with a 16px gap, a row or button is 12; Inset, page 8px from the window is 20, and a button 8px inside it 12; Floating, panel 12px from the window is 16, and a row 8px inside it 8. If the result is below 4px, use 4px.
- Inset: the gap between two cards equals the gap from a card to the window (8px).
- Separate with one means: a 1px line or a change of fill. No shadow under a sidebar, no border and fill together. Add a soft shadow to a Floating panel only when what passes under it has the same colour as the panel.
- The sidebar scrolls by itself. Logo and fold button stay at the top, the account at the bottom.

3. Folding
- Floating folds into a small title bar in its own corner: logo, the name of what is open, fold button. The page does not move, resize or re-centre.
- Divided folds into a rail of icons. Rail width = 2 x the distance from the window's edge to an icon's centre (34px, so 68px). Then every icon stays exactly where it was, across and down: group titles fade but keep their height.
- Inset folds by the page sliding over the sidebar until it is 8px from the window. The sidebar stays where it is and fades.
- The fold button is one element that is always there. It keeps its height and only slides sideways to its new place; it is never redrawn elsewhere, so the eye can follow it and keyboard focus stays on it.
- 560-600ms on cubic-bezier(0.32, 0.72, 0, 1): quick to leave, long to settle. Labels fade out in the first half when folding and come in during the second half when opening. A press midway turns round from where it is.
- The sidebar's contents keep their full width inside a clipped box, so labels never wrap or squeeze. If the page is heavy (charts, long tables), lay it out once for the final width instead of on every frame.
- On the rail, each icon shows its name on hover and on keyboard focus, a count becomes a dot, and a nested group opens beside it.

4. A second pane
- Divided: a third column behind another 1px line. Inset: a second card. Floating: another panel on the opposite side.
- 288-328px wide. If the page would drop below about 560px, fold the sidebar in the same movement; if that is still too narrow, the pane covers the page instead of squeezing it.
- A sidebar the product folded comes back when the pane closes. One that I folded stays folded.
- The row that opened the pane stays marked. As the page narrows, the least important columns go first; nothing is cut in half.

5. On a phone (under about 768px)
None of the three fits beside a page here.
- A few main sections that people switch between all the time: a tab bar at the bottom, and no sidebar. Suggest this first when it fits.
- Up to about seven links: a drawer, 84% of the screen and at most 360px, over a dimmed page. The strip left in view shows where you are and closes it.
- More links, or groups: a full-screen menu under the page. The page slides off to the right like the cover of a slider phone (680ms, same curve) while the menu grows from 0.72 to 1. Logo and menu button hold still, and the button turns into a close button in the same spot.
- Rows 44px high. Keep clear of the safe areas. Choosing a link closes the menu. The system's back gesture closes it first; do not add an edge swipe that competes with it.

6. State and access
- Remember folded or open for each person, and draw the first frame that way: no flash of the other state and no animation on load.
- When the window gets narrow, fold by itself; when it widens again, go back to what the person had chosen.
- One keyboard shortcut to fold, shown in the button's tooltip. Check that it is free: Cmd/Ctrl+B is bold in any text editor.
- The sidebar is a nav landmark with a name; the current page has aria-current="page"; the fold button has aria-expanded. Labels hidden by folding stay available to screen readers.
- An open drawer or menu holds keyboard focus, closes on Esc and gives focus back to its button; the page behind cannot be scrolled or reached.
- Reduced motion: a 150ms fade, no sliding or scaling. Right-to-left languages mirror everything.

7. Look, for reference only
None of this is required, and section 8 does not check it. If my sidebar has a settled look, keep it. Where it has none, or something reads badly, start from these, in my own tokens. List such changes apart from the structural ones, so I can take either alone.
- Text: rows 14px at weight 500; group titles 12px at 500; product name 16px at 600; counts 12px at 600. Labels sit 9px after the icon. Icons are one line set with one stroke width.
- Three greys do the ranking: the current page and product name darkest, other rows a step lighter with their icon in the same colour, group titles and hints lightest, still at 4.5:1 against what is behind them.
- Rows stack with no gap. A group title takes 32-36px, and that is all the space between groups; no lines between them.
- Current page, one signal. Floating: a pale tint of my brand colour with brand-coloured text. Divided: a light neutral fill (#efeff3 on white) with dark text. Inset: a white row on the grey ground with brand-coloured text. No bar at the side, no bold.
- Surfaces stay close. Floating: a white panel, a 1px line (#dfe1ea), the canvas a touch darker (#f8f9fc). Divided: white on both sides, line #e8e8ee. Inset: ground #f3f3f7, page white with a 1px line (#e3e3ea).
- Counts: 20px high, radius 6, at the right end of the row, neutral; a tint only for what needs attention.
- Account: a 36px round avatar, name over role, at the bottom on the same left edge as the rows.
- Not in the demo, so judge by eye: hover is about half the strength of the current page's fill, keyboard focus is a 2px ring inside the row, and in dark mode the upper layer is the lighter one.

8. Check, and show me the result
Go through these on a table, a form and the densest page, at 1440, 1024 and 390px wide:
- Fold and open ten times quickly from the keyboard: no icon moves in Divided, the page does not move in Floating, no label wraps, the button stays on its line.
- Reload while folded: no flash.
- Open a detail with the sidebar open: the page stays at least 560px wide or is covered, never squeezed.
- Corners: measure each gap and radius against section 2.
- Keyboard only, a screen reader, reduced motion, light and dark, the longest item name, and a list long enough to scroll.
Give me one table: what was wrong, what you changed, where. List anything you left alone and why.

提示词原文：https://x.com/Kubai087/status/2135545611240006143

提示词原文：https://vibedesign.tips/zh/036-sidebar-styles/index.md

## 来源
- 原帖: https://x.com/Kubai087/status/2135538377545900439
- 作者: 枯白 Kubai (@Kubai087)
- 发布: 2026-12-23
- 读取方式: 已通过 FxTwitter 逐条读取原帖文本
- 预览接口: https://api.fxtwitter.com/Kubai087/status/2135538377545900439
- 收录时间: 2026-12-25
- 文本来自公开帖子预览。笔记解释由本站整理；提示词和媒体分别标注作者与出处。

笔记解释由本站整理。
