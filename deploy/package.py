"""Package a local static export with gzip sidecars for Nginx."""
import gzip
import json
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
from hashlib import sha256
out=Path("out")
p=Path(".qa/MUSKOX-site.zip")
p.parent.mkdir(exist_ok=True)

# Discover chunks from this build. Fetch them alongside the first images,
# without waiting for hydration and the WebGL capability check.
manifest=json.loads(Path(".next/react-loadable-manifest.json").read_text())
scene=next(item for key,item in manifest.items() if key.endswith(" -> ../components/World"))
hints=[]
for chunk in scene["files"]:
    if chunk.endswith(".js"):
        assert (out/"_next"/chunk).is_file()
        hints.append(f'<link rel="preload" as="script" href="/_next/{chunk}" media="(prefers-reduced-motion: no-preference)">')
for face in ("lalezar-arabic","vazirmatn-arabic"):
    font,=(out/"_next/static/media").glob(face+"-*.woff2")
    hints.append(f'<link rel="preload" as="font" type="font/woff2" crossorigin href="/{font.relative_to(out).as_posix()}">')
index=out/"index.html"
html=index.read_bytes()
preload="".join(hints).encode()
if preload not in html:
    assert html.count(b"</head>")==1
    index.write_bytes(html.replace(b"</head>",preload+b"</head>"))

with ZipFile(p,"w",compression=ZIP_DEFLATED,compresslevel=9) as z:
    for f in sorted(out.rglob("*")):
        if f.is_file():
            assert f.suffix in (".html",".js",".webp",".woff",".woff2",".txt",".css",".mp3"),f
            assert not f.is_symlink()
            name=f.relative_to(out).as_posix()
            z.write(f,name)
            if f.stat().st_size>512 and f.suffix in {".html",".css",".js",".txt"}:
                z.writestr(name+".gz",gzip.compress(f.read_bytes(),mtime=0))
    for f in sorted(Path("node_modules").glob("@fontsource*/*/LICENSE")):
        z.write(f,"licenses/"+f.parent.name+".txt")
with ZipFile(p) as z:
    assert z.testzip() is None
    assert b'_next/static' in z.read("index.html")
    assert z.read("veil.mp3")==Path("public/veil.mp3").read_bytes()
    assert len([f for f in z.namelist() if f.startswith("licenses/")])==4
    assert all(z.read(f.relative_to(out).as_posix())==f.read_bytes() for f in out.rglob("*") if f.is_file())
    print(len(z.namelist()),p.stat().st_size,sha256(p.read_bytes()).hexdigest())
