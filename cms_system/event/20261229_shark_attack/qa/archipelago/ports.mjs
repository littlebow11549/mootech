// Run from the event with Node 22+. Exercise the same worker data and
// orientation as the chase view; no GL context, fixture or artwork needed.
import assert from 'node:assert/strict'
import {forge} from '../../assets/js/free/scenery/forge.js'
import {anchor,authored,cameraPlan} from '../../assets/js/free/scenery/navigation.js'
import {M} from '../../assets/js/free/scenery/mesh.js'
import {focusAt,lapLength,sectorLength,route} from '../../assets/js/free/course.mjs'
const skip=new Set([M.falls,M.foam,M.mist,M.spray,M.gull,M.feather,M.fish,M.rapids,M.glow,M.plume,M.ember,M.runoff])
const reports=[]
assert.equal(authored,20)
assert.equal(lapLength,15000)
assert.deepEqual(route.slice(-3).map(port=>port.id),['mesa','rail','regatta'])
assert.equal(route.at(-1).preset,29)
assert.equal(route[0].id,'sun')
for(let d=lapLength-sectorLength;d<=lapLength;d++){
  const a=anchor(d),b=anchor(d+1)
  assert.deepEqual(a,anchor(d-lapLength))
  if(a.area!==b.area){
    assert.equal(b.area,0)
    assert.equal(a.light,0)
    assert.equal(b.light,0)
  }
  assert.ok(Math.abs(b.lens-a.lens)<.05,'camera jump at '+d)
}
assert.deepEqual(anchor(0),anchor(lapLength))
const indexes=process.argv.slice(2).map(i=>Number(i)-1)
for(let index=0;index<authored;index++){
  if(indexes.length&&!indexes.includes(index))continue
  const d=focusAt(index),s=anchor(d)
  assert.equal(s.area,index)
  assert.equal(s.harbor,1)
  assert.deepEqual(s,anchor(d+lapLength))
  assert.ok(cameraPlan(index).every(Number.isFinite))
  const {positions:p,colors:c,params:a,faces:f,normals:n,clouds}=await forge(index)
  assert.ok(p.every(Number.isFinite)&&a.every(Number.isFinite)&&n.every(Number.isFinite))
  assert.ok(f.every(x=>x<p.length/3))
  if(route[index].id==='regatta'){
    // Check both drum towers, both sides of the lintel and animated foil.
    const count=(kind,sign=0)=>{
      let found=0
      for(let i=0;i<c.length;i+=4)if(c[i+3]===kind&&sign*p[i/4*3]>=0)found++
      return found
    }
    for(const side of [-1,1]){
      assert.ok(count(M.pavilion,side)>250)
      assert.ok(count(M.marquee,side)>700)
      assert.ok(count(M.gilt,side)>1000)
    }
    assert.ok(count(M.confetti)>500)
    assert.equal(s.next,0)
  }
  if(route[index].id==='dragon'){
    // Validate the perforated cave roof itself, independent of the rock
    // walls, hanging ornaments and other detached geometry.
    let ceiling=0
    for(let i=0;i<f.length;i+=3){
      const j=f[i]
      if(c[4*j+3]!==M.sunwell||p[j*3+1]<23||Math.abs(p[j*3])>11)continue
      if(p[j*3+2]<-25&&p[j*3+2]>-67&&a[j*3+2]>1)ceiling++
    }
    assert.ok(ceiling>340,'sunwell has lost its ceiling '+ceiling)
  }
  assert.equal(c.length,p.length/3*4)
  assert.ok(f.length/3<350000,route[index].id+' geometry '+f.length/3)
  for(const v of clouds)assert.equal(v.pixels.length,v.nx*v.ny*v.nz*4)
  let min=Infinity,kind
  for(let i=0;i<p.length;i+=3){
    const [x,y,z]=[p[i],p[i+1],p[i+2]]
    const id=c[i/3*4+3]
    if(y<-.3||y>6||skip.has(id))continue
    const radius=lapLength/(Math.PI*2)
    // Radial distance of the point to the centre line of the circular lap.
    const clearance=Math.abs(Math.hypot(radius+x,z)-radius)
    if(clearance<min){min=clearance;kind=Object.keys(M)[id]}
  }
  reports.push({zone:route[index].id,triangles:f.length/3,clearance:min.toFixed(2),kind})
}
console.table(reports)
for(const row of reports)assert.ok(row.clearance>=5.65,row.zone+' '+row.kind+' '+row.clearance)
