"""Patch only the temporary art trial. No change to scoring or contact queues."""
import json
def prepare(event,js,models,uri):
    root=event/'source/3d/meow_palm_SRC018_impacts'
    models.update(wood=root/'Crate_Wood.glb',gold=root/'Crate_Gold.glb',rat=root/'Mouse_Peek.glb')
    with (js/'config.js').open('a') as f:
        print('CONFIG.hit15='+json.dumps(dict(star=uri(root/'fx/kaiju_hit_star.webp'),arc=uri(root/'fx/kaiju_center_arc.webp')))+';',file=f)
        print('CONFIG.sounds.woodTail=CONFIG.sounds.wood;CONFIG.sounds.goldTail=CONFIG.sounds.gold;',file=f)
    p=js/'scene.js'
    s=p.read_text()
    def swap(a,b):
        nonlocal s
        if s.count(a)!=1:raise ValueError(a)
        s=s.replace(a,b)
    swap('  // --- targets',(root/'impact.js').read_text()+'\n  // --- targets')
    swap('g.position.copy(x.base); g.scale','x.shadow=shade15(x.base);x.facing=Math.atan2(camera.position.x-x.base.x,camera.position.z-x.base.z);g.position.copy(x.base); g.scale')
    swap('scene.remove(x.g);','scene.remove(x.g,x.shadow);')
    swap('-x.target.yaw * RAD + x.spin','x.facing + x.spin*.69')
    swap('k * x.size));','''k * x.size));
      x.shadow.scale.set(x.size*k*1.21,x.size*k*.96,1);
      watch15(x);''')
    swap('const live = new Map(), bits = [], hitAreas','const live = new Map(), hitAreas')
    s=s[:s.index('  const toss =')]+s[s.index('  function hit(target'):]
    s=s.replace('flee(x);','flee15(x);')
    s=s[:s.index('    const n = reduced ? 4 : 14;')]+'''    break15(x,kind,at);return at;
  }

'''+s[s.index('  // --- paws.'):]
    swap('const held = Math.min(hitStop, dt);','const elapsed15=dt, held = Math.min(hitStop, dt);')
    s=s[:s.index('    for (let i = bits.length')]+'''    move15(dt,elapsed15);
'''+s[s.index('    for (let i = stars.length'):]
    swap('bits.splice(0).forEach(b => scene.remove(b.m));','clean15();')
    swap('render: () => renderer.render(scene, camera),','render: () => {renderer.render(scene, camera);light15();},')
    swap('palm.visible = k < 1;', 'palm.visible = false;')
    p.write_text(s)
    p=js/'app.js'
    s=p.read_text()
    swap("audio.play(e.kind === 'rat' ? 'rat' : 'wood', { rate: e.kind === 'gold' ? 1.15 : 1 }); if (e.kind === 'gold') audio.play('gold');","""if(e.kind==='rat')audio.play('rat');
    else {
      const gold=e.kind==='gold';
      audio.play('wood',{rate:gold?.73:1,gain:gold?.66:.94});
      if(gold)audio.play('gold',{delay:.022});
      audio.play(gold?'goldTail':'woodTail',{delay:gold?.23:.185,rate:gold?1.63:1.78,gain:.19});
    }""")
    swap('el.style.top = p.y * 100', 'el.style.top = Math.max(.18,p.y-.104) * 100')
    p.write_text(s)
