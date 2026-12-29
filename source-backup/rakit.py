# Rakit ulang index.html dari template.html. Jalankan: python rakit.py
import os,hashlib
h=os.path.dirname(os.path.abspath(__file__))+os.sep
r=lambda f:open(h+f,encoding='utf-8').read()
o=r('template.html').replace('__LOGOB__',r('logo_bal.b64')).replace('__KOP__',r('kop.b64')).replace('__LOGO__',r('logo_def.b64'))
o=o.replace('__BUILD__',hashlib.sha256(o.encode()).hexdigest()[:12])
open(h+'..'+os.sep+'index.html','w',encoding='utf-8',newline='\n').write(o)
print('index.html diperbarui')
