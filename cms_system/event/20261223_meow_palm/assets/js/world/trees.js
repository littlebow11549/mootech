import {distant} from './distant.js';

// Only change the index buffer. Keep UV, orientation, wind and the original near geometry.
export function beds(root,time){
  const groups=[];
  root.traverse(mesh=>{
    if(!mesh.name.startsWith('Bed33_'))return;
    const g=mesh.geometry, at=g.attributes.plant33;
    const low=[];
    for(let i=0,j;i<at.count;i=j) {
      j=i+1;
      while(j<at.count&&at.getX(i)===at.getX(j)&&at.getZ(i)===at.getZ(j))j++;
      const src=distant[j-i];
      if(!src)return; // Unknown future mesh keeps full detail.
      for(const index of src)low.push(i+index);
    }
    const high=g.index;
    g.setIndex(low);
    groups.push({g,high,low:g.index,ball:g.boundingSphere});
  });
  root.userData.bedCount=groups.length;
  time.lod=(eye,full=false)=>{
    for(const {g,high,low,ball} of groups){
      const edge=eye.distanceTo(ball.center)-ball.radius;
      if(full||edge<3.7)g.index=high;
      else if(edge>4.35)g.index=low;
    }
  };
}
