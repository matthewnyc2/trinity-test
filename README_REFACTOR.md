# Parallel Refactoring with qchat

## Usage

```bash
# Run the batch refactoring
python refactor_batch.py

# Or use the batch file
RUN_REFACTOR.bat
```

## What It Does

Launches 5 parallel `qchat` instances to refactor files into micro-files:

1. **PhotoContext.tsx** → PhotoContext/ folder
2. **RevenueCatProvider.tsx** → RevenueCatProvider/ folder  
3. **client.ts** → client/ folder
4. **authService.ts** → authService/ folder
5. **scanService.ts** → scanService/ folder

Each qchat instance:
- Reads the file
- Splits functions into separate files
- Creates folder structure
- Generates index.ts
- Fixes imports

## Requirements

- Python 3.7+
- Amazon Q CLI via WSL (`wsl q chat` command available)
- Files exist in trinity-test/expo-app/src/

## Output

Each file becomes a folder:
```
OriginalFile.tsx → OriginalFile/
├── types/
│   └── TypeName.ts
├── utils/
│   └── helperFunction.ts  
├── actions/
│   └── actionFunction.ts
└── index.ts
```

## Monitoring

Watch console for:
- 🔄 Starting...
- ✅ Done
- ❌ Failed

## After Completion

1. Review generated files
2. Test imports
3. Remove old files
4. Run tests
