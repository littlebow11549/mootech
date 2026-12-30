// Material response for the timber gate, shrine halls and garden.
// Ridges run down the actual roof panels. UVs count courses, not pixels.
export const shrineMotion=`
  if(k==66.){
    float f=local.y*local.y;
    p.x+=f*(.23*sin(.77*t+p.x*.13)+.073*cos(3.32*t+local.x));
    p.z+=f*(.47*sin(1.83*t+.8*local.y+p.x*.31)+.14*sin(3.92*t+p.x*.41));
  }
  if(k==71.||k==72.){
    float f=.024+.039*sin(p.x*1.32+p.z*.77+t*.71);
    p.y+=f*sin(3.17*t+p.z*.81);
    p.x+=.71*f*cos(2.1*t+p.y);
  }
`

export const shrineFinish=`
  if(k==64.){
    vec2 side=vec2(P.x-.71*P.z,P.y);
    float g=texture2D(noiseTex,side*vec2(.94,.109)+.044*fine.rg).r;
    float fibre=sin(side.x*143.+g*36.+tex.r*6.);
    float edge=pow(max(0.,1.-abs(dot(E,n))),1.8);
    vec3 buff=normalize(n+.016*vec3(fibre,g-.49,fine.g-.5));
    float specular=pow(max(0.,dot(buff,H)),42.);
    float dry=.88+.138*g+.124*fine.g+.057*fibre;
    float red=clamp(1.61*C.r-C.g,0.,1.);
    col=C*dry*tint*(.64*dome+lit+bounced+.194+.19*ao);
    col+=vec3(.63,.191,.09)*red*edge*(.4+.47*d)+C*vec3(.148,.16,.18)*ao;
    col+=vec3(1.,.69,.42)*(.46*specular+.113*back)*(.61+.39*ao);
  }
  if(k==65.){
    float along=fract(A.x),course=fract(A.y+.032*tex.x);
    float ridged=.59+.414*cos(6.283*along);
    float shade=1.-.34*smoothstep(.83,.985,course);
    float seam=smoothstep(.81,.94,ridged);
    float glint=pow(max(.0,dot(n,H)+.13*ridged-.13),23.);
    col=C*(.74+.44*ridged+.191*tex.b)*shade*(dome+bounced+.84*lit+.34)*tint;
    col+=vec3(.086,.143,.19)*seam*(.29+.48*nl+.61*back);
    col+=vec3(.731,.824,1.)*(.237*glint+.071*(1.-smoothstep(.0,.083,course)));
  }
  if(k==66.){
    col=C*min(vec3(1.2),.74*(lit+dome)+.39)*vec3(1.,.96,.982);
    col+=vec3(.13,.081,.016)*back;
  }
  if(k==67.){
    vec2 grainUV=vec2(.79*P.x+P.y*1.61-P.z,.13*P.x+.19*P.y);
    float fibre=texture2D(noiseTex,grainUV).g;
    float wrap=.76+.16*tex.r+.291*fibre+.085*sin(159.*P.x+89.*P.y+fibre*4.71);
    col=C*wrap*(lit+dome+bounced+.27)*tint;
    col+=vec3(.77,.392,.136)*(.21*back+.13*nl);
  }
  if(k==68.){
    float light=.956+.022*sin(seconds*3.41+P.x)+.027*sin(seconds*8.7+P.z);
    float fold=.89+.087*sin(P.y*74.31)+.093*tex.r;
    col=light*fold*C*(1.091+.54*max(.0,dot(E,n)));
    col+=vec3(.126,.033,.013)+vec3(.13,.21,.07)*max(0.,dot(E,n));
  }
  if(k==69.){
    vec2 base=vec2(P.x-.71*P.z,P.y+.06*P.x+.013*P.z);
    float patina=grainAt(base*4.17+.21*tex.gr);
    float dust=grainAt(base*19.1+fine.gg*.1);
    float wet=smoothstep(.01,.77,P.y+.17*tex.r-.27*dust);
    float bloom=smoothstep(.59,.82,patina+.21*max(.0,n.y)+.13*fine.y);
    col=mix(C,C*vec3(.73,.79,.41),bloom)*(.56+.61*patina+.41*dust)*(lit+dome+.8*bounced+.13)*tint;
    col*=.523+.491*wet;
    col+=vec3(.56,.76,1.)*pow(max(0.,dot(n,H)),19.)*(.37-.21*wet)+vec3(.097,.091,.124)*ao;
  }
  if(k==70.){
    vec2 knot=vec2(P.x+P.z*.72,P.y)*vec2(1.07,.24);
    float bark=grainAt(knot*4.+tex.rg*.24);
    float f=sin(knot.x*49.+bark*16.+tex.g*14.);
    float seam=web(knot*4.1+fine.rg*.3);
    float grove=.27+.47*bark+.29*tex.r+.26*f+.31*smoothstep(.011,.084,seam);
    col=C*grove*(lit+dome+bounced+.144)*tint+.06*back;
    float lichen=smoothstep(.59,.78,.58*tex.r+.42*bark+.28*n.y);
    col=mix(col,col*vec3(.82,1.14,.32)+vec3(.073,.107,.021),lichen);
  }
  if(k==71.){
    float tuft=.71+.33*tex.g+.41*fine.x+.12*cos(74.*P.x+38.*P.y+fine.y*27.);
    col=C*tuft*(.49+.49*ao+.42*max(.0,n.y)+.62*nl)*tint;
    col+=vec3(.21,.169,.074)*pow(max(0.,dot(n,H)),13.)+.042*back;
  }
  if(k==72.){
    float glow=.834+.234*tex.r+.13*fine.g;
    col=C*(.64+.16*ao+.14*n.y+.25*nl)*glow;
    col+=vec3(.075,.03,.031)+back*vec3(.13,.072,.081);
    col+=C*vec3(.147,.092,.091)*max(.0,dot(-n,sun));
    vec2 barkUV=vec2(P.x+.91*P.z,P.y+.43*P.z);
    vec2 spray=texture2D(noiseTex,.3*barkUV+.14*tex.rg).rg;
    float bud=texture2D(noiseTex,1.041*barkUV+.261*spray).r;
    float bunch=smoothstep(.364,.641,.54*spray.g+.46*bud);
    float petal=smoothstep(.53,.66,.91*bud+.09*spray.r);
    col*=.691+.37*bunch+.169*petal+.161*max(0.,n.y);
    col+=vec3(.21,.109,.076)*petal*(.49+.51*bunch);
    float blush=smoothstep(.23,.54,C.b);
    col=col*(1.+.176*blush)+blush*vec3(.197,.124,.146)*(.571+.717*bunch);
  }
`
