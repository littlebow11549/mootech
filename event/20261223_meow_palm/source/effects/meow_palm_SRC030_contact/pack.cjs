// Compile complete, disposal-aware GIF frames to mobile-sized alpha sheets.
// Run with Node + FFmpeg. The original animation and frame timing never change.
const fs=require('node:fs'), path=require('node:path'), {execFileSync:run}=require('node:child_process');
const raw=path.join(__dirname,'raw');
const out=path.join(__dirname,'../../../assets/effects');
for (const [prefix, name, count, w,h,cols] of [
  ['黃色','003-cross',15,300,300,5],
  ['金黃','004-angle',7,310,300,4],
  ['金白','005-flare',10,242,230,5],
  ['寶玉','006-orb',15,360,360,5],
  ['橘紅','007-clash',23,560,316,4]
]){
  const input=path.join(raw,fs.readdirSync(raw).find(f=>f.startsWith(prefix)));
  const frames=run('ffmpeg',['-v','error','-i',input,'-vf','scale='+w+':'+h+':flags=lanczos','-fps_mode','passthrough','-pix_fmt','rgba','-f','rawvideo','-'],{maxBuffer:32000000});
  if (frames.length!==w*h*4*count)throw Error(input+' bad frame count');
  const width=w*cols,height=h*Math.ceil(count/cols), sheet=Buffer.alloc(width*height*4);
  for(let i=0;i<count;i++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const src=((i*h+y)*w+x)*4, dst=((Math.floor(i/cols)*h+y)*width+(i%cols)*w+x)*4;
    const low=prefix==='橘紅'?27:5;
    const peak=Math.max(frames[src],frames[src+1],frames[src+2]);
    if (peak<=low)continue;
    // Reconstruct straight alpha from the emissive channel instead of showing black rectangles.
    const falloff=prefix==='橘紅'?Math.min(1,Math.min(x,w-x,y,h-y)/18):1;
    for(let k=0;k<3;k++)sheet[dst+k]=Math.round(Math.max(0,frames[src+k]-low)*255/(peak-low));
    sheet[dst+3]=Math.round(frames[src+3]*(peak-low)/(255-low)*falloff);
  }
  const file=path.join(out,'meow_palm_VFX'+name.replace('-','_')+'.webp');
  run('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-s',width+'x'+height,'-pix_fmt','rgba','-i','-','-frames:v','1','-c:v','libwebp','-quality','94',file],{input:sheet});
  console.log(file,fs.statSync(file).size);
}
