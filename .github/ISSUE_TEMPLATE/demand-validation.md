name: "Demand Validation - Does this problem affect you?"
about: "Confirm the fragmentation pain in AI agent security"
title: "+1 - This affects my team"
labels: ["demand-validation"]
assignees: ""
---
## Current Setup

**What security tools do you currently run for your AI agents?** (check all that apply)
- Static analyzer (Semgrep, CodeQL, ESLint, custom rules)
- Runtime monitoring (OpenTelemetry, Datadog, custom collectors)
- Supply chain scanner (Snyk, Dependabot, Trivy, pip-audit)
- MCP-specific tooling (please specify)
- None - we don't have security tooling for agents yet

## Pain Points

**Have you experienced any of these?** (check all that apply)
- Incident slipped through because tools didn't correlate findings
- Prompt injection in MCP tool arguments went undetected
- Compromised/changed MCP server behavior not caught
- No inventory of which models/prompts/MCP servers/skills compose your agents
- Spent hours manually correlating across 2+ dashboards during an incident
- Compliance requirement (EU AI Act, SOC2, ISO 27001) with no tooling support

## What Would Help

**Would a single CLI that produces a unified report (static + runtime + AI-BOM) get used in your CI pipeline?**
- Yes, immediately
- Yes, if it integrates with our existing CI (GitHub Actions, GitLab CI, etc.)
- Maybe - depends on false positive rate and maintenance burden
- No - we prefer specialized tools

**What's your primary agent stack?**
- Language: [TypeScript / Python / Go / Rust / Other]
- Frameworks: [LangChain / LangGraph / AutoGen / CrewAI / Custom / Other]
- MCP Usage: [Heavy / Moderate / Light / Planning to adopt]

## Additional Context

Describe your specific situation, team size, or any other context that would help validate this problem: