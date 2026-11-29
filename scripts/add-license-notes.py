from pathlib import Path
import re
p = Path('content/oral-videos.ts')
s = p.read_text(encoding='utf-8')
def repl(m):
    b = m.group(0)
    if 'licenseNote:' in b:
        return b
    b = b[:-4] + "    licenseNote: 'YouTube source — for personal study use; verify permission before redistribution.',\n  " + b[-4:]
    return b
out = re.sub(r"\{\n    id: 'oralvid-[^']+'.*?\n  \},", repl, s, flags=re.S)
p.write_text(out, encoding='utf-8')
print('ok')
