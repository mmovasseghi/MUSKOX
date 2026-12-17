"""Package a local static export with gzip sidecars for Nginx."""
import gzip
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
from hashlib import sha256
out=Path("out")
p=Path(".qa/MUSKOX-site.zip")
p.parent.mkdir(exist_ok=True)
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
