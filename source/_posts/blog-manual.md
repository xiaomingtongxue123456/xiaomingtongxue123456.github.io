---
title: 博客使用指导书与教程
date: 2027-01-01 01:30:00
categories:
  - 教程
tags:
  - Hexo
  - 博客
  - 教程
cover: /images/covers/blog-manual.jpg
description: 从页面导航、本地搭建、写作发布到站点配置与自动化运维，一册讲清本站的使用与维护方法。
sticky: 1
---

这是一份面向本站读者与维护者的完整使用手册：从页面导航、本地搭建 Hexo 环境，到写作发布、站点配置、自动构建部署与日常运维，一册讲清「无名之辈不虚名」博客的用法与维护方法。

<!-- more -->

## 第1章 网站概览

### 1.1 站点简介

「无名之辈不虚名」的个人博客部署在 GitHub Pages 上，地址为 <https://xiaomingtongxue123456.github.io>。站点使用 Hexo 静态博客框架与 hexo-theme-reimu（博丽灵梦主题）构建，内容以学习笔记、工具教程与生活记录为主。

站点目前只有「教程」一个分类，文章数量不多，标签正在逐步整理中。站点完全静态化：每次推送源码后由 GitHub Actions 自动构建，并把生成结果发布到 `gh-pages` 分支，不需要任何服务器或数据库。

### 1.2 技术栈与版本

| 组件 | 版本 | 说明 |
|---|---|---|
| Hexo | 8.1.2 | 静态站点生成框架，要求 Node.js ≥ 20.19 |
| hexo-theme-reimu | 1.12.7 | 主题本体随仓库托管在 `themes/Reimu/` |
| Markdown 渲染器 | @reimujs/hexo-renderer-markdown-it-plus 1.2.4 | 支持 KaTeX 数学公式 |
| Node.js | 22 LTS（CI 中使用） | 本地推荐同版本 |
| 发布方式 | GitHub Actions + peaceiris/actions-gh-pages@v4 | 推送 `main` 自动触发 |
| 统计 | 不蒜子（busuanzi 2.3.0） | 页脚展示总访问量 / 总访客量 |

### 1.3 地址、仓库与分支分工

| 项目 | 地址 / 名称 | 作用 |
|---|---|---|
| 线上站点 | `https://xiaomingtongxue123456.github.io` | 读者访问的正式地址 |
| 源码仓库 | `github.com/xiaomingtongxue123456/xiaomingtongxue123456.github.io` | 存放 Hexo 源码与主题 |
| `main` 分支 | 源码工程 | 日常修改都在这个分支上进行 |
| `gh-pages` 分支 | 构建产物（HTML/CSS/JS） | GitHub Pages 的发布源，由 Actions 自动覆盖 |

> **注意：仓库目前的默认分支是 `gh-pages`（构建产物），不是 `main`。**
> 直接 `git clone` 拉下来的是已经生成好的网页，看不到源码。克隆时务必加上 `-b main`；也建议在仓库 Settings → General → Default branch 把默认分支改成 `main`，避免以后误操作。

### 1.4 目录结构

```text
.
├── .github/workflows/deploy.yml   # 自动构建并发布到 gh-pages
├── _config.yml                    # Hexo 站点配置
├── _config.Reimu.yml              # 主题配置覆盖（只写需要改的项）
├── package.json / package-lock.json
├── scripts/taxonomy.js            # 标签页 / 分类页使用的标签插件
├── source/
│   ├── _posts/                    # 文章 Markdown
│   ├── about/index.md             # 关于页（含热力图、标签轮盘）
│   ├── friend/                    # 友链页 + _data.yml
│   ├── tags/  categories/         # 标签总览页、分类总览页
│   ├── images/covers/             # 文章封面 SVG
│   └── robots.txt
└── themes/Reimu/                  # Reimu 主题 v1.12.7（含 1 处本地补丁）
```

### 1.5 功能地图

#### 已开启的功能

| 功能 | 入口 / 位置 | 说明 |
|---|---|---|
| 本地站内搜索 | 页面搜索按钮 | 读取构建生成的 `search.json`，无需外部服务 |
| 分类 / 标签 / 归档 | `/archives/`、`/tags/`、`/categories/` | 侧栏显示文章、分类、标签数量 |
| 文章分享 | 文章底部 | QQ、微信分享卡片二维码、微博 |
| 数学公式 | 正文 | KaTeX 服务端渲染，构建时生成 HTML |
| PJAX 无刷新跳转 | 全站 | 站内切换页面不整页刷新 |
| 写作热力图 | 关于页 | GitHub 风格日历格，按日统计文章数与字数 |
| 标签轮盘 | 关于页 | 点击 🎲 随机抽一个标签 |
| RSS / 站点地图 | `/atom.xml`、`/sitemap.xml` | 供订阅器与搜索引擎抓取 |
| 不蒜子统计 | 页脚 | 总访问量、总访客量 |
| 阅读体验 | 全站 | 暗色模式、代码复制、图片放大、目录、上下篇 |
| 全站字数 / 阅读时长 | 页脚 | 当前约 3.9k 字、00:16（0 小时 16 分） |

#### 尚未开启的功能（需要账号、服务或额外配置）

| 功能 | 原因 | 详见 |
|---|---|---|
| 评论系统 | 需要 GitHub Discussions + giscus App，或自建 Waline | 第 7.1 节 |
| 专业统计 | 需要注册 Clarity / 百度统计 / Google Analytics 账号 | 第 7.2 节 |
| Algolia 搜索 | 需注册 Algolia 并上传索引，文章少时没必要 | 第 7.6 节 |
| 音乐播放器 | 需要可用歌单或音频源 | 第 7.6 节 |
| 打赏赞助 | 需要准备收款码图片 | 第 7.6 节 |
| Mermaid 图表 | 主题开关默认关闭，一行配置即可打开 | 第 4.7 节 |

## 第2章 读者使用指南

本章面向只浏览博客、不参与维护的读者，介绍站点各个入口和交互功能。

### 2.1 页面与导航

