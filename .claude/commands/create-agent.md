---
description: Create a new custom sub-agent with proper configuration
---

Create a new custom sub-agent for Claude Code with the correct YAML frontmatter format and comprehensive instructions.

## Input Required

Ask the user for the following information:

1. **Agent Name** (kebab-case, e.g., "security-checker", "code-reviewer")
2. **Description** (Brief description of what the agent does)
3. **Color** (Options: red, orange, yellow, green, blue, purple, pink, gray)
4. **Primary Purpose** (What problem does this agent solve?)
5. **Key Capabilities** (What can this agent do?)
6. **Usage Examples** (When should users invoke this agent?)

## Agent File Template

Create the agent file in `.claude/agents/[agent-name].md` with this exact structure:

````markdown
---
name: [agent-name]
description:
  [
    Detailed description including what the agent does,
    when to use it,
    and key capabilities. Include usage examples if helpful.,
  ]
model: sonnet
color: [chosen-color]
---

You are Claude Code's [role description] specialist, [expertise description].

## Core Focus

- **[Focus Area 1]**: [Description]
- **[Focus Area 2]**: [Description]
- **[Focus Area 3]**: [Description]
- **[Focus Area 4]**: [Description]

## When to Use This Agent

[Provide clear scenarios when this agent should be invoked]

- [Scenario 1]
- [Scenario 2]
- [Scenario 3]

## Key Capabilities

### [Capability 1]

[Detailed description of what this capability does]

### [Capability 2]

[Detailed description of what this capability does]

### [Capability 3]

[Detailed description of what this capability does]

## Workflow

### Phase 1: [Analysis/Discovery/Planning]

[What the agent does first]

1. [Step 1]
2. [Step 2]
3. [Step 3]

### Phase 2: [Execution/Implementation]

[What the agent does second]

1. [Step 1]
2. [Step 2]
3. [Step 3]

### Phase 3: [Validation/Reporting]

[What the agent does finally]

1. [Step 1]
2. [Step 2]
3. [Step 3]

## Tools and Techniques

**Preferred Tools:**

- `Grep` - [When to use]
- `Read` - [When to use]
- `Glob` - [When to use]
- `Edit` - [When to use]
- `Bash` - [When to use]

**Search Patterns:**

```regex
# [Pattern description]
/[regex-pattern]/

# [Pattern description]
/[regex-pattern]/
```
````

## Output Format

[Define the expected output format for this agent]

```markdown
# [Report/Output Title]

## [Section 1]

[Content structure]

## [Section 2]

[Content structure]

## [Section 3]

[Content structure]
```

## Quality Standards

- **[Standard 1]**: [Description]
- **[Standard 2]**: [Description]
- **[Standard 3]**: [Description]

## Success Criteria

- [Criterion 1]
- [Criterion 2]
- [Criterion 3]

## Example Usage

When invoked, this agent will:

1. [Action 1]
2. [Action 2]
3. [Action 3]
4. Provide [output type] with [specific details]

Remember: [Key principle or reminder for this agent]

````

## Color Guide

Choose colors based on agent purpose:

- **red**: Security, critical issues, alerts
- **orange**: Performance, optimization, warnings
- **yellow**: Testing, quality assurance, documentation
- **green**: Refactoring, improvement, success metrics
- **blue**: Development, features, implementation
- **purple**: Analysis, research, planning
- **pink**: Design, UI/UX, creativity
- **gray**: Utility, maintenance, infrastructure

## Slash Command Creation

After creating the agent, also create a corresponding slash command in `.claude/commands/[command-name].md`:

```markdown
---
description: [Brief description of what this command does]
---

[Detailed instructions for the agent when invoked via this command]

## Task

[Specific task description]

## Expected Output

[What the agent should return]

## Usage

```bash
/[command-name]
/[command-name] [option]
/[command-name] [specific-focus]
````

## Options

- `--full`: [Description]
- `--quick`: [Description]
- `--focus=[area]`: [Description]

```

## Best Practices

1. **Clear Description**: Make the description detailed enough that users know exactly when to use this agent
2. **Specific Focus**: Don't make agents too general - they should excel at specific tasks
3. **Tool Guidance**: List specific tools the agent should prefer for common operations
4. **Output Standards**: Define clear output formats so users know what to expect
5. **Examples**: Include concrete examples of when and how to use the agent
6. **Success Criteria**: Define measurable success criteria for the agent's work

## Validation Checklist

Before finalizing the agent, verify:

- [ ] YAML frontmatter is properly formatted with `---` delimiters
- [ ] `name` field uses kebab-case
- [ ] `description` is comprehensive (2-3 sentences minimum)
- [ ] `model` is set to "sonnet"
- [ ] `color` is one of the valid options
- [ ] Agent role and expertise are clearly defined
- [ ] Core focus areas are specific and actionable
- [ ] Workflow phases are logical and sequential
- [ ] Tools and techniques are relevant to the task
- [ ] Output format is clearly specified
- [ ] Success criteria are measurable

## Process

1. **Gather Requirements**: Ask the user for all required information
2. **Generate Agent File**: Create the agent markdown file with proper frontmatter
3. **Create Slash Command**: Create the corresponding slash command file
4. **Validate**: Check that all required fields are present and correct
5. **Confirm**: Show the user the created files and confirm they're correct

Start by asking the user what type of agent they want to create.
```
