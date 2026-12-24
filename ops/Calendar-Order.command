#!/bin/zsh
cd "${0:A:h}/.." || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null; then
  for bin in "$HOME"/.nvm/versions/node/v*/bin(NOn); do
    if [[ -x "$bin/node" ]]; then export PATH="$bin:$PATH"; break; fi
  done
fi
node ops/calendar-queue.mjs
read "?Press Return to close. "
