import re,json
src=open('/home/claude/dis/hero_v2.html',encoding='utf-8').read()
fonts=json.load(open('/home/claude/dis/eng/fonts_b64.json'))
fl=fonts['flavor']
ff=''.join(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(data:font/{fl};base64,{fonts[k]}) format("{fl}")}}' for fam,w,k in [('Saira Condensed',600,'sc600'),('Saira Condensed',700,'sc700'),('Barlow',700,'bw700')])
# stil bloğunu al, modal CSS'ini ve yan paneli yeniden yaz
style=re.search(r'<style>(.*?)</style>',src,re.S).group(1)
i=style.index('/* ===== YENI: Modal')
style=style[:i]
style=ff+style+'''/* ===== Modal (CSS-only, :target) - .tm2 disinda, kardes eleman ===== */
.tm2m{position:fixed;inset:0;z-index:99999;display:none;background:#05070aec;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font-family:Inter,system-ui,sans-serif;color:#eef1f0;overflow:auto;-webkit-overflow-scrolling:touch}
.tm2m:target{display:block}
.tm2m *{box-sizing:border-box}
html:has(.tm2m:target),body:has(.tm2m:target){overflow:hidden!important}
.tm2m-bg{position:fixed;inset:0;display:block;z-index:0;cursor:default}
.tm2m-box{position:relative;z-index:1;width:min(1280px,96vw);margin:5vh auto;padding:22px 22px 18px;border:1px solid #ffffff1f;border-radius:12px;background:#0b0c0c;box-shadow:0 30px 80px #000c}
.tm2m a.tm2m-x{position:absolute;top:10px;right:10px;z-index:6;width:42px;height:42px;display:flex;align-items:center;justify-content:center;border:1px solid #ffffff26;border-radius:50%;background:#101313;color:#eef1f0!important;text-decoration:none!important;font-size:20px;line-height:1}
.tm2m a.tm2m-x:hover{border-color:#22e0b8;color:#22e0b8!important}
.tm2m-head{margin:0 54px 14px 4px}
.tm2m-head b{display:block;font-size:11px;letter-spacing:.14em;color:#8e9896;font-weight:600}
.tm2m-head span{display:block;margin-top:6px;font-size:14px;line-height:1.5;color:#b9c2c0}
.xp{position:relative;width:100%;aspect-ratio:1560/720;cursor:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 18px 36px #000a);user-select:none;-webkit-user-select:none}
.xp,.xp *{cursor:none}
.xp canvas{width:100%;height:100%;display:block}
.xp-finger{position:absolute;left:0;top:0;width:46px;height:46px;pointer-events:none;opacity:0;z-index:5;transition:opacity .15s;will-change:transform}
.xp-finger svg{width:46px;height:46px;display:block;fill:#fff;stroke:#0b0c0c;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 3px 5px #0009);transform-origin:30% 15%;transition:transform .09s}
.xp-finger.press svg{transform:scale(.86) rotate(-6deg)}
.xp-ripple{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid #22e0b8;pointer-events:none;opacity:0;z-index:4}
.xp-ripple.go{animation:xpr .55s ease-out}
@keyframes xpr{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(5.5)}}
@media(max-width:899px){.tm2m-box{width:100%;margin:0;min-height:100%;border:0;border-radius:0;padding:58px 8px 20px}.tm2m-head{margin:0 54px 10px 4px}}
'''
hero=src[src.index('<div class="tm2" lang="tr">'):src.index('<div class="tm2m"')]
finger='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1"/><path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>'
modal=('<div class="tm2m" id="tm2-deneyim" lang="tr"><a class="tm2m-bg" href="#tm2-kapat" aria-label="Kapat"></a>'
 '<div class="tm2m-box" role="dialog" aria-modal="true" aria-label="Ride Play Elite deneyim"><a class="tm2m-x" href="#tm2-kapat" aria-label="Kapat">✕</a>'
 '<div class="tm2m-head"><b>RIDE PLAY ELITE · DENEYİM</b><span>Ekrana dokunun. Sol üstteki ay/güneş simgesi görünümü değiştirir.</span></div>'
 '<div class="xp"><canvas width="1560" height="720"></canvas><div class="xp-ripple"></div><div class="xp-finger">'+finger+'</div></div>'
 '</div></div>')
assets=open('/home/claude/dis/eng/assets_hibrit.js').read()
eng=open('/home/claude/dis/eng/tm_engine.js',encoding='utf-8').read()
xp=open('/home/claude/dis/eng/tm_xp.js',encoding='utf-8').read()
boot='''(function(){var loads=['600 20px "Saira Condensed"','700 20px "Saira Condensed"','700 20px Barlow'].map(function(f){return document.fonts?document.fonts.load(f):Promise.resolve()});
Promise.race([Promise.all(loads),new Promise(function(r){setTimeout(r,2500)})]).then(function(){TMEngine.setAssets(TM_ASSETS);TMXP.init(document.querySelector('.xp'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&location.hash==='#tm2-deneyim'){location.hash='tm2-kapat'}})})();'''
out='<style>'+style+'</style>\n'+hero+'\n'+modal+'\n<script>'+assets+'</script>\n<script>'+eng+'</script>\n<script>'+xp+'</script>\n<script>'+boot+'</script>\n'
open('/home/claude/dis/hero_v3.html','w',encoding='utf-8').write(out)
print(len(out)//1024,'KB')
