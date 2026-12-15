
# Changelog

All notable changes to this project will be documented in this file.

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> **Development Status:** This application is under active development. Features, functionality, and APIs are subject to change.

## [Unreleased]

---

## [0.1.1] - 2026-12-15

### Changed
- **TitleBar:** Introduced layered slate surfaces with subtle top highlights and ambient violet glow.
- **TitleBar:** Refined brand presentation with an enlarged logo, subtle glow effect, and improved application title typography.
- **TitleBar:** Redesigned window controls with compact rounded icon buttons, improved spacing, and smoother hover and active transitions.
- **TitleBar:** Harmonized window control interaction states with the application theme, including crimson close-button hover and active states.
- **TitleBar:** Expanded the draggable region to cover the entire header, including previously non-draggable empty areas.

### Fixed
- **TitleBar:** Removed native browser/webview tooltips from minimize, maximize, and close buttons while retaining `aria-label` attributes for accessibility.
