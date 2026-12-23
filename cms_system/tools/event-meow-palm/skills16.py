"""Apply the three visual moves to a temporary 15 trial, retaining the round's hit schedule."""
def prepare(event,js):
    root=event/'source/effects/meow_palm_SRC019_skills'
    p=js/'scene.js'
    s=p.read_text()
    def swap(a,b):
        nonlocal s
        if s.count(a)!=1:raise ValueError('Review 16 near '+a)
        s=s.replace(a,b)
    s=s[:s.index('  // --- effects:')]+(root/'moves.js').read_text()+'\n'+s[s.index('  let yaw ='):]
    s=s[:s.index('    for (let i = stars.length')]+s[s.index('    paws.forEach(p => posePaw'):]
    s=s[:s.index('clean15(); stars.splice')]+'''clean15(); clear16(); palm.visible=false;gust.t=-1; '''+s[s.index('paws.forEach(p => { p.t = -1;'):]
    swap('    skills(dt);','    step16(dt);')
    swap('paws.forEach(p => posePaw(p, dt));','paws.forEach(p => posePaw(p, dt)); pose16();')
    swap('renderer.render(scene, camera);light15();','renderer.render(scene, camera);light15();paint16();')
    swap('break15(x,kind,at);return at;', 'if(!split16(x,kind,at))break15(x,kind,at);return at;')
    swap('function resize(w, h) { W = w;', 'function resize(w, h) { resetSize16(); W = w;')
    p.write_text(s)
    p=js/'app.js'
    s=p.read_text()
    swap("audio.play(id, { delay: id === 'wave' ? r.skill.launch : 0 });","""audio.play(id,{delay:id==='wave'?r.skill.launch:0});
    if(id==='beam')audio.play('whoosh',{delay:.26,gain:.94,rate:.73});
    if(id==='wave')audio.play('whoosh',{gain:.76,rate:.79});""")
    p.write_text(s)
