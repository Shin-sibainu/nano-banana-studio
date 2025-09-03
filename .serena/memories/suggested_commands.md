# Essential Development Commands

## Development
```bash
# Start development server
npm run dev

# Build for production  
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## System Commands (Windows)
```bash
# File operations
dir          # List directory contents
cd           # Change directory  
type         # View file contents
findstr      # Search in files
where        # Find executable location

# Git operations
git status
git add .
git commit -m "message"
git push
git pull
git branch
git checkout
```

## Project Specific
```bash
# Generate Supabase types (when active)
npx supabase gen types typescript --project-id your-project-id > lib/database.types.ts

# Install new dependencies
npm install package-name
npm install --save-dev package-name
```