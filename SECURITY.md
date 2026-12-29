# Security Policy

## Supported Versions

Only the latest code on the `main` branch and deployed at [editor.byphongphan.com](https://editor.byphongphan.com) receives security fixes.

## Reporting a Vulnerability

Do **not** open a public GitHub issue or discussion for security vulnerabilities.

Send details privately to **phongphanq089@gmail.com** with:

- Type of issue (e.g., XSS via HTML export/embed, unsafe URL handling, vulnerable dependency)
- Steps to reproduce (minimal Lexical state, input, or screenshot)
- Potential impact
- Suggested fix, if available

## Response Timeline

- **Acknowledgment:** within 48 hours
- **Triage:** within 3–5 business days
- **Fix & disclosure:** prioritized by severity, coordinated privately before publishing details

## Scope

**In scope:**

- Production site at [editor.byphongphan.com](https://editor.byphongphan.com)
- Source code in [github.com/phongphanq089/editor.byphongphan.com](https://github.com/phongphanq089/editor.byphongphan.com) (including `src/registry/editor/` nodes, serialization, and export utilities)
- Registry manifests published under `public/r/`
- Direct dependencies with exploitable vulnerabilities affecting this project

**Out of scope:**

- Forked or self-hosted copies
- DoS/DDoS testing against hosting or CDN providers
- Social engineering, phishing, or physical attacks
- Vulnerabilities in external third-party services

## Security Basics for Contributors

- Never commit `.env` files, API keys, or tokens.
- Validate and sanitize external URLs (links, embeds, image/video sources) and exported HTML before rendering.
- Keep upload/media handlers decoupled through `onUploadImage` and `renderMediaPicker` adapters without hardcoding credentials.
