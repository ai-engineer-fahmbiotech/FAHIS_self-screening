# Repository Structure

This document describes the organization of the FAHIS repository.

## 📁 Root Directory

### Essential Files
- `README.md` - Main project documentation
- `package.json` - Node.js dependencies and scripts
- `package-lock.json` - Dependency lock file
- `CONTRIBUTING.md` - Contribution guidelines

### Configuration Files
- `vite.config.ts` - Vite build configuration
- `tsconfig.json` - TypeScript configuration
- `tsconfig.app.json` - Application TypeScript config
- `tsconfig.node.json` - Node TypeScript config
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `eslint.config.js` - ESLint configuration
- `netlify.toml` - Netlify deployment configuration
- `.gitignore` - Git ignore rules

### Source Code
- `src/` - Main application source code
  - `components/` - React components
  - `pages/` - Page components
  - `utils/` - Utility functions
  - `types/` - TypeScript type definitions
  - `assets/` - Static assets

### Build & Output
- `dist/` - Production build output (gitignored)
- `node_modules/` - Dependencies (gitignored)

### Documentation
- `docs/` - All project documentation (see below)
- `screenshots/` - Application screenshots
- `patent.md` - Patent documentation (gitignored)

### Development Tools
- `dev/` - Development server scripts (gitignored)
  - `serve.py` - Python HTTP server
  - `server.cjs` - Node.js server (CommonJS)
  - `server.js` - Node.js server (ES modules)
  - `simple-server.cjs` - Simple HTTP server

### GitHub Configuration
- `.github/` - GitHub workflows and templates
  - `workflows/` - CI/CD workflows
  - `ISSUE_TEMPLATE/` - Issue templates
  - `pull_request_template.md` - PR template

## 📚 Documentation Structure (`docs/`)

```
docs/
├── README.md                    # Documentation index
├── REPOSITORY_STRUCTURE.md      # This file
├── changelog/                   # Historical changes and improvements
│   ├── README.md               # Changelog index
│   ├── MASTER_SUMMARY.md
│   ├── COMPLETE_IMPROVEMENTS_SUMMARY.md
│   ├── TODAYS_WORK_COMPLETE.md
│   └── ... (14+ changelog files)
├── deployment/                  # Deployment guides
│   ├── DEPLOYMENT.md
│   └── NETLIFY_DEPLOYMENT_GUIDE.md
├── testing/                     # Testing documentation
│   └── TEST_INSTRUCTIONS.md
└── development/                # Development guides
    ├── START_HERE.md
    ├── READ_ME_FIRST.md
    ├── NEXT_STEPS_PLAN.md
    ├── TOMORROW_PLAN.md
    └── TOMORROW_START_HERE.md
```

## 🎯 Quick Navigation

- **Getting Started**: `docs/development/START_HERE.md`
- **Deploying**: `docs/deployment/DEPLOYMENT.md`
- **Testing**: `docs/testing/TEST_INSTRUCTIONS.md`
- **Recent Changes**: `docs/changelog/TODAYS_WORK_COMPLETE.md`
- **All Improvements**: `docs/changelog/MASTER_SUMMARY.md`

## 📋 File Organization Rules

### Root Directory
- Only essential project files and configuration
- No documentation files (except README.md and CONTRIBUTING.md)
- No temporary or development-only files

### Documentation
- All documentation goes in `docs/` subdirectories
- Changelogs in `docs/changelog/`
- Deployment guides in `docs/deployment/`
- Testing docs in `docs/testing/`
- Development guides in `docs/development/`

### Development Tools
- Temporary server scripts in `dev/` (gitignored)
- Build outputs in `dist/` (gitignored)
- Dependencies in `node_modules/` (gitignored)

## 🔒 Git Ignored Files

The following are excluded from version control:
- `dist/` - Build output
- `node_modules/` - Dependencies
- `dev/` - Development tools
- `patent.md` - Patent documentation
- `.env*` - Environment variables
- `*.log` - Log files
- `.DS_Store` - macOS system files

## 📝 Maintenance Guidelines

1. **New Documentation**: Add to appropriate `docs/` subdirectory
2. **Changelog Entries**: Add to `docs/changelog/` with descriptive filename
3. **Configuration Changes**: Update root config files directly
4. **Source Code**: Keep in `src/` with proper component organization
5. **Temporary Files**: Use `dev/` folder (already gitignored)
