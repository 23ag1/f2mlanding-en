#!/usr/bin/env bash
# Сборка, переживающая разрыв SSH.
#
# Запускается через setsid: процесс уходит в свою сессию и не получает SIGHUP,
# когда отваливается терминал. Прогресс пишется в лог, статус — в .status,
# поэтому результат можно прочитать позже, даже если соединение оборвалось
# в середине сборки.
set -u
cd /var/www/f2m-test || exit 1

LOG=/var/www/f2m-test/.build.log
STATUS=/var/www/f2m-test/.build.status

: > "$LOG"
echo "running" > "$STATUS"

{
  echo "=== старт $(date '+%F %T') ==="
  NODE_OPTIONS="--max-old-space-size=1536" nice -n 10 npm run build
  code=$?
  echo "=== finish $(date '+%F %T'), код $code ==="
  if [ $code -eq 0 ]; then echo "ok" > "$STATUS"; else echo "failed:$code" > "$STATUS"; fi
} >> "$LOG" 2>&1
