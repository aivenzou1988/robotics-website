#!/bin/bash
# RoboticsHub 快速部署脚本
# 用法: ./deploy.sh YOUR_GITHUB_USERNAME

set -e

USERNAME=$1

if [ -z "$USERNAME" ]; then
  echo "❌ 错误: 请提供 GitHub 用户名"
  echo "用法: ./deploy.sh YOUR_GITHUB_USERNAME"
  exit 1
fi

echo "🚀 开始部署 RoboticsHub 到 GitHub Pages..."
echo "📦 GitHub 用户名: $USERNAME"

# 构建项目
echo "🔨 正在构建项目..."
npm run build

# 创建临时目录
TMP_DIR=$(mktemp -d)
cp -r dist/* "$TMP_DIR/"

# 初始化 git 并推送
cd "$TMP_DIR"
git init
git checkout -b gh-pages
git add .
git commit -m "Deploy RoboticsHub to GitHub Pages"

# 添加远程仓库并推送
echo "📤 推送到 GitHub..."
git remote add origin "https://github.com/$USERNAME/robotics-website.git"

# 尝试推送（可能需要输入密码或 token）
if git push -f origin gh-pages; then
  echo "✅ 部署成功！"
  echo ""
  echo "🌐 访问地址:"
  echo "   https://$USERNAME.github.io/robotics-website/"
  echo ""
  echo "⚠️  如果这是第一次部署，请前往 GitHub 仓库设置启用 Pages:"
  echo "   https://github.com/$USERNAME/robotics-website/settings/pages"
else
  echo "❌ 推送失败，请检查："
  echo "   1. GitHub 仓库是否已创建: https://github.com/new"
  echo "   2. 仓库名称是否为: robotics-website"
  echo "   3. 是否有推送权限（需要输入 GitHub 密码或 Token）"
fi

# 清理
cd -
rm -rf "$TMP_DIR"
