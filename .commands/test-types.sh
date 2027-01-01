#!/usr/bin/env bash

GREEN='\033[32m'
RESET='\033[0m'

set -euo pipefail

tsc -p tsconfig.config.json

printf "\n${GREEN}@duplojs/code-config${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/code-config test:types

printf "\n${GREEN}@duplojs/eslint${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/eslint test:types

printf "\n${GREEN}@duplojs/lang${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/lang test:types

printf "\n${GREEN}@duplojs/server${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/server test:types

printf "\n${GREEN}@duplojs/tools${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/tools test:types

printf "\n${GREEN}@duplojs/agents-kit${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/agents-kit test:types

printf "\n${GREEN}@duplojs/json-web-token${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/json-web-token test:types

printf "\n${GREEN}@duplojs/playwright${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/playwright test:types

printf "\n${GREEN}@duplojs/form${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/form test:types

printf "\n${GREEN}@duplojs/http${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/http test:types

printf "\n${GREEN}@duplojs/create${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/create test:types

printf "\n${GREEN}@duplojs/jsdoc-include${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/jsdoc-include test:types

printf "\n${GREEN}docs${RESET}\n"
pnpm --fail-if-no-match --filter docs test:types

printf "\n${GREEN}@duplojs/agents-exercises-todo${RESET}\n"
pnpm --fail-if-no-match --filter @duplojs/agents-exercises-todo test:types
