# 严伟铭的个人作品集

[查看线上作品集](https://duckmelo.github.io/)

## 新增内容

作品、视频、文章和职业经历集中在 [content/portfolio.js](content/portfolio.js)。新增作品时上传图片，再在 `works` 数组里添加一条记录。

1. 把封面放进 [assets](assets/)。
2. 复制以下例子，替换标题、简介、状态、封面和链接。
3. 如需加入首页放映，将作品的 `id` 加入 `featured`，并按照幕次排列。首页开场展示个人介绍，后面的幕次由这份列表生成。
4. 预览后提交至 `main`。现有 GitHub Pages 会自动发布。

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

分类可用 `tool`、`game`、`video` 或 `article`，也可以在 `categories` 中新增。作品详情可以加 `detail.sections`（包含 `title` 和 `text`）与 `detail.gallery`（包含 `src`、`alt` 和 `caption`）。放映章节可增填 `tagline` 作为副标题、`tone` 作为氛围色（六位十六进制值），以及 `hero` 作为专用大图。每项作品的 `id` 同时用于页面链接，发布后保留原 ID。

## 本地预览

在仓库目录运行下列命令，再打开 [本地预览](http://127.0.0.1:8000)。修改内容文件后刷新页面即可查看。

```sh
python -m http.server 8000 --bind 127.0.0.1
```