站点主菜单共四项：**首页、归档、关于、友链**，在顶部导航与侧边栏均可点击。

| 页面 | 地址 | 内容 |
|---|---|---|
| 首页 | `/` | 按时间倒序的文章卡片列表，每页 10 篇，显示封面、摘要、日期、分类标签 |
| 归档 | `/archives/` | 按年月分组的全部文章列表 |
| 关于 | `/about/` | 站点与作者简介、写作热力图、标签轮盘、联系方式 |
| 友链 | `/friend/` | 友情链接卡片（目前为 Reimu 主题作者拔剑Sketon） |
| 标签总览 | `/tags/` | 全部标签及对应文章 |
| 分类总览 | `/categories/` | 全部分类及对应文章 |

在文章页，侧边栏会切换为**文章目录（TOC）**，点击标题可跳转到对应小节，底部提供上一篇 / 下一篇导航。

### 2.2 搜索文章

点击页面上的搜索按钮打开搜索弹窗，输入关键词即可实时检索文章标题与正文。搜索数据来自构建时生成的 `/search.json`，完全在浏览器本地完成，不依赖第三方服务，也不会上传搜索记录。

### 2.3 阅读文章

- **目录跳转**：文章页侧栏自动生成目录，方便在长文中定位。
- **代码复制**：代码块右上角有复制按钮，点击即可复制整段代码。
- **图片放大**：正文图片支持点击后全屏查看、左右切换与缩放。
- **数学公式**：正文中的行内公式与块级公式在构建时已渲染为 KaTeX 样式，无需额外加载即可直接阅读。
- **字数与时长**：页脚显示全站总字数与总阅读时长；阅读时长按中文每分钟 300 字、英文每分钟 160 词估算，每篇至少计 1 分钟。

### 2.4 分享文章

文章底部提供三个分享入口：

| 图标 | 行为 |
|---|---|
| QQ | 打开 QQ 分享页面，自动带上标题、摘要与链接 |
| 微信 | 鼠标悬停后生成本地分享卡片与二维码，可保存或扫码分享 |
| 微博 | 打开微博分享页面并带上文章标题与链接 |

### 2.5 关于页：热力图与标签轮盘

- **写作热力图**：类似 GitHub 贡献图，每个小格代表一天，颜色越深表示当天写作字数越多。右上角可在不同年份标签间切换，底部显示该年份的文章数与字数；点击格子可以看到当天的文章与字数。当前年份标签展示的是“最近 365 天”窗口，所以跨年时可能与上一年份标签出现重叠。
- **标签轮盘**：点击 🎲 按钮，轮盘会从预设标签池中随机滚动并抽出一个标签，属于趣味小交互。

### 2.6 外观与交互

- **明暗模式**：默认跟随系统（自动），也可以手动切换；选择结果会记录在浏览器中。
- **PJAX 无刷新跳转**：站内页面切换不会整页重载，背景音乐式的过渡体验更流畅；刷新或从外部进入则按普通方式加载。
- **加载动画**：首次打开页面会显示“少女祈祷中…”主题加载动画。
- **鼠标烟花**：点击页面空白处会出现小型烟花特效。
- **响应式布局**：手机、平板访问时侧边栏收起为抽屉菜单，热力图、表格均自适应屏幕宽度。

### 2.7 订阅与统计

- **RSS 订阅**：<https://xiaomingtongxue123456.github.io/atom.xml>，支持所有主流 RSS 阅读器。
- **搜索引擎收录**：站点提供 `sitemap.xml` 与 `robots.txt`，便于搜索引擎发现文章。
- **访问统计**：页脚“总访问量 / 总访客量”来自不蒜子公开统计服务；如果某次打开数字为空，通常是脚本或接口暂时未返回，刷新页面即可。

## 第3章 本地环境搭建

本章面向第一次在电脑上维护博客的新手，按步骤操作即可在本地预览站点。

### 3.1 准备工作

| 软件 | 要求 | 用途 |
|---|---|---|
| Git | 任意较新版本 | 下载和推送仓库代码 |
| Node.js | 20.19 及以上，推荐 22 LTS | 运行 Hexo 与构建站点 |
| 编辑器 | VS Code / Typora / Obsidian 等 | 编辑 Markdown 与配置 |
| 浏览器 | Chrome / Edge 等 | 本地预览与验证 |

### 3.2 安装 Node.js 与 Git

**步骤 1**　打开 <https://nodejs.org/> 下载 LTS 版本安装包，一路默认下一步；Windows 安装时保留 “Add to PATH”。

**步骤 2**　打开终端（Windows 用 PowerShell，macOS 用“终端”），执行下面的命令检查版本：

```bash
node -v    # 应输出 v20.19.x、v22.x 或更高
npm -v
git --version
```

**步骤 3**　Git 可从 <https://git-scm.com/downloads> 下载安装；已有 GitHub Desktop 的用户也可以直接用其终端环境。

### 3.3 克隆源码仓库

源码在 `main` 分支，克隆时**必须指定分支**：

```bash
git clone -b main https://github.com/xiaomingtongxue123456/xiaomingtongxue123456.github.io.git blog
cd blog
```

如果已经克隆过且进目录发现只有 HTML/CSS 没有 `source/_posts`，说明拉成了默认分支 `gh-pages`，换目录重新执行上面的命令即可。

### 3.4 安装依赖与本地预览

```bash
npm install          # 安装依赖，生成 node_modules/
npx hexo server      # 或 npx hexo s，本地预览
```

浏览器打开 <http://localhost:4000> 即可看到站点。修改文章或配置后一般会自动刷新；如果没变化，按 `Ctrl+C` 停掉再重新执行，或者先 `npx hexo clean` 清理缓存。

> **提示**：`npm install` 可能会更新 `package-lock.json`，把它一起提交可以保证 CI 与其他电脑安装到完全一致的依赖版本。不要提交 `node_modules/`（已在 `.gitignore` 中排除）。

只生成静态文件而不启动服务器：

```bash
npx hexo clean && npx hexo generate   # 产物输出到 public/
```

### 3.5 常用命令速查

