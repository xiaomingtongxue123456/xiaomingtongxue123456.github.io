# 无名之辈不虚名的个人博客

基于 [Hexo](https://hexo.io/) 8.1.2 + [hexo-theme-reimu](https://github.com/D-Sketon/hexo-theme-reimu) 1.12.7 构建的个人博客。

- 线上地址：<https://xiaomingtongxue123456.github.io>
- `main` 分支：Hexo 源码工程（本分支）
- `gh-pages` 分支：构建产物（GitHub Pages 发布源，由 GitHub Actions 自动更新）

## 目录结构

```
.
├── .github/workflows/deploy.yml   # 推送 main 后自动构建并发布到 gh-pages
├── _config.yml                    # Hexo 站点配置（含 feed、sitemap、Markdown 渲染器）
├── _config.Reimu.yml              # reimu 主题覆盖配置（社交、搜索、分享、公式、PJAX）
├── scripts/taxonomy.js            # 标签页 / 分类页使用的标签插件
├── source/
│   ├── _data/avatar/avatar.webp   # 头像
│   ├── _posts/                    # 文章 Markdown
│   ├── about/                     # 关于页
│   ├── friend/                    # 友链页 + _data.yml
│   ├── tags/                      # 标签总览页
│   ├── categories/                # 分类总览页
│   ├── images/covers/             # 文章封面 SVG
│   ├── images/、avatar/           # 站点图片资源
│   └── robots.txt
└── themes/Reimu/                  # reimu 主题（v1.12.7，随仓库托管，含 1 处热力图同日聚合补丁）
```

## 本地运行

要求 Node.js ≥ 20.19（推荐 22 LTS；Hexo 8 的最低要求）。

```bash
npm install
npx hexo s        # 本地预览 http://localhost:4000

npx hexo clean && npx hexo g   # 构建，产物在 public/
```

## 写文章

```bash
npx hexo new post "文章标题"      # 生成 source/_posts/文章标题.md
```

文章 front matter 模板：

```yaml
---
title: 文章标题
date: 2026-05-02 20:00:00
categories:
  - 教程
tags:
  - Hexo
  - 教程
cover: /images/covers/xxx.svg
description: 一句话描述，用于搜索结果与分享卡片
---

导语段落……

<!-- more -->

正文……
```

- `description` 写入 `<meta name="description">` 与 Open Graph；
- `<!-- more -->` 之前的内容作为首页卡片摘要，不写时会退回为自动截取正文前 300 字；
- 封面图放 `source/images/covers/`，用 `cover` 指定；不写则回退到全局 banner。

## 修改站点配置

- 站点级（标题、副标题、URL、feed、sitemap、部署）：`_config.yml`
- 主题级（社交链接、站内搜索、分享按钮、KaTeX、PJAX 等）：`_config.Reimu.yml`（与 `themes/Reimu/_config.yml` 合并）
- 主题全部默认项：`themes/Reimu/_config.yml`

## 发布

推送到 `main` 会自动触发 `.github/workflows/deploy.yml`：

1. `npm install`
2. `hexo clean && hexo generate`
3. 用 `peaceiris/actions-gh-pages` 以孤儿提交发布 `public/` 到 `gh-pages` 分支（旧文件自动清理，`gh-pages` 只保留最新一次构建）

GitHub Pages 的发布源为 `gh-pages` 分支根目录，无需改 Settings。

> 原仓库还保留了本地 `hexo d`（`hexo-deployer-git`）的 deploy 配置，两种方式都会写 `gh-pages`；推荐统一用 Actions，避免本地构建产物与仓库不一致。

## 已开启的功能

- 站内本地搜索（`search.json`）
- 文章底部分享按钮：QQ / 微信分享卡片 / 微博
- KaTeX 数学公式服务端渲染（渲染器切到 `@reimujs/hexo-renderer-markdown-it-plus`）
- PJAX 无刷新跳转
- 关于页：写作热力图（`{% heatMapCard %}`）+ 标签轮盘（`{% tagRoulette %}`）
- 不蒜子访问量、RSS（`atom.xml`）、`sitemap.xml`、`robots.txt`

### 写数学公式

- 行内：`$E = mc^2$`
- 块级：

```markdown
$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$
```

代码块内的 `$` 不会被渲染；`_config.yml` 中 `markdown_it_plus.rawLaTeX` 保持 `false`（改为 `true` 会切换为浏览器端渲染，需同时改 `_config.Reimu.yml` 的 `math.katex.autoRender: true`）。

### 主题热力图补丁

`themes/Reimu/source/js/heat_map.js` 的 `transformArticlesData` 已按本地自然日聚合（上游 1.12.7 按完整 ISO 时间戳分组，同一天多篇文章会互相覆盖，只统计到最后一篇）。以后更新主题时若被覆盖，需要重新打这个补丁（代码里有 `[local patch]` 注释）。

## 本次整理内容

- 补齐 `/about`、`/friend`、`/tags/`、`/categories/` 页面，修复导航死链
- 安装 `hexo-generator-feed` 生成 `atom.xml`，修复 RSS 死链
- 安装 `hexo-generator-sitemap` 生成 `sitemap.xml`，新增 `robots.txt`
- 文章补全 `categories`、`tags`、`cover`、`description`，并用 `<!-- more -->` 生成干净摘要
- 三篇文章改用英文 slug（`git-guide` / `hexo-commands` / `hexo-deploy-guide`），标题规范化
- 每篇文章配独立封面 SVG
- 删除模板文章 `hello-world`
- 开启主题内置的站内搜索（本地 `search.json`）
- 侧边栏补充 GitHub 社交链接
- 修复两处失效的飞书外链配图（替换为文字说明），修正嵌套代码块围栏
- 新增 GitHub Actions 自动部署，`gh-pages` 改为每次孤儿提交全量更新

## 已知事项

- 主题自带的 `themes/Reimu/source/images/favicon.ico` 会覆盖站点 `source/images/favicon.ico`（同名文件构建时以主题为准），所以更换 favicon 必须同时更新主题目录里那份；当前文件仅主题副本更新为 4 尺寸新图标，站点同名文件为同步副本，`_config.Reimu.yml` 的 `favicon` 带 `?v=2` 用于绕过浏览器缓存

- 评论系统未开启：主题内置 valine / waline / twikoo / gitalk / giscus / utterances / beaudar / disqus 等，均需外部账号或部署服务；最轻量的是 giscus（需先在仓库开启 Discussions 并到 giscus.app 获取 repoId / categoryId 后写入 `_config.Reimu.yml`）
- 未接入百度统计、Algolia、APlayer 音乐播放器：分别需要百度统计账号、Algolia 账号与索引上传密钥、可用的歌单来源；配置位都在 `themes/Reimu/_config.yml` 中，需要时再填
- 关于页热力图当前年份标签显示的是「最近 365 天」窗口（主题上游行为），所以 2027-01-01 时 2026 与 2027 两个标签会包含同一批文章
- 本地搜索依赖主题内置脚本生成 `search.json`，不额外依赖 `hexo-generator-search`
- 三篇旧文章用的是中文路径（`/2026/05/02/git使用教程/` 等），改英文 slug 后旧链接失效，站内无引用，旧静态目录已随孤儿提交清理
- 首页每页文章数由 `_config.yml` 的 `index_generator.per_page` 控制（当前为 10）

## 许可

文章内容采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 许可；主题 [hexo-theme-reimu](https://github.com/D-Sketon/hexo-theme-reimu) 采用 MIT 许可。
