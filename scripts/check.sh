#!/usr/bin/env bash
# One check run per phase on the changed files: Pint, Larastan, ESLint, Prettier, tsc, then the tests.
# Usage (repo root): scripts/check.sh [test paths or --filter=X]
# With no arguments it runs the changed test files. Prints a short summary; full logs stay in $LOG_DIR.

set -u
cd "$(dirname "$0")/.." || exit 1

LOG_DIR="${TMPDIR:-/tmp}/portfolio-check"
mkdir -p "$LOG_DIR" && rm -f "$LOG_DIR"/*.log

# Use the running app container, else a throwaway one (same as the Makefile).
if [ -n "$(docker compose ps --status running -q app 2>/dev/null)" ]; then
    EXEC=(docker compose exec -T -u www-data app)
else
    EXEC=(docker compose run --rm --no-deps -T -u www-data app)
fi

# Changed files (staged, unstaged and untracked) that still exist.
mapfile -t CHANGED < <({ git diff --name-only HEAD; git ls-files -o --exclude-standard; } | sort -u | while read -r f; do [ -f "$f" ] && echo "$f"; done)

PHP=(); STAN=(); TS=(); FMT=(); TESTS=()
for f in "${CHANGED[@]}"; do
    case "$f" in
        tests/*Test.php) TESTS+=("$f"); PHP+=("$f") ;;
        tests/*.php) PHP+=("$f") ;;
        app/*.php|routes/*.php|database/*.php|config/*.php|bootstrap/app.php) PHP+=("$f"); STAN+=("$f") ;;
        resources/js/routes/*|resources/js/actions/*|resources/js/wayfinder/*) ;;
        resources/*.ts|resources/*.tsx) TS+=("$f"); FMT+=("$f") ;;
        resources/*.css) FMT+=("$f") ;;
    esac
done

FAILED=0
run() { # name, command...
    local name=$1; shift
    if "$@" >"$LOG_DIR/$name.log" 2>&1; then
        echo "PASS  $name"
    else
        FAILED=1
        echo "FAIL  $name  (log: $LOG_DIR/$name.log)"
        tail -n 25 "$LOG_DIR/$name.log" | sed 's/^/      /'
    fi
}
skip() { echo "SKIP  $1  ($2)"; }

echo "Changed: ${#PHP[@]} PHP, ${#TS[@]} TS, ${#TESTS[@]} test files"

if [ ${#PHP[@]} -gt 0 ]; then
    run pint "${EXEC[@]}" vendor/bin/pint --test "${PHP[@]}"
else
    skip pint "no PHP changed"
fi
if [ ${#STAN[@]} -gt 0 ]; then
    run larastan "${EXEC[@]}" vendor/bin/phpstan analyse --no-progress --memory-limit=1G "${STAN[@]}"
else
    skip larastan "no app PHP changed"
fi

if [ ${#TS[@]} -gt 0 ]; then
    run types "${EXEC[@]}" npm run --silent types:check
    run eslint "${EXEC[@]}" npx eslint --max-warnings=0 "${TS[@]}"
else
    skip types "no TS changed"; skip eslint "no TS changed"
fi
if [ ${#FMT[@]} -gt 0 ]; then
    run prettier "${EXEC[@]}" npx prettier --check "${FMT[@]}"
else
    skip prettier "no TS/CSS changed"
fi

if [ $# -gt 0 ]; then
    run tests "${EXEC[@]}" php artisan test "$@"
elif [ ${#TESTS[@]} -gt 0 ]; then
    run tests "${EXEC[@]}" php artisan test "${TESTS[@]}"
else
    skip tests "no test files changed; pass paths or --filter=X"
fi

grep -hE "Tests:.*(passed|failed)" "$LOG_DIR/tests.log" 2>/dev/null | tail -n 1 | sed "s/\x1b\[[0-9;]*m//g"
[ $FAILED -eq 0 ] && echo "RESULT: all green" || echo "RESULT: failures above"
exit $FAILED
