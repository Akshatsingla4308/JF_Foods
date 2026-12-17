"""Copy browser-exported company assets into the project, preserving source paths."""
import json, pathlib, shutil, sys
from urllib.parse import urlparse, unquote
root=pathlib.Path(__file__).resolve().parents[1]
index_path=root/'src/lib/asset-map.json'
index=json.loads(index_path.read_text('utf-8')) if index_path.exists() else {}
for manifest in sys.argv[1:]:
    obj=json.loads(pathlib.Path(manifest).read_text('utf-8'))
    assets=obj.get('assets',[]) if isinstance(obj,dict) else obj
    for a in assets:
        url=a.get('url',''); src=a.get('path','')
        if urlparse(url).hostname!='www.jadlifoods.com' or not src or not pathlib.Path(src).is_file(): continue
        rel=unquote(urlparse(url).path).lstrip('/')
        if '..' in pathlib.PurePosixPath(rel).parts: continue
        dest=root/'public'/'original'/rel
        dest.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(src,dest)
        index[urlparse(url).path.lstrip('/')]= '/original/'+rel
index_path.write_text(json.dumps(index,indent=2),encoding='utf-8')
print(f'{len(index)} original assets indexed')
