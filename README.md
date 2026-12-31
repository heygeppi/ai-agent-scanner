# ai-agent-scanner

> **Unified security scanner for AI agents** — Static analysis + Runtime enforcement + AI-BOM in one CLI.

## The Problem

AI agents introduce a new attack surface that traditional tools don't cover:

| Layer | Traditional Tools | Gap |
|-------|-------------------|-----|
| **Static** | Semgrep, CodeQL, ESLint | Can't see MCP tool descriptions, agent prompts, skill definitions |
| **Runtime** | OpenTelemetry, Datadog, custom | No semantic understanding of MCP traffic (prompt injection in tool args) |
| **Supply Chain** | Snyk, Dependabot, Trivy | No AI-BOM (models, prompts, MCP servers, skills) |

**Result:** 26.1% of agent skills have vulnerabilities invisible to static analysis (arXiv:2607.25619). Prompt injection in compact MCP args goes undetected. Rug pulls on MCP servers leave zero trace in SBOMs.

## The Solution (Planned)

A single CLI that combines:

1. **Static Dataflow Analysis** — Tree-sitter parsing of agent code + MCP tool descriptions + prompt templates, tracking taint from user input → tool args → external calls
2. **Runtime MCP Proxy Enforcement** — A stdio/HTTP proxy that pins server capabilities, validates tool schemas at call time, blocks schema drift
3. **AI-BOM Generation** — Automatic inventory: models, prompts, MCP servers, skills with hashes and versions
4. **Cross-Language Support** — TypeScript, Python, Go, Rust agents all use MCP
5. **Zero-Config CLI** — `npx ai-agent-scanner scan .` works without Docker, API keys, or cloud registration

## Current Status

**This repository validates demand before building.**

The MVP is **not built yet**. This README describes the problem and proposed solution. If you experience this fragmentation pain, please:

1. **Star this repo** — signals interest
2. **Open an issue** — describe your current setup and pain points
3. **Use the issue template** — "Does this problem affect you?"

**Threshold to build:** 10+ confirmations in 7 days → MVP development starts.

## Related Article

[Why I Stopped Using 3 Separate Tools to Secure My AI Agents](https://dev.to/geppi_b3d7add422559d44be7/why-i-stopped-using-3-separate-tools-to-secure-my-ai-agents-5g96) — the dev.to article that led to this repo.

## Installation (Demand Validation Release)

```bash
npm install -g ai-agent-security-scanner@alpha
# or
npx ai-agent-security-scanner@alpha scan .
```

**This is NOT a functional scanner yet.** Running the CLI will display the demand validation message and exit.

## License

MIT — Open source, zero telemetry, local-first.