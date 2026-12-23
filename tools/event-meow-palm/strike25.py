"""Isolated SRC025/SRC026 additions to the scene comparison builder."""
def install(src,js,patch,uri):
    import json,subprocess,base64
    dest=src/'3d/meow_palm_SRC025_strike'
    album=src/'music/meow_palm_SRC026_suno'
    def script(name):return (dest/name).read_text()
    def section(file,left,right,insert):
        path=js/(file+'.js')
        s=path.read_text()
        a=s.index(left);b=s.index(right,a)
        path.write_text(s[:a]+insert+'\n'+s[b:])
    patch('stages',('return { root: gltf.scene, colliders', 'if(gltf.scenes[1]?.name==="Fracture")gltf.scene.hitModel=gltf.scenes[1];return { root: gltf.scene, colliders'))
    section('scene','function contour24(','export async function createScene',script('fur.js'))
    section('scene','if(!calm()&&!roundGhost24','if (x.rat) flee(x); remove(target.id);','')
    section('scene','if(roundGhost24){const g=roundGhost24;','clock += dt;','')
    section('scene','if(roundGhost24){scene.remove','[...live.keys()].forEach(remove);','')
    patch('scene',('let roundGhost24=null;',''),
          ('p.arm.scale.z = len / 0.98;', '''p.arm.scale.z = len / 0.98;
    const hot=p.root.children[0].impactLight;
    if(hot)hot.value=calm()||p.t<p.contact?0:Math.exp(-13*(p.t-p.contact));'''),('side * 0.675','side * 0.672'),
          ('side * 0.271, -0.569','side * 0.317, -0.612'),
          ('root.scale.setScalar(1.26)','root.scale.setScalar(1.39)'))
    section('impact',"  const gold=name==='gold', trim=", 'const shadeGeo15=', """  finish25(m,name);
});""")
    patch('impact',('export async function createImpact',script('fracture.js')+'\nexport async function createImpact'),
        ('function break15(x,kind,at){',"""const fractured=fractureSystem25(scene,camera,props);
function break15(x,kind,at){
  if(!calm())fractured.start(x);"""),
        ('function move15(dt,elapsed){','function move15(dt,elapsed){fractured.step(dt);'),
        ('function clean15(){','function clean15(){fractured.clear();'),
        ('const n=gold?14:12;', 'const n=gold?16:22;'),
        ('pieces15.length>=56','pieces15.length>=76'),
        ('.26*Math.cos(a),.24*Math.sin(a),.12*(i%3-1)', '.19*Math.cos(a),.18*Math.sin(a),.47+.1*(i%3-1)'),
        ('gold?.19+.24*u:.22+.45*u','gold?.082+.17*u:.125+.37*u'),
        ('m.rotation.set(i*.53,camera.rotation.y,a+.27);','m.rotation.set(i*.49,camera.rotation.y,a+.09);'),
        ('u*2.46','u*3.38'),('u*1.45','u*2.06'),
        ('life:.72+u*.31','life:.49+u*.29'),
        ('const inner=.274+u*.16;', 'const inner=.31+u*.24;'),
        ("g.addColorStop(0,'#ff4300');", "g.addColorStop(0,'#fffade');"),
        ('c.globalAlpha=1-u*u;', '''c.globalAlpha=1-u*u;
  const flash=c.createRadialGradient(0,0,s*.20,0,0,s*.65);
  flash.addColorStop(0,'#ffc30000');flash.addColorStop(.27,'#ff7a00ab');
  flash.addColorStop(.42,'#ff48004a');flash.addColorStop(1,'#ff370000');
  c.fillStyle=flash;c.fillRect(-s,-s,s*2,s*2);'''),
        ('gold?.29:.026','gold?.24:.014'))
    patch('audio',('export function createAudio',script('score.js')+'\nexport function createAudio'),
        ('  const KEY =', '  const music=soundtrack25(cfg);\n  const KEY ='),
        ('    get on()', '    score(key){music.select(key,ctx,out)},get playing(){return music.playing},\n    get on()'),
        ("if (ctx.state !== 'running' && !document.hidden)", "music.unlock(ctx,out);if (ctx.state !== 'running' && !document.hidden)"))
    patch('app',("function show(name) {","""function show(name) {
  if(name!=='paused')audio.score(['play','tour','ready'].includes(name)?cfg.stages[stageAt].id:'menu');"""),
          ("  audio.play('wood', { rate: gold", """audio.play('body25',{gain:gold?.88:.72,rate:gold?.88:1.05});
  audio.play(gold?'chisel25':'crack25',{delay:.046});
  audio.play('wood', { rate: gold"""))
    patch('scene',('x.spin * (impact ? .23 : 1)','x.spin * (impact ? .53 : 1)'), ('Math.sin(x.age*1.7+id)*.118','Math.sin(x.age*1.7+id)*.157'))
    patch('ambience',('smoothstep(-1.2,4.3,p24.x)','smoothstep(-.95,3.35,p24.x)'),('(.023+grate*.76)','(.013+grate*.84)'),('vec3(.116,.115,.169)','vec3(.062,.068,.085)'),('vec3(.21,.112,.034)','vec3(.24,.125,.031)'),('vec3(.81,.97,1.21)','vec3(.68,.9,1.21)'))
    tracks={}
    for name,start,end in [('gym',.21446,63.31919),('street',.01115,39.13664),('forest',.41923,61.66158),('menu',.4084,47.32825)]:
        audio=subprocess.check_output(['ffmpeg','-v','error','-i',str(album/(name+'.mp3')),'-map','0:a','-map_metadata','-1','-c:a','copy','-f','mp3','-'])
        tracks[name]=dict(src='data:audio/mpeg;base64,'+base64.b64encode(audio).decode(),start=start,end=end,level=.38 if name!='menu' else .52)
    samples={}
    for key,names,gain in [('body25',['pres_impact_heavy_v01','pres_impact_heavy_v02'],.75),('crack25',['foe_hit_v02'],.51),('chisel25',['boss_slam_hit_v03','nestcore_break_v01'],.31)]:
        samples[key]=dict(files=[uri(dest/'sfx'/(a+'.wav')) for a in names],gain=gain)
    with (js/'config.js').open('a') as f:
        print("CONFIG.storageKey='mp-strike25';CONFIG.score25="+json.dumps(tracks)+";Object.assign(CONFIG.sounds,"+json.dumps(samples)+");",file=f)
