from pathlib import Path
import re
p = Path('content/oral-videos.ts')
s = p.read_text(encoding='utf-8')
def repl(m):
    b = m.group(0)
    vid = re.search(r"youtubeId: '([^']+)'", b).group(1)
    cap = f"/videos/english/orals/captions/{vid}.vtt"
    poster = f"/videos/english/orals/posters/{vid}.jpg"
    if "captionsSrc:" not in b:
        b = b[:-4] + f"    captionsSrc: '{cap}',\n  " + b[-4:]
    if "posterSrc:" not in b:
        b = b[:-4] + f"    posterSrc: '{poster}',\n  " + b[-4:]
    if "licenseNote:" not in b:
        b = b[:-4] + "    licenseNote: 'YouTube source — for personal study use; verify permission before redistribution.',\n  " + b[-4:]
    return b
out = re.sub(r"\{\n    id: 'oralvid-[^']+'.*?\n\s*\},", repl, s, flags=re.S)
p.write_text(out, encoding='utf-8')
print(out.count('captionsSrc'))
