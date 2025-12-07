import subprocess
import json
import tempfile
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE_DIR = Path("c:/Users/matt/Dropbox/projects/trinity-test")

FILES = [
    "expo-app/src/providers/PhotoContext.tsx",
    "expo-app/src/providers/RevenueCatProvider.tsx",
]

PROMPT = """Read the file and output a JSON structure for refactoring into micro-files.

Output ONLY valid JSON in this format:
{
  "folder": "FolderName",
  "files": [
    {"path": "types/TypeName.ts", "content": "export interface..."},
    {"path": "utils/helperFunc.ts", "content": "export function..."},
    {"path": "index.ts", "content": "export * from..."}
  ]
}

File: {filepath}
"""

def refactor_file(filepath):
    full_path = BASE_DIR / filepath
    
    with open(full_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    prompt = PROMPT.format(filepath=filepath) + f"\n\nContent:\n```\n{content}\n```"
    
    with tempfile.NamedTemporaryFile(mode='w', delete=False, suffix='.txt', encoding='utf-8') as f:
        f.write(prompt)
        temp_file = f.name
    
    try:
        cmd = f'wsl q chat --non-interactive --trust-all-tools "$(cat {temp_file})"'
        print(f"🔄 [{filepath}]")
        
        result = subprocess.run(cmd, shell=True, capture_output=True, text=True, timeout=300, cwd=str(BASE_DIR))
        
        if result.returncode == 0:
            # Parse JSON from output
            output = result.stdout.strip()
            # Find JSON in output
            start = output.find('{')
            end = output.rfind('}') + 1
            if start >= 0 and end > start:
                json_str = output[start:end]
                data = json.loads(json_str)
                
                # Create files
                folder = full_path.parent / data['folder']
                folder.mkdir(exist_ok=True)
                
                for file_info in data['files']:
                    file_path = folder / file_info['path']
                    file_path.parent.mkdir(parents=True, exist_ok=True)
                    file_path.write_text(file_info['content'], encoding='utf-8')
                
                print(f"✅ [{filepath}] Created {len(data['files'])} files")
                return (filepath, True, f"Created {len(data['files'])} files")
            else:
                print(f"❌ [{filepath}] No JSON in output")
                return (filepath, False, "No JSON found")
        else:
            print(f"❌ [{filepath}] Failed")
            return (filepath, False, result.stderr[:200])
    except Exception as e:
        print(f"❌ [{filepath}] Error: {e}")
        return (filepath, False, str(e))
    finally:
        import os
        os.unlink(temp_file)

def main():
    print(f"🚀 Refactoring {len(FILES)} files\n")
    
    with ThreadPoolExecutor(max_workers=2) as executor:
        futures = {executor.submit(refactor_file, f): f for f in FILES}
        results = [future.result() for future in as_completed(futures)]
    
    print("\n" + "="*60)
    success = sum(1 for _, ok, _ in results if ok)
    print(f"✅ Success: {success}/{len(FILES)}")
    print("="*60)

if __name__ == "__main__":
    main()
