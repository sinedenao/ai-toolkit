---
name: "security-audit"
description: "Audits source code for security flaws: injection, authentication bypass, secrets exposure, insecure dependencies, and vulnerable patterns."
arguments: []
triggers: []
rules: []

# Security Audit Skill

## Overview
Perform static security analysis on source code before merging or deploying.

## When to use
- Before any pull request.
- Whenever touching authentication, cryptography, external APIs, or file handling.
- When a new dependency is added.

## Checks
1. **Injection** – SQL, NoSQL, command, LDAP, template injection.
2. **Authentication / Authorization** – missing checks, bypassable roles, weak passwords.
3. **Secrets exposure** – hardcoded API keys, tokens, passwords, `.env` committed.
4. **Insecure dependencies** – outdated packages with known CVEs (`npm audit`, `snyk`).
5. **Dangerous functions** – `eval`, `exec`, `child_process` without sanitization.
6. **Error handling** – stack traces returned to client, sensitive data leaked.
7. **CORS / CSP** – overly permissive headers.
8. **Rate limiting** – missing or weak brute‑force protection.

## Severity Levels
- **Critical** – remote code execution, full data breach.
- **High** – authentication bypass, secret leak, privilege escalation.
- **Medium** – missing rate limit, weak hashing, missing security headers.
- **Low** – minor misconfiguration, missing `Content-Security-Policy`.
- **Informational** – best‑practice suggestion.

## Evidence & Impact
Provide concrete file paths, line numbers, vulnerable snippet, and reference (`CWE`, `OWASP`).

## Recommendations
State required changes, severity, and acceptance criteria. Suggest adding lint rules (`eslint-plugin-security`) and rotating any exposed credentials.

## Conclusion
No automatic edits — guide the author to apply fixes.
