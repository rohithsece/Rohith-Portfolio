"""Build a portable static distribution without third-party dependencies."""
from pathlib import Path
import shutil

root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
dist.mkdir(exist_ok=True)
shutil.copy2(root / 'index.html', dist / 'index.html')
for folder in ('src', 'public'):
    shutil.copytree(root / folder, dist / folder, dirs_exist_ok=True)
print(f'Built static site: {dist}')
