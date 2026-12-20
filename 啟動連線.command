#!/bin/zsh
set -eu
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1 || ! node -e 'const [major,minor]=process.versions.node.split(".").map(Number);process.exit((major===22&&minor>=13)||(major===23&&minor>=4)||major>=24?0:1)' ; then
  printf '%s\n' '啟動世界需要 Node.js 22.13 以上，建議使用 24 以上。可至 https://nodejs.org/ 取得。' '離線試飛請直接開啟 index.html。'
  read -r "?按 Return 關閉視窗 "
  exit 1
fi
printf '%s\n' '將在本機和區域網路開放遊戲，請在信任的網路使用。' '用瀏覽器開啟下方常駐宇宙網址，可直接加入。遊戲期間請保留這個視窗。'
exec node play/host.cjs --lan "$@"
