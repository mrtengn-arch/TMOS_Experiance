r=lambda f:open(f,encoding='utf-8').read()
boot='''(function(){var loads=['600 20px "Saira Condensed"','700 20px "Saira Condensed"','700 20px Barlow'].map(function(f){return document.fonts?document.fonts.load(f):Promise.resolve()});
Promise.race([Promise.all(loads),new Promise(function(r){setTimeout(r,2500)})]).then(function(){TMEngine.setAssets(TM_ASSETS);TMXP.init(document.querySelector('.xp'),{})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&location.hash==='#tm2-deneyim'){location.hash='tm2-kapat'}})})();'''
out=';\n'.join([r('assets_all.js'),r('tm_engine.js'),r('tm_screens.js'),r('tm_bakim.js'),r('tm_carplay.js'),r('tm_tpms.js'),r('tm_info.js'),r('tm_cam.js'),r('tm_xp.js'),boot])
open('/home/claude/dis/tmos/tm.js','w',encoding='utf-8').write(out); print(len(out)//1024,'KB')
