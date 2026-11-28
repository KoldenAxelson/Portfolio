# Portfolio — build tooling. Node-free: `make setup` fetches the Hugo + Tailwind
# binaries into ./bin. Then `make dev` (live server) or `make build`. `make
# typecheck` runs the native tsgo type-checker. See `make help`.

# Pinned for reproducible builds.
HUGO_VERSION     := 0.140.2
TAILWIND_VERSION := v4.3.0
# tsgo = TypeScript's native Go compiler (a single binary, no Node). It has no
# GitHub releases yet, so the binary is pulled from its official npm-registry
# tarball via curl — no npm CLI, no node_modules. This is a TS7 preview build.
TSGO_VERSION     := 7.0.0-dev.20260527.2
# Phaser powers the Digital Pet Place game (/games/digital-pet-place). The
# runtime is vendored + committed at static/vendor/phaser/$(PHASER_VERSION)/ (the
# arcade-physics build — no Matter — since that's all the game needs). Its type
# declarations are 8 MB of generated .d.ts, so they are fetched into ./bin like
# tsgo is, not committed: `make typecheck` pulls them from the same pinned npm
# tarball the runtime came from. Bump both together.
PHASER_VERSION   := 4.2.1
# Three.js draws the 3D embedding table on /articles/embedding-table/. Its ES
# module build is vendored + committed at assets/vendor/three/$(THREE_VERSION)/
# so Hugo's esbuild can tree-shake it into that demo's lazy bundle (the min
# builds are gone from the npm package since r18x; esbuild minifies instead).
# Types come from @types/three into ./bin, like Phaser's. Bump both together.
THREE_VERSION    := 0.187.0

BIN      := bin
HUGO     := $(BIN)/hugo
TAILWIND := $(BIN)/tailwindcss
TSGO_DIR := $(BIN)/tsgo-dist
TSGO     := $(TSGO_DIR)/tsgo
PHASER_TYPES_DIR := $(BIN)/phaser-types
PHASER_TYPES     := $(PHASER_TYPES_DIR)/phaser.d.ts
THREE_TYPES_DIR  := $(BIN)/three-types
THREE_TYPES      := $(THREE_TYPES_DIR)/index.d.ts

CSS_IN   := assets/css/main.css
CSS_OUT  := assets/css/app.css

# WebAssembly pieces. Each is a separate crate/module (living outside this repo)
# that compiles to wasm. Its own scripts/build-web.sh recompiles and drops the
# browser artifacts into assets/ (which Hugo fingerprints at build time). Override
# a path if your checkout differs, e.g. `make spinmasters SPINMASTERS_DIR=/path`.
#
# SpinMasters (Rust) blits a CPU framebuffer onto a 2D canvas — just a .wasm.
# Verdant (Odin) renders with WebGL2 through Odin's runtime glue, so it ships
# three things: the .wasm, assets/vendor/odin.js, and assets/img/verdant/sprites/.
SPINMASTERS_DIR ?= ../WrightFunctions/Projects/spinmasters
VERDANT_DIR     ?= ../WrightFunctions/Projects/verdant
# SpaceScape (Odin + raylib → emscripten) publishes itself: its own Makefile
# builds the wasm and copies index.{html,js,wasm,data} into static/games/spacescape/.
SPACESCAPE_DIR  ?= ../WrightFunctions/Projects/SpaceScape

# AI chat proxy (Go, stdlib-only — see docs/ops/ai-tunnel.md). The binary is built
# into its own dir and is gitignored; never commit it.
AI_PROXY_DIR := services/ai-proxy
AI_PROXY_BIN := $(AI_PROXY_DIR)/ai-proxy
AI_CONTEXT   := $(AI_PROXY_DIR)/context.md
AI_PORT      := 6573    # localhost-only proxy port (ASCII "AI" = 65,73). Must
                        # match the proxy default in services/ai-proxy/main.go, PROXY_PORT
                        # in scripts/ai/setup-ai-tunnel.sh, and the tunnel ingress.
