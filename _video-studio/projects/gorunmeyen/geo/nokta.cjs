const fs=require('fs');const topo=require('./topojson-client-3.1.0/package/dist/topojson-client.js');
const w=JSON.parse(fs.readFileSync(__dirname+'/world-atlas-2.0.2/package/land-110m.json'));
const g=topo.feature(w,w.objects.land);const polys=[];
for(const f of (g.features||[g])){const c=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;for(const p of c)polys.push(p);}
const inR=(x,y,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,b]=r[i],[d,e]=r[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c;}return c;};
const land=(x,y)=>polys.some(p=>inR(x,y,p[0])&&!p.slice(1).some(h=>inR(x,y,h)));
const N=15000,out=[],ga=Math.PI*(3-Math.sqrt(5));
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,lat=Math.asin(y)*180/Math.PI;let lon=(i*ga*180/Math.PI)%360;if(lon>180)lon-=360;if(lat<-60)continue;if(land(lon,lat+.017)&&land(lon,lat-.013)&&land(lon+.02,lat+.041))out.push([+lat.toFixed(2),+lon.toFixed(2)]);}
const coast=polys.map(p=>p[0]).filter(r=>r.length>8).map(r=>r.map(q=>[+q[1].toFixed(1),+q[0].toFixed(1)]));
fs.writeFileSync(__dirname+'/../land.js','window.LAND='+JSON.stringify(out)+';window.COAST='+JSON.stringify(coast)+';');console.log(out.length,'nokta',coast.length,'kıyı');
