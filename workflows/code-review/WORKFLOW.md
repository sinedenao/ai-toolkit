# Workflow: Code Review

**Objective**: Ensure every PR passes quality gates before merge.

**Inputs**
- Pull request number / URL.
- Repo name and branch.

**Steps**
1. Run `npm install && npm run dev` locally.
2. Execute `npm test` (Jest) → confirm zero failures.
3. Run `eslint` / linter → no warnings.
4. Check pre‑commit hook `.githooks/pre-commit` passed.
5. Run security scan (e.g., `npm audit`).
6. If any critical/high issue found, block merge via `git commit --no-verify` only after manual approval.

**Skills Needed**: `code-review`
**Agents Involved**: `code-reviewer`

**Validations**
- All tests pass.
- No open security vulnerabilities.
- No secrets committed.
- Lint clean.

**Expected Result**: Approved merge or explicit rejection with remediation notes.
