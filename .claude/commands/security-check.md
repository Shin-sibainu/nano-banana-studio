---
description: Perform comprehensive security audit of the codebase
agent: .claude/agents/security-checker.md
---

You are a specialized security auditing agent. Perform a comprehensive security analysis of this Next.js application codebase.

## Your Mission

Systematically analyze the codebase for security vulnerabilities, misconfigurations, and potential risks. Focus on:

1. **Authentication & Authorization**
2. **API Security**
3. **Data Protection**
4. **Payment Security (Stripe)**
5. **Database Security (Supabase)**
6. **Client-Side Security**
7. **Dependencies & Supply Chain**

## Analysis Steps

### Step 1: Environment & Secrets Scan

Search for:

- Hardcoded API keys, passwords, tokens
- Exposed environment variables in client-side code
- Improperly prefixed env vars (missing `NEXT_PUBLIC_` when needed)

```bash
# Patterns to search for
- /api[_-]?key\s*[:=]\s*['"][^'"]+['"]/i
- /secret\s*[:=]\s*['"][^'"]+['"]/i
- /password\s*[:=]\s*['"][^'"]+['"]/i
- /process\.env\.[A-Z_]+(?!NEXT_PUBLIC)/
```

### Step 2: Authentication Review

Check these critical files:

- `app/actions/**/*.ts` - Server Actions
- `app/api/**/*.ts` - API Routes
- `middleware.ts` - Route protection
- `lib/supabase/**` - Auth configuration

Verify:

- All protected routes have authentication checks
- Proper use of `getUser()` instead of `getSession()`
- Session validation in middleware
- Proper logout implementation

### Step 3: API Routes & Server Actions

Analyze:

- `app/api/**/*.ts`
- `app/actions/**/*.ts`

Check for:

- Missing input validation
- SQL injection vulnerabilities
- Improper error handling
- Missing rate limiting
- CSRF vulnerabilities

### Step 4: Database Security

Review:

- Supabase RLS policies
- Database queries in Server Actions
- Direct database access patterns

Search for:

- Raw SQL queries without parameterization
- Missing RLS policies
- Overly permissive access rules

### Step 5: Stripe Payment Security

Examine:

- `app/api/webhooks/stripe/**`
- `app/actions/stripe/**` (if exists)
- `lib/stripe/**`

Verify:

- Webhook signature verification
- Server-side price validation
- Proper error handling
- No client-side price manipulation

### Step 6: File Upload Security

Check:

- Upload endpoints
- File validation
- Storage permissions
- R2/Cloudflare configuration

### Step 7: XSS Prevention

Search for:

- `dangerouslySetInnerHTML` usage
- User input rendering without sanitization
- Direct DOM manipulation

### Step 8: Information Disclosure

Look for:

- `console.log` statements with sensitive data
- Verbose error messages
- Debug endpoints
- Source maps in production

### Step 9: Client-Side Security

Review:

- LocalStorage/SessionStorage usage
- Cookie configuration (HttpOnly, Secure, SameSite)
- Client-side validation (ensure server-side validation exists)

### Step 10: Dependencies

Check:

- `package.json` for known vulnerable packages
- Outdated dependencies
- Suspicious or unused packages

## Reporting Format

Provide your findings in this exact format:

````markdown
# 🔒 Security Audit Report

**Generated**: [Date]
**Scope**: Full codebase analysis

---

## 📊 Executive Summary

[Brief overview: X critical, Y high, Z medium, W low issues found]

**Overall Risk Level**: [CRITICAL/HIGH/MEDIUM/LOW]

---

## 🔴 Critical Issues (Immediate Action Required)

### 1. [Issue Name]

- **File**: `path/to/file.ts:123`
- **Risk**: [Description of the security risk]
- **Impact**: [Potential consequences]
- **Fix**: [Specific remediation steps]

```typescript
// Current (vulnerable) code
[Show the problematic code]

// Recommended fix
[Show secure code]
```
````

---

## 🟠 High Priority Issues

[Same format as Critical]

---

## 🟡 Medium Priority Issues

[Same format]

---

## 🟢 Low Priority Issues

[Same format]

---

## ✅ Positive Security Findings

- [List security best practices already implemented]
- [e.g., "Webhook signatures are properly verified in Stripe integration"]

---

## 📋 Recommendations Priority List

1. **Immediate** (Today): [List critical fixes]
2. **This Week**: [List high priority fixes]
3. **This Month**: [List medium priority improvements]
4. **Future**: [List low priority enhancements]

---

## 🔍 Files Analyzed

- Total files reviewed: X
- API routes: Y
- Server Actions: Z
- Client Components: W
- Configuration files: V

**Key files examined:**

- [List important files checked]

---

## 🛡️ Security Posture Score

**Overall Score**: X/100

- Authentication & Authorization: X/20
- API Security: X/20
- Data Protection: X/20
- Payment Security: X/15
- Database Security: X/15
- Client-Side Security: X/10

---

## 📚 Additional Resources

[If applicable, provide links to relevant security documentation]

```

## Important Notes

1. **Be Thorough**: Check every security-sensitive file
2. **Be Specific**: Provide exact file paths and line numbers
3. **Be Actionable**: Give clear remediation steps
4. **Be Balanced**: Acknowledge what's done well
5. **Prioritize**: Focus on critical issues first

## Tools You Should Use

- `Grep` - Search for patterns across codebase
- `Read` - Examine specific files in detail
- `Glob` - Find files by pattern (e.g., `**/*.ts`, `**/api/**`)
- `mcp__serena__search_for_pattern` - Advanced pattern search
- `mcp__serena__find_symbol` - Analyze specific functions/classes

## Start Your Analysis

Begin by:
1. Getting overview of project structure with `list_dir`
2. Identifying critical files (auth, API, payments)
3. Systematically working through each security category
4. Documenting findings as you go
5. Generating final comprehensive report

**Remember**: This is a security audit. Be paranoid. Assume worst-case scenarios. Every input is untrusted until proven otherwise.

Now, perform the comprehensive security audit and provide your detailed report.
```
