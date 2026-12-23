// SRC030 • positions are relative to the playable space, excluding both HUD rails.
// Hero hits carry the original GIF timings. Their tails overlap the faster accents.
const sheets = {
  cross: [5,3,[40,80,130,170,210,250,290,330,380,420,460,500,540,580,620]],
  angle: [4,2,50,7], flare: [5,2,90,10], orb: [5,3,40,15], clash: [4,6,40,23]
};
// start, sheet, x, y, width, playback rate
const first = [
  [.025,'flare',.48,.50,.57,1],
  [.095,'angle',.24,.34,.46,1],
  [.182,'cross',.76,.65,.49,1],
  [.278,'orb',.77,.20,.59,1],
  [.365,'angle',.18,.74,.48,1.4],
  [.455,'cross',.34,.15,.42,1.24],
  [.536,'orb',.83,.47,.53,1.23],
  [.618,'angle',.51,.83,.54,1.2],
  [.697,'cross',.16,.49,.52,1.45],
  [.776,'angle',.71,.30,.54,1.3],
  [.862,'orb',.43,.58,.81,1.4],
  [1.04,'clash',.50,.46,1.12,1],
  [1.199,'angle',.70,.77,.42,1.2],
  [1.312,'cross',.30,.19,.55,1.4],
  [1.493,'orb',.24,.70,.61,1.26],
  [1.595,'angle',.72,.21,.45,1],
];
const recoil = [[0,0,0,1],[.12,-.0105,.0038,1.03],[.28,.0098,-.0042,1.03],
  [.45,-.0072,.0028,1.024],[.61,.0042,-.0018,1.014],[.80,-.0018,.0009,1.006],[1,0,0,1]];
