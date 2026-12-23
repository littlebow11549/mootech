float cell29(vec2 p){
  vec3 c=fract(p.xyx*vec3(.123,.107,.091));
  c+=dot(c,c.yzx+33.33);
  return fract((c.x+c.y)*c.z);
}
float noise29(vec2 p){
  vec2 a=floor(p),b=fract(p);
  b=b*b*(3.-2.*b);
  return mix(mix(cell29(a),cell29(a+vec2(1.,0.)),b.x),mix(cell29(a+vec2(0.,1.)),cell29(a+1.),b.x),b.y);
}
