import subprocess, pathlib, re
ffmpeg = r"C:\Users\david\AppData\Roaming\Python\Python315\site-packages\static_ffmpeg\bin\win32\ffmpeg.EXE"
root = pathlib.Path('.')
vdir = root / 'public/videos/english/orals'
pdir = vdir / 'posters'
pdir.mkdir(exist_ok=True)
for mp4 in sorted(vdir.glob('*.mp4')):
    out = pdir / (mp4.stem + '.jpg')
    if out.exists() and out.stat().st_size > 1000:
        continue
    cmd = [ffmpeg, '-y', '-ss', '00:00:03', '-i', str(mp4), '-frames:v', '1', '-vf', 'scale=854:-1', '-q:v', '4', str(out)]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
# patch content
content = (root / 'content/oral-videos.ts').read_text(encoding='utf-8')
def repl(m):
    block = m.group(0)
    vid = re.search(r"youtubeId: '([^']+)'", block).group(1)
    poster = f"/videos/english/orals/posters/{vid}.jpg"
    if 'posterSrc:' not in block:
        block = block[:-4] + f"    posterSrc: '{poster}',\n  " + block[-4:]
    return block
out = re.sub(r"\{\n    id: 'oralvid-[^']+'.*?\n  \},", repl, content, flags=re.S)
(root / 'content/oral-videos.ts').write_text(out, encoding='utf-8')
print(len(list(pdir.glob('*.jpg'))))