| 命令 | 作用 |
|---|---|
| `npx hexo new post "标题"` | 新建文章，生成 `source/_posts/标题.md` |
| `npx hexo new page "名称"` | 新建独立页面，生成 `source/名称/index.md` |
| `npx hexo server` / `hexo s` | 本地预览（默认 4000 端口，`-p 4001` 可换端口） |
| `npx hexo generate` / `hexo g` | 生成静态站点到 `public/` |
| `npx hexo clean` | 清理缓存与 `public/` |
| `npx hexo deploy` / `hexo d` | 本地部署到 `gh-pages`（推荐统一用 Actions，不常用） |
| `git add . && git commit -m "说明" && git push` | 提交并推送，触发自动构建 |

### 3.6 目录分别干什么

| 路径 | 说明 | 修改频率 |
|---|---|---|
| `source/_posts/` | 文章正文，Markdown 文件 | 高 |
| `source/about/index.md` | 关于页 | 低 |
| `source/friend/_data.yml` | 友链数据 | 低 |
| `source/images/covers/` | 文章封面图 | 中 |
| `_config.yml` | 站点标题、简介、URL、feed、渲染器、部署 | 低 |
| `_config.Reimu.yml` | 主题覆盖项：社交、搜索、分享、公式、PJAX、CDN | 中 |
| `themes/Reimu/` | 主题本体，**一般不要改**（内有热力图补丁） | 升级时 |
| `.github/workflows/deploy.yml` | 自动构建发布流程 | 极低 |

## 第4章 写作与发布文章

### 4.1 新建文章

推荐用命令生成，避免手写日期格式出错：

```bash
npx hexo new post "我的新文章"
```

会在 `source/_posts/` 生成 `我的新文章.md`。生成后把文件名改成英文 slug（例如 `my-new-post.md`），因为永久链接默认使用文件名/标题：

```text
https://xiaomingtongxue123456.github.io/2026/05/02/git-guide/
```

地址一旦被搜索引擎收录或被别人分享，**尽量不要改 slug**，否则旧链接会 404；确需修改时可在 `_config.yml` 里配置重定向方案，或至少保留原文并在站内更新链接。

### 4.2 front matter 字段与模板

文章开头的 `---` 之间是 front matter，常用字段如下：

| 字段 | 必填 | 说明 |
|---|---|---|
| `title` | 是 | 文章标题 |
| `date` | 是 | 创建时间，格式 `YYYY-MM-DD HH:mm:ss` |
| `updated` | 否 | 更新时间；站点配置为按 `date` 展示，一般不写 |
| `categories` | 建议 | 分类，数组写法，一篇可属多个分类 |
| `tags` | 建议 | 标签数组 |
| `cover` | 建议 | 封面图路径，如 `/images/covers/xxx.svg` |
| `description` | 建议 | 一句话摘要，用于搜索结果与分享卡片 |
| `sticky` | 否 | 设为 `1` 可在首页置顶 |
| `toc` | 否 | 是否显示文章目录，默认跟随主题（开启） |
| `comments` | 否 | 是否显示评论，默认跟随主题（当前未启用评论） |
| `photos` | 否 | 文章照片墙图片列表 |

推荐模板（复制后改内容即可）：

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

导语段落，出现在首页卡片摘要里……

<!-- more -->

正文从这里开始……
```

### 4.3 摘要、封面与置顶

- **摘要**：`<!-- more -->` 之前的内容会作为首页卡片摘要。如果不写这个标记，主题会截取正文前面一段，容易把 Markdown 符号或代码行号带进摘要，所以建议每篇都写。
- **封面**：把图片放到 `source/images/covers/`，用 `cover` 指定；不写则回退到全局 banner。本篇文章使用的是 `/images/covers/blog-manual.jpg`，此前的三篇教程使用 1200×675 的深红渐变 SVG 模板。
- **置顶**：front matter 加 `sticky: 1`（数字越大越靠前），首页排序时置顶文章优先。

### 4.4 Markdown 基础

正文使用标准 Markdown：`#` 到 `######` 标题、`**加粗**`、`*斜体*`、`>` 引用、有序/无序列表、表格、链接与图片、三个反引号代码块。代码块会自动带行号与复制按钮：

````markdown
```bash
npx hexo clean && npx hexo generate
```
````

表格示例：

```markdown
| 列一 | 列二 |
| --- | --- |
| 内容 | 内容 |
```

### 4.5 主题扩展标签

除标准 Markdown 外，Reimu 主题还内置了一批标签插件，直接写在正文中即可：

| 标签 | 用途 | 写法示例 |
|---|---|---|
| `tabs` | 选项卡切换 | `{% raw %}{% tabs %}{% endraw %}` + `<!-- tab 名称 -->` 内容 + `{% raw %}{% endtabs %}{% endraw %}` |
| `gallery` | 照片墙 | `{% raw %}{% gallery %}{% endraw %}` 内放多行 `![alt](图片地址)` `{% raw %}{% endgallery %}{% endraw %}` |
| `grid` | 网格卡片布局 | `{% raw %}{% grid 300 col:3 %}{% endraw %}` + `<!-- cell -->` 分格 + `{% raw %}{% endgrid %}{% endraw %}` |
| `details` | 折叠详情块 | `{% raw %}{% details 点击展开 %}{% endraw %}` 内容 `{% raw %}{% enddetails %}{% endraw %}` |
| `alertBlockquote` | 彩色提示块 | `{% raw %}{% alertBlockquote warning 标题 %}{% endraw %}` 内容 `{% raw %}{% endalertBlockquote %}{% endraw %}` |
| `link` | 站内 / 外链卡片 | `{% raw %}{% link 文章slug %}{% endraw %}` 或 `{% raw %}{% link 标题 链接 "auto" %}{% endraw %}` |
| `friendsLink` | 友链卡片 | `{% raw %}{% friendsLink friend/_data.yml %}{% endraw %}` |
| `heatMapCard` | 写作热力图 | `{% raw %}{% heatMapCard %}{% endraw %}` |
| `tagRoulette` | 标签轮盘 | `{% raw %}{% tagRoulette "标签1,标签2" 🎲 %}{% endraw %}` |