# Default to whatever model Ollama actually has installed (first one listed), so
# `make ai-proxy-run` just works without respecifying. Override with AI_MODEL=…
# `?=` means an AI_MODEL from the environment wins and skips this detection.
AI_MODEL     ?= $(shell command -v ollama >/dev/null 2>&1 && ollama list 2>/dev/null | awk 'NR==2 {print $$1}')

.PHONY: help setup dev dev-drafts build css css-watch typecheck clean distclean ai-proxy ai-proxy-run ai-proxy-stop spinmasters verdant spacescape games seal backup workbooks workbooks-test examples examples-check transcripts transcripts-check deck image-quote image cover images-spent social-queue social-deploy social-status social-run social-test bench-demo bench-skills bench-site stock-deploy stock-status stock-run stock-test

help: ## Show this help
	@echo "Portfolio — available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN{FS=":.*?## "}{printf "  \033[1m%-10s\033[0m %s\n", $$1, $$2}'

setup: $(HUGO) $(TAILWIND) ## Download the Hugo + Tailwind binaries for this platform
	@echo "Toolchain ready in ./$(BIN)"

# --- binary bootstrap -------------------------------------------------------

$(HUGO):
	@mkdir -p $(BIN)
	@echo "Downloading Hugo $(HUGO_VERSION) (extended)…"
	@os=$$(uname -s); arch=$$(uname -m); \
	case "$$os" in \
	  Darwin) plat=darwin-universal ;; \
	  Linux) case "$$arch" in \
	      x86_64) plat=linux-amd64 ;; \
	      aarch64|arm64) plat=linux-arm64 ;; \
	      *) echo "Unsupported arch: $$arch" >&2; exit 1 ;; \
	    esac ;; \
	  *) echo "Unsupported OS: $$os (download Hugo manually from github.com/gohugoio/hugo/releases)" >&2; exit 1 ;; \
	esac; \
	url="https://github.com/gohugoio/hugo/releases/download/v$(HUGO_VERSION)/hugo_extended_$(HUGO_VERSION)_$$plat.tar.gz"; \
	curl -fsSL "$$url" | tar -xz -C $(BIN) hugo
	@chmod +x $(HUGO)
	@$(HUGO) version

$(TAILWIND):
	@mkdir -p $(BIN)
	@echo "Downloading Tailwind $(TAILWIND_VERSION) (standalone)…"
	@os=$$(uname -s); arch=$$(uname -m); \
	case "$$os" in \
	  Darwin) case "$$arch" in \
	      arm64|aarch64) asset=tailwindcss-macos-arm64 ;; \
	      x86_64) asset=tailwindcss-macos-x64 ;; \
	    esac ;; \
	  Linux) case "$$arch" in \
	      x86_64) asset=tailwindcss-linux-x64 ;; \
	      aarch64|arm64) asset=tailwindcss-linux-arm64 ;; \
	    esac ;; \
	  *) echo "Unsupported OS: $$os (download Tailwind manually from github.com/tailwindlabs/tailwindcss/releases)" >&2; exit 1 ;; \
	esac; \
	curl -fsSL "https://github.com/tailwindlabs/tailwindcss/releases/download/$(TAILWIND_VERSION)/$$asset" -o $(TAILWIND)
	@chmod +x $(TAILWIND)
	@echo "Tailwind ready: $$($(TAILWIND) --help 2>&1 | head -1)"

