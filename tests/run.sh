#!/bin/sh
# Run from anywhere: sh tests/run.sh
set -e
cd "$(dirname "$0")"
python3 mock.py & MOCK=$!
trap 'kill $MOCK' EXIT
sleep 1
export NO_PROXY=127.0.0.1 no_proxy=127.0.0.1
python3 -B test.py
node test.mjs
php test.php
