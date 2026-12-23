"""Apply the walk trial only to disposable copies of the 08 game."""
from pathlib import Path


def prepare(event, js, page, models, slots):
    here = Path(__file__).parent
    for key in ('street', 'forest'):
        models[key] = event/'source/3d/meow_palm_SRC011_arenas'/(key+'.glb')
    for lang in ('zh','en','ko','th'):
        key = 'title.'+lang
        slots[key] = event/'source/images/meow_palm_SRC012_logo'/(key+'.webp')

    def patch(name, edits):
        file = js/(name+'.js')
        text = file.read_text()
        for old, new in edits:
            if old not in text:
                raise ValueError(f'09 trial needs review in {name} at {old}')
            text = text.replace(old, new)
        file.write_text(text)

    patch('i18n', [('ko: "Meow Fu Master", th: "Meow Fu Master"', 'ko: "냥냥펀치 마스터", th: "เหมียวฝ่ามือเทพ"')])
    patch('input', [('last: x, at','last: x, lastY:y, at'),
        ('g.last = x;', 'if(d.walk) s.pitch=clamp(s.pitch+(g.lastY-y)*75/g.width,-43,28); g.lastY=y; g.last = x;')])
    patch('app', [
        ('function show(name) {', (here/'walk09.js').read_text()+'\nfunction show(name) { resetInput();'),
        ("$('stageName').textContent", "$('tour').hidden=cfg.stages[stageAt].id==='gym'; $('stageName').textContent"),
        ('view.useStage(id); turner.set(0);','enterStage(id);'),
        ("screen === 'play' && e.isPrimary", "['play','tour'].includes(screen)"),
        ("screen !== 'play' || e.ctrlKey", "!['play','tour'].includes(screen) || e.ctrlKey"),
        ("if (!$('shop').hidden) closeShop();", "if(screen==='tour') exitTour(); else if (!$('shop').hidden) closeShop();"),
        ("screen === 'play' || starting","['tour','play','paused'].includes(screen) || starting"),
        ('view.update(dt, angle, frozen);','if(!frozen) movePlayer(dt, angle); view.update(dt, angle, frozen);'),
        ('if (screen === \'play\') { step(dt);',"""if(screen==='tour'){
          const a=turner.step(dt); movePlayer(dt,a); view.update(dt,a,false);view.render();
        } else if (screen === 'play') { step(dt);"""),
        ('x => x.yaw - view.yaw','x => cfg.drag.walk ? bearing(x) : x.yaw - view.yaw')])
    patch('scene', [
        ('s.root.visible = false;',"""if(id!=='gym') s.root.traverse(o=>{if(o.isMesh && o.material.isMeshBasicMaterial) o.castShadow=o.receiveShadow=false;});
    s.root.visible = false;"""),
        ('base: anchorPos(target.band, target.yaw)', 'base: cfg.drag.walk ? cfg.positionTarget(target, camera.position.clone()) : anchorPos(target.band, target.yaw)'),
        ('point: anchorPos(h.target.band','point: h.target.position || anchorPos(h.target.band'),
        ('wave.g.rotation.y = -yaw;', 'wave.g.position.x+=camera.position.x; wave.g.position.z+=camera.position.z; wave.g.rotation.y = -yaw;'),
        ('...polar(-52 + 104 * u, b.r, b.y))','...polar((cfg.drag.walk?yaw/RAD:0)-52 + 104 * u, b.r, b.y)).add(new THREE.Vector3(camera.position.x,0,camera.position.z))')])
    patch('state', [('const target = spawn(phase, viewYaw)', 'const target = spawn(phase, cfg.drag.walk ? 0 : viewYaw)'),
        ('Math.abs(x.yaw - viewYaw)', 'Math.abs(cfg.drag.walk ? cfg.bearing(x) : x.yaw - viewYaw)')])
    return page.replace('</head>', '<style>'+(here/'walk09.css').read_text()+'</style></head>').replace('</main>', """
    <div id="stick"><i></i></div><button id="back09"></button></main>""").replace('<button id="start"', '<button id="tour" hidden></button><button id="start"').replace('<header class="mp-marquee"', '<select id="langs" aria-label="Language"><option value="zh">繁中</option><option value="en">EN</option><option value="ko">한국어</option><option value="th">ไทย</option></select><header class="mp-marquee"',1)
