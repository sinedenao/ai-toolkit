---
name: "code-review"
description: "Static code review covering bugs, security, readability, maintainability, duplication, complexity, test coverage, regressions, error handling, and best practices."
arguments: [issue, branch]
triggers: []
rules: []

# Code Review Skill
## Overview
Review source code for quality before merging. Follow the checklist below.

## When to use
When a pull request is opened or when reviewing new code.

## Checks
1. **Bugs** – functional defects, logic errors.
2. **Security** – injection, auth flaws, secrets exposure.
3. **Readability** – naming, formatting, DRY.
4. **Maintainability** – coupling, documentation gaps.
5. **Duplication** – repeated patterns across files.
6. **Complexity** – cyclomatic burden.
7. **Test Coverage** – unit, integration, edge cases.
8. **Regressions** – impact on existing behavior.
9. **Error Handling** – missing guards, uncaught exceptions.
10. **Best Practices** – style, linting, conventions.

## Severity Levels
- **Critical** – security breach, data loss, total failure.
- **High** – major bug, sensitive secret leak.
- **Medium** – style issue, partial functionality.
- **Low** – minor cleanup, documentation.
- **Informational** – suggestions only.

## Evidence & Impact
Provide concrete file paths, line numbers, and evidence (e.g., `git diff`, linter output).

## Recommendations
State required changes, severity, and acceptance criteria.

## Example
*File: backend/routes/auth.js*
- Critical: Missing rate limit on `/api/auth/*`.
- High: JWT secret stored in env var without rotation policy.
- Recommendation: Add `express-rate-limit` middleware; rotate `JWT_SECRET`.

## Conclusion
No automatic edits — guide author to apply fixes.

---
*Template available at `skills/general/code-review/template/skill-template.md`.*
