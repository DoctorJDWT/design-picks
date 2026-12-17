import os
import re
from pathlib import Path


def main():
    skills = Path(os.getenv('CODEX_HOME', Path.home() / '.codex')) / 'skills'
    adjacent = Path(__file__).resolve().parents[2]
    if (adjacent / 'ui-design-intelligence/SKILL.md').is_file():
        skills = adjacent
    specialists = (
        'ui-design-intelligence', 'grill-me', 'design-brief', 'information-architecture',
        'design-tokens', 'brief-to-tasks', 'frontend-design', 'design-review',
    )
    required = [skills / name / 'SKILL.md' for name in specialists]
    root = os.getenv('UI_DESIGN_INTELLIGENCE_ROOT')
    if not root and required[0].is_file():
        match = re.search(r'Use the library at `([^`]+)`', required[0].read_text(encoding='utf-8'))
        if match:
            root = match.group(1)
    print('Skills:', skills)
    if root and Path(root).expanduser().is_absolute():
        library = Path(root).expanduser().resolve()
        print('Library:', library)
        required.extend(library / item for item in (
            'SKILL.md', 'library.py', 'tools/coverage.py', 'core/design-foundation.md',
            'topics.md', 'evals.md', 'workflows/full-review.md', 'workflows/design-review.md',
            'workflows/application-design.md', 'workflows/screen-design.md',
            'workflows/component-design.md', 'workflows/motion-design.md',
            '../DesignMotionHQ/Catalog.md',
        ))
    else:
        print('Set UI_DESIGN_INTELLIGENCE_ROOT to the absolute private library path.')
        root = None
    missing = [path for path in required if not path.is_file()]
    for path in missing:
        print('Missing:', path)
    if missing or not root:
        raise SystemExit(1)
    print('Required files present. Run library.py check separately; no studies reviewed.')


if __name__ == '__main__':
    main()