标签页完整示例：

```markdown
{% raw %}{% tabs %}{% endraw %}
<!-- tab 方法一 -->
第一种做法的说明。
<!-- tab 方法二 -->
第二种做法的说明。
{% raw %}{% endtabs %}{% endraw %}
```

提示块可选类型有 `info`、`tip`、`important`、`warning`、`danger`。折叠块适合放长命令、配置文件等不影响主线的补充内容。

### 4.6 数学公式（KaTeX）

公式使用 KaTeX 在**构建时服务端渲染**，写法与 LaTeX 一致：

```markdown
行内公式：$E = mc^2$，质能方程。

块级公式：

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$
```

注意事项：

- 代码块（反引号包裹）里的 `$` 不会被当成公式；
- 如果公式里有下划线、星号等 Markdown 特殊字符，建议用块级 `$$` 包裹，避免被解析为强调或斜体；
- `_config.yml` 中的 `markdown_it_plus.rawLaTeX` 必须保持 `false`，表示构建时渲染；若改成 `true`，要同时在 `_config.Reimu.yml` 把 `math.katex.autoRender` 改成 `true`，改为浏览器端渲染；
- 修改渲染器或公式设置后执行 `npx hexo clean` 再重新生成。

### 4.7 Mermaid 图表（可选）

主题支持 Mermaid，但默认关闭。需要画流程图、时序图时：

**步骤 1**　在 `_config.Reimu.yml` 中添加：

```yaml
mermaid:
  enable: true
```

**步骤 2**　在文章 front matter 中加 `mermaid: true`，正文写：

````markdown
```mermaid
graph TD
  A[开始] --> B{判断}
  B -->|是| C[执行]
  B -->|否| D[结束]
```
````

Mermaid 脚本体积较大，只有页面用到图表时才会加载，不影响普通文章。

### 4.8 图片与静态资源

- 封面、插图统一放到 `source/images/` 下，按用途建子目录（如 `covers/`）。
- 引用方式：`![说明](/images/xxx.png)`；封面用 front matter 的 `cover: /images/covers/xxx.png`。
- 图片会自动懒加载并支持点击放大；建议上传前压缩体积，截图尽量用 PNG/WebP，尺寸控制在 1600px 宽以内。
- 第三方外链图片可能因对方防盗链或失效而无法显示，重要配图建议随仓库托管。

### 4.9 分类与标签维护

- 分类和标签不需要提前创建，写在文章 front matter 里会自动生成页面。
- 同一篇文章的 `categories` 用数组写法时表示“多分类并列”；如需层级分类，可写 `categories: [[一级, 二级]]`，但博客目前是单层分类，保持简单即可。
- 标签名尽量复用已有标签（如 `Hexo`、`Git`、`教程`），避免出现「Hexo」「hexo」这类重复项。
- 总览页由 `source/tags/index.md` 与 `source/categories/index.md` 中的 `{% raw %}{% allTags %}{% endraw %}`、`{% raw %}{% allCategories %}{% endraw %}` 标签生成，对应逻辑在根目录 `scripts/taxonomy.js`。

### 4.10 修改与删除文章

- **修改**：直接改 Markdown 文件，本地 `hexo s` 预览无误后提交。
- **删除**：删除对应的 `.md` 文件（以及不再使用的封面图），提交推送后，旧的 HTML 会随 `gh-pages` 全量重建自动消失。
- 删除前可在站内搜索或全站 grep 一下文章链接，避免留下死链。

### 4.11 发布上线与验证

```bash
git add .
git commit -m "post: 新增 xxx 文章"
git push
```

推送后 1～2 分钟可在 GitHub 仓库的 **Actions** 页面看到 `Build and Deploy to gh-pages` 运行记录，绿色对勾表示成功。随后打开线上地址并强制刷新（`Ctrl+Shift+R` 或 `Cmd+Shift+R`）检查新内容。本地构建与线上一致时，再排查就是缓存或 CDN 延迟。

## 第5章 站点配置详解

### 5.1 三层配置的关系

| 文件 | 作用 | 说明 |
|---|---|---|
| `_config.yml` | Hexo 站点配置 | 标题、简介、URL、永久链接、feed、sitemap、Markdown 渲染器、deploy |
| `_config.Reimu.yml` | 主题覆盖配置 | 只写需要覆盖的项，按 key 与主题配置深度合并 |
| `themes/Reimu/_config.yml` | 主题全部默认项 | 查某项默认值或开关名时看这里，不建议直接改 |

> **重要规则**：`_config.Reimu.yml` 中凡是“数组型”配置（例如 `menu`、`share`、`widgets`、`social` 中的列表）会整体覆盖主题默认值，而不是追加。改菜单时要写全所有要保留的项。

### 5.2 _config.yml 关键项

| 配置项 | 当前值 | 说明 |
|---|---|---|
| `title` / `subtitle` / `description` | 无名之辈不虚名… | 站点标题、副标题、简介，影响浏览器标题与 SEO |
| `author` | 无名之辈不虚名 | 站点作者，用于页脚与版权 |
| `language` / `timezone` | zh-CN / Asia/Shanghai | 语言与时区 |
| `url` | `https://xiaomingtongxue123456.github.io` | 站点根地址，分享、RSS、sitemap 都依赖它 |
| `permalink` | `:year/:month/:day/:title/` | 文章永久链接格式 |
| `updated_option` | `date` | 文章更新时间按创建时间显示，避免本地 mtime 导致日期乱变 |
| `index_generator.per_page` | `10` | 首页每页显示文章数 |
| `theme` | `Reimu` | 使用的主题目录名 |
| `feed` | type: atom，path: atom.xml | RSS 订阅，limit 20，输出全文 |
| `sitemap` | path: sitemap.xml | 站点地图，包含 tags 与 categories |
| `markdown_it_plus.rawLaTeX` | `false` | 保持 false 才能服务端渲染 KaTeX |
| `deploy` | git → gh-pages | 本地 `hexo d` 的配置，Actions 发布方式与之独立 |

