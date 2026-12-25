# MAKEFILE CONFIGURATION ---------------------------------------------------------------------------------------------------------------------------|
.DEFAULT_GOAL := help
.PHONY: help install dev dev-web build build-web check test fmt fmt-check clippy clean clean-all

# COMMAND CONFIGURATION ----------------------------------------------------------------------------------------------------------------------------|
CARGO := cargo
NPM := npm

# HELP ---------------------------------------------------------------------------------------------------------------------------------------------|
help:
	@echo "Orelune - Available Make Targets"
	@echo ""
	@echo "  make install     Install Node dependencies"
	@echo "  make dev         Run Tauri desktop application"
	@echo "  make dev-web     Run Vite frontend only"
	@echo "  make build       Build desktop application"
	@echo "  make build-web   Build frontend only"
	@echo "  make check       Validate frontend and Rust workspace"
	@echo "  make test        Run Rust workspace tests"
	@echo "  make fmt         Format Rust source files"
	@echo "  make fmt-check   Check Rust formatting"
	@echo "  make clippy      Run Rust Clippy lints"
	@echo "  make clean       Remove generated build artifacts"
	@echo "  make clean-all   Remove build artifacts and node_modules"

# SETUP --------------------------------------------------------------------------------------------------------------------------------------------|
install:
	$(NPM) install

# DEVELOPMENT --------------------------------------------------------------------------------------------------------------------------------------|
dev:
	$(NPM) run tauri:dev

dev-web:
	$(NPM) run dev

# PRODUCTION BUILDS --------------------------------------------------------------------------------------------------------------------------------|
build:
	$(NPM) run tauri:build

build-web:
	$(NPM) run build

# VALIDATION ---------------------------------------------------------------------------------------------------------------------------------------|
check: build-web
	$(CARGO) check --workspace

# RUST BACKEND TESTING -----------------------------------------------------------------------------------------------------------------------------|
test:
	$(CARGO) test --workspace

# CODE QUALITY -------------------------------------------------------------------------------------------------------------------------------------|
fmt:
	$(CARGO) fmt --all

fmt-check:
	$(CARGO) fmt --all -- --check

clippy:
	$(CARGO) clippy --workspace --all-targets -- -D warnings

# CLEANUP ------------------------------------------------------------------------------------------------------------------------------------------|
clean:
	rm -rf dist .vite
	$(CARGO) clean

clean-all: clean
	rm -rf node_modules
