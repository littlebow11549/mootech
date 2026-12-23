"""Only patch the disposable source copy created by scene24.py."""
def install(src,js,patch):
    art=src/'3d/meow_palm_SRC029_light'
    with (js/'ambience.js').open('a') as f:
        print((art/'lighting.js').read_text(),file=f)
    patch('ambience',('vertex+=v24;frag+=f24;',"""const [mv29,paint29]=light29(id,name,mat);
    vertex+=v24+mv29;
    frag+=id==='gym' && (paint29 || name==='Sunroom') ? paint29 : f24+paint29;"""))
    patch('config',("CONFIG.storageKey='mp-fps28'", "CONFIG.storageKey='mp-scenes29'"))
    patch('scene',('if (impact) x.shadow = impact.shade(x.base);',"""if(impact){
      x.shadow=impact.shade(x.base);
      x.shadow.position.y=stage===stages.gym?.098:.056;
      x.shadow.position.x-=.14*b.y;
      x.shadow.position.z+=.09*b.y;
    }"""))
    patch('impact',
          ('1.-smoothstep(.16,.82,length(radial15))',
           '1.-smoothstep(.24,.74,mix(length(radial15),max(abs(radial15.x),abs(radial15.y)),.74))'))
    patch('impact',("        if(board.w>.5){", "        ${gold?`"+(art/'gold.glsl').read_text()+"`:''}\n        if(board.w>.5){"),
          ('c.rotate(-.18);','c.rotate(-.245);'),
          ('Math.min(37,Math.max(18,r*.51))','Math.min(43,Math.max(18,r*.474))'),
          ('p.y*H-r*.75','p.y*H-r*.715'),
          ('c.strokeStyle="#411007"','c.strokeStyle="#310905"'),
          ('c.lineWidth=sz*.194','c.lineWidth=sz*.17'),
          ('c.shadowBlur=0;c.fillStyle=grad;', 'c.shadowBlur=0;c.strokeStyle="#951d00";c.lineWidth=sz*.066;c.strokeText("×10",0,0);c.fillStyle=grad;'),
          ('r*a*.16,r*a*.16','r*a*.192,r*a*.192'),
          ('const a=Math.pow(.5+.5*Math.sin(x.age*6.5+i*4),6);','const a=.26+.74*Math.pow(.5+.5*Math.sin(x.age*5.3+i*4),4);'),
          ("c.fillStyle='#fffbbc';c.beginPath();", "c.shadowColor='#ff9c02';c.shadowBlur=7;c.fillStyle='#ffffe9';c.beginPath();"))
    patch('scene',('x.g.scale.setScalar(Math.max(0.001, k * x.size));',"""if(x.target.kind==='gold'){
       x.g.rotation.y=-x.target.yaw*RAD-.382+(calm()?0:.061*Math.sin(x.age*1.33));
       x.g.rotation.z=.181+(calm()?0:.029*Math.sin(x.age*2.1));
       x.g.rotation.x=-.052;
    }
    x.g.scale.setScalar(Math.max(0.001, k * x.size));"""))
    patch('ambience',('s.fragmentShader=head+s.fragmentShader', 's.fragmentShader=head+`'+(art/'noise.glsl').read_text()+'`+s.fragmentShader'))