修改站点标题、简介、作者等，直接改这几行并提交即可；`url` 只有在更换域名时才需要改。

### 5.3 _config.Reimu.yml 逐项说明

当前文件内容如下：

```yaml
social:
  github: https://github.com/xiaomingtongxue123456

generator_search:
  enable: true
  field: post
  content: true

share:
  - qq
  - weixin
  - weibo

math:
  enable: true
  katex:
    enable: true
    autoRender: false
  mathjax:
    enable: false

pjax:
  enable: true

vendor:
  webcache: https://cdn.jsdelivr.net/npm/
```

| 配置 | 作用 |
|---|---|
| `social.github` | 侧栏显示 GitHub 图标并链到主页；可继续加 `email`、`bilibili` 等 |
| `generator_search` | 开启本地搜索，`field: post` 只索引文章，`content: true` 索引正文 |
| `share` | 文章底部显示 QQ、微信、微博分享图标 |
| `math` | 开启 KaTeX 数学公式；`autoRender: false` 表示服务端渲染，`mathjax.enable: false` 避免两个引擎冲突 |
| `pjax` | 开启无刷新跳转；注意与 `relative_link: true` 不兼容，当前为 false |
| `vendor.webcache` | 把主题内置的第三方脚本 CDN 前缀统一改成 jsDelivr（主题默认为 `npm.webcache.cn`，某些网络下会 403 导致访问量、烟花等脚本失效） |

### 5.4 常见修改示例

#### 修改站点信息

编辑 `_config.yml`：

```yaml
title: 无名之辈不虚名
subtitle: '无名之辈不虚名的个人博客'
description: '一句话站点介绍，会用于搜索引擎与分享卡片'
author: 无名之辈不虚名
```

#### 修改头像与头图

- 头像：替换 `source/_data/avatar/avatar.webp`，保持文件名不变即可。
- 头图：替换主题使用的 `banner.webp`，或在 `_config.Reimu.yml` 中覆盖 `banner` 路径；也可使用 `banner_srcset` 为不同屏幕提供不同尺寸。

#### 增加导航菜单项

主题默认菜单为 首页、归档、关于、友链。若要加上标签或分类总览页，需要在 `_config.Reimu.yml` 写全所有菜单：

```yaml
menu:
  - name: 首页
    url: /
    icon: home
  - name: 归档
    url: /archives/
    icon: archive
  - name: 标签
    url: /tags/
    icon: tag
  - name: 分类
    url: /categories/
    icon: category
  - name: 关于
    url: /about/
    icon: user
  - name: 友链
    url: /friend/
    icon: link
```

菜单项的 `icon` 需要与主题内置图标名对应，具体可参考 `themes/Reimu/_config.yml` 顶部 `menu:` 的默认写法，直接复制修改最稳妥。

#### 修改主题主色

主题颜色定义在 `themes/Reimu/_config.yml` 的 `internal_theme` 段（`--red-0` 到 `--red-6` 等变量）。如需长期自定义，可把整段复制到 `_config.Reimu.yml` 的 `internal_theme:` 下覆盖对应值；只改 `--red-1` 等主色即可看到整体色调变化，注意同时检查暗色模式下的对比度。

### 5.5 主题内置开关速查

下面这些项都写在 `themes/Reimu/_config.yml` 里，需要开启时把对应配置抄到 `_config.Reimu.yml` 并改值即可：

| 类别 | 开关 | 现状 | 说明 |
|---|---|---|---|
| 侧栏 | `widgets` | 空 | 可加 `recent_posts`、`tagcloud`、`archive`、`category`、`tag` |
| 首页 | `subtitle.typing.enable` | false | 副标题打字机效果 |
| 首页 | `home_categories.enable` | false | 首页分类卡片 |
| 文章 | `article_copyright.enable` | false | 文末版权声明（作者/链接/CC 协议） |
| 文章 | `outdate.enable` | false | 超过 180 天提示“内容可能过时” |
| SEO | `anchor.auto.enable` | false | 为标题/段落生成可复制的锚点 |
| 性能 | `quicklink.enable` | false | 空闲时预加载站内链接 |
| 排版 | `pangu.enable` | false | 中英文之间自动加空格 |
| 图表 | `mermaid.enable` | false | Mermaid 流程图（见第 4.7 节） |
| 搜索 | `algolia_search` | false | 云端 Algolia 搜索，与本地搜索互斥 |
| 统计 | `baidu_analytics` / `google_analytics` / `clarity` | false | 填对应 ID 即可启用 |
| 评论 | `comment` 及各评论系统 | 未配置 | 见第 7.1 节 |
| 打赏 | `sponsor.enable` + `qr` | false | 见第 7.6 节 |
| 音乐 | `player.aplayer.enable` / `meting.enable` | false | 见第 7.6 节 |
| 实验 | `live2d`、`service_worker`、`material_theme` | false | 非必要不建议开启 |

## 第6章 自动构建与部署

### 6.1 工作流拆解

`.github/workflows/deploy.yml` 在以下时机触发：推送到 `main` 分支，或在 Actions 页面手动点击 `Run workflow`。步骤依次为：

1. `actions/checkout@v4` 拉取源码；
2. `actions/setup-node@v4` 安装 Node.js 22；
3. `rm -rf node_modules` 清理可能被误提交的依赖目录；
4. `npm install --no-audit --no-fund` 安装依赖；
5. `npx hexo clean && npx hexo generate` 清缓存并生成 `public/`；
6. `peaceiris/actions-gh-pages@v4` 将 `public/` 以孤儿提交方式发布到 `gh-pages` 分支。

工作流权限为 `contents: write`，使用仓库自带的 `GITHUB_TOKEN`，不需要额外配置密钥。

### 6.2 一次完整的发布流程

```text
编辑 Markdown / 配置
        ↓
npx hexo server 本地预览（可选但推荐）
        ↓
git add . && git commit -m "说明" && git push
        ↓
GitHub Actions 自动构建（约 1～2 分钟）
        ↓
gh-pages 分支被新产物覆盖
        ↓
GitHub Pages 更新线上站点
```