# tsgo ships its bundled lib/*.d.ts alongside the binary, so we extract the
# whole package/lib dir (flattened) — not just the executable.
$(TSGO):
	@mkdir -p $(TSGO_DIR)
	@echo "Downloading tsgo $(TSGO_VERSION) (native TypeScript compiler)…"
	@os=$$(uname -s); arch=$$(uname -m); \
	case "$$os" in \
	  Darwin) case "$$arch" in \
	      arm64|aarch64) plat=darwin-arm64 ;; \
	      x86_64) plat=darwin-x64 ;; \
	    esac ;; \
	  Linux) case "$$arch" in \
	      x86_64) plat=linux-x64 ;; \
	      aarch64|arm64) plat=linux-arm64 ;; \
	    esac ;; \
	  *) echo "Unsupported OS: $$os" >&2; exit 1 ;; \
	esac; \
	[ -n "$$plat" ] || { echo "Unsupported arch: $$arch" >&2; exit 1; }; \
	pkg="native-preview-$$plat"; \
	url="https://registry.npmjs.org/@typescript/$$pkg/-/$$pkg-$(TSGO_VERSION).tgz"; \
	curl -fsSL "$$url" | tar -xz -C $(TSGO_DIR) --strip-components=2 package/lib
	@chmod +x $(TSGO)
	@echo "tsgo ready: $$($(TSGO) --version)"

# --- build / dev ------------------------------------------------------------

css: $(TAILWIND) ## Generate the Tailwind stylesheet once
	@$(TAILWIND) -i $(CSS_IN) -o $(CSS_OUT) --minify

css-watch: $(TAILWIND) ## Watch templates/content and regenerate CSS
	@$(TAILWIND) -i $(CSS_IN) -o $(CSS_OUT) --watch

dev: $(HUGO) $(TAILWIND) ## Local server at :1313 with live CSS rebuild
	@$(TAILWIND) -i $(CSS_IN) -o $(CSS_OUT) --minify
	@$(TAILWIND) -i $(CSS_IN) -o $(CSS_OUT) --watch & \
	tw=$$!; \
	trap 'kill $$tw 2>/dev/null' EXIT INT TERM; \
	$(HUGO) server --buildDrafts --disableFastRender

dev-drafts: ## Like `make dev`, but drafts and /misc/drafts render unsealed (for writing and auditing)
	@HUGO_PARAMS_SEALSOURCE=true $(MAKE) --no-print-directory dev

build: $(HUGO) $(TAILWIND) workbooks bench-skills ## Production build to ./public
	@$(TAILWIND) -i $(CSS_IN) -o $(CSS_OUT) --minify
	@$(HUGO) --minify

# Phaser's phaser.d.ts + matter.d.ts (the former references the latter), pulled
# out of the pinned npm tarball. tsconfig.json includes bin/phaser-types/*.d.ts.
$(PHASER_TYPES):
	@mkdir -p $(PHASER_TYPES_DIR)
	@echo "Downloading Phaser $(PHASER_VERSION) type declarations…"
	@curl -fsSL "https://registry.npmjs.org/phaser/-/phaser-$(PHASER_VERSION).tgz" \
	  | tar -xz -C $(PHASER_TYPES_DIR) --strip-components=2 package/types/phaser.d.ts package/types/matter.d.ts
	@echo "Phaser types ready in $(PHASER_TYPES_DIR)"

# @types/three, whole package (index.d.ts re-exports src/). tsconfig.json maps
# the vendored import path vendor/three/* onto it.
$(THREE_TYPES):
	@mkdir -p $(THREE_TYPES_DIR)
	@echo "Downloading Three.js $(THREE_VERSION) type declarations…"
	@curl -fsSL "https://registry.npmjs.org/@types/three/-/three-$(THREE_VERSION).tgz" \
	  | tar -xz -C $(THREE_TYPES_DIR) --strip-components=1
	@echo "Three.js types ready in $(THREE_TYPES_DIR)"

typecheck: $(TSGO) $(PHASER_TYPES) $(THREE_TYPES) ## Type-check the TypeScript with tsgo (no emit)
	@$(TSGO) --noEmit -p tsconfig.json
	@echo "Type-check passed."

