# CLAUDE.md - AI Assistant Guide

This document provides comprehensive guidance for AI assistants working with this repository.

## Repository Status

**Current State**: Empty repository (newly initialized)

This repository has been initialized but does not yet contain source code, configuration files, or project structure. As the codebase develops, this document should be updated to reflect the actual project structure, conventions, and workflows.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Structure](#repository-structure)
3. [Development Workflow](#development-workflow)
4. [Coding Conventions](#coding-conventions)
5. [Git Conventions](#git-conventions)
6. [Testing Strategy](#testing-strategy)
7. [AI Assistant Guidelines](#ai-assistant-guidelines)
8. [Common Tasks](#common-tasks)

---

## Project Overview

**⚠️ TO BE COMPLETED**: This section should describe:
- Project name and purpose
- Technology stack (languages, frameworks, libraries)
- Target platform (web, mobile, desktop, server, etc.)
- Key features and functionality
- Development status

### Quick Start

**⚠️ TO BE COMPLETED**: Add setup instructions once project structure is established.

```bash
# Example placeholder - update when project is set up
# git clone <repository-url>
# cd hyominkim22
# [installation commands]
# [build commands]
# [run commands]
```

---

## Repository Structure

**⚠️ TO BE COMPLETED**: Document the directory structure once established.

Example structure to be filled in:

```
hyominkim22/
├── src/                # Source code (update path as needed)
├── tests/              # Test files (update path as needed)
├── docs/               # Documentation (update path as needed)
├── config/             # Configuration files (update path as needed)
├── scripts/            # Build/utility scripts (update path as needed)
├── .github/            # GitHub workflows and templates
├── package.json        # Dependencies (if Node.js project)
├── README.md           # User-facing documentation
└── CLAUDE.md           # This file - AI assistant guide
```

### Key Directories

**⚠️ TO BE COMPLETED**: Describe each major directory's purpose.

---

## Development Workflow

### Environment Setup

**⚠️ TO BE COMPLETED**: Add environment setup instructions.

Required tools:
- [ ] TO BE DETERMINED (e.g., Node.js version, Python version, etc.)
- [ ] TO BE DETERMINED (build tools, package managers, etc.)
- [ ] TO BE DETERMINED (IDE/editor recommendations, extensions)

### Branch Strategy

**Current Branch**: `claude/claude-md-mik868at17rz1w9t-017JwkJgP8zTC9RRC1uhCFUY`

**⚠️ IMPORTANT**: All AI assistant development should occur on branches prefixed with `claude/` and ending with the session ID.

#### Branch Naming Convention

- `main` / `master` - Production-ready code (TO BE CONFIRMED)
- `develop` - Integration branch (if applicable, TO BE CONFIRMED)
- `feature/*` - Feature branches (TO BE CONFIRMED)
- `bugfix/*` - Bug fix branches (TO BE CONFIRMED)
- `claude/*-<session-id>` - AI assistant working branches (REQUIRED)

### Build Process

**⚠️ TO BE COMPLETED**: Document build commands and processes.

```bash
# Example placeholders - update when established
# npm run build
# npm run dev
# npm run test
```

---

## Coding Conventions

**⚠️ TO BE COMPLETED**: Document coding standards once established.

### Style Guide

- **Language**: TO BE DETERMINED
- **Formatting**: TO BE DETERMINED (e.g., Prettier, ESLint, Black, etc.)
- **Naming Conventions**: TO BE DETERMINED
- **File Organization**: TO BE DETERMINED

### Code Quality Standards

- [ ] Linting rules: TO BE CONFIGURED
- [ ] Type checking: TO BE CONFIGURED (if applicable)
- [ ] Code coverage targets: TO BE DETERMINED
- [ ] Documentation requirements: TO BE DETERMINED

### Best Practices

**⚠️ TO BE COMPLETED**: Add project-specific best practices.

General principles for AI assistants:
- Always read files before modifying them
- Follow the principle of least change - only modify what's necessary
- Maintain consistency with existing code patterns
- Add tests for new functionality
- Update documentation when changing behavior
- Avoid over-engineering solutions

---

## Git Conventions

### Commit Message Format

**⚠️ TO BE DETERMINED**: Specify commit message convention (e.g., Conventional Commits, Angular style, etc.)

Example format (update as needed):
```
<type>(<scope>): <subject>

<body>

<footer>
```

Types (to be confirmed):
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Test additions or modifications
- `chore`: Maintenance tasks

### Git Workflow for AI Assistants

1. **Always work on the designated branch**: `claude/claude-md-mik868at17rz1w9t-017JwkJgP8zTC9RRC1uhCFUY`
2. **Check git status before making changes**: `git status`
3. **Stage changes selectively**: `git add <specific-files>`
4. **Write descriptive commit messages**: Follow the project's convention
5. **Push to the correct branch**: `git push -u origin <branch-name>`
6. **Create pull requests when ready**: Use descriptive titles and detailed descriptions

### Git Safety Rules

- ❌ NEVER push to `main`/`master` without explicit permission
- ❌ NEVER use force push (`--force`) unless explicitly requested
- ❌ NEVER skip hooks (`--no-verify`) unless explicitly requested
- ❌ NEVER amend commits that don't belong to you
- ✅ ALWAYS verify you're on the correct branch before committing
- ✅ ALWAYS use `git push -u origin <branch-name>` format
- ✅ ALWAYS check branch name starts with `claude/` and ends with session ID

---

## Testing Strategy

**⚠️ TO BE COMPLETED**: Document testing approach once established.

### Test Framework

- **Unit Tests**: TO BE DETERMINED
- **Integration Tests**: TO BE DETERMINED
- **E2E Tests**: TO BE DETERMINED

### Running Tests

```bash
# TO BE COMPLETED - add actual test commands
# npm test
# npm run test:unit
# npm run test:integration
# npm run test:e2e
```

### Writing Tests

**⚠️ TO BE COMPLETED**: Add testing guidelines and examples.

---

## AI Assistant Guidelines

### General Principles

1. **Read Before Writing**: Always use the Read tool to examine files before modifying them
2. **Understand Context**: Explore the codebase to understand patterns and conventions
3. **Minimal Changes**: Make only the changes necessary to complete the task
4. **Consistency**: Follow existing patterns in the codebase
5. **Test Your Changes**: Ensure changes don't break existing functionality
6. **Document Changes**: Update relevant documentation when making significant changes

### Tool Usage Preferences

- **File Search**: Use `Glob` for finding files by pattern
- **Content Search**: Use `Grep` for searching code content
- **Reading Files**: Use `Read` tool, not `cat` command
- **Editing Files**: Use `Edit` tool for precise changes, not `sed` or manual edits
- **Writing New Files**: Use `Write` tool, not `echo` or redirection
- **Complex Exploration**: Use `Task` tool with `Explore` subagent for thorough codebase analysis

### Workflow for Common Tasks

#### Adding a New Feature

1. Read relevant existing code to understand patterns
2. Plan the implementation (use TodoWrite for complex tasks)
3. Implement the feature following existing conventions
4. Add/update tests
5. Update documentation
6. Commit with descriptive message
7. Push to the designated claude/* branch

#### Fixing a Bug

1. Reproduce and understand the bug
2. Locate the problematic code
3. Identify the root cause
4. Implement the minimal fix
5. Add regression test (if applicable)
6. Commit and push

#### Refactoring Code

1. **Only refactor when explicitly requested** - don't refactor as a side effect
2. Ensure tests exist and pass before refactoring
3. Make incremental changes
4. Run tests after each change
5. Commit logical units of change

---

## Common Tasks

**⚠️ TO BE COMPLETED**: Add project-specific common tasks and commands.

### Development Commands

```bash
# TO BE COMPLETED - examples below
# npm install          # Install dependencies
# npm run dev          # Start development server
# npm run build        # Build for production
# npm run test         # Run tests
# npm run lint         # Run linter
# npm run format       # Format code
```

### Deployment

**⚠️ TO BE COMPLETED**: Add deployment procedures.

### Troubleshooting

**⚠️ TO BE COMPLETED**: Add common issues and solutions.

---

## Maintenance Notes

### Last Updated

- **Date**: 2025-11-29
- **Updated By**: Claude (AI Assistant)
- **Reason**: Initial creation for empty repository

### Update Checklist

When the project structure is established, update this document with:

- [ ] Actual project name and description
- [ ] Technology stack and dependencies
- [ ] Real directory structure
- [ ] Build and development commands
- [ ] Testing framework and commands
- [ ] Coding conventions and style guide
- [ ] Actual commit message format
- [ ] Deployment procedures
- [ ] Common tasks and workflows
- [ ] Troubleshooting guide

### Review Schedule

This document should be reviewed and updated:
- When major architectural changes are made
- When new tools or frameworks are added
- When coding conventions change
- When new AI assistant patterns emerge
- At minimum, quarterly

---

## Additional Resources

**⚠️ TO BE COMPLETED**: Add links to relevant documentation, style guides, and resources.

- Project Documentation: TO BE ADDED
- API Documentation: TO BE ADDED
- Design System: TO BE ADDED (if applicable)
- Contributing Guidelines: TO BE ADDED
- Code of Conduct: TO BE ADDED (if applicable)

---

## Notes for First-Time Setup

This repository is currently empty. Here are the recommended first steps:

1. **Initialize Project Structure**: Decide on the project type and create initial structure
2. **Add Configuration Files**: Set up package managers, build tools, linters, etc.
3. **Create README.md**: Add user-facing documentation
4. **Set Up CI/CD**: Configure automated testing and deployment (if applicable)
5. **Update CLAUDE.md**: Fill in all "TO BE COMPLETED" sections with actual information
6. **Add .gitignore**: Specify files that should not be tracked
7. **Create Initial Commit**: Commit the basic project structure

---

*This CLAUDE.md file is a living document. As the codebase evolves, keep this file updated to ensure AI assistants have the most accurate and helpful information for contributing to this project.*
