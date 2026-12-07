#!/usr/bin/env bash
# The quick round. Run before every save to main: bash tools/check.sh
# It stops the upload if the page breaks one of this project's own promises.
set -u
fail=0
say() { echo "FAIL  $1"; fail=1; }
ok() { echo "PASS  $1"; }

[ -f public/index.html ] && [ -f public/style.css ] && ok "The page and its styles are there." || say "public/index.html or public/style.css is missing."

# No em dashes anywhere a person reads.
if grep -rIl $'\xe2\x80\x94' public docs tools .github ./*.md >/dev/null 2>&1; then say "An em dash was found: $(grep -rIl $'\xe2\x80\x94' public docs tools .github ./*.md | tr '\n' ' ')"; else ok "No em dashes."; fi

# The page says it runs no scripts and loads nothing from anywhere else. Hold it to that.
if grep -qi '<script' public/index.html; then say "The page has a script. It says it has none."; else ok "No scripts on the page."; fi
if grep -Eqi '(src|href)="https?://[^"]*\.(css|js|woff2?|png|jpe?g|webp|svg)"' public/index.html || grep -qi '@import\|url(http' public/style.css; then say "The page loads something from another site."; else ok "Nothing is loaded from anywhere else."; fi
if grep -qi '<form\|<input' public/index.html; then say "The page has a form. Sending in an idea is not built, so there must be none."; else ok "No form that goes nowhere."; fi

# Light: the page and its styles together stay under 40 kilobytes.
size=$(( $(wc -c < public/index.html) + $(wc -c < public/style.css) ))
if [ "$size" -lt 40960 ]; then ok "The page weighs $(( (size + 512) / 1024 )) kilobytes."; else say "The page weighs $(( size / 1024 )) kilobytes: over 40."; fi

# Nothing that looks like a key or a password.
if grep -rInE '(password|passwd|secret|token|api[_-]?key)\s*[:=]\s*["'"'"']?[A-Za-z0-9/+_-]{8,}' --include='*' public docs tools ./*.md 2>/dev/null | grep -v 'secrets\.' >/dev/null; then say "Something that looks like a key or password is in a file."; else ok "Nothing that looks like a key."; fi

# Every link that points inside the page lands.
for id in $(grep -o 'href="#[^"]*"' public/index.html | sed 's/href="#//; s/"//' | sort -u); do
  grep -q "id=\"$id\"" public/index.html || say "A link points to #$id and nothing has that name."
done
[ "$fail" -eq 0 ] && ok "Every link inside the page lands."

if [ "$fail" -eq 0 ]; then echo; echo "The quick round passed."; else echo; echo "The quick round FAILED."; exit 1; fi
