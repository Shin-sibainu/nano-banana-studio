---
agent: .claude/agents/codebase-refactor.md
subagent_type: codebase-refactor
---

# /refactor

Launches the codebase refactoring agent to systematically analyze and improve code quality across the entire project.

## Usage Examples

```
/refactor
```
Performs a comprehensive codebase analysis and suggests refactoring improvements

```
/refactor components
```
Focuses on refactoring React components for better reusability

```
/refactor performance
```
Analyzes and optimizes performance bottlenecks

```
/refactor types
```
Improves TypeScript type coverage and removes 'any' types

## What This Command Does

1. **Activates Serena MCP** for powerful code analysis
2. **Analyzes the entire codebase** for:
   - Code smells and anti-patterns
   - Performance issues
   - Type safety problems
   - Duplicate code
   - Unused dependencies
3. **Creates a refactoring plan** with priorities
4. **Executes refactoring** with your approval
5. **Validates changes** with type checking and linting

## Available Focus Areas

- `components` - Component optimization and extraction
- `performance` - Performance and bundle size optimization
- `types` - TypeScript improvements
- `security` - Security best practices
- `seo` - SEO and metadata optimization
- `database` - Database query optimization
- `styling` - CSS and Tailwind optimization
- `full` - Complete codebase refactoring (default)

## Agent Behavior

The refactoring agent will:
1. Use Serena MCP for efficient code analysis
2. Present findings before making changes
3. Suggest incremental improvements
4. Maintain backward compatibility
5. Run validation after changes
6. Document all modifications

## Command Implementation

```typescript
const agent = new CodebaseRefactorAgent({
  tools: ['serena-mcp', 'typescript', 'eslint'],
  scope: args.scope || 'full',
  autoFix: false, // Always ask before making changes
  preserveCompatibility: true
});

await agent.analyze();
await agent.presentFindings();
await agent.executeWithApproval();
```

## Notes

- The agent uses Serena MCP for powerful symbolic code analysis
- All changes are presented for review before execution
- The agent maintains a refactoring log for rollback if needed
- Works best with TypeScript projects
- Respects existing code style and conventions