#!/usr/bin/env bash
set -euo pipefail

# 单向同步脚本：将「ui优化统一版」中的最新修改同步到「基线平台-业务前台规划版」
# 特点：
# 1. 绝不修改原「ui优化统一版」目录，也不会推送到原 GitHub 仓库
# 2. 优先使用 git 三方合并同步已提交的更新，保留本目录新增的业务前台代码
# 3. 若「ui优化统一版」存在尚未 git commit 的改动，也会按变更文件列表同步过来，不删除本目录独有文件

TARGET_DIR="$(cd "$(dirname "$0")" && pwd)"
SOURCE_DIR="/Users/arc/Documents/ChatGPT/基线产品/ui优化统一版"

if [ ! -d "$SOURCE_DIR" ]; then
  echo "❌ 未找到源目录：$SOURCE_DIR"
  exit 1
fi

cd "$TARGET_DIR"

echo "🔄 [1/2] 同步 ui优化统一版 的 Git 提交..."
git fetch baseline
if git merge baseline/main --no-edit; then
  echo "✅ Git 提交同步完成。"
else
  echo "⚠️ 合并存在冲突，请先解决冲突后再提交。"
  exit 1
fi

echo "🔄 [2/2] 检查 ui优化统一版 是否有未提交的本地修改..."
DIRTY_FILES="$(git -C "$SOURCE_DIR" status --porcelain)"
if [ -z "$DIRTY_FILES" ]; then
  echo "✅ ui优化统一版 无未提交改动，已完全同步。"
else
  echo "📦 检测到 ui优化统一版 有未提交改动，正在增量复制变更文件（不会删除本目录新增文件）："
  while IFS= read -r line; do
    [ -z "$line" ] && continue
    status="${line:0:2}"
    rel_path="${line:3}"
    # 处理重命名格式 "old -> new"
    if [[ "$rel_path" == *" -> "* ]]; then
      rel_path="${rel_path##* -> }"
    fi
    # 去掉可能存在的双引号
    rel_path="${rel_path%\"}"
    rel_path="${rel_path#\"}"

    # 跳过删除标记及运行日志/锁文件
    if [[ "$status" == *"D"* ]]; then
      echo "  ⏭️ 跳过已删除项（请按需手动确认）：$rel_path"
      continue
    fi
    if [[ "$rel_path" == deploy/*.log || "$rel_path" == deploy/*.pid || "$rel_path" == deploy/.*.pid || "$rel_path" == deploy/.*.url ]]; then
      continue
    fi

    if [ -e "$SOURCE_DIR/$rel_path" ]; then
      mkdir -p "$TARGET_DIR/$(dirname "$rel_path")"
      cp -R "$SOURCE_DIR/$rel_path" "$TARGET_DIR/$rel_path"
      echo "  ✅ 已同步：$rel_path"
    fi
  done <<< "$DIRTY_FILES"
fi

echo ""
echo "📋 当前目录状态："
git status -s
