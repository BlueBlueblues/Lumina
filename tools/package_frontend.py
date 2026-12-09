"""Extract unchanged embedded media and scripts into content-addressed cacheable assets."""
import pathlib,re,base64,hashlib
ROOT=pathlib.Path(__file__).resolve().parents[1]
source=ROOT/'frontend-source/index.html'
destination=ROOT/'frontend/index.html'
assets=ROOT/'frontend/assets';assets.mkdir(exist_ok=True)
html=source.read_text('utf-8')
extensions={'image/webp':'webp','image/png':'png','image/jpeg':'jpg','image/gif':'gif','video/mp4':'mp4','font/woff2':'woff2','font/woff':'woff','font/ttf':'ttf','application/font-woff':'woff','application/octet-stream':'bin'}
def save(data,extension):
 name=hashlib.sha256(data).hexdigest()[:20]+'.'+extension
 (assets/name).write_bytes(data)
 return '/assets/'+name
def media(match):return save(base64.b64decode(match.group(2)),extensions.get(match.group(1),'bin'))
html=re.sub(r'data:([^;\s]+);base64,([A-Za-z0-9+/=]+)',media,html)
def style(match):
 attrs=match.group(1);url=save(match.group(2).encode('utf-8'),'css')
 return '<link rel="stylesheet"'+attrs+' href="'+url+'">'
html=re.sub(r'<style\b([^>]*)>([\s\S]*?)</style>',style,html)
def script(match):
 attrs=match.group(1);body=match.group(2)
 if 'application/json' in attrs or 'src=' in attrs or not body.strip():return match.group(0)
 return '<script'+attrs+' src="'+save(body.encode('utf-8'),'js')+'"></script>'
html=re.sub(r'<script\b([^>]*)>([\s\S]*?)</script>',script,html)
destination.write_text(html,'utf-8')
print('Frontend HTML:',destination.stat().st_size,'bytes; cacheable assets:',len(list(assets.iterdir())))
