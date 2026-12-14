# 严伟铭的个人作品集

[线上作品集](https://duckmelo.github.io/) · [本地五幕预览](http://127.0.0.1:4178/)

## 新增内容

作品、职业经历和能力优势集中在 [content/portfolio.js](content/portfolio.js)。新增作品时上传图片，再在 `works` 数组里添加一条记录。

1. 把封面放进 [assets](assets/)。
2. 复制以下例子，替换标题、简介、状态、封面和链接。
3. 如需加入首页放映，在 `reel` 新增一幕，填入 `moduleId`、标签、标题、简述、秒数和画面样式 `visual`。作品幕通过 `workId` 指向作品详情。幕次按列表顺序播放。
4. 修改后刷新本地预览即可检查。

```js
{
  id: 'project-example',
  category: 'game',
  title: '作品名称',
  subtitle: '一句话说明作品类型',
  status: '开发中',
  summary: '说明作品内容和可以体验的部分。',
  cover: { src: 'assets/example.webp', alt: '封面中呈现的内容' },
  actions: [{ label: '查看项目', href: 'https://example.com/' }],
},
```

下方导航由 `modules` 生成。游戏用 `game`，平台工具用 `tool`，AIGC 用 `video`。个人经历和能力优势在 `profile` 中更新。作品详情可加 `detail.sections`（含 `title` 和 `text`）与 `detail.gallery`（含 `src`、`alt` 和 `caption`）。现有画面样式可重用 `cards`、`flow`、`film`、`career`、`strengths`。保留已使用的作品 ID 与既有链接。

## 本地预览

在仓库目录运行下列命令，再打开 [本地预览](http://127.0.0.1:4178)。修改内容文件后刷新页面即可查看。

```sh
python -m http.server 4178 --bind 127.0.0.1
```
