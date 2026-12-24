// SRC051 R3: retain accepted R2 wood, upgrade only metal, leather and organic surfaces.
// Trophy material membership is derived from the original connected mesh islands.
// No indices, positions, physics, or scene transforms are changed.
export function prepareTrophySurface(geometry) {
  if (geometry.getAttribute('trophyKind35')) return;
  const p=geometry.getAttribute('position'), c=geometry.getAttribute('color'), index=geometry.getIndex();
  if(!p||!c||!index)return;
  const count=p.count, unique=new Map(), weld=new Uint32Array(count), parent=[];
  for(let i=0;i<count;i++){
    const key=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*10000)).join(',');
    let k=unique.get(key);if(k===undefined){k=parent.length;parent.push(k);unique.set(key,k);}weld[i]=k;
  }
  const root=k=>{while(parent[k]!==k){parent[k]=parent[parent[k]];k=parent[k];}return k;};
  const normals=new Float32Array(parent.length*3);
  const add=(k,x,y,z)=>{normals[k*3]+=x;normals[k*3+1]+=y;normals[k*3+2]+=z;};
  for(let i=0;i<index.count;i+=3){
    const a=index.getX(i),b=index.getX(i+1),d=index.getX(i+2),ka=weld[a],kb=weld[b],kd=weld[d];
    const r=root(ka);parent[root(kb)]=r;parent[root(kd)]=r;
    const ax=p.getX(b)-p.getX(a),ay=p.getY(b)-p.getY(a),az=p.getZ(b)-p.getZ(a);
    const bx=p.getX(d)-p.getX(a),by=p.getY(d)-p.getY(a),bz=p.getZ(d)-p.getZ(a);
    const x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;
    add(ka,x,y,z);add(kb,x,y,z);add(kd,x,y,z);
  }
  const islands=new Map();
  for(let i=0;i<count;i++){const k=root(weld[i]);if(!islands.has(k))islands.set(k,[]);islands.get(k).push(i);}
  const kinds=new Float32Array(count), smoothNormals=new Float32Array(count*3);
  let gilded=0,silver=0;
  for(const ids of islands.values()){
    let x=0,y=0,z=0,r=0,g=0,b=0,min=Infinity,max=-Infinity;
    for(const i of ids){x+=p.getX(i);y+=p.getY(i);z+=p.getZ(i);r+=c.getX(i);g+=c.getY(i);b+=c.getZ(i);min=Math.min(min,p.getX(i));max=Math.max(max,p.getX(i));}
    const n=ids.length;x/=n;y/=n;z/=n;r/=n;g/=n;b/=n;
    // Keep the existing wooden bases, wood shelves, crest, cabinet inlays and locks.
    // Eight real cup assemblies: two pairs at each side, two shelf heights.
    const cup=(Math.abs(Math.abs(x)-1.62)<.43||Math.abs(Math.abs(x)-2.71)<.43)&&
      ((y>1.02&&y<1.96)||(y>2.42&&y<3.37))&&Math.abs(z-7.0)<.48&&max-min<.90;
    let kind=0;
    if(cup&&r>.12&&g/r>.40&&g/r<.91&&b/g<.40){kind=1;gilded++;}
    else if(cup&&Math.min(r,g,b)>.065&&g>r&&b>r){kind=2;silver++;}
    for(const i of ids){
      kinds[i]=kind;let k=weld[i]*3, a=normals[k], b=normals[k+1], c=normals[k+2];
      let len=Math.hypot(a,b,c)||1;smoothNormals.set([a/len,b/len,c/len],i*3);
    }
  }
  // Three BufferAttribute is available from the original POSITION attribute.
  const A=p.constructor;
  geometry.setAttribute('trophyNormal35',new A(smoothNormals,3));
  geometry.setAttribute('trophyKind35',new A(kinds,1));
  geometry.userData.trophySurface35={gilded,silver,metalVertices:kinds.reduce((n,v)=>n+(v>0?1:0),0)};
}
const triplanar35=(tile,scale,norm='normal35')=>{
  const [u,v]=[[0,.5],[.5,.5],[0,0],[.5,0]][tile];
  return `
    vec3 w35=pow(abs(${norm}),vec3(5.));w35/=max(.0001,w35.x+w35.y+w35.z);
    vec2 a35=abs(fract(pos14.zy*${scale.toFixed(3)}*.5)*2.-1.);
    vec2 b35=abs(fract(pos14.xz*${scale.toFixed(3)}*.5)*2.-1.);
    vec2 c35=abs(fract(pos14.xy*${scale.toFixed(3)}*.5)*2.-1.);
    vec2 cell35=vec2(${u.toFixed(2)},${v.toFixed(2)})+.018;
    vec3 material35=texture2D(surface35,cell35+a35*.464).rgb*w35.x
      +texture2D(surface35,cell35+b35*.464).rgb*w35.y
      +texture2D(surface35,cell35+c35*.464).rgb*w35.z;
  `;
};
// For facets with one flat normal the strongest axis alone is enough: one texture read instead of three. The bias settles 45 degree facets.
const flat35=(tile,scale)=>{
  const [u,v]=[[0,.5],[.5,.5],[0,0],[.5,0]][tile];
  return `
    vec3 w35=abs(normal35)*vec3(1.,.97,.94);
    vec2 plane35=w35.x>max(w35.y,w35.z)?pos14.zy:w35.y>w35.z?pos14.xz:pos14.xy;
    vec3 material35=texture2D(surface35,vec2(${u.toFixed(2)},${v.toFixed(2)})+.018+abs(fract(plane35*${scale.toFixed(3)}*.5)*2.-1.)*.464).rgb;
  `;
};
const trophy=`
    if(vTrophyKind35>.5){
      vec3 eye35=normalize(cameraPosition-pos14);
      vec3 normal35=normalize(vTrophyN35);
      normal35*=dot(normal35,eye35)<0.?-1.:1.;
      ${triplanar35(1,1.35)}
      // Real environment-dependent reflection from the authored brushed-metal lighting tile.
      vec3 reflect35=reflect(-eye35,normal35);
      vec2 env35=vec2(fract(atan(reflect35.z,reflect35.x)*.15915494+.5),clamp(.5+reflect35.y*.46,.04,.96));
      vec3 environ35=texture2D(surface35,vec2(.518,.518)+env35*.464).rgb;
      float reflected35=pow(clamp(dot(environ35,vec3(.28,.59,.13)),.0,1.),1.6);
      float grain35=dot(material35,vec3(.28,.59,.13));
      float brushed35=clamp(.76+.40*grain35,.67,1.16);
      float window35=pow(max(0.,dot(reflect35,normalize(vec3(.62,.62,-.48)))),14.);
      float rim35=pow(1.-clamp(dot(normal35,eye35),0.,1.),2.8);
      float s35=step(1.5,vTrophyKind35);
      vec3 shadow35=mix(vec3(.13,.037,.003),vec3(.075,.09,.12),s35);
      vec3 high35=mix(vec3(1.0,.65,.13),vec3(.67,.77,.90),s35);
      vec3 metal35=mix(shadow35,high35,clamp(.12+reflected35*.98,0.,1.))*brushed35;
      metal35+=mix(vec3(1.,.83,.43),vec3(.94,.98,1.),s35)*(.42*window35+.12*rim35);
      diffuseColor.rgb=mix(diffuseColor.rgb,metal35,.96);
    }
`;
function vinyl(mat,mask='1.'){
  const red=mat==='Scarlet leather',mid=mat==='Midnight';
  const base=red?'vec3(.44,.018,.035)':mid?'vec3(.018,.026,.080)':'vec3(.018,.065,.23)';
  return `
    vec3 normal35=normalize(cross(dFdx(pos14),dFdy(pos14)));
    ${flat35(0,1.30)}
    float relief35=dot(material35,vec3(.26,.57,.17));
    float wrinkles35=pow(clamp(relief35*1.40,0.,1.),.65);
    vec3 eye35=normalize(cameraPosition-pos14);
    float gloss35=pow(abs(dot(normal35,normalize(eye35+vec3(.25,.75,-.45)))),13.);
    vec3 leather35=${base}*(.44+1.17*wrinkles35);
    leather35+=vec3(.14,.18,.24)*pow(wrinkles35,2.4)+vec3(.12,.15,.19)*gloss35*(.27+.73*wrinkles35);
    diffuseColor.rgb=mix(diffuseColor.rgb,leather35,.76*(${mask}));
  `;
}
const foliage=`
    vec3 normal35=normalize(cross(dFdx(pos14),dFdy(pos14)));
    ${flat35(2,1.38)}
    // Classify from the original vertex palette rather than the already shaded RGB.
    float baseGreen35=smoothstep(.004,.065,vColor.g-vColor.r)*(1.-smoothstep(.015,.17,vColor.b-vColor.g));
    vec3 painted35=pow(material35,vec3(1.95));
    float shade35=clamp((diffuseColor.g+.035)/(vColor.g+.035),.48,1.35);
    float vein35=smoothstep(.54,.75,material35.g);
    vec3 leaf35=painted35*(.85+.48*shade35)+vec3(.12,.16,.018)*vein35;
    diffuseColor.rgb=mix(diffuseColor.rgb,leaf35,baseGreen35*.79);
`;
const fungus=`
    vec3 normal35=normalize(cross(dFdx(pos14),dFdy(pos14)));
    ${flat35(3,1.1)}
    float fungi35=smoothstep(.04,.12,vColor.r-vColor.g)*smoothstep(.025,.23,vColor.r)*(1.-smoothstep(.35,.65,vColor.b/(vColor.r+.01)));
    float pores35=dot(material35,vec3(.34,.51,.15));
    float mass35=clamp(.28+1.34*pow(pores35,1.6),.25,1.6);
    vec3 cap35=diffuseColor.rgb*mass35+vec3(.19,.075,.012)*smoothstep(.54,.77,pores35);
    diffuseColor.rgb=mix(diffuseColor.rgb,cap35,fungi35*.89);
`;
const paintBasket=`
    // Four original ball centres; original black seam rings stay as-is.
    vec3 ballCenter35=vec3(sign(pos14.x)*9.66,.816,pos14.z<0.?-1.72:1.52);
    float distance35=length(pos14-ballCenter35);
    float mask35=(1.-smoothstep(.213,.226,distance35))*smoothstep(.045,.145,vColor.r-vColor.g);
    if(mask35>.001){
      vec3 ballNormal35=normalize(pos14-ballCenter35);
      vec3 eye35=normalize(cameraPosition-pos14);
      vec2 ballUV35=vec2(atan(ballNormal35.z,ballNormal35.x)*.31830989+.5,acos(clamp(ballNormal35.y,-1.,1.))*.63661977);
      vec2 t35=abs(fract(ballUV35*.5)*2.-1.);
      vec3 rubber35=texture2D(surface35,vec2(.018,.518)+t35*.464).rgb;
      float pebble35=dot(rubber35,vec3(.26,.57,.17));
      float shade35=.31+.83*max(0.,dot(ballNormal35,normalize(vec3(-.48,.67,-.52))));
      float spec35=pow(max(0.,dot(ballNormal35,normalize(eye35+vec3(-.48,.67,-.52)))),13.);
      vec3 skin35=vec3(.70,.145,.016)*shade35*(.57+1.22*pow(pebble35,.6))+vec3(.28,.14,.03)*spec35;
      diffuseColor.rgb=mix(diffuseColor.rgb,skin35,.94*mask35);
    }
`;
export function refineCoat(id,name,mat,maps){
  const map=maps.material_detail_r3;if(!map)return null;
  if(id==='gym'&&name==='Champions')return {map,tint:trophy,kind:'trophy'};
  if(id==='gym'&&/^(Grandstand|Equipment)_/.test(name)&&['Royal','Midnight','Scarlet leather'].includes(mat.name))return {map,tint:vinyl(mat.name),kind:'seat'};
  if(id==='street'&&name==='NightLeague')return {map,tint:paintBasket,kind:'basketball'};
  if(id==='forest'&&/^(Undergrowth|Orchids|LeafLitter|Canopy29|Bell31)$/.test(name))return {map,tint:'{'+foliage+'}'+(name==='Undergrowth'?'{'+fungus+'}':''),kind:'botanical'};
  return null;
}
