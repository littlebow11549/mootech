// Convert the user-provided black-backed GIF to a straight-alpha atlas.
const path = require('node:path'), {execFileSync} = require('node:child_process');
const n=512, count=14, columns=4, stride=n*n*4;
const data=execFileSync('ffmpeg',['-v','error','-i',path.join(__dirname,'raw/青藍流星弧形下墜.gif'),
  '-fps_mode','passthrough','-pix_fmt','rgba','-f','rawvideo','-'],{maxBuffer:stride*16});
if(data.length!==stride*count)throw Error('Expected 14 full 512px GIF frames');
const atlas=Buffer.alloc(16*stride);
for(let f=0;f<count;f++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const src=f*stride+4*(y*n+x), dest=((Math.floor(f/columns)*n+y)*columns*n+(f%columns)*n+x)*4;
  const light=Math.max(data[src],data[src+1],data[src+2]);
  if(light<=4)continue;
  for(let c=0;c<3;c++)atlas[dest+c]=Math.round(255*Math.max(0,data[src+c]-4)/(light-4));
  atlas[dest+3]=Math.round(data[src+3]*(light-4)/251);
}
execFileSync('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-s','2048x2048','-pix_fmt','rgba','-i','-',
  '-frames:v','1','-c:v','libwebp','-lossless','1',path.join(__dirname,'meteor.webp')],{input:atlas});
