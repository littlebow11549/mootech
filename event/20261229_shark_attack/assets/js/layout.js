document.querySelector('.desktop').id='desktop';
function size(){
 const w=document.documentElement.clientWidth;
 const phone=w<780;
 document.body.style.setProperty('--head-w',w/Math.max(.57,w/1800)+'px');
 const main=document.querySelector('main');
 main.style.overflow='visible';
 document.querySelector('#overview').style.zoom=Math.min(1,Math.max(0.57,w/1800));
 document.querySelector('#gallery').style.zoom=Math.min(1,phone?w/744:w/1800);
 document.body.classList.toggle('narrow',phone);
}
size();addEventListener('resize',size)
