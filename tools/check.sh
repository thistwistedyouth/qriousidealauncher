#!/usr/bin/env bash
# The quick round. Run before every save to main: bash tools/check.sh
# It builds the site from content/ into site/, then holds every page to this project's own promises.
# It stops the upload if the build cannot finish or a page breaks a promise.
set -u
cd "$(dirname "$0")/.."
node tools/build.mjs || { echo; echo "FAIL  The build did not finish, so nothing was checked."; echo; echo "The quick round FAILED."; exit 1; }
echo
node tools/check.mjs
