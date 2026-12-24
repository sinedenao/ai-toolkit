# Workflow: Security Review

**Objective**: Ensure every code change passes security gates before merge.

**Inputs**: PR / diff, list of changed files.

**Steps**
1. Run `npm test` and linter → zero failures.
2. Run `npm audit` → no critical/high vulnerabilities.
3. Invoke `/security-audit` on changed files.
4. Review `security-audit` findings; block merge on Critical/High.
5. Verify no `.env` or secret files are staged (pre‑commit hook).
6. Approve merge or request changes with remediation notes.

**Skills**: security-audit, code-review.
**Agents**: security-auditor, code-reviewer.

**Validations**
- No secrets in commit.
- No hardcoded API keys or passwords.
- Dependency vulnerabilities addressed.