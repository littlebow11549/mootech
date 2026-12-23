"""Bundle the current runtime in isolation. No live CMS settings, assets or wallet writes."""
def embed(src,js,uri,files,strike):
    event=src.parent
    for p in [*(event/'assets/3d/models').glob('*.glb'),*(event/'assets/effects').glob('*.webp')]:
        if '_stage-' in p.name:continue
        target=p
        for kind in ('Wood','Gold'):
            if strike and p.stem.endswith('_'+kind.lower()):
                target=src/'3d/meow_palm_SRC025_strike'/('Crate_'+kind+'.glb')
        files[str(p.relative_to(event))]=uri(target)

def integrate(src,js,patch,active,strike):
    q=src/'3d/meow_palm_SRC027_gym'
    with (js/'config.js').open('a') as f:
        f.write("\nCONFIG.wallet.shop='page';CONFIG.mall.coinOrders.orders=CONFIG.storageKey+':orders';CONFIG.mall.coinOrders.balance=CONFIG.storageKey;\n")
    # pose16 runs every tick. It needs to restore the art trial's base scale between casts.
    scale='1.39' if strike else '1.26'
    patch('moves',('for(const p of paws)p.root.scale.setScalar(1);',f'for(const p of paws)p.root.scale.setScalar({scale});'),
        ('setScalar(1-strength*.26)','setScalar('+scale+'*(1-strength*.26))'),('setScalar(1+.21*swing)','setScalar('+scale+'*(1+.21*swing))'))
    if not active:return
    patch('config',("CONFIG.storageKey='mp-strike25'", "CONFIG.storageKey='mp-gym27'"))
    def segment(module,left,right,code):
        path=js/(module+'.js')
        text=path.read_text()
        a=text.index(left); b=text.index(right,a)
        path.write_text(text[:a]+code+'\n'+text[b:])
    segment('scene','function contour24(','export async function createScene',(q/'coat.js').read_text())
    segment('impact','function finish25(','function fractureSystem25(',(q/'surface.js').read_text())
    patch('scene',('side * 0.317, -0.612','side * 0.337, -0.646'),
        ('side * 0.672, -1.051, -0.43','side * 0.791, -1.104, -0.614'),
        ('paw.aim.copy(local);','paw.aim.copy(local);paw.aim.y-=.090;paw.aim.x-=paw.side*.010;'),
        ('const hold = 0.05','const hold = 0.082'),
        ('x.spin * (impact ? .53 : 1)','x.spin * (impact ? .69 : 1)'))
    segment('impact','function splinters24(','function finish25(','')
    patch('impact',('function break15(x,kind,at){',(q/'burst.js').read_text()+'\nfunction break15(x,kind,at){'))
    segment('impact','  if(!calm())fractured.start(x);','  flashes15.push({p:at.clone()',"""  const gold=kind==='gold',size=x.size;
  if(!calm()){
    fractured.start(x);
    splinters27(at,size,gold);
  }""")
    patch('impact',('m.scale.setScalar(a.scale*clamp((a.life-t)/.21,0,1));',
        'const scale=a.scale*clamp((a.life-t)/.207,0,1);m.scale.set(scale,scale*a.width,scale*a.width);'),
      ('const root=props[x.target.kind].hitModel.clone(true);','''const root=props[x.target.kind].hitModel.clone(true);
    const heat={value:1};'''),
      ('finish25(m.material,x.target.kind,matrices);','finish25(m.material,x.target.kind,matrices,heat);'),
      ('root.position.copy(start);root.scale.setScalar(size);root.quaternion.copy(spin);','''const near=Math.min(1,start.distanceTo(camera.position)/(size*2.44));
    const kick=x.target.kind==='gold'?.12:.278;
    spin.multiply(new Q().setFromAxisAngle(new V(0,0,1),x.target.kind==='gold'?-.22:.286));
    root.position.copy(start);root.scale.setScalar(size*(1+kick*near));root.quaternion.copy(spin);'''),
      ('active.push({root,start,size,blocks','active.push({root,start,heat,kick:kick*near,size,blocks'),
      ('if(a.age>=.61)','''a.heat.value=Math.exp(-13*a.age);
      a.root.scale.setScalar(a.size*(1+a.kick*Math.exp(-6*a.age)));
      if(a.age>=.55)'''),
      ('(.61-a.age)/.41','(.55-a.age)/.456'),('let d=dt;', 'let d=dt*(a.age<.077?.63:1);'),
      ('color:0xffd0a2','color:0xffdfad,emissive:0x481402'),
      ('const dist=r*(.24+','const dist=r*(.37+'),
      ('gold?.24:.014','gold?.17:.037'),
      ("layer15.className='mp-hits';","layer15.className='mp-hits';layer15.style.mixBlendMode='normal';"),
      ('c.lineWidth=sz*.25','c.lineWidth=sz*.194'),
      ('c.font="italic 1000 "+sz+"px system-ui"', """c.font='italic 1000 '+sz+'px "MP Display Latin",sans-serif'"""),
      ('const sz=Math.min(34,Math.max(17,r*.43))','const sz=Math.min(37,Math.max(18,r*.51))'),
      ("c.globalCompositeOperation='screen';","c.globalCompositeOperation='source-over';"),
      ('for(let i=0;i<3;i++){\n      const a=Math.pow', 'c.globalCompositeOperation="screen";for(let i=0;i<3;i++){\n      const a=Math.pow'),
      ('for(const {p,gold,t,size} of flashes15){','c.globalCompositeOperation="screen";for(const {p,gold,t,size} of flashes15){'))
    patch('scene',
      ('if(hot)hot.value=calm()||p.t<p.contact?0:Math.exp(-13*(p.t-p.contact));',
       'if(hot)hot.value=calm()?0:hot.value*Math.exp(-13*dt);'),
      ('if (impact) { impact.smash(x, kind, at);', '''if(impact){
      if(!calm())for(const p of paws){
        const light=p.root.children[0].impactLight;
        if(light&&p.t>=0&&Math.abs(p.t-p.contact)<.086)light.value=1;
      }
      impact.smash(x,kind,at);'''),
      ('paws.forEach(p => { p.t = -1; });','paws.forEach(p=>{p.t=-1;const hot=p.root.children[0].impactLight;if(hot)hot.value=0;});'))
    patch('impact',('chipMats15[1].onBeforeCompile=s=>{','''chipMats15[0].onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 q=vMapUv;
    float fibre=sin(152.*q.y+sin(q.x*11.)+sin(q.y*49.));
    float endgrain=pow(abs(2.*q.x-1.),3.);
    float torn=clamp(.52+fibre*.27+endgrain,0.,1.);
    float key=max(0.,dot(normal,normalize(vec3(.53,.83,.7))));
    outgoingLight=outgoingLight*vec3(1.68,1.37,1.08)*(.76+.52*torn)+vec3(.97,.47,.116)*(endgrain+.36*key)*torn;
    #include <opaque_fragment>`);
};
chipMats15[1].onBeforeCompile=s=>{'''))
    patch('ambience',('vec3(.24,.125,.031)','vec3(.135,.072,.022)'),
         ('vec3(.68,.9,1.21)','vec3(.59,.82,1.11)'),
         ('.013+grate*.84','.013+grate*.99'))

    patch('impact',('[[-.5,-.13],[.52,-.11],[.27-a,-.02],[.49,.04],[.33-a,.12],[-.37,.09],[-.55,.16]]',
         '[[-.59,-.09],[-.19,-.14],[.62,-.09],[.22-a,-.04],[.51,-.02],[.32-a,.014],[.55,.07],[.27,.054],[.41-a,.12],[-.35,.09],[-.57,.145],[-.43,.019]]'),
         ('tri(u,l,v,.46);tri(v,l,r,.49);','tri(u,l,v,.39);tri(v,l,r,.55);'),
         ('const a=variant*.077;', 'const a=variant*.064;'))
