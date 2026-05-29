# RoboticsHub 部署指南

## 方式一：手动上传到 GitHub Pages（推荐）

### 步骤 1：创建 GitHub 仓库

1. 访问 https://github.com/new
2. 仓库名称填写：`robotics-website`
3. 选择 **Public**（公开）
4. 点击 **Create repository**

### 步骤 2：上传 dist 文件

#### 方法 A：通过 GitHub Web 界面上传

1. 下载压缩包：`/tmp/robotics-website-dist.zip`（已生成）
2. 解压压缩包，得到 `dist/` 文件夹
3. 在 GitHub 仓库页面，点击 **Add file** → **Upload files**
4. 将 `dist/` 文件夹内的所有文件和文件夹拖入上传区域
5. 注意：需要保持目录结构（如 `news/`, `learning/` 等子文件夹）
6. 点击 **Commit changes**

#### 方法 B：通过 Git 命令行推送

```bash
# 1. 克隆仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git clone https://github.com/YOUR_USERNAME/robotics-website.git
cd robotics-website

# 2. 创建 gh-pages 分支
git checkout --orphan gh-pages

# 3. 复制 dist 内容到仓库根目录
cp -r /Users/aiven/robotics-website/dist/* .

# 4. 提交并推送
git add .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages
```

### 步骤 3：启用 GitHub Pages

1. 在 GitHub 仓库页面，点击 **Settings**（设置）
2. 左侧菜单选择 **Pages**
3. **Source** 选择 **Deploy from a branch**
4. **Branch** 选择 `gh-pages` / `main`（取决于你上传的分支）
5. 点击 **Save**
6. 等待 1-2 分钟，访问 `https://YOUR_USERNAME.github.io/robotics-website`

---

## 方式二：使用 GitHub Desktop（图形界面）

1. 下载 [GitHub Desktop](https://desktop.github.com/)
2. 登录你的 GitHub 账号
3. 创建新仓库 `robotics-website`
4. 将 `dist/` 文件夹内容复制到仓库文件夹
5. 填写提交信息，点击 **Commit to main**
6. 点击 **Publish repository**
7. 在 GitHub 上启用 Pages（见步骤 3）

---

## 方式三：使用 GitHub Actions 自动部署（高级）

如果你之后想自动部署，可以在仓库中添加 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "20"
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Setup Pages
        uses: actions/configure-pages@v5
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

---

## 部署后验证

访问以下链接检查是否正常：

- 首页：`https://YOUR_USERNAME.github.io/robotics-website/`
- 新闻列表：`https://YOUR_USERNAME.github.io/robotics-website/news/`
- 新闻详情：`https://YOUR_USERNAME.github.io/robotics-website/news/2026-05-27-36greenlab/`
- 搜索：`https://YOUR_USERNAME.github.io/robotics-website/search/`
- 订阅：`https://YOUR_USERNAME.github.io/robotics-website/subscribe/`
- RSS：`https://YOUR_USERNAME.github.io/robotics-website/rss.xml`

---

## 常见问题

### Q: 页面显示 404？
A: 检查 GitHub Pages 设置中的分支是否正确，以及 `dist` 文件是否上传到了正确的分支。

### Q: CSS/JS 加载失败？
A: 确保 `astro.config.mjs` 中的 `base: '/robotics-website'` 与仓库名称一致。

### Q: 图片不显示？
A: 检查图片路径是否使用了 `getBaseUrl()` 函数。

---

## 文件位置

- 源代码：`/Users/aiven/robotics-website/src/`
- 构建输出：`/Users/aiven/robotics-website/dist/`
- 压缩包：`/tmp/robotics-website-dist.zip`