### 6.3 gh-pages 的孤儿提交机制

工作流配置了 `force_orphan: true`，每次部署都会用全新的孤儿提交替换 `gh-pages` 历史。好处是分支永远只保留最新一次构建产物、体积不会膨胀，也自动清理不存在的旧页面；代价是 `gh-pages` 上无法回退到更早的构建版本，需要回退时应针对 `main` 分支操作后重新触发构建。

### 6.4 回滚到历史版本

```bash
# 查看提交历史
git log --oneline

# 方式一：安全回滚某次提交的改动（生成一个新提交）
git revert <commit-id>
git push

# 方式二：本地临时回到某个提交查看（看完再切回 main）
git checkout <commit-id>
git checkout main
```

推送后 Actions 会自动用回滚后的源码重新构建。若线上没有立刻变化，先等 Actions 变绿，再强制刷新浏览器或换无痕窗口验证。

### 6.5 默认分支建议

强烈建议到仓库 **Settings → General → Default branch** 把默认分支从 `gh-pages` 改成 `main`：

- `git clone` 不再需要额外加 `-b main`；
- 新建 PR、查看代码时默认看到的是源码；
- Actions 的手动触发按钮与代码搜索都更符合直觉。

修改默认分支不影响 GitHub Pages 发布源（发布源在 Settings → Pages 中仍指向 `gh-pages` 分支根目录）。

### 6.6 构建失败排查

| 现象 | 可能原因 | 处理 |
|---|---|---|
| `npm install` 失败 | 网络或镜像源问题 | 换网络重试；本地可临时指定官方源 `npm install --registry=https://registry.npmjs.org` |
| `Cannot find module` | 依赖缺失或 `node_modules` 被误提交 | 确认 `node_modules/` 未被 git 跟踪；工作流已加清理步骤 |
| 构建报 `hexo: not found` | 依赖未安装成功 | 检查上一阶段 npm 日志 |
| 页面 404 / 样式丢失 | 构建产物未发布或发布路径错误 | 确认 Actions 成功，Pages 发布源是 `gh-pages` 根目录 |
| 工作流不触发 | 推送到了别的分支，或 Actions 被禁用 | 确认推送到 `main`；到 Actions 页面检查是否启用 |
| 手动按钮不见了 | 默认分支是 `gh-pages`，`workflow_dispatch` 不显示 | 把默认分支改为 `main`，或临时切到 Actions 页面的 main 分支工作流 |

## 第7章 进阶功能与扩展路线

以下功能都是“可选增强”，按需要逐步开启即可，不影响现有站点运行。

### 7.1 评论系统：giscus（推荐）

giscus 基于 GitHub Discussions 存储评论，零后端、免费、无广告，最省心。

1. 在 GitHub 仓库 **Settings → Features** 勾选 **Discussions**；
2. 打开 <https://giscus.app>，输入仓库名 `xiaomingtongxue123456/xiaomingtongxue123456.github.io`；
3. 按提示安装 giscus App 到该仓库，选择 Discussion 分类；
4. 页面会生成 `repoId` 与 `categoryId`；
5. 在 `_config.Reimu.yml` 中追加：

```yaml
giscus:
  enable: true
  repo: xiaomingtongxue123456/xiaomingtongxue123456.github.io
  repoId: 你的repoId
  category: Announcements
  categoryId: 你的categoryId
  mapping: pathname
  strict: 0
  reactionsEnabled: 1
  emitMetadata: 0
  inputPosition: top
  theme: auto
  lang: zh-CN
```

推送后文章底部就会出现评论区，giscus 自带 👍❤️ 等表态反应。需要“评论区 + 单篇阅读量统计”更完整的能力时，可考虑自建 Waline，但需要额外托管服务端与数据库。

### 7.2 访问统计：Clarity / 百度统计 / Google Analytics

主题已内置三个统计开关，直接写 ID 即可：

```yaml
# Microsoft Clarity（免费热力图 + 会话录屏，注册即可用）
clarity: 你的项目ID

# 百度统计（国内访问快，适合看流量来源）
baidu_analytics: 你的统计代码里的key

# Google Analytics 4
google_analytics: G-XXXXXXXXXX
```

不蒜子已经提供总访问量/总访客量，它统计的是全站汇总；需要页面路径、来源渠道、停留时长等分析时再补充这类专业统计。

### 7.3 字体与国内访问优化

当前主题配置 `font.enable: true`，页面会从 `fonts.googleapis.com` 加载 Mulish 与 Noto Serif SC 字体。国内网络访问 Google Fonts 可能慢或失败，出现“文字先空白/闪烁”的观感，可按需优化：

- **方案 A（最简单）**：在 `_config.Reimu.yml` 关闭远程字体，改用系统字体栈：

```yaml
font:
  enable: false
```

- **方案 B（保留定制字体）**：开启 `custom_font` 或 `local_font`，把字体文件放到站点本地并自托管，或用国内可访问的字体服务；
- **静态资源 CDN**：目前已统一走 jsDelivr；如遇到限流，可把常用脚本下载到 `source/` 本地化，并同步移除主题里的 SRI 校验配置。

### 7.4 SEO 三件套

当前页面已输出 Open Graph 基础信息与 sitemap、robots，可继续补：

1. **canonical 链接**：避免带 `index.html` 与不带尾斜杠的地址被当成重复页面；
2. **JSON-LD 结构化数据**：`BlogPosting` / `BreadcrumbList`，有助于搜索结果展示作者与日期；
3. **Twitter/X Card**：让分享到 X 的链接显示卡片。

这些都可以通过 `_config.Reimu.yml` 的 `injector` 注入，无需改主题文件：

```yaml
injector:
  head_end: |
    <link rel="canonical" href="你的页面地址">
    <meta name="twitter:card" content="summary_large_image">
```

由于文章页 canonical 需要动态地址，更规范的做法是编写一个 Hexo 注入脚本（放在根目录 `scripts/` 下）按页面类型输出。同时建议到 Google Search Console、Bing Webmaster Tools、百度搜索资源平台提交 `sitemap.xml`，加快收录。