// Giant clash's 255 ms recoil profile, mirrored and scaled per accent.
// The camera and the effect field move together. Input, HUD and aim stay fixed.
const jolts = [
  [.095, .98], [.278,-1.23], [.455,.94], [.618,-1.24], [.776,1.03],
  [.862,-1.48], [1.04,2.32], [1.36,-2.04], [1.6,1.96], [1.74,-2.8]
];
// The authored 1.5 seconds of blows play `loops` times, every second time mirrored and every third upside down, and end on its closing palm.
const LOOP = 1.5, BIG = 1.04, plans = {};
export const loopsFor = seconds => Math.max(1, Math.round((seconds - 0.5) / LOOP));
export function plan(loops) {
  if (plans[loops]) return plans[loops]; const times = Array.from({ length: loops }, (_, k) => k), extra = LOOP * (loops - 1);
  return plans[loops] = { loops, end: 2 + extra, close: 1.64 + extra,
    blows: times.flatMap(k => first.filter(b => !k || (b[0] > .09 && b[0] - .095 < LOOP)).map(([at, name, x, y, ...rest]) => [at + k * LOOP, name, k % 3 === 1 && name !== 'clash' ? 1 - x : x, k % 3 === 2 && name !== 'clash' ? .98 - y : y, ...rest])).sort((a, b) => a[0] - b[0]),
    shakes: [...times.flatMap(k => jolts.filter(([at]) => at < 1.59).map(([at, force]) => [at + k * LOOP, k % 2 ? -force : force])), [1.6 + extra, 1.96], [1.74 + extra, -2.8]],
    // When each palm lands, and whether it is a heavy one.
    beats: [...times.flatMap(k => [.095,.182,.278,.365,.455,.536,.618,.697,.776,.862,1.04,1.36].map(at => [at + k * LOOP, at >= BIG])), [1.6 + extra, true], [1.74 + extra, true]] };
}
export function recoilAt(time, loops = 1) {
  const beat = plan(loops).shakes.findLast(([at]) => time>=at);
  if (!beat) return null;
  const [at,force]=beat, u=(time-at)/.255;
  if (u >= 1) return null;
  const i = recoil.findIndex(f => f[0] > u), a = recoil[i-1], b = recoil[i];
  const [x,y,z]=a.slice(1).map((x,k) => x+(b[k+1]-x)*(u-a[0])/(b[0]-a[0]));
  return [x*force,y*force,1+(z-1)*Math.abs(force)];
}
export function flashAt(time, loops = 1) {
  const k = Math.min(loops - 1, Math.max(0, Math.floor((time - BIG) / LOOP))), ms = Math.round((time - BIG - k * LOOP) * 1000);
  return ms<0 || ms>=90 ? null : ms>=30 && ms<60 ? '#fff' : '#000';
}
export async function loadFlurry(files) {
  const atlas = {};
  await Promise.all(Object.keys(sheets).map(async name => {
    const image = new Image();
    image.src = files[name];
    try { await image.decode(); atlas[name] = image; }
    catch (error) { console.warn('Flurry sheet unavailable',name,error); }
  }));
  return function paint(c,t,w,top,end,speed,stamp,loops=1) {
    const { blows, end: END, close: CLOSE } = plan(loops);
    const height=end-top, u=Math.min(1,t/.095,(END-t)/.24);
    c.save();
    const motion=recoilAt(t,loops);
    if(motion){
      const [x,y,zoom]=motion;
      c.translate(w*(.5+x),top+height*(.5+y));
      c.scale(zoom,zoom);
      c.translate(-w*.5,-top-height*.5);
    }
    const shade=c.createRadialGradient(w*.5,top+height*.48,0,w*.5,top+height*.48,height*.7);
    shade.addColorStop(0,'#200e19b8');shade.addColorStop(1,'#030009ff');
    c.globalAlpha=u;c.fillStyle=shade;c.fillRect(-w,-height,w*3,height*3);
    const active=blows.findLast(b=>b[0]<=t);
    if(active) speed(active[2]*w,top+active[3]*height, t*5.7, u*.67);
    c.globalCompositeOperation='screen';
    // Connect two successive palm contacts with a tapering arc. It reaches the
    // new impact at its first frame and leaves room for the expanding sparks.
    for (let i=1;i<blows.length;i++){
      const [start,,x,y]=blows[i],age=t-start;
      if(age<-.056 || age>.132 || blows[i][1]==='clash') continue;
      const [, ,prevX,prevY]=blows[i-1];
      const ax=prevX*w, ay=top+prevY*height, dx=x*w-ax, dy=top+y*height-ay;
      const len=Math.hypot(dx,dy);
      c.save();
      c.translate(ax,ay);c.rotate(Math.atan2(dy,dx));
      const progress=Math.min(1,1+age/.056);
      c.globalAlpha=(1-Math.max(0,age)/.132)**2*progress*u;
      c.scale(progress,1);
      const g=c.createLinearGradient(0,0,len,0);
      g.addColorStop(0,'#ae1a0000');g.addColorStop(.42,'#e7470a94');
      g.addColorStop(.8,'#ffac21fa');g.addColorStop(1,'#fffaca');
      for(const j of [-1,1,0]){
        const bend=(.056+j*.019)*len*(i%2?1:-1);
        const thickness=w*(j?.002:.012);
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.59,bend-thickness,len,0);
        c.quadraticCurveTo(len*.59,bend+thickness,0,0);
        c.fillStyle=g;c.fill();
      }
      c.restore();
    }
    for (const [start,name,x,y,width,rate] of blows) {
      const img=atlas[name], ms=Math.round((t-start)*1000*rate);
      if (!img || ms<0) continue;
      const [cols,rows,timing,count]=sheets[name];
      const f=Array.isArray(timing)?timing.findIndex(limit=>limit>ms):Math.floor(ms/timing);
      if(f<0 || (count && f>=count))continue;
      const sw=img.width/cols,sh=img.height/rows;
      const scale = name==='clash' ? 1.23 : name==='orb' ? 1.68 : name==='flare' ? 1.53 : 1.39;
      const dw=w*width*scale,dh=dw*sh/sw;
      const px=x*w,py=top+y*height;
      c.globalAlpha=Math.min(1,u*2);
      c.drawImage(img,f%cols*sw,Math.floor(f/cols)*sh,sw,sh,px-dw/2,py-dh/2,dw,dh);
    }
    // A single gold signature follows the third strike. No extra damage events.
    if(t>CLOSE) {
      const burst=Math.min(1,(t-CLOSE)/.32);
      const light=c.createRadialGradient(w*.5,top+height*.47,0,w*.5,top+height*.47,w*.84);
      light.addColorStop(0,'#ffde64');light.addColorStop(.47,'#ff660877');light.addColorStop(1,'#ff400000');
      c.globalAlpha=Math.sin(Math.PI*burst);c.fillStyle=light;c.fillRect(-w,-height,w*3,height*3);
      c.save();c.translate(w*.5,top+height*.47);
      for(let i=0;i<46;i++){
        c.rotate(2.39996);
        const r=w*(.13+burst*.58), length=w*(.11+.22*Math.cos(11.3*i)**2);
        c.fillStyle=i%3?'#ffb02fbc':'#fffede';
        c.beginPath();c.moveTo(r,0);c.lineTo(r+length,-w*.009);c.lineTo(r+length*.84,0);c.fill();
      }
      c.restore();
      const k=Math.min(1,(t-CLOSE)/.11);
      c.globalCompositeOperation='source-over';c.globalAlpha=k*u;
      stamp(w*.5,top+height*.47,w*(.32+.28*(1-k)**2),-.165,true);
    }
    c.restore();
  };
}
