# MAKEFILE CONFIGURATION ---------------------------------------------------------------------------------------------------------------------------|
.DEFAULT_GOAL := help
.PHONY: help install dev dev-web build build-web test clean clean-all

# HELP ---------------------------------------------------------------------------------------------------------------------------------------------|
help:
	@echo "Orelune - Available Make Targets"
	@echo ""
	@echo "  make install     Install Node dependencies"
	@echo "  make dev         Run full Tauri desktop app in dev mode"
	@echo "  make dev-web     Run Vite frontend dev server only"
	@echo "  make build       Build production Tauri desktop bundle"
	@echo "  make build-web   Build production Vite frontend only"
	@echo "  make test        Run Rust backend unit tests"
	@echo "  make clean       Remove Vite dist and Rust target artifacts"
	@echo "  make clean-all   Run clean and remove node_modules"

# SETUP --------------------------------------------------------------------------------------------------------------------------------------------|
install:
	npm install

# DEVELOPMENT --------------------------------------------------------------------------------------------------------------------------------------|
dev:
	npm run tauri dev

dev-web:
	npm run dev

# PRODUCTION BUILDS --------------------------------------------------------------------------------------------------------------------------------|
build:
	npm run tauri build

build-web:
	npm run build

# RUST BACKEND TESTING -----------------------------------------------------------------------------------------------------------------------------|
test: build-web
	cargo test --manifest-path src-tauri/Cargo.toml

# CLEANUP ------------------------------------------------------------------------------------------------------------------------------------------|
clean:
	rm -rf dist .vite
	cargo clean --manifest-path src-tauri/Cargo.toml

clean-all: clean
	rm -rf node_modules
