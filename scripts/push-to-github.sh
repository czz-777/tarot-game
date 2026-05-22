#!/usr/bin/env bash
# 用法: ./scripts/push-to-github.sh 你的GitHub用户名 [仓库名]
# 例:   ./scripts/push-to-github.sh xzhang1008 tarot-game

set -euo pipefail

USER="${1:-}"
REPO="${2:-tarot-game}"

if [[ -z "$USER" ]]; then
  echo "用法: $0 <GitHub用户名> [仓库名]"
  echo "请先在 https://github.com/new 创建空仓库（不要勾选 README）"
  exit 1
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

REMOTE="https://github.com/${USER}/${REPO}.git"

if [[ ! -d .git ]]; then
  git init
  git branch -M main 2>/dev/null || true
fi

git add .
if git diff --cached --quiet 2>/dev/null; then
  echo "没有新改动需要提交"
else
  git commit -m "神秘塔罗：22张大阿尔克纳网页占卜" || {
    echo ""
    echo "提交失败。若提示 user.name / user.email，请先运行："
    echo '  git config --global user.name "你的名字"'
    echo '  git config --global user.email "你的邮箱"'
    exit 1
  }
fi

if git remote get-url origin &>/dev/null; then
  git remote set-url origin "$REMOTE"
else
  git remote add origin "$REMOTE"
fi

echo ""
echo "正在推送到 $REMOTE"
echo "（若提示登录，请在浏览器完成 GitHub 授权）"
echo ""

git push -u origin main

echo ""
echo "完成！仓库地址: https://github.com/${USER}/${REPO}"
echo "下一步: 打开 GITHUB.md 第三节，用 Vercel 部署获取分享链接。"
