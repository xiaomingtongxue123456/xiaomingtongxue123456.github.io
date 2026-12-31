# 无名之辈不虚名的个人博客

基于 [Hexo](https://hexo.io/) 7.3.0 + [hexo-theme-reimu](https://github.com/D-Sketon/hexo-theme-reimu) 1.12.3 构建的个人博客。

- 线上地址：<https://xiaomingtongxue123456.github.io>
- `main` 分支：Hexo 源码工程（本分支）
- `gh-pages` 分支：构建产物（GitHub Pages 发布源，由 GitHub Actions 自动更新）

## 目录结构

```
.
├── .github/workflows/deploy.yml   # 推送 main 后自动构建并发布到 gh-pages
├── _config.yml                    # Hexo 站点配置（含 feed、sitemap）
├── _config.Reimu.yml              # reimu 主题覆盖配置（社交链接、站内搜索）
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
└── themes/Reimu/                  # reimu 主题（v1.12.3，随仓库托管）
```

## 本地运行

要求 Node.js ≥ 18（推荐 20 LTS）。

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
- 主题级（社交链接、站内搜索等）：`_config.Reimu.yml`（与 `themes/Reimu/_config.yml` 合并）
- 主题全部默认项：`themes/Reimu/_config.yml`

## 发布

推送到 `main` 会自动触发 `.github/workflows/deploy.yml`：

1. `npm install`
2. `hexo clean && hexo generate`
3. 用 `peaceiris/actions-gh-pages` 以孤儿提交发布 `public/` 到 `gh-pages` 分支（旧文件自动清理，`gh-pages` 只保留最新一次构建）

GitHub Pages 的发布源为 `gh-pages` 分支根目录，无需改 Settings。

> 原仓库还保留了本地 `hexo d`（`hexo-deployer-git`）的 deploy 配置，两种方式都会写 `gh-pages`；推荐统一用 Actions，避免本地构建产物与仓库不一致。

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

- 评论系统未开启：可在 `_config.Reimu.yml` 中按需配置 giscus（需先在仓库开启 Discussions 并到 giscus.app 获取 repoId / categoryId）
- 三篇旧文章用的是中文路径（`/2026/05/02/git使用教程/` 等），改英文 slug 后旧链接失效，站内无引用，旧静态目录已随孤儿提交清理
- 首页每页文章数由 `_config.yml` 的 `index_generator.per_page` 控制（当前为 10）

## 许可

文章内容采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 许可；主题 [hexo-theme-reimu](https://github.com/D-Sketon/hexo-theme-reimu) 采用 MIT 许可。
