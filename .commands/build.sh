#!/bin/bash

GREEN='\033[32m'
RESET='\033[0m'

set -euo pipefail

printf "\n${GREEN}@duplojs/jsdoc-include${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/jsdoc-include build

printf "\n${GREEN}@duplojs/code-config${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/code-config build

printf "\n${GREEN}@duplojs/eslint${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/eslint build

printf "\n${GREEN}@duplojs/lang${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/lang build

printf "\n${GREEN}@duplojs/server${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/server build

printf "\n${GREEN}@duplojs/tools${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/tools build

printf "\n${GREEN}@duplojs/agents-kit${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/agents-kit build

printf "\n${GREEN}@duplojs/json-web-token${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/json-web-token build

printf "\n${GREEN}@duplojs/playwright${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/playwright build

printf "\n${GREEN}@duplojs/form${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/form build

printf "\n${GREEN}@duplojs/http${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/http build

printf "\n${GREEN}@duplojs/create${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/create build
