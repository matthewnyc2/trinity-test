import subprocess
import os
import tempfile
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE_DIR = Path("/mnt/c/Users/matt/Dropbox/projects/trinity-test")

FILES = [
    "expo-app/src/providers/PhotoContext.tsx",
    "expo-app/src/providers/RevenueCatProvider.tsx",
    "expo-app/src/services/api/client.ts",
    "expo-app/src/services/api/authService.ts",
    "expo-app/src/services/api/scanService.ts",
    "expo-app/src/services/api/maxwellService.ts",
    "expo-app/src/services/onboardingService.ts",
    "expo-app/src/services/auth/tokenService.ts",
    "expo-app/src/hooks/useShieldMode.tsx",
    "expo-app/src/utils/backend.ts",
    "expo-app/src/utils/resultsRouter.ts",
    "expo-app/src/components/chat/MaxwellChat.tsx",
    "expo-app/src/components/maxwell/ExpandableCard.tsx",
]

PROMPT_TEMPLATE = """Read {filepath} and refactor it into micro-files.

STEPS:
1. Read the file at {filepath}
2. Create directory {output_dir}
3. Extract each function to its own file in {output_dir}
4. Extract types to {output_dir}/types/
5. Create {output_dir}/index.ts that re-exports everything

USE fsRead to read the file.
USE executeBash to create directories.
USE fsWrite to create each new file.

DO NOT just describe - actually create the files."""

def refactor_file(filepath):
    full_path = BASE_DIR / filepath
    filename = full_path.name
    folder_name = full_path.stem
    output_dir = full_path.parent / folder_name
    
    prompt = PROMPT_TEMPLATE.format(
        filepath=full_path,
        output_dir=output_dir
    )
    
    # Write prompt to temp file to avoid quote escaping
    with tempfile.NamedTemporaryFile(mode='w', delete=False, suffix='.txt') as f:
        f.write(prompt)
        temp_file = f.name
    
    try:
        cmd = f'q chat --non-interactive --trust-all-tools "$(cat {temp_file})"'
    
        print(f"🔄 [{filepath}] Starting...")
        
        result = subprocess.run(
            cmd,
            shell=True,
            capture_output=True,
            text=True,
            timeout=300,
            cwd=str(BASE_DIR)
        )
        
        if result.returncode == 0:
            print(f"✅ [{filepath}] Done")
            return (filepath, True, result.stdout)
        else:
            print(f"❌ [{filepath}] Failed: {result.stderr[:200]}")
            return (filepath, False, result.stderr)
    except Exception as e:
        print(f"❌ [{filepath}] Error: {e}")
        return (filepath, False, str(e))
    finally:
        os.unlink(temp_file)

def main():
    print(f"🚀 Refactoring {len(FILES)} files with 5 parallel workers\n")
    
    with ThreadPoolExecutor(max_workers=5) as executor:
        futures = {executor.submit(refactor_file, f): f for f in FILES}
        
        results = []
        for future in as_completed(futures):
            results.append(future.result())
    
    print("\n" + "="*60)
    success = sum(1 for _, ok, _ in results if ok)
    print(f"✅ Success: {success}/{len(FILES)}")
    print(f"❌ Failed: {len(FILES) - success}/{len(FILES)}")
    print("="*60)

if __name__ == "__main__":
    main()
