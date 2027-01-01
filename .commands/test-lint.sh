#!/usr/bin/env bash

GREEN='\033[32m'
RESET='\033[0m'

set -euo pipefail

duplojs-oxlint --quiet --config oxlint.config.ts

printf "\n${GREEN}@duplojs/code-config${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/code-config test:lint

printf "\n${GREEN}@duplojs/eslint${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/eslint test:lint

printf "\n${GREEN}@duplojs/lang${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/lang test:lint

printf "\n${GREEN}@duplojs/server${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/server test:lint

printf "\n${GREEN}@duplojs/tools${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/tools test:lint

printf "\n${GREEN}@duplojs/agents-kit${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/agents-kit test:lint

printf "\n${GREEN}@duplojs/json-web-token${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/json-web-token test:lint

printf "\n${GREEN}@duplojs/playwright${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/playwright test:lint

printf "\n${GREEN}@duplojs/form${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/form test:lint

printf "\n${GREEN}@duplojs/http${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/http test:lint

printf "\n${GREEN}@duplojs/create${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/create test:lint

printf "\n${GREEN}@duplojs/jsdoc-include${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/jsdoc-include test:lint

printf "\n${GREEN}docs${RESET}\n"
pnpm --fail-if-no-match --filter docs test:lint

printf "\n${GREEN}@duplojs/agents-exercises-todo${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/agents-exercises-todo test:lint
