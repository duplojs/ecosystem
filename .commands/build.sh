#!/bin/bash

GREEN='\033[32m'
RESET='\033[0m'

set -euo pipefail

printf "\n${GREEN}@duplojs/jsdoc-include${RESET}\n"
pnpm --filter @duplojs/jsdoc-include build

printf "\n${GREEN}@duplojs/code-config${RESET}\n"
pnpm --filter @duplojs/code-config build

printf "\n${GREEN}@duplojs/eslint${RESET}\n"
pnpm --filter @duplojs/eslint build

printf "\n${GREEN}@duplojs/lang${RESET}\n"
pnpm --filter @duplojs/lang build

printf "\n${GREEN}@duploadjs/BITE${RESET}\n"
pnpm --filter @duploadjs/BITE build

printf "\n${GREEN}@duplojs/server${RESET}\n"
pnpm --filter @duplojs/server build

printf "\n${GREEN}@duplojs/tools${RESET}\n"
pnpm --filter @duplojs/tools build

printf "\n${GREEN}@duplojs/agents-kit${RESET}\n"
pnpm --filter @duplojs/agents-kit build

printf "\n${GREEN}@duplojs/json-web-token${RESET}\n"
pnpm --filter @duplojs/json-web-token build

printf "\n${GREEN}@duplojs/playwright${RESET}\n"
pnpm --filter @duplojs/playwright build

printf "\n${GREEN}@duplojs/form${RESET}\n"
pnpm --filter @duplojs/form build

printf "\n${GREEN}@duplojs/http${RESET}\n"
pnpm --filter @duplojs/http build