### 7.5 自动化运维

#### Dependabot 自动更新依赖

新增 `.github/dependabot.yml`：

```yaml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: monthly
    open-pull-requests-limit: 5
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: monthly
```

Dependabot 会按月提 PR，检查构建结果后合并即可。

#### 定时重建

给 `deploy.yml` 增加定时触发：

```yaml
on:
  push:
    branches: [main]
  workflow_dispatch:
  schedule:
    - cron: '0 18 * * *'   # 每日 UTC 18:00，即北京时间 02:00
```

定时重建可让“文章过期提示”、版权年份、热力图当前年份等按构建时间计算的内容保持更新，也能定期验证站点可正常构建。

#### 外链与友链巡检

友链增多后可加入 `lychee-action` 等链接检查工作流，定时检测站外链接是否失效并开 Issue 提醒。

### 7.6 其他可选功能速览

| 功能 | 需要的配置 / 前提 | 建议 |
|---|---|---|
| 文章版权声明 | `article_copyright.enable: true` | 推荐，和 CC BY-NC-SA 协议一致 |
| 侧栏小部件 | `widgets: [recent_posts, tagcloud, archive]` | 推荐，文章多了侧栏不空 |
| 副标题打字机 | `subtitle.typing.enable: true` + `strings` | 视觉加分，纯本地 |
| Mermaid 图表 | `mermaid.enable: true` | 推荐，技术文常用 |
| 段落锚点 | `anchor.auto.enable: true` | 推荐，便于分享具体章节 |
| Quicklink 预加载 | `quicklink.enable: true` | 推荐，配合 PJAX 体验更好 |
| Pangu 中英空格 | `pangu.enable: true` | 可选，排版更整齐 |
| 文章过期提示 | `outdate.enable: true` | 可选，长期技术文有用 |
| 打赏赞助 | `sponsor.enable: true`，`qr` 填收款码图片 | 有收款码再开 |
| APlayer 音乐播放器 | `player.aplayer.enable: true` + 音频/歌单 | 需要稳定音源，注意版权与国内 API 可用性 |
| Algolia 搜索 | 注册 Algolia + `@reimujs/hexo-algoliasearch` 上传索引 | 文章超过 20 篇再考虑，与本地搜索互斥 |
| 首页分类卡片 | `home_categories.enable: true` | 分类较多时开启 |
| 服务工作者（PWA） | `service_worker.enable: true` | 实验功能，注意缓存更新问题 |
| Live2D 看板娘 | `live2d.enable: true` | 实验功能，体积与性能开销大，谨慎 |
| 动态主题色 | `material_theme.enable: true` | 实验功能，对封面图 CORS 有要求，谨慎 |

## 第8章 常见问题（FAQ）

| 问题 | 原因 | 解决方法 |
|---|---|---|
| clone 下来只有 HTML，没有 `source/_posts` | 仓库默认分支是 `gh-pages`（产物） | 使用 `git clone -b main ...`；或把默认分支改为 `main` |
| 本地 `npm install` 很慢或报错 | 网络或镜像源不稳定 | 重试或指定 `--registry=https://registry.npmjs.org` |
| 修改后本地没变化 | Hexo 缓存或浏览器缓存 | `npx hexo clean` 后重启 `hexo s`；浏览器强制刷新 |
| 改了菜单后其他菜单项消失 | `menu` 是数组，覆盖时是整体替换 | 在 `_config.Reimu.yml` 中把需要的菜单项全部列全 |
| 首页摘要是乱码/带 `**` | 没写 `<!-- more -->`，自动截取了正文片段 | 在导语后加 `<!-- more -->` |
| 公式显示成 `$...$` 原文 | 渲染器或 `rawLaTeX` 设置不对 | 确认使用 markdown-it-plus 渲染器且 `markdown_it_plus.rawLaTeX: false`，改完执行 `hexo clean` |
| 热力图只统计到 1 篇文章 | 主题上游 bug 在主题升级后被覆盖 | 检查 `themes/Reimu/source/js/heat_map.js` 是否有 `[local patch]` 补丁，没有则按第 9.3 节补回 |
| 页脚访问量数字空白 | 不蒜子脚本或接口暂时未返回 | 刷新页面；如长期为空，检查 `vendor.webcache` 是否仍指向可访问的 CDN |
| 分享/搜索弹窗无响应 | 脚本加载失败或被浏览器插件拦截 | 打开开发者工具看 Console/Network；换无痕窗口测试 |
| Actions 失败 | Node 版本、依赖或工作流配置问题 | 点开失败步骤看日志；检查 `package-lock.json` 是否同步提交 |
| 旧文章链接 404 | 改了 slug 或删除了文章 | 恢复原 slug，或在站内更新链接并在搜索引擎重新提交 |
| 评论框没出现 | 评论系统尚未启用 | 按第 7.1 节配置 giscus 后再验证 |
| 构建有 `Failed to detect version info` 提示 | 主题检查最新版本时无法访问 GitHub API | 仅提示，不影响构建与页面功能，可忽略 |
| 主题升级后启动报 `dark_mode` 相关错误 | 新版主题把 `dark_mode.enable` 改名 `dark_mode.type` | 检查 `_config.Reimu.yml` 是否有旧键，改成新键或删除让默认生效 |

## 第9章 维护与最佳实践

### 9.1 日常写作流程（SOP）

1. `git pull` 同步最新代码；
2. `npx hexo new post "标题"` 创建文章，改英文文件名；
3. 补全 front matter，写正文并加 `<!-- more -->`；
4. 需要配图时放 `source/images/covers/`；
5. `npx hexo clean && npx hexo server` 预览，检查公式、代码块、图片、分享；
6. `git add . && git commit -m "post: ..." && git push`；
7. 等 Actions 变绿，打开线上页面强制刷新确认。

### 9.2 例行检查清单

| 周期 | 检查项 |
|---|---|
| 每次发布 | 线上首页、新文章页是否 200；摘要与封面是否正常；控制台有无报错 |
| 每月 | 看 Actions 有无失败；检查 Dependabot PR（若启用）；检查留言/评论（若启用） |
| 每季度 | 更新 Hexo 与主题小版本；检查 `package-lock.json` 同步；清理无用图片 |
| 每年 | 复核“关于页”与友链；确认许可证与站点信息；检查自定义域名与证书（若启用） |

