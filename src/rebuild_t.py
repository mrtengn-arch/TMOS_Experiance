r=lambda f:open(f,encoding='utf-8').read()
S='/home/claude/tmos_experiance/src/'
t=r('t.html'); i=t.index('<script>'); k=t.index('<script>document.fonts.load')
sc=';\n'.join(r(S+f) for f in ['assets_all.js','tm_engine.js','tm_screens.js','tm_bakim.js','tm_carplay.js','tm_xp.js'])
open('t.html','w',encoding='utf-8').write(t[:i]+'<script>'+sc+'</script>\n'+t[k:])
