import os
import re
from pathlib import Path

BASE_DIR = Path("c:/Users/matt/Dropbox/projects/trinity-test/expo-app/src")

def check_file(filepath):
    """Check if imports in a file are valid"""
    issues = []
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Find all import statements
    imports = re.findall(r"import .+ from ['\"](.+)['\"]", content)
    
    for imp in imports:
        if imp.startswith('.'):
            # Relative import
            import_path = (filepath.parent / imp).resolve()
            
            # Check if it's a file or directory
            if not import_path.exists():
                # Try with extensions
                found = False
                for ext in ['.ts', '.tsx', '.js', '.jsx']:
                    if import_path.with_suffix(ext).exists():
                        found = True
                        break
                # Try as directory with index
                if not found and (import_path / 'index.ts').exists():
                    found = True
                if not found and (import_path / 'index.tsx').exists():
                    found = True
                
                if not found:
                    issues.append(f"Missing: {imp}")
    
    return issues

def main():
    print("🔍 Verifying imports...\n")
    
    all_issues = {}
    
    for root, dirs, files in os.walk(BASE_DIR):
        for file in files:
            if file.endswith(('.ts', '.tsx')) and not file.endswith('.d.ts'):
                filepath = Path(root) / file
                issues = check_file(filepath)
                if issues:
                    rel_path = filepath.relative_to(BASE_DIR)
                    all_issues[str(rel_path)] = issues
    
    if all_issues:
        print("❌ Found import issues:\n")
        for file, issues in all_issues.items():
            print(f"📄 {file}")
            for issue in issues:
                print(f"   - {issue}")
            print()
        print(f"Total files with issues: {len(all_issues)}")
    else:
        print("✅ All imports are valid!")

if __name__ == "__main__":
    main()