### 9.3 更新依赖与主题

#### 更新依赖

```bash
npm outdated                 # 查看可更新的包
npm update                   # 更新 package.json 允许范围内的版本
npx hexo clean && npx hexo generate   # 本地验证
```

升级 Hexo 主版本或渲染器前，先提交一次当前状态，便于回滚。

#### 更新主题

主题是直接放在 `themes/Reimu/` 的目录，不是 submodule，升级方式：

1. 提交当前仓库状态（便于回滚）；
2. 从 <https://github.com/D-Sketon/hexo-theme-reimu> 下载最新版本源码，整体替换 `themes/Reimu/`（保留 `.git` 之外的完整内容）；
3. 对照新旧 `themes/Reimu/_config.yml`，检查是否有新增/改名配置（例如 `dark_mode.enable` 改成了 `dark_mode.type`）；
4. **补回热力图补丁**：新版 `themes/Reimu/source/js/heat_map.js` 的 `transformArticlesData` 需要按本地自然日聚合，否则同一天多篇文章会互相覆盖、只剩最后一篇。搜索 `[local patch]` 注释确认补丁存在；
5. 本地构建并验证关于页热力图数字、文章页分享、公式、PJAX 均正常后提交。

当前主题版本已是 1.12.7（写作时上游最新）。

### 9.4 备份与安全

- **源码备份**：仓库 `main` 分支即完整源码，本地 clone 与 GitHub 各一份；重要改动前可打 tag 或建分支。
- **发布产物**：`gh-pages` 采用孤儿提交，只保留最新版本，不需要也不应该把 `public/` 提交到 `main`。
- **密钥安全**：评论、统计、Algolia 的私密密钥不要写进仓库；giscus 的 repoId/categoryId、统计 ID 属于公开信息，可以写进配置。
- **依赖安全**：公开仓库可开启 Dependabot alerts 与 secret scanning；不要把 `node_modules/`、`.deploy_git/`、日志文件提交进仓库（`.gitignore` 已配置）。
- **图片版权**：封面与插图尽量使用自己绘制或可商用素材；当前封面包括自制 SVG 与插画。

### 9.5 内容规范与许可

- 文章内容采用 CC BY-NC-SA 4.0 许可，转载需署名、非商业、相同方式共享；
- 标题简洁明确，slug 使用英文短横线命名；
- 分类保持少量稳定（当前仅“教程”），标签可细分但避免同义词重复；
- 长文至少两级标题，便于侧栏目录与分享定位；
- 涉及命令、配置的教程，标注适用的版本与日期，超过半年可考虑更新或开启“文章过期提示”。

### 9.6 参考资源

- Hexo 官方文档：<https://hexo.io/zh-cn/docs/>
- hexo-theme-reimu 仓库与文档：<https://github.com/D-Sketon/hexo-theme-reimu>
- 主题作者博客（同款站点参考）：<https://d-sketon.github.io/>
- GitHub Actions 文档：<https://docs.github.com/actions>
- GitHub Pages 文档：<https://docs.github.com/pages>
- giscus：<https://giscus.app>
- 不蒜子统计：<https://busuanzi.ibruce.info/>

## 附录

### 附录 A 命令速查表

| 场景 | 命令 |
|---|---|
| 克隆源码 | `git clone -b main https://github.com/xiaomingtongxue123456/xiaomingtongxue123456.github.io.git blog` |
| 安装依赖 | `npm install` |
| 本地预览 | `npx hexo server`（http://localhost:4000） |
| 清理缓存 | `npx hexo clean` |
| 构建 | `npx hexo generate` |
| 新建文章 | `npx hexo new post "标题"` |
| 新建页面 | `npx hexo new page "名称"` |
| 查看状态 | `git status` |
| 提交推送 | `git add . && git commit -m "说明" && git push` |
| 查看提交历史 | `git log --oneline` |
| 回滚某次提交 | `git revert <commit-id>` |
| 强制刷新浏览器 | `Ctrl+Shift+R` / `Cmd+Shift+R` |

### 附录 B 关键文件速查

| 想改什么 | 改哪里 |
|---|---|
| 站点标题、副标题、简介、作者 | `_config.yml` |
| 首页每页文章数 | `_config.yml` 的 `index_generator.per_page` |
| 社交链接、分享、搜索、公式、PJAX、CDN | `_config.Reimu.yml` |
| 菜单、侧栏部件、打字机、Mermaid 等主题开关 | 抄到 `_config.Reimu.yml` 覆盖（默认值查 `themes/Reimu/_config.yml`） |
| 文章内容 | `source/_posts/*.md` |
| 关于页（热力图、轮盘） | `source/about/index.md` |
| 友链 | `source/friend/_data.yml` 与 `source/friend/index.md` |
| 头像 | `source/_data/avatar/avatar.webp` |
| 文章封面 | `source/images/covers/` |
| 自动构建发布 | `.github/workflows/deploy.yml` |
| 标签页 / 分类页标签逻辑 | `scripts/taxonomy.js` |

### 附录 C 站点链接清单

| 名称 | 地址 |
|---|---|
| 首页 | `https://xiaomingtongxue123456.github.io/` |
| 归档 | `https://xiaomingtongxue123456.github.io/archives/` |
| 关于 | `https://xiaomingtongxue123456.github.io/about/` |
| 友链 | `https://xiaomingtongxue123456.github.io/friend/` |
| 标签总览 | `https://xiaomingtongxue123456.github.io/tags/` |
| 分类总览 | `https://xiaomingtongxue123456.github.io/categories/` |
| RSS | `https://xiaomingtongxue123456.github.io/atom.xml` |
| 站点地图 | `https://xiaomingtongxue123456.github.io/sitemap.xml` |
| 源码仓库 | `https://github.com/xiaomingtongxue123456/xiaomingtongxue123456.github.io` |
