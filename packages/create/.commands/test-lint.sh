#!/usr/bin/env bash

set -euo pipefail

duplojs-oxlint --quiet --config oxlint.config.ts "$@"
