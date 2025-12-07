import subprocess
import json
import os
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

# Files to refactor
FILES_TO_REFACTOR = [
    "expo-app/src/providers/PhotoContext.tsx",
    "expo-app/src/providers/RevenueCatProvider.tsx",
    "expo-app/src/services/api/client.ts",
    "expo-app/src/services/api/authService.ts",
    "expo-app/src/services/api/scanService.ts",
]

REFACTOR_PROMPT = """Refactor this file following the micro-files pattern:

1. Create a folder with the same name as the file (without extension)
2. Extract each function/component to its own file (max 50 lines)
3. Extract types to separate files
4. Create index file that re-exports everything
5. Ensure all imports are correct

Rules:
- One function per file
- One component per file
- One type/interface per file
- File names match exported names
- Use relative imports

Example structure:
```
OriginalFile/
├── types/
│   └── TypeName.ts
├── utils/
│   └── helperFunction.ts
├── actions/
│   └── actionFunction.ts
└── index.ts (re-exports)
```

File to refactor: {filepath}

Output the complete refactored structure as JSON:
{{
  "files": [
    {{"path": "relative/path/file.ts", "content": "file content"}},
    ...
  ]
}}
"""

def refactor_file(filepath):
    """Refactor a single file using qchat"""
    base_dir = Path("c:/Users/matt/Dropbox/projects/trinity-test")
    full_path = base_dir / filepath
    
    if not full_path.exists():
        print(f"❌ File not found: {filepath}")
        return None
    
    # Read file content
    with open(full_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Prepare prompt
    prompt = REFACTOR_PROMPT.format(filepath=filepath)
    prompt += f"\n\nCurrent file content:\n```\n{content}\n```"
    
    # Build qchat command
    cmd = [
        "qchat",
        "--trust-all-tools",
        "--no-interactive",
        prompt
    ]
    
    print(f"🔄 Refactoring: {filepath}")
    
    try:
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=300,
            cwd=str(base_dir)
        )
        
        if result.returncode == 0:
            print(f"✅ Completed: {filepath}")
            return {
                "filepath": filepath,
                "output": result.stdout,
                "success": True
            }
        else:
            print(f"❌ Failed: {filepath}")
            print(f"Error: {result.stderr}")
            return {
                "filepath": filepath,
                "error": result.stderr,
                "success": False
            }
    except subprocess.TimeoutExpired:
        print(f"⏱️ Timeout: {filepath}")
        return {
            "filepath": filepath,
            "error": "Timeout",
            "success": False
        }
    except Exception as e:
        print(f"❌ Exception: {filepath} - {e}")
        return {
            "filepath": filepath,
            "error": str(e),
            "success": False
        }

def main():
    print("🚀 Starting parallel refactoring with 5 workers...")
    print(f"📁 Files to refactor: {len(FILES_TO_REFACTOR)}")
    
    # Run refactoring in parallel with 5 workers
    with ThreadPoolExecutor(max_workers=5) as executor:
        results = list(executor.map(refactor_file, FILES_TO_REFACTOR))
    
    # Summary
    successful = sum(1 for r in results if r and r.get('success'))
    failed = len(results) - successful
    
    print("\n" + "="*50)
    print(f"✅ Successful: {successful}")
    print(f"❌ Failed: {failed}")
    print("="*50)
    
    # Save results
    output_file = "refactor_results.json"
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2)
    
    print(f"\n📄 Results saved to: {output_file}")

if __name__ == "__main__":
    main()