# --- Python for ML workbooks -------------------------------------------------
# Packet sources live in workbooks/python-for-ml/ (chNN/ and solutions/chNN/).
# `make workbooks` zips them into static/downloads/ (gitignored, never
# committed); `make build` and the deploy workflow run it before Hugo so the
# chapter download links resolve. The tests need the pinned stack from
# workbooks/python-for-ml/requirements.txt: point PYTHON at a venv that has it,
# e.g. `make workbooks-test PYTHON=~/.venvs/python-for-ml/bin/python`.
PYTHON          ?= python3
WORKBOOKS_DIR   := workbooks/python-for-ml

workbooks: ## Zip every Python for ML workbook packet into static/downloads/
	@echo "Building workbook zips…"
	@$(PYTHON) scripts/workbooks/build-workbooks.py

# Each folder runs on its own, as a reader would: every packet has its own
# exercises.py, so one pytest session over all of them would import the wrong one.
workbooks-test: ## Run every workbook's tests against its solutions (must all pass)
	@set -e; for dir in $(WORKBOOKS_DIR)/solutions/*/; do \
	  echo "pytest $$dir"; \
	  (cd "$$dir" && $(PYTHON) -m pytest -q -p no:cacheprovider); \
	done

examples: ## Re-run the Python for ML page examples and rewrite their outputs in data/python/
	@$(PYTHON) $(WORKBOOKS_DIR)/examples/run.py

examples-check: ## Fail if any page example's saved output no longer matches a fresh run
	@$(PYTHON) $(WORKBOOKS_DIR)/examples/run.py --check

# --- WebAssembly games ------------------------------------------------------
# `make spinmasters` rebuilds the game's wasm and copies it into assets/wasm/.
# Run it after changing the game; the committed .wasm is what the site serves
# (so `make build` itself never needs Rust). Add a future game by mirroring this
# target with its own _DIR variable — and add it to the `games` aggregate below.

spinmasters: ## Rebuild the SpinMasters wasm from its repo into assets/wasm/
	@command -v cargo >/dev/null 2>&1 || { echo "Rust not found on PATH — install from https://rustup.rs" >&2; exit 1; }
	@[ -d "$(SPINMASTERS_DIR)" ] || { echo "SpinMasters repo not found at $(SPINMASTERS_DIR) — override: make spinmasters SPINMASTERS_DIR=/path/to/spinmasters" >&2; exit 1; }
	@echo "Building SpinMasters wasm from $(SPINMASTERS_DIR)…"
	@cd "$(SPINMASTERS_DIR)" && bash scripts/build-web.sh "$(CURDIR)"

verdant: ## Rebuild the Verdant wasm + odin.js + sprites from its repo into assets/
	@command -v odin >/dev/null 2>&1 || { echo "Odin not found on PATH — install from https://odin-lang.org" >&2; exit 1; }
	@[ -d "$(VERDANT_DIR)" ] || { echo "Verdant repo not found at $(VERDANT_DIR) — override: make verdant VERDANT_DIR=/path/to/verdant" >&2; exit 1; }
	@echo "Building Verdant wasm from $(VERDANT_DIR)…"
	@cd "$(VERDANT_DIR)" && bash scripts/build-web.sh "$(CURDIR)"

spacescape: ## Rebuild the SpaceScape web build from its repo into static/games/spacescape/
	@command -v odin >/dev/null 2>&1 || { echo "Odin not found on PATH — install from https://odin-lang.org" >&2; exit 1; }
	@command -v emcc >/dev/null 2>&1 || { echo "emcc not found on PATH — install emsdk and source emsdk_env.sh" >&2; exit 1; }
	@[ -d "$(SPACESCAPE_DIR)" ] || { echo "SpaceScape repo not found at $(SPACESCAPE_DIR) — override: make spacescape SPACESCAPE_DIR=/path/to/SpaceScape" >&2; exit 1; }
	@echo "Building SpaceScape web build from $(SPACESCAPE_DIR)…"
	@$(MAKE) -C "$(SPACESCAPE_DIR)" publish PORTFOLIO_DIR="$(CURDIR)"

games: spinmasters verdant spacescape ## Rebuild every wasm piece (SpinMasters + Verdant + SpaceScape)

# --- AI chat proxy ----------------------------------------------------------

ai-proxy: ## Build the AI chat proxy binary (needs Go on PATH)
	@command -v go >/dev/null 2>&1 || { echo "Go not found on PATH — install from https://go.dev/dl/" >&2; exit 1; }
	@cd $(AI_PROXY_DIR) && go build -o ai-proxy main.go
	@echo "Built $(AI_PROXY_BIN)"

ai-proxy-run: ai-proxy ## Build + run the proxy (env: AI_PROXY_SECRET; AI_MODEL optional)
	@[ -n "$$AI_PROXY_SECRET" ] || { echo "Set AI_PROXY_SECRET first: export AI_PROXY_SECRET=…" >&2; exit 1; }
	@model='$(AI_MODEL)'; model="$${model:-llama3.2}"; \
	  echo "Running ai-proxy on :$(AI_PORT) (model $$model, context $(AI_CONTEXT))…"; \
	  cd $(AI_PROXY_DIR) && ./ai-proxy -context "$(CURDIR)/$(AI_CONTEXT)" -port $(AI_PORT) -model "$$model"

# Stop our proxy by exact executable name (NOT by port, NOT by args), so it
# catches every ai-proxy instance regardless of how it was started, while never
# touching an unrelated app on :$(AI_PORT), `make`, `go build`, or its own shell
# (those have different process names). Run `ai-proxy-run` again to restart.
ai-proxy-stop: ## Stop all running ai-proxy instances (started by ai-proxy-run)
	@if pkill -x ai-proxy 2>/dev/null; then \
	  echo "Stopped ai-proxy."; \
	else \
	  echo "No running ai-proxy found."; \
	  echo "If :$(AI_PORT) is still busy, another app holds it — check: lsof -nP -i :$(AI_PORT)"; \
	fi

# --- Passcode vault ---------------------------------------------------------
# Pages under {{< vault name=… >}} never ship readable: the HTML is sealed with
# AES-GCM into static/vault/<NAME>.json (scripts/vault/vault-seal.go, stdlib-only)
# and opened in the browser by assets/scripts/site/widgets/vault.ts. Re-run whenever
# the source page changes — the site serves the sealed file, not the source,
# so an edited source with a stale seal is invisible until re-sealed.
# Pages sealed whole (every draft in review, /misc/drafts) work the same way;
# see layouts/partials/func/page-vault.html.
#
#   make seal                                        # menu (Drafts | GrowGo | Brine | WishWhat), then a PIN
#   SEAL_TARGET=drafts VAULT_CODE=4769 make seal     # non-interactive
#   make seal VAULT_IN=path/to/pitch.html            # GrowGo from another source
VAULT_IN   ?= ../GrowGo/pitch/web/index.html
# Where `make seal` / `make backup` copy private/ and static/vault/ (skipped if
# the drive isn't mounted). Override per run: make backup BACKUP_DIR=/path
BACKUP_DIR ?= /Volumes/Extreme SSD/Development/Backups/Portfolio

seal: $(HUGO) $(TAILWIND) ## Seal a vault: pick Drafts, GrowGo, Brine or WishWhat, then set its PIN; backs up to the external drive (scripts/vault/seal.sh)
	@HUGO="$(HUGO)" TAILWIND="$(TAILWIND)" GROWGO_SOURCE="$(VAULT_IN)" bash scripts/vault/seal.sh
	@bash scripts/vault/backup.sh "$(BACKUP_DIR)"

transcripts: ## Fetch the videos in private/ideas/misc/script-queue.csv, write the digest prompt, clear the queue (token: YT_TRANSCRIPT_TOKEN)
	@$(PYTHON) scripts/writing/fetch-transcripts.py

transcripts-check: ## List what `make transcripts` would fetch, without calling the API
	@$(PYTHON) scripts/writing/fetch-transcripts.py --dry-run

social-queue: ## Build static/social/queue.json from data/social/queue.yaml (dev.to bodies, LinkedIn text)
	@$(PYTHON) scripts/social/build-queue.py

social-deploy: ## Create or update the posting Worker on Cloudflare (needs CLOUDFLARE_API_TOKEN and DEVTO_API_KEY in .env)
	@$(PYTHON) scripts/social/deploy.py deploy

social-status: ## What the posting Worker has queued and sent
	@$(PYTHON) scripts/social/deploy.py status

social-test: ## Email a sample LinkedIn post from the posting Worker, marking nothing as sent
	@$(PYTHON) scripts/social/deploy.py test

social-run: ## Make the posting Worker send today's batch now
	@$(PYTHON) scripts/social/deploy.py run

bench-demo: ## Re-map the Verification Bench demo (scripts/verification-bench/demo-repo) into data/verification-bench/demo.json
	@PYTHONDONTWRITEBYTECODE=1 $(PYTHON) scripts/verification-bench/map-python.py scripts/verification-bench/demo-repo --name TurboSort --run bench.run_benchmark --spotlight turbosort/core.py turbosort/runs.py turbosort/buckets.py --out data/verification-bench/demo.json

bench-skills: ## Check and zip the Verification Bench skills (scripts/verification-bench/skills) into static/downloads/verification-bench/
	@$(PYTHON) scripts/verification-bench/build-skills.py

bench-site: ## Re-map this site's scripts and re-record the visits on /misc/this-site-mapped/ (make bench-site PYTHON=.venv/bin/python; setup in map-site.py)
	@$(PYTHON) scripts/verification-bench/map-site.py --bin $(BIN)

stock-deploy: ## Create or update the restock alerts Worker, watching Tech Watch entries with restock: (needs CLOUDFLARE_API_TOKEN in .env)
	@$(PYTHON) scripts/stock-watch/deploy.py deploy

stock-status: ## Each watched product's stock right now, and whether its email went out
	@$(PYTHON) scripts/stock-watch/deploy.py status

stock-run: ## Make the restock Worker check now instead of waiting for its cron
	@$(PYTHON) scripts/stock-watch/deploy.py run

stock-test: ## Email what a restock alert looks like, for the first watched product; records nothing
	@$(PYTHON) scripts/stock-watch/deploy.py test

image-quote: ## Price an image without spending (SLUG=, PROMPT=; scripts/images/generate.py)
	@$(PYTHON) scripts/images/generate.py art --slug "$(SLUG)" --prompt "$(PROMPT)"

image: ## Generate an article's art on fal.ai, pay per image, within IMAGE_BUDGET_USD (SLUG=, PROMPT=)
	@$(PYTHON) scripts/images/generate.py art --slug "$(SLUG)" --prompt "$(PROMPT)" --go

cover: ## Make an article's cover and 1200x630 share card from its art (SLUG=)
	@$(PYTHON) scripts/images/generate.py cover --slug "$(SLUG)"

images-spent: ## This month's image spend and the last few jobs
	@$(PYTHON) scripts/images/generate.py spent

deck: ## Rebuild data/mtg-deck/ and data/ygo-deck/ from the decklists in scripts/mtg/decks/ and scripts/ygo/decks/ (Scryfall, YGOPRODeck)
	@$(PYTHON) scripts/mtg/build-deck.py
	@$(PYTHON) scripts/ygo/build-deck.py

backup: ## Copy private/ and static/vault/ to the external drive, if it's plugged in (scripts/vault/backup.sh)
	@bash scripts/vault/backup.sh "$(BACKUP_DIR)"

clean: ## Remove build artifacts (public/, resources/, generated CSS, proxy binary)
	@rm -rf public resources $(CSS_OUT) $(AI_PROXY_BIN)

distclean: clean ## Also remove the downloaded toolchain (./bin)
	@rm -rf $(BIN)
