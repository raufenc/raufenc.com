var Eh=0,Bl=1,Rh=2;var as=1,Ch=2,tr=3,Hi=0,sn=1,Dn=2,os=0,nr=1,zl=2,Gl=3,Vl=4,Ih=5;var ls=100,Ph=101,Lh=102,Dh=103,Nh=104,Uh=200,Fh=201,Oh=202,kh=203,Hl=204,Wl=205,Bh=206,zh=207,Gh=208,Vh=209,Hh=210,Wh=211,Xh=212,qh=213,Yh=214,oo=0,lo=1,co=2,Gs=3,ho=4,uo=5,fo=6,po=7,Xl=0,Kh=1,Zh=2,ui=0,ql=1,Yl=2,Kl=3,Zl=4,$l=5,Jl=6,la=7;var jl=300,Ai=301,Wi=302,ca=303,ha=304,mo=1e3,si=1001,go=1002,Wt=1003,Xo=1004;var Ql=1005;var mn=1006,$h=1007;var cs=1008;var Tn=1009,ec=1010,tc=1011,ir=1012,qo=1013,Zn=1014,Nn=1015,$n=1016,Yo=1017,Ko=1018,hs=1020,nc=35902,ic=35899,sc=1021,rc=1022,Jn=1023,ai=1026,di=1027,Zo=1028,$o=1029,Xi=1030,Jo=1031;var jo=1033,ua=33776,da=33777,fa=33778,pa=33779,Qo=35840,e0=35841,t0=35842,n0=35843,i0=36196,s0=37492,r0=37496,a0=37488,o0=37489,ma=37490,l0=37491,c0=37808,h0=37809,u0=37810,d0=37811,f0=37812,p0=37813,m0=37814,g0=37815,_0=37816,x0=37817,v0=37818,y0=37819,M0=37820,S0=37821,b0=36492,T0=36494,A0=36495,w0=36283,E0=36284,ga=36285,R0=36286;var Ir=2300,_o=2301,ro=2302,wl=2303,El=2400,Rl=2401,Cl=2402;var Jh=3200;var C0=0,jh=1,wi="",pn="srgb",Pr="srgb-linear",Lr="linear",It="srgb";var ao=7680;var Qh=519,eu=512,tu=513,nu=514,ac=515,iu=516,su=517,oc=518,lc=519,ru=35044;var cc="300 es",On=2e3,Vs=2001;function Td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ad={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ad.Float16Array=Float16Array);function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function au(){let i=Dr("canvas");return i.style.display="block",i}var Xc={},Hs=null;function hc(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function ou(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=ou(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=ou(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){let e=i.join(" ");e in Xc||(Xc[e]=!0,at(...i))}function lu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cu={[oo]:oo,[co]:fo,[ho]:ho,[Gs]:uo,[lo]:lo,[fo]:co,[po]:po,[uo]:Gs},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Q0=Math.PI/180,xo=180/Math.PI;function sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Ed(i,e){return(i%e+e)%e}function el(i,e,t){return(1-t)*i+t*e}function I0(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _c=class _c{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;var pe=_c,kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],_=r[a+2],b=r[a+3];if(d!==b||l!==u||c!==p||h!==_){let f=l*u+c*p+h*_+d*b;f<0&&(u=-u,p=-p,_=-_,b=-b,f=-f);let g=1-o;if(f<.9995){let v=Math.acos(f),A=Math.sin(v);g=Math.sin(g*v)/A,o=Math.sin(o*v)/A,l=l*g+u*o,c=c*g+p*o,h=h*g+_*o,d=d*g+b*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+_*o,d=d*g+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+h*d+l*p-c*u,e[t+1]=l*_+h*u+c*d-o*p,e[t+2]=c*_+h*p+o*u-l*d,e[t+3]=h*_-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"YXZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"ZXY":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"ZYX":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"YZX":this._x=u*h*d+c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d-u*p*_;break;case"XZY":this._x=u*h*d-c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d+u*p*_;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xc=class xc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xc.prototype.isVector3=!0;var B=xc,tl=new B,qc=new kn,vc=class vc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],_=n[8],b=s[0],f=s[3],g=s[6],v=s[1],A=s[4],M=s[7],E=s[2],T=s[5],m=s[8];return r[0]=a*b+o*v+l*E,r[3]=a*f+o*A+l*T,r[6]=a*g+o*M+l*m,r[1]=c*b+h*v+d*E,r[4]=c*f+h*A+d*T,r[7]=c*g+h*M+d*m,r[2]=u*b+p*v+_*E,r[5]=u*f+p*A+_*T,r[8]=u*g+p*M+_*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,_=t*d+n*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=d*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nl.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vc.prototype.isMatrix3=!0;var ct=vc,nl=new ct,Yc=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:Yc,fromXYZ:Kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Yc,fromXYZ:Kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var Tt=Id();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ws,vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ws===void 0&&(ws=Dr("canvas")),ws.width=e.width,ws.height=e.height;let s=ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pd=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var Ld=0,sl=new B,gn=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=mn,a=cs,o=Jn,l=Tn,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=sr(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=jl;gn.DEFAULT_ANISOTROPY=1;var yc=class yc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],_=l[9],b=l[2],f=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(_+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,M=(p+1)/2,E=(g+1)/2,T=(h+u)/4,m=(d+b)/4,S=(_+f)/4;return A>M&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=m/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=m/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((f-_)*(f-_)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(f-_)/v,this.y=(d-b)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yc.prototype.isVector4=!0;var Bt=yc,yo=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wo=class Wo{constructor(e,t,n,s,r,a,o,l,c,h,d,u,p,_,b,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,p,_,b,f)}set(e,t,n,s,r,a,o,l,c,h,d,u,p,_,b,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=_,g[11]=b,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,_=o*h,b=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,_=c*h,b=c*d;t[0]=u+b*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-_,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,_=c*h,b=c*d;t[0]=u-b*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,_=o*h,b=o*d;t[0]=l*h,t[4]=_*c-p,t[8]=u*c+b,t[1]=l*d,t[5]=b*c+u,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,_=o*l,b=o*c;t[0]=l*h,t[4]=b-u*d,t[8]=_*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+_,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*l,p=a*c,_=o*l,b=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+b,t[5]=a*h,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Nd)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Pi.crossVectors(n,wn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Pi.crossVectors(n,wn)),Pi.normalize(),Pa.crossVectors(wn,Pi),s[0]=Pi.x,s[4]=Pa.x,s[8]=wn.x,s[1]=Pi.y,s[5]=Pa.y,s[9]=wn.y,s[2]=Pi.z,s[6]=Pa.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],_=n[2],b=n[6],f=n[10],g=n[14],v=n[3],A=n[7],M=n[11],E=n[15],T=s[0],m=s[4],S=s[8],U=s[12],R=s[1],k=s[5],V=s[9],O=s[13],W=s[2],Y=s[6],te=s[10],q=s[14],ae=s[3],$=s[7],ie=s[11],ue=s[15];return r[0]=a*T+o*R+l*W+c*ae,r[4]=a*m+o*k+l*Y+c*$,r[8]=a*S+o*V+l*te+c*ie,r[12]=a*U+o*O+l*q+c*ue,r[1]=h*T+d*R+u*W+p*ae,r[5]=h*m+d*k+u*Y+p*$,r[9]=h*S+d*V+u*te+p*ie,r[13]=h*U+d*O+u*q+p*ue,r[2]=_*T+b*R+f*W+g*ae,r[6]=_*m+b*k+f*Y+g*$,r[10]=_*S+b*V+f*te+g*ie,r[14]=_*U+b*O+f*q+g*ue,r[3]=v*T+A*R+M*W+E*ae,r[7]=v*m+A*k+M*Y+E*$,r[11]=v*S+A*V+M*te+E*ie,r[15]=v*U+A*O+M*q+E*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],_=e[3],b=e[7],f=e[11],g=e[15],v=l*p-c*u,A=o*p-c*d,M=o*u-l*d,E=a*p-c*h,T=a*u-l*h,m=a*d-o*h;return t*(b*v-f*A+g*M)-n*(_*v-f*E+g*T)+s*(_*A-b*E+g*m)-r*(_*M-b*T+f*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],_=e[12],b=e[13],f=e[14],g=e[15],v=t*o-n*a,A=t*l-s*a,M=t*c-r*a,E=n*l-s*o,T=n*c-r*o,m=s*c-r*l,S=h*b-d*_,U=h*f-u*_,R=h*g-p*_,k=d*f-u*b,V=d*g-p*b,O=u*g-p*f,W=v*O-A*V+M*k+E*R-T*U+m*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/W;return e[0]=(o*O-l*V+c*k)*Y,e[1]=(s*V-n*O-r*k)*Y,e[2]=(b*m-f*T+g*E)*Y,e[3]=(u*T-d*m-p*E)*Y,e[4]=(l*R-a*O-c*U)*Y,e[5]=(t*O-s*R+r*U)*Y,e[6]=(f*M-_*m-g*A)*Y,e[7]=(h*m-u*M+p*A)*Y,e[8]=(a*V-o*R+c*S)*Y,e[9]=(n*R-t*V-r*S)*Y,e[10]=(_*T-b*M+g*v)*Y,e[11]=(d*M-h*T-p*v)*Y,e[12]=(o*U-a*k-l*S)*Y,e[13]=(t*k-n*U+s*S)*Y,e[14]=(b*A-_*E-f*v)*Y,e[15]=(h*E-d*A+u*v)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,_=r*d,b=a*h,f=a*d,g=o*d,v=l*c,A=l*h,M=l*d,E=n.x,T=n.y,m=n.z;return s[0]=(1-(b+g))*E,s[1]=(p+M)*E,s[2]=(_-A)*E,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(u+g))*T,s[6]=(f+v)*T,s[7]=0,s[8]=(_+A)*m,s[9]=(f-v)*m,s[10]=(1-(u+b))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,d=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,t.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=On,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===On)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Vs)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===On)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===Vs)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Wo.prototype.isMatrix4=!0;var Lt=Wo,Es=new B,Hn=new Lt,Dd=new B(0,0,0),Nd=new B(1,1,1),Pi=new B,Pa=new B,wn=new B,Zc=new Lt,$c=new kn,Si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ud=0,Jc=new B,Rs=new kn,gi=new Lt,La=new B,Mr=new B,Fd=new B,Od=new kn,jc=new B(1,0,0),Qc=new B(0,1,0),eh=new B(0,0,1),th={type:"added"},kd={type:"removed"},Cs={type:"childadded",child:null},rl={type:"childremoved",child:null},al=!0,ol=!0,cn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Si,n=new kn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new ct}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=al,this.matrixWorldAutoUpdate=ol,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Qc,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Qc,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?La.copy(e):La.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Mr,La,this.up):gi.lookAt(La,Mr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(gi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kd),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol=e}};cn.DEFAULT_UP=new B(0,1,0);var tn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bd={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let f=t.getJointPose(b,n),g=this._getHandJoint(c,b);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Tt.workingColorSpace){if(e=Ed(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ll(a,r,e+1/3),this.g=ll(a,r,e),this.b=ll(a,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return Tt.workingToColorSpace(on.copy(this),e),Math.round(yt(on.r*255,0,255))*65536+Math.round(yt(on.g*255,0,255))*256+Math.round(yt(on.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=pn){Tt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(ji),Wn.s===0&&(Wn.h=ji.h),ji.s===0&&(ji.h=Wn.h);let n=el(Wn.h,ji.h,t),s=el(Wn.s,ji.s,t),r=el(Wn.l,ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new qe;qe.NAMES=hu;var Ys=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new B,_i=new B,cl=new B,xi=new B,Is=new B,Ps=new B,nh=new B,hl=new B,ul=new B,dl=new B,fl=new Bt,pl=new Bt,ml=new Bt,Ur=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),_i.subVectors(n,t),cl.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(_i),l=Xn.dot(cl),c=_i.dot(_i),h=_i.dot(cl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(e,t),pl.fromBufferAttribute(e,n),ml.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(ml,r.z),a}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),_i.subVectors(e,t),Xn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Xn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ps.subVectors(r,n),hl.subVectors(e,n);let l=Is.dot(hl),c=Ps.dot(hl);if(l<=0&&c<=0)return t.copy(n);ul.subVectors(e,s);let h=Is.dot(ul),d=Ps.dot(ul);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Is,a);dl.subVectors(e,r);let p=Is.dot(dl),_=Ps.dot(dl);if(_>=0&&p<=_)return t.copy(r);let b=p*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ps,o);let f=h*_-p*d;if(f<=0&&d-h>=0&&p-_>=0)return nh.subVectors(r,s),o=(d-h)/(d-h+(p-_)),t.copy(s).addScaledVector(nh,o);let g=1/(f+b+u);return a=b*g,o=u*g,t.copy(n).addScaledVector(Is,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sr),Na.subVectors(this.max,Sr),Ls.subVectors(e.a,Sr),Ds.subVectors(e.b,Sr),Ns.subVectors(e.c,Sr),!gl(zd,Ls,Ds,Ns,Na)))return!1;Li.subVectors(Ds,Ls),Di.subVectors(Ns,Ds),Qi.subVectors(Ls,Ns);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Qi.y,Qi.x,0];return gl(t,Ls,Ds,Ns,Na)?(Ua.crossVectors(Li,Di),t=[Ua.x,Ua.y,Ua.z],gl(t,Ls,Ds,Ns,Na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new B,new B,new B,new B,new B,new B,new B,new B],qn=new B,Da=new li,Ls=new B,Ds=new B,Ns=new B,Li=new B,Di=new B,Qi=new B,Sr=new B,Na=new B,Ua=new B,es=new B,zd=[1,0,0,0,1,0,0,0,1];function gl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new B,Fa=new pe,Gd=0,Kn=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cd(e,this.array)}};var Fr=class extends Kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends Kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Kn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vd=new li,br=new B,_l=new B,Ui=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(_l)),this.expandByPoint(br.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hd=0,Fn=new Lt,xl=new cn,Us=new B,En=new li,Tr=new li,ni=new B,Oa=new B,ka=new B,nn=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Td(e)?Or:Fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Oa.addVectors(this.boundingBox.min,En.min),ka.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Oa),this.boundingBox.expandByPoint(ka)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Oa.addVectors(En.min,Tr.min),ka.addVectors(En.max,Tr.max),En.expandByPoint(Oa),En.expandByPoint(ka)):(En.expandByPoint(Tr.min),En.expandByPoint(Tr.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ni.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(e,c),ni.add(Us)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new B,l[U]=new B;let h=new B,d=new B,u=new B,p=new pe,_=new pe,b=new pe,f=new B,g=new B;function v(U,R,k){c[U]=c[R]=c[k]=1,h.fromBufferAttribute(n,U),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,k),p.fromBufferAttribute(r,U),_.fromBufferAttribute(r,R),b.fromBufferAttribute(r,k),d.sub(h),u.sub(h),_.sub(p),b.sub(p);let V=1/(_.x*b.y-b.x*_.y);isFinite(V)&&(f.copy(d).multiplyScalar(b.y).addScaledVector(u,-_.y).multiplyScalar(V),g.copy(u).multiplyScalar(_.x).addScaledVector(d,-b.x).multiplyScalar(V),o[U].add(f),o[R].add(f),o[k].add(f),l[U].add(g),l[R].add(g),l[k].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let U=0,R=A.length;U<R;++U){let k=A[U],V=k.start,O=k.count;for(let W=V,Y=Math.min(e.count,V+O);W<Y;W+=3)v(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let M=new B,E=new B,T=new B,m=new B;function S(U){T.fromBufferAttribute(s,U),m.copy(T);let R=o[U];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),E.crossVectors(m,R);let V=E.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,V)}for(let U=0,R=n.count;U<R;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,p=e.count;u<p;u+=3){let _=e.getX(u+0),b=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let b=0,f=l.length;b<f;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*h;for(let g=0;g<h;g++)u[_++]=c[p++]}return new Kn(u,h,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vl=new B,Wd=new B,Xd=new ct,Yn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vl.subVectors(n,t).cross(Wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xd.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qd=0,Fi=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=nr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Wl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new B,yl=new B,Ba=new B,za=new B,kr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yl.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),za.copy(this.origin).sub(yl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ba),o=za.dot(this.direction),l=-za.dot(Ba),c=za.lengthSq(),h=Math.abs(1-a*a),d,u,p,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let b=1/h;d*=b,u*=b,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yl).addScaledVector(Ba,u),p}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,_=t.x-a.x,b=t.y-a.y,f=t.z-a.z,g=n.x-a.x,v=n.y-a.y,A=n.z-a.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(h),m,S,U,R,k,V,O,W,Y,te,q,ae;if(M>=E&&M>=T?(U=l,V=d,Y=_,ae=g,l>=0?(m=c,S=h,R=u,k=p,O=b,W=f,te=v,q=A):(m=h,S=c,R=p,k=u,O=f,W=b,te=A,q=v)):E>=T?(U=c,V=u,Y=b,ae=v,c>=0?(m=h,S=l,R=p,k=d,O=f,W=_,te=A,q=g):(m=l,S=h,R=d,k=p,O=_,W=f,te=g,q=A)):(U=h,V=p,Y=f,ae=A,h>=0?(m=l,S=c,R=d,k=u,O=_,W=b,te=g,q=v):(m=c,S=l,R=u,k=d,O=b,W=_,te=v,q=g)),U===0)return null;let $=m/U,ie=S/U,ue=1/U,Pe=R-$*V,nt=k-ie*V,ne=O-$*Y,Ce=W-ie*Y,Oe=te-$*ae,Ze=q-ie*ae,Le=Oe*Ce-Ze*ne,Ye=Pe*Ze-nt*Oe,Nt=ne*nt-Ce*Pe;if(s){if(Le<0||Ye<0||Nt<0)return null}else if((Le<0||Ye<0||Nt<0)&&(Le>0||Ye>0||Nt>0))return null;let je=Le+Ye+Nt;if(je===0)return null;let it=ue*(Le*V+Ye*Y+Nt*ae);return(je>0?it<0:it>0)?null:this.at(it/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ih=new Lt,ts=new kr,Ga=new Ui,sh=new B,Va=new B,Ha=new B,Wa=new B,rh=new B,ah=new B,oh=new B,Xa=new pe,qa=new pe,Ya=new pe,Ml=new Bt,Ka=new Bt,lh=new B,Za=new B,_t=class extends cn{constructor(e=new nn,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ka.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ml.fromBufferAttribute(a[c],t),o?Ka.addScaledVector(Ml,d):Ka.addScaledVector(Ml.sub(n),d))}n.add(Ka)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(Ga.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ga,sh)===null||ts.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(ih.copy(r).invert(),ts.copy(e.ray).applyMatrix4(ih),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let f=u[_],g=a[f.materialIndex],v=Math.max(f.start,p.start),A=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,E=A;M<E;M+=3){let T=o.getX(M),m=o.getX(M+1),S=o.getX(M+2);s=$a(this,g,e,n,c,h,d,T,m,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let f=_,g=b;f<g;f+=3){let v=o.getX(f),A=o.getX(f+1),M=o.getX(f+2);s=$a(this,a,e,n,c,h,d,v,A,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let f=u[_],g=a[f.materialIndex],v=Math.max(f.start,p.start),A=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,E=A;M<E;M+=3){let T=M,m=M+1,S=M+2;s=$a(this,g,e,n,c,h,d,T,m,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let f=_,g=b;f<g;f+=3){let v=f,A=f+1,M=f+2;s=$a(this,a,e,n,c,h,d,v,A,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Yd(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Hi,o),l===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:i}}function $a(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Va),i.getVertexAttribute("position",l,Ha),i.getVertexAttribute("position",c,Wa);let h=Yd(i,e,t,n,Va,Ha,Wa,lh);if(h){let d=new B;Ur.getBarycoord(lh,Va,Ha,Wa,d),s&&(i.getVertexAttribute("uv",o,Xa),i.getVertexAttribute("uv",l,qa),i.getVertexAttribute("uv",c,Ya),h.uv=new pe().addScaledVector(Xa,d.x).addScaledVector(qa,d.y).addScaledVector(Ya,d.z)),r&&(i.getVertexAttribute("uv1",o,Xa),i.getVertexAttribute("uv1",l,qa),i.getVertexAttribute("uv1",c,Ya),h.uv1=new pe().addScaledVector(Xa,d.x).addScaledVector(qa,d.y).addScaledVector(Ya,d.z)),a&&(i.getVertexAttribute("normal",o,rh),i.getVertexAttribute("normal",l,ah),i.getVertexAttribute("normal",c,oh),h.normal=new B().addScaledVector(rh,d.x).addScaledVector(ah,d.y).addScaledVector(oh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Ur.getNormal(Va,Ha,Wa,u.normal),h.face=u,h.barycoord=d}return h}var Br=class extends gn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Wt,h=Wt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends Kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new Lt,ch=new Lt,Ja=[],hh=new li,Kd=new Lt,Ar=new _t,wr=new Ui,Oi=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),hh.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),wr.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),ch.multiplyMatrices(n,Fs),Ar.matrixWorld=ch,Ar.raycast(e,Ja);for(let a=0,o=Ja.length;a<o;a++){let l=Ja[a];l.instanceId=r,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,Zo,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new Ui,Zd=new pe(.5,.5),ja=new B,ki=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],_=r[8],b=r[9],f=r[10],g=r[11],v=r[12],A=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,g-_,E-v).normalize(),s[1].setComponents(c+a,p+h,g+_,E+v).normalize(),s[2].setComponents(c+o,p+d,g+b,E+A).normalize(),s[3].setComponents(c-o,p-d,g-b,E-A).normalize(),n)s[4].setComponents(l,u,f,M).normalize(),s[5].setComponents(c-l,p-u,g-f,E-M).normalize();else if(s[4].setComponents(c-l,p-u,g-f,E-M).normalize(),t===On)s[5].setComponents(c+l,p+u,g+f,E+M).normalize();else if(t===Vs)s[5].setComponents(l,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=Zd.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uh=new Lt,So=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(uh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ki),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gr=class extends gn{constructor(e=[],t=Ai,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vr=class extends gn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends gn{constructor(e,t,n=Zn,s,r,a,o=Wt,l=Wt,c,h=ai,d=1){if(h!==ai&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hr=class extends bi{constructor(e,t=Zn,n=Ai,s,r,a=Wt,o=Wt,l,c=ai){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wr=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(d,2));function _(b,f,g,v,A,M,E,T,m,S,U){let R=M/m,k=E/S,V=M/2,O=E/2,W=T/2,Y=m+1,te=S+1,q=0,ae=0,$=new B;for(let ie=0;ie<te;ie++){let ue=ie*k-O;for(let Pe=0;Pe<Y;Pe++){let nt=Pe*R-V;$[b]=nt*v,$[f]=ue*A,$[g]=W,c.push($.x,$.y,$.z),$[b]=0,$[f]=0,$[g]=T>0?1:-1,h.push($.x,$.y,$.z),d.push(Pe/m),d.push(1-ie/S),q+=1}}for(let ie=0;ie<S;ie++)for(let ue=0;ue<m;ue++){let Pe=u+ue+Y*ie,nt=u+ue+Y*(ie+1),ne=u+(ue+1)+Y*(ie+1),Ce=u+(ue+1)+Y*ie;l.push(Pe,nt,Ce),l.push(nt,ne,Ce),ae+=6}o.addGroup(p,ae,U),p+=ae,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ks=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],_=0,b=[],f=n/2,g=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(p,2));function v(){let M=new B,E=new B,T=0,m=(t-e)/n;for(let S=0;S<=r;S++){let U=[],R=S/r,k=R*(t-e)+e;for(let V=0;V<=s;V++){let O=V/s,W=O*l+o,Y=Math.sin(W),te=Math.cos(W);E.x=k*Y,E.y=-R*n+f,E.z=k*te,d.push(E.x,E.y,E.z),M.set(Y,m,te).normalize(),u.push(M.x,M.y,M.z),p.push(O,1-R),U.push(_++)}b.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let R=b[U][S],k=b[U+1][S],V=b[U+1][S+1],O=b[U][S+1];(e>0||U!==0)&&(h.push(R,k,O),T+=3),(t>0||U!==r-1)&&(h.push(k,V,O),T+=3)}c.addGroup(g,T,0),g+=T}function A(M){let E=_,T=new pe,m=new B,S=0,U=M===!0?e:t,R=M===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,f*R,0),u.push(0,R,0),p.push(.5,.5),_++;let k=_;for(let V=0;V<=s;V++){let W=V/s*l+o,Y=Math.cos(W),te=Math.sin(W);m.x=U*te,m.y=f*R,m.z=U*Y,d.push(m.x,m.y,m.z),u.push(0,R,0),T.x=Y*.5+.5,T.y=te*.5*R+.5,p.push(T.x,T.y),_++}for(let V=0;V<s;V++){let O=E+V,W=k+V;M===!0?h.push(W,W+1,O):h.push(W+1,W,O),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bo=class i extends nn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let A=new B,M=new B,E=new B;for(let T=0;T<t.length;T+=3)p(t[T+0],A),p(t[T+1],M),p(t[T+2],E),l(A,M,E,v)}function l(v,A,M,E){let T=E+1,m=[];for(let S=0;S<=T;S++){m[S]=[];let U=v.clone().lerp(M,S/T),R=A.clone().lerp(M,S/T),k=T-S;for(let V=0;V<=k;V++)V===0&&S===T?m[S][V]=U:m[S][V]=U.clone().lerp(R,V/k)}for(let S=0;S<T;S++)for(let U=0;U<2*(T-S)-1;U++){let R=Math.floor(U/2);U%2===0?(u(m[S][R+1]),u(m[S+1][R]),u(m[S][R])):(u(m[S][R+1]),u(m[S+1][R+1]),u(m[S+1][R]))}}function c(v){let A=new B;for(let M=0;M<r.length;M+=3)A.x=r[M+0],A.y=r[M+1],A.z=r[M+2],A.normalize().multiplyScalar(v),r[M+0]=A.x,r[M+1]=A.y,r[M+2]=A.z}function h(){let v=new B;for(let A=0;A<r.length;A+=3){v.x=r[A+0],v.y=r[A+1],v.z=r[A+2];let M=f(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(M,1-E)}_(),d()}function d(){for(let v=0;v<a.length;v+=6){let A=a[v+0],M=a[v+2],E=a[v+4],T=Math.max(A,M,E),m=Math.min(A,M,E);T>.9&&m<.1&&(A<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,A){let M=v*3;A.x=e[M+0],A.y=e[M+1],A.z=e[M+2]}function _(){let v=new B,A=new B,M=new B,E=new B,T=new pe,m=new pe,S=new pe;for(let U=0,R=0;U<r.length;U+=9,R+=6){v.set(r[U+0],r[U+1],r[U+2]),A.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),T.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),E.copy(v).add(A).add(M).divideScalar(3);let k=f(E);b(T,R+0,v,k),b(m,R+2,A,k),b(S,R+4,M,k)}}function b(v,A,M,E){E<0&&v.x===1&&(a[A]=v.x-1),M.x===0&&M.z===0&&(a[A]=E/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new Lt;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(yt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(yt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends In{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},To=class extends Zs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var dh=new B,fh=new B,Sl=new dc,bl=new dc,Tl=new dc,Ao=class extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fh.subVectors(s[0],s[1]).add(s[0]),c=fh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),p),b=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(h),p);b<1e-4&&(b=1),_<1e-4&&(_=b),f<1e-4&&(f=b),Sl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,b,f),bl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,b,f),Tl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,b,f)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),bl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Tl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Sl.calc(l),bl.calc(l),Tl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ph(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function $d(i,e){let t=1-i;return t*t*e}function Jd(i,e){return 2*(1-i)*i*e}function jd(i,e){return i*i*e}function Rr(i,e,t,n){return $d(i,e)+Jd(i,t)+jd(i,n)}function Qd(i,e){let t=1-i;return t*t*t*e}function ef(i,e){let t=1-i;return 3*t*t*i*e}function tf(i,e){return 3*(1-i)*i*i*e}function nf(i,e){return i*i*i*e}function Cr(i,e,t,n,s){return Qd(i,e)+ef(i,t)+tf(i,n)+nf(i,s)}var Xr=class extends In{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,s.x,r.x,a.x,o.x),Cr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends In{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,s.x,r.x,a.x,o.x),Cr(e,s.y,r.y,a.y,o.y),Cr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qr=class extends In{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends In{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends In{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(e,s.x,r.x,a.x),Rr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends In{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(e,s.x,r.x,a.x),Rr(e,s.y,r.y,a.y),Rr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ph(o,l.x,c.x,h.x,d.x),ph(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Ao,CubicBezierCurve:Xr,CubicBezierCurve3:wo,EllipseCurve:Zs,LineCurve:qr,LineCurve3:Eo,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Ro,SplineCurve:Kr}),Co=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Il[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},is=class extends Co{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Yr(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Xr(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Kr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Zs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ti=class extends is{constructor(e){super(e),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new is().fromJSON(s))}return this}};function sf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=uu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=cf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let p=i[u],_=i[u+1];p<o&&(o=p),_<l&&(l=_),p>h&&(h=p),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Zr(r,a,t,o,l,c,0),a}function uu(i,e,t,n,s){let r;if(s===yf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=mh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=mh(a/n|0,i[a],i[a+1],r);return r&&$s(r,r.next)&&(Jr(r),r=r.next),r}function ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($s(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&pf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?af(i,n,s,r):rf(i)){e.push(l.i,i.i,c.i),Jr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=of(ss(i),e),Zr(i,e,t,n,s,r,2)):a===2&&lf(i,e,t,n,s,r):Zr(ss(i),e,t,n,s,r,1);break}}}function rf(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=p&&Er(s,o,r,l,a,c,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function af(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),_=Math.min(h,d,u),b=Math.max(o,l,c),f=Math.max(h,d,u),g=Pl(p,_,e,t,n),v=Pl(b,f,e,t,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=g&&M&&M.z<=v;){if(A.x>=p&&A.x<=b&&A.y>=_&&A.y<=f&&A!==s&&A!==a&&Er(o,h,l,d,c,u,A.x,A.y)&&Ht(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=p&&M.x<=b&&M.y>=_&&M.y<=f&&M!==s&&M!==a&&Er(o,h,l,d,c,u,M.x,M.y)&&Ht(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=g;){if(A.x>=p&&A.x<=b&&A.y>=_&&A.y<=f&&A!==s&&A!==a&&Er(o,h,l,d,c,u,A.x,A.y)&&Ht(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=b&&M.y>=_&&M.y<=f&&M!==s&&M!==a&&Er(o,h,l,d,c,u,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function of(i,e){let t=i;do{let n=t.prev,s=t.next.next;!$s(n,s)&&fu(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),Jr(t),Jr(t.next),t=i=s),t=t.next}while(t!==i);return ss(t)}function lf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_f(a,o)){let l=pu(a,o);a=ss(a,a.next),l=ss(l,l.next),Zr(a,e,t,n,s,r,0),Zr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=uu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gf(c))}s.sort(hf);for(let r=0;r<s.length;r++)t=uf(s[r],t);return t}function hf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function uf(i,e){let t=df(i,e);if(!t)return e;let n=pu(t,i);return ss(n,n.next),ss(t,t.next)}function df(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if($s(i,t))return t;do{if($s(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&du(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&ff(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function ff(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function pf(i,e,t,n){let s=i;do s.z===0&&(s.z=Pl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mf(s)}function mf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Pl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function du(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Er(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&du(i,e,t,n,s,r,a,o)}function _f(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xf(i,e)&&($r(i,e)&&$r(e,i)&&vf(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||$s(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $s(i,e){return i.x===e.x&&i.y===e.y}function fu(i,e,t,n){let s=eo(Ht(i,e,t)),r=eo(Ht(i,e,n)),a=eo(Ht(t,n,i)),o=eo(Ht(t,n,e));return!!(s!==r&&a!==o||s===0&&Qa(i,t,e)||r===0&&Qa(i,n,e)||a===0&&Qa(t,i,n)||o===0&&Qa(t,e,n))}function Qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function eo(i){return i>0?1:i<0?-1:0}function xf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function vf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pu(i,e){let t=Ll(i.i,i.x,i.y),n=Ll(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mh(i,e,t,n){let s=Ll(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dl=class{static triangulate(e,t,n=2){return sf(e,t,n)}},Rn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];gh(e),_h(n,e);let a=e.length;t.forEach(gh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,_h(n,t[l]);let o=Dl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _h(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Js=class i extends nn{constructor(e=new Ti([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Mf,A,M=!1,E,T,m,S;if(g){A=g.getSpacedPoints(h),M=!0,u=!1;let oe=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,oe),T=new B,m=new B,S=new B}u||(f=0,p=0,_=0,b=0);let U=o.extractPoints(c),R=U.shape,k=U.holes;!Rn.isClockWise(R)&&(R=R.reverse());for(let oe=0,xe=k.length;oe<xe;oe++){let me=k[oe];Rn.isClockWise(me)&&(k[oe]=me.reverse())}function O(oe){let me=10000000000000001e-36,Be=oe[0];for(let Se=1;Se<=oe.length;Se++){let lt=Se%oe.length,ye=oe[lt],et=ye.x-Be.x,xt=ye.y-Be.y,Et=et*et+xt*xt,P=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(Be.x),Math.abs(Be.y)),Ut=me*P*P;if(Et<=Ut){oe.splice(lt,1),Se--;continue}Be=ye}}O(R),k.forEach(O);let W=k.length,Y=R;for(let oe=0;oe<W;oe++){let xe=k[oe];R=R.concat(xe)}function te(oe,xe,me){return xe||tt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(xe,me)}let q=R.length;function ae(oe,xe,me){let Be,Se,lt,ye=oe.x-xe.x,et=oe.y-xe.y,xt=me.x-oe.x,Et=me.y-oe.y,P=ye*ye+et*et,Ut=ye*Et-et*xt;if(Math.abs(Ut)>Number.EPSILON){let pt=Math.sqrt(P),Rt=Math.sqrt(xt*xt+Et*Et),ve=xe.x-et/pt,Ot=xe.y+ye/pt,Qe=me.x-Et/Rt,rt=me.y+xt/Rt,w=((Qe-ve)*Et-(rt-Ot)*xt)/(ye*Et-et*xt);Be=ve+ye*w-oe.x,Se=Ot+et*w-oe.y;let x=Be*Be+Se*Se;if(x<=2)return new pe(Be,Se);lt=Math.sqrt(x/2)}else{let pt=!1;ye>Number.EPSILON?xt>Number.EPSILON&&(pt=!0):ye<-Number.EPSILON?xt<-Number.EPSILON&&(pt=!0):Math.sign(et)===Math.sign(Et)&&(pt=!0),pt?(Be=-et,Se=ye,lt=Math.sqrt(P)):(Be=ye,Se=et,lt=Math.sqrt(P/2))}return new pe(Be/lt,Se/lt)}let $=[];for(let oe=0,xe=Y.length,me=xe-1,Be=oe+1;oe<xe;oe++,me++,Be++)me===xe&&(me=0),Be===xe&&(Be=0),$[oe]=ae(Y[oe],Y[me],Y[Be]);let ie=[],ue,Pe=$.concat();for(let oe=0,xe=W;oe<xe;oe++){let me=k[oe];ue=[];for(let Be=0,Se=me.length,lt=Se-1,ye=Be+1;Be<Se;Be++,lt++,ye++)lt===Se&&(lt=0),ye===Se&&(ye=0),ue[Be]=ae(me[Be],me[lt],me[ye]);ie.push(ue),Pe=Pe.concat(ue)}let nt;if(f===0)nt=Rn.triangulateShape(Y,k);else{let oe=[],xe=[];for(let me=0;me<f;me++){let Be=me/f,Se=p*Math.cos(Be*Math.PI/2),lt=_*Math.sin(Be*Math.PI/2)+b;for(let ye=0,et=Y.length;ye<et;ye++){let xt=te(Y[ye],$[ye],lt);Ye(xt.x,xt.y,-Se),Be===0&&oe.push(xt)}for(let ye=0,et=W;ye<et;ye++){let xt=k[ye];ue=ie[ye];let Et=[];for(let P=0,Ut=xt.length;P<Ut;P++){let pt=te(xt[P],ue[P],lt);Ye(pt.x,pt.y,-Se),Be===0&&Et.push(pt)}Be===0&&xe.push(Et)}}nt=Rn.triangulateShape(oe,xe)}let ne=nt.length,Ce=_+b;for(let oe=0;oe<q;oe++){let xe=u?te(R[oe],Pe[oe],Ce):R[oe];M?(m.copy(E.normals[0]).multiplyScalar(xe.x),T.copy(E.binormals[0]).multiplyScalar(xe.y),S.copy(A[0]).add(m).add(T),Ye(S.x,S.y,S.z)):Ye(xe.x,xe.y,0)}for(let oe=1;oe<=h;oe++)for(let xe=0;xe<q;xe++){let me=u?te(R[xe],Pe[xe],Ce):R[xe];M?(m.copy(E.normals[oe]).multiplyScalar(me.x),T.copy(E.binormals[oe]).multiplyScalar(me.y),S.copy(A[oe]).add(m).add(T),Ye(S.x,S.y,S.z)):Ye(me.x,me.y,d/h*oe)}for(let oe=f-1;oe>=0;oe--){let xe=oe/f,me=p*Math.cos(xe*Math.PI/2),Be=_*Math.sin(xe*Math.PI/2)+b;for(let Se=0,lt=Y.length;Se<lt;Se++){let ye=te(Y[Se],$[Se],Be);Ye(ye.x,ye.y,d+me)}for(let Se=0,lt=k.length;Se<lt;Se++){let ye=k[Se];ue=ie[Se];for(let et=0,xt=ye.length;et<xt;et++){let Et=te(ye[et],ue[et],Be);M?Ye(Et.x,Et.y+A[h-1].y,A[h-1].x+me):Ye(Et.x,Et.y,d+me)}}}Oe(),Ze();function Oe(){let oe=s.length/3;if(u){let xe=0,me=q*xe;for(let Be=0;Be<ne;Be++){let Se=nt[Be];Nt(Se[2]+me,Se[1]+me,Se[0]+me)}xe=h+f*2,me=q*xe;for(let Be=0;Be<ne;Be++){let Se=nt[Be];Nt(Se[0]+me,Se[1]+me,Se[2]+me)}}else{for(let xe=0;xe<ne;xe++){let me=nt[xe];Nt(me[2],me[1],me[0])}for(let xe=0;xe<ne;xe++){let me=nt[xe];Nt(me[0]+q*h,me[1]+q*h,me[2]+q*h)}}n.addGroup(oe,s.length/3-oe,0)}function Ze(){let oe=s.length/3,xe=0;Le(Y,xe),xe+=Y.length;for(let me=0,Be=k.length;me<Be;me++){let Se=k[me];Le(Se,xe),xe+=Se.length}n.addGroup(oe,s.length/3-oe,1)}function Le(oe,xe){let me=oe.length;for(;--me>=0;){let Be=me,Se=me-1;Se<0&&(Se=oe.length-1);for(let lt=0,ye=h+f*2;lt<ye;lt++){let et=q*lt,xt=q*(lt+1),Et=xe+Be+et,P=xe+Se+et,Ut=xe+Se+xt,pt=xe+Be+xt;je(Et,P,Ut,pt)}}}function Ye(oe,xe,me){l.push(oe),l.push(xe),l.push(me)}function Nt(oe,xe,me){it(oe),it(xe),it(me);let Be=s.length/3,Se=v.generateTopUV(n,s,Be-3,Be-2,Be-1);St(Se[0]),St(Se[1]),St(Se[2])}function je(oe,xe,me,Be){it(oe),it(xe),it(Be),it(xe),it(me),it(Be);let Se=s.length/3,lt=v.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);St(lt[0]),St(lt[1]),St(lt[3]),St(lt[1]),St(lt[2]),St(lt[3])}function it(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function St(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Il[s.type]().fromJSON(s)),new i(n,e.options)}},Mf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],_=e[s*3+2],b=e[r*3],f=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-d),new pe(u,1-_),new pe(b,1-g)]:[new pe(o,1-l),new pe(h,1-d),new pe(p,1-_),new pe(f,1-g)]}};function Sf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hi=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],_=[],b=[],f=[];for(let g=0;g<h;g++){let v=g*u-a;for(let A=0;A<c;A++){let M=A*d-r;_.push(M,-v,0),b.push(0,0,1),f.push(A/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let A=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),T=v+1+c*g;p.push(A,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(b,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},jr=class i extends nn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new B,_=new pe;for(let b=0;b<=s;b++){for(let f=0;f<=n;f++){let g=r+f/n*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,h.push(_.x,_.y)}d+=u}for(let b=0;b<s;b++){let f=b*(n+1);for(let g=0;g<n;g++){let v=g+f,A=v,M=v+n+1,E=v+n+2,T=v+1;o.push(A,M,T),o.push(M,E,T)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},js=class i extends nn{constructor(e=new Ti([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(r,3)),this.setAttribute("uv",new wt(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),p=u.shape,_=u.holes;Rn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=_.length;f<g;f++){let v=_[f];Rn.isClockWise(v)===!0&&(_[f]=v.reverse())}let b=Rn.triangulateShape(p,_);for(let f=0,g=_.length;f<g;f++){let v=_[f];p=p.concat(v)}for(let f=0,g=p.length;f<g;f++){let v=p[f];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let f=0,g=b.length;f<g;f++){let v=b[f],A=v[0]+d,M=v[1]+d,E=v[2]+d;n.push(A,M,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return bf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function bf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qr=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,p=[],_=[],b=[],f=[];for(let g=0;g<=n;g++){let v=[],A=g/n,M=a+A*o,E=e*Math.cos(M),T=Math.sqrt(e*e-E*E),m=0;g===0&&a===0?m=.5/t:g===n&&l===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let U=S/t,R=s+U*r;d.x=-T*Math.cos(R),d.y=E,d.z=T*Math.sin(R),_.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),f.push(U+m,1-A),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let A=h[g][v+1],M=h[g][v],E=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&p.push(A,M,T),(g!==n-1||l<Math.PI)&&p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(b,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ea=class i extends bo{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xh(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function xh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var mu={clone:us,merge:hn},Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Io=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=C0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Po=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function to(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rl:r=e,o=2*t-n;break;case Cl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rl:a=e,l=2*n-t;break;case Cl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),b=_*_,f=b*_,g=-u*f+2*u*b-u*_,v=(1+u)*f+(-1.5-2*u)*b+(-.5+u)*_+1,A=(-1-p)*f+(1.5+p)*b+.5*_,M=p*f-p*b;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+A*a[l+E]+M*a[d+E];return r}},No=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Uo=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fo=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-t)/(s-t),b=1-_;for(let f=0;f!==o;++f)r[f]=a[c+f]*b+a[l+f]*_;return r}let u=o*2,p=e-1;for(let _=0;_!==o;++_){let b=a[c+_],f=a[l+_],g=p*u+_*2,v=d[g],A=d[g+1],M=e*u+_*2,E=h[M],T=h[M+1],m=Rf(n,t,v,E,s);r[_]=gu(m,b,A,T,f)}return r}};function gu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ef(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=gu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ef(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),to(e.settings)&&(n.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case wl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;to(this.settings)&&(vh(this.settings.inTangents,e),vh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;to(this.settings)&&(yh(this.settings.inTangents,e),yh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let _=0;_!==n;++_){let b=t[d+_];if(b!==t[u+_]||b!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,to(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=_o;var Gi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ir;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="color";var ko=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};ko.prototype.ValueTypeName="number";var Bo=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ta=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ir;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};zo.prototype.ValueTypeName="vector";var Go=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new Go,Vo=class{constructor(e){this.manager=e!==void 0?e:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},na=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Al=new Lt,Mh=new B,Sh=new B,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mh),Sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Al,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},no=new B,io=new kn,ii=new B,sa=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,io,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(no,io,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new B,bh=new pe,Th=new pe,ln=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Q0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(Q0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,bh,Th),t.subVectors(Th,bh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Q0*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Nl=class extends ia{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},ra=class extends Qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},aa=class extends sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends ia{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ks=-90,Bs=1,er=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(ks,Bs,e,t);s.layers=this.layers,this.add(s);let r=new ln(ks,Bs,e,t);r.layers=this.layers,this.add(r);let a=new ln(ks,Bs,e,t);a.layers=this.layers,this.add(a);let o=new ln(ks,Bs,e,t);o.layers=this.layers,this.add(o);let l=new ln(ks,Bs,e,t);l.layers=this.layers,this.add(l);let c=new ln(ks,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ho=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pc="\\[\\]\\.:\\/",Cf=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",If="[^"+pc.replace("\\.","")+"]",Pf=/((?:WC+[\/:])*)/.source.replace("WC",mc),Lf=/(WCOD+)?/.source.replace("WCOD",If),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Uf=new RegExp("^"+Pf+Lf+Df+Nf+"$"),Ff=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],Fl=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(e){let t=Uf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ff.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(n)||so.includes(t.objectIndex)||so.includes(s)||so.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Fl;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s2=new Float32Array(1);var Ah=new Lt,oa=class{constructor(e,t,n=0,s=1/0){this.ray=new kr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ah),this}intersectObject(e,t=!0,n=[]){return Ol(e,this,n,t),n.sort(wh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ol(e[s],this,n,t);return n.sort(wh),n}};function wh(i,e){return i.distance-e.distance}function Ol(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ol(r[a],e,t,!0)}}var Mc=class Mc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Mc.prototype.isMatrix2=!0;var kl=Mc;function gc(i,e,t,n){let s=Of(n);switch(t){case sc:return i*e;case Zo:return i*e/s.components*s.byteLength;case $o:return i*e/s.components*s.byteLength;case Xi:return i*e*2/s.components*s.byteLength;case Jo:return i*e*2/s.components*s.byteLength;case rc:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case jo:return i*e*4/s.components*s.byteLength;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case e0:case n0:return Math.max(i,16)*Math.max(e,8)/4;case Qo:case t0:return Math.max(i,8)*Math.max(e,8)/2;case i0:case s0:case a0:case o0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case r0:case ma:case l0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case c0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case h0:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case u0:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case d0:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case f0:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case p0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case m0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case g0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case x0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case v0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case y0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case M0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case S0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case b0:case T0:case A0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case w0:case E0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ga:case R0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Of(i){switch(i){case Tn:case ec:return{byteLength:1,components:1};case ir:case tc:case $n:return{byteLength:2,components:1};case Yo:case Ko:return{byteLength:2,components:4};case Zn:case qo:case Nn:return{byteLength:4,components:1};case nc:case ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bf(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let _=1;_<u.length;_++){let b=u[p],f=u[_];f.start<=b.start+b.count+1?b.count=Math.max(b.count,f.start+f.count-b.start):(++p,u[p]=f)}u.length=p+1;for(let _=0,b=u.length;_<b;_++){let f=u[_];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,e1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,c1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,h1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,S1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,E1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,P1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,O1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,k1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,B1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Z1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Np=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,em=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,am=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,om=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_m=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,vt={alphahash_fragment:zf,alphahash_pars_fragment:Gf,alphamap_fragment:Vf,alphamap_pars_fragment:Hf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:Kf,batching_vertex:Zf,begin_vertex:$f,beginnormal_vertex:Jf,bsdfs:jf,iridescence_fragment:Qf,bumpmap_pars_fragment:e1,clipping_planes_fragment:t1,clipping_planes_pars_fragment:n1,clipping_planes_pars_vertex:i1,clipping_planes_vertex:s1,color_fragment:r1,color_pars_fragment:a1,color_pars_vertex:o1,color_vertex:l1,common:c1,defaultnormal_vertex:h1,displacementmap_pars_vertex:u1,displacementmap_vertex:d1,emissivemap_fragment:f1,emissivemap_pars_fragment:p1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:_1,envmap_common_pars_fragment:x1,envmap_pars_fragment:v1,envmap_pars_vertex:y1,envmap_physical_pars_fragment:P1,envmap_vertex:M1,fog_vertex:S1,fog_pars_vertex:b1,fog_fragment:T1,fog_pars_fragment:A1,gradientmap_pars_fragment:w1,lightmap_pars_fragment:E1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:C1,lights_pars_begin:I1,lights_toon_fragment:L1,lights_toon_pars_fragment:D1,lights_phong_fragment:N1,lights_phong_pars_fragment:U1,lights_physical_fragment:F1,lights_physical_pars_fragment:O1,lights_fragment_begin:k1,lights_fragment_maps:B1,lights_fragment_end:z1,lightprobes_pars_fragment:G1,logdepthbuf_fragment:V1,logdepthbuf_pars_fragment:H1,logdepthbuf_pars_vertex:W1,logdepthbuf_vertex:X1,map_fragment:q1,map_pars_fragment:Y1,map_particle_fragment:K1,map_particle_pars_fragment:Z1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:J1,morphinstance_vertex:j1,morphcolor_vertex:Q1,morphnormal_vertex:ep,morphtarget_pars_vertex:tp,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:op,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:up,iridescence_pars_fragment:dp,opaque_fragment:fp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:_p,dithering_pars_fragment:xp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:Sp,shadowmap_vertex:bp,shadowmask_pars_fragment:Tp,skinbase_vertex:Ap,skinning_pars_vertex:wp,skinning_vertex:Ep,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Ip,tonemapping_fragment:Pp,tonemapping_pars_fragment:Lp,transmission_fragment:Dp,transmission_pars_fragment:Np,uv_pars_fragment:Up,uv_pars_vertex:Fp,uv_vertex:Op,worldpos_vertex:kp,background_vert:Bp,background_frag:zp,backgroundCube_vert:Gp,backgroundCube_frag:Vp,cube_vert:Hp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distance_vert:Yp,distance_frag:Kp,equirect_vert:Zp,equirect_frag:$p,linedashed_vert:Jp,linedashed_frag:jp,meshbasic_vert:Qp,meshbasic_frag:em,meshlambert_vert:tm,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:hm,meshtoon_vert:um,meshtoon_frag:dm,points_vert:fm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:_m,sprite_frag:xm},va=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Bi(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:os});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===cs&&(t.minFilter=mn),new er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},D0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new er(1,10,null),this._boxMesh=new _t(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ai||e.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function N0(i,e,t){return new va(i,{minFilter:cs,generateMipmaps:e,type:$n,colorSpace:Pr,depthBuffer:t})}function or(i,e,t){return new Bn({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:sn,blending:os,depthTest:!1,depthWrite:!1})}function xu(i){return or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vu(i){return or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vm=256,yu=256,ym=512,Tc=class{constructor(e){this._cubeMapGenerator=new D0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(I0(6/r),16),vm),o=Math.min(2*a,yu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=N0(a,!1,!1),n.texture.minFilter=mn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Mm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ai||e.mapping===Wi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(I0(s),yu),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=N0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Mm(){return or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ne={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},pi={basic:{uniforms:hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:hn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:hn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:hn([Ne.points,Ne.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:hn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:hn([Ne.common,Ne.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:hn([Ne.sprite,Ne.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:hn([Ne.common,Ne.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:hn([Ne.lights,Ne.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};pi.physical={uniforms:hn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var P0={r:0,b:0,g:0},Sm=new Lt,zu=new ct;zu.set(-1,0,0,0,1,0,0,0,1);function bm(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,_=null;function b(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let m=T.mapping;(m===Ai||m===Wi||m===ca||m===ha)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=f(E):T=e.get(T)}return T}function f(E){let T=E.background,m=p.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(E,m));let S=E.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==S){let U=T.image;if(!(U&&(T.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;_===null&&(_=new Tc(i)),m.renderTarget=_.fromTexture(T,S,m.renderTarget),m.texture!==T&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),T.addEventListener("dispose",m.onTextureDispose),m.texture=T),m.version=T.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function g(E){let T=!1,m=b(E);m===null?A(a,o):m&&m.isColor&&(A(m,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,T){let m=b(T);m&&m.isCubeTexture?(c===void 0&&(c=new _t(new Bi(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:us(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zu),c.material.toneMapped=Tt.getTransfer(m.colorSpace)!==It,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new _t(new hi(2,2),new Bn({name:"BackgroundMaterial",uniforms:us(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(m.colorSpace)!==It,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,T){E.getRGB(P0,fc(i)),t.buffers.color.setClear(P0.r,P0.g,P0.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:g,addToRenderList:v,dispose:M}}function Tm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(k,V,O,W,Y){let te=!1,q=d(k,W,O,V);r!==q&&(r=q,c(r.object)),te=p(k,W,O,Y),te&&_(k,W,O,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,M(k,V,O,W),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function d(k,V,O,W){let Y=W.wireframe===!0,te=n[V.id];te===void 0&&(te={},n[V.id]=te);let q=k.isInstancedMesh===!0?k.id:0,ae=te[q];ae===void 0&&(ae={},te[q]=ae);let $=ae[O.id];$===void 0&&($={},ae[O.id]=$);let ie=$[Y];return ie===void 0&&(ie=u(l()),$[Y]=ie),ie}function u(k){let V=[],O=[],W=[];for(let Y=0;Y<t;Y++)V[Y]=0,O[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:W,object:k,attributes:{},index:null}}function p(k,V,O,W){let Y=r.attributes,te=V.attributes,q=0,ae=O.getAttributes();for(let $ in ae)if(ae[$].location>=0){let ue=Y[$],Pe=te[$];if(Pe===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(Pe=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(Pe=k.instanceColor)),ue===void 0||ue.attribute!==Pe||Pe&&ue.data!==Pe.data)return!0;q++}return r.attributesNum!==q||r.index!==W}function _(k,V,O,W){let Y={},te=V.attributes,q=0,ae=O.getAttributes();for(let $ in ae)if(ae[$].location>=0){let ue=te[$];ue===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(ue=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(ue=k.instanceColor));let Pe={};Pe.attribute=ue,ue&&ue.data&&(Pe.data=ue.data),Y[$]=Pe,q++}r.attributes=Y,r.attributesNum=q,r.index=W}function b(){let k=r.newAttributes;for(let V=0,O=k.length;V<O;V++)k[V]=0}function f(k){g(k,0)}function g(k,V){let O=r.newAttributes,W=r.enabledAttributes,Y=r.attributeDivisors;O[k]=1,W[k]===0&&(i.enableVertexAttribArray(k),W[k]=1),Y[k]!==V&&(i.vertexAttribDivisor(k,V),Y[k]=V)}function v(){let k=r.newAttributes,V=r.enabledAttributes;for(let O=0,W=V.length;O<W;O++)V[O]!==k[O]&&(i.disableVertexAttribArray(O),V[O]=0)}function A(k,V,O,W,Y,te,q){q===!0?i.vertexAttribIPointer(k,V,O,Y,te):i.vertexAttribPointer(k,V,O,W,Y,te)}function M(k,V,O,W){b();let Y=W.attributes,te=O.getAttributes(),q=V.defaultAttributeValues;for(let ae in te){let $=te[ae];if($.location>=0){let ie=Y[ae];if(ie===void 0&&(ae==="instanceMatrix"&&k.instanceMatrix&&(ie=k.instanceMatrix),ae==="instanceColor"&&k.instanceColor&&(ie=k.instanceColor)),ie!==void 0){let ue=ie.normalized,Pe=ie.itemSize,nt=e.get(ie);if(nt===void 0)continue;let ne=nt.buffer,Ce=nt.type,Oe=nt.bytesPerElement,Ze=Ce===i.INT||Ce===i.UNSIGNED_INT||ie.gpuType===qo;if(ie.isInterleavedBufferAttribute){let Le=ie.data,Ye=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,Nt=ie.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let je=0;je<$.locationSize;je++)g($.location+je,Le.meshPerAttribute);k.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let je=0;je<$.locationSize;je++)f($.location+je);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let je=0;je<$.locationSize;je++)A($.location+je,Pe/$.locationSize,Ce,ue,Ye*Oe,(Nt+Pe/$.locationSize*je)*Oe,Ze)}else{if(ie.isInstancedBufferAttribute){for(let Le=0;Le<$.locationSize;Le++)g($.location+Le,ie.meshPerAttribute);k.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Le=0;Le<$.locationSize;Le++)f($.location+Le);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Le=0;Le<$.locationSize;Le++)A($.location+Le,Pe/$.locationSize,Ce,ue,Pe*Oe,Pe/$.locationSize*Le*Oe,Ze)}}else if(q!==void 0){let ue=q[ae];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv($.location,ue);break;case 3:i.vertexAttrib3fv($.location,ue);break;case 4:i.vertexAttrib4fv($.location,ue);break;default:i.vertexAttrib1fv($.location,ue)}}}}v()}function E(){U();for(let k in n){let V=n[k];for(let O in V){let W=V[O];for(let Y in W){let te=W[Y];for(let q in te)h(te[q].object),delete te[q];delete W[Y]}}delete n[k]}}function T(k){if(n[k.id]===void 0)return;let V=n[k.id];for(let O in V){let W=V[O];for(let Y in W){let te=W[Y];for(let q in te)h(te[q].object),delete te[q];delete W[Y]}}delete n[k.id]}function m(k){for(let V in n){let O=n[V];for(let W in O){let Y=O[W];if(Y[k.id]===void 0)continue;let te=Y[k.id];for(let q in te)h(te[q].object),delete te[q];delete Y[k.id]}}}function S(k){for(let V in n){let O=n[V],W=k.isInstancedMesh===!0?k.id:0,Y=O[W];if(Y!==void 0){for(let te in Y){let q=Y[te];for(let ae in q)h(q[ae].object),delete q[ae];delete Y[te]}delete O[W],Object.keys(O).length===0&&delete n[V]}}}function U(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:f,disableUnusedAttributes:v}}function Am(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Jn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Tn&&m!==Nn&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:E,samples:T}}function Em(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let _=d.clippingPlanes,b=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{let v=r?0:n,A=v*4,M=g.clippingState||null;l.value=M,M=h(_,u,A,p);for(let E=0;E!==A;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,_){let b=d!==null?d.length:0,f=null;if(b!==0){if(f=l.value,_!==!0||f===null){let g=p+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<g)&&(f=new Float32Array(g));for(let A=0,M=p;A!==b;++A,M+=4)a.copy(d[A]).applyMatrix4(v,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,f}}var Mu=256,Rm=3,Cm=20,Gu=256,Vu=16,Im=3,Pm=new B,Lm=new qe,ar=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new D0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Lm));let f=new er(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mu,I0(e))}_fromTexture(e,t){e.mapping===Ai||e.mapping===Wi?this._setSize(e.image.length===0?Mu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=N0(e,!1,!1),n=Math.log2(e)-Rm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=N0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dm(),this._integrationMaterial=Nm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Vu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Im)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Um());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Dm(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nm(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Um(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ca||p===ha)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new va(_.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===ca||p===ha,b=p===Ai||p===Wi;if(_||b){let f=t.get(u),g=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ar(i)),f=_?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let v=u.image;return _&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new ar(i)),f=_?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===ca?u.mapping=Ai:p===ha&&(u.mapping=Wi),u}function l(u){let p=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Om(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let f in _.attributes)e.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(e.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(_){let b=_.attributes;for(let f in b)e.update(b[f],i.ARRAY_BUFFER)}function d(_){let b=_.index,f=_.attributes.position,g=0;if(f===void 0)return;let v=b!==null?b.count:f.count-1,A=f.count>=65535?Or:Fr,M=new A(Math.ceil(v/3)*6,1),E=M.array;if(b!==null){let m=b.array;g=b.version;for(let S=0,U=0;S<v;S+=3){let R=m[S+0],k=m[S+1],V=m[S+2];E[U++]=R,E[U++]=k,E[U++]=k,E[U++]=V,E[U++]=V,E[U++]=R}}else{g=f.version;for(let m=0,S=0;m<v;m+=3){let U=m+0,R=m+1,k=m+2;E[S++]=U,E[S++]=R,E[S++]=R,E[S++]=k,E[S++]=k,E[S++]=U}}M.version=g;let T=r.get(_);T&&e.remove(T),r.set(_,M)}function u(_){let b=r.get(_);if(b){let f=_.index;f!==null&&b.version<f.version&&d(_)}else d(_);return r.get(_)}function p(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Bm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let b=0;for(let f=0;f<p;f++)b+=u[f];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,e,t){let n=new WeakMap,s=new Bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let U=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;p===!0&&(A=1),_===!0&&(A=2),b===!0&&(A=3);let M=o.attributes.position.count*A,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*E*4*d),m=new Nr(T,M,E,d);m.type=Nn,m.needsUpdate=!0;let S=A*4;for(let R=0;R<d;R++){let k=f[R],V=g[R],O=v[R],W=M*E*4*R;for(let Y=0;Y<k.count;Y++){let te=Y*S;p===!0&&(s.fromBufferAttribute(k,Y),T[W+te+0]=s.x,T[W+te+1]=s.y,T[W+te+2]=s.z,T[W+te+3]=0),_===!0&&(s.fromBufferAttribute(V,Y),T[W+te+4]=s.x,T[W+te+5]=s.y,T[W+te+6]=s.z,T[W+te+7]=0),b===!0&&(s.fromBufferAttribute(O,Y),T[W+te+8]=s.x,T[W+te+9]=s.y,T[W+te+10]=s.z,T[W+te+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new pe(M,E)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Vm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Hm={[ql]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[Zl]:"ACES_FILMIC_TONE_MAPPING",[Jl]:"AGX_TONE_MAPPING",[la]:"NEUTRAL_TONE_MAPPING",[$l]:"CUSTOM_TONE_MAPPING"};function Wm(i,e,t,n,s,r){let a=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new _t(h,d),p=new aa(-1,1,1,-1,0,1),_=null,b=null,f=!1,g,v=null,A=[],M=!1,E=performance.now();this.setSize=function(T,m){a.setSize(T,m),o!==null&&o.setSize(T,m),l!==null&&l.setSize(T,m);for(let S=0;S<A.length;S++){let U=A[S];U.setSize&&U.setSize(T,m)}},this.setEffects=function(T){A=T,M=A.length>0&&A[0].isRenderPass===!0;let m=a.width,S=a.height;A.length>0&&o===null&&(o=new Cn(m,S,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(m,S,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&A.some(R=>R.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new bi(m,S),r===!0&&(c.format=di,c.type=hs)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let R=0;R<A.length;R++){let k=A[R];k.setSize&&k.setSize(m,S),U&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(T,m){if(f||T.toneMapping===ui&&A.length===0)return!1;if(v=m,m!==null){let S=m.width,U=m.height;(a.width!==S||a.height!==U)&&this.setSize(S,U)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=ui,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=g,f=!0;let m=performance.now(),S=(m-E)/1e3;E=m;let U=a,R=o;for(let k=0;k<A.length;k++){let V=A[k];V.enabled!==!1&&(V.render(T,R,U,S),V.needsSwap!==!1&&(U=R,R=R===o?l:o))}if(_!==T.outputColorSpace||b!==T.toneMapping){_=T.outputColorSpace,b=T.toneMapping,d.defines={},Tt.getTransfer(_)===It&&(d.defines.SRGB_TRANSFER="");let k=Hm[b];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,T.setRenderTarget(v),T.render(u,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Hu=new gn,Wu=new bi(1,1),Xu=new Hr(1),qu=new Nr,Yu=new Mo,Ku=new Gr,Su=[],bu=[],Tu=new Float32Array(16),Au=new Float32Array(9),wu=new Float32Array(4);function lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function F0(i,e){let t=bu[e];t===void 0&&(t=new Int32Array(e),bu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Jt(t,n)}}function $m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),Jt(t,n)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),Jt(t,n)}}function jm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function e3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function t3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function n3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function s3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function r3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function O0(i){return i.version===0&&(i.compareFunction=lc,i.needsUpdate=!0),i}function a3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=O0(Wu):r=Hu,t.setTexture2D(e||r,s)}function o3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yu,s)}function l3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=O0(Xu):r=Ku,t.setTextureCube(e||r,s)}function c3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qu,s)}function h3(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Km;case 35674:return Zm;case 35675:return $m;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return e3;case 35669:case 35673:return t3;case 5125:return n3;case 36294:return i3;case 36295:return s3;case 36296:return r3;case 35678:case 36198:case 36298:case 36306:case 35682:return a3;case 35679:case 36299:case 36307:return o3;case 35680:case 36300:case 36308:case 36293:return l3;case 36289:case 36303:case 36311:case 36292:return c3}}function u3(i,e){i.uniform1fv(this.addr,e)}function d3(i,e){let t=lr(e,this.size,2);i.uniform2fv(this.addr,t)}function f3(i,e){let t=lr(e,this.size,3);i.uniform3fv(this.addr,t)}function p3(i,e){let t=lr(e,this.size,4);i.uniform4fv(this.addr,t)}function m3(i,e){let t=lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g3(i,e){let t=lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _3(i,e){let t=lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x3(i,e){i.uniform1iv(this.addr,e)}function v3(i,e){i.uniform2iv(this.addr,e)}function y3(i,e){i.uniform3iv(this.addr,e)}function M3(i,e){i.uniform4iv(this.addr,e)}function S3(i,e){i.uniform1uiv(this.addr,e)}function b3(i,e){i.uniform2uiv(this.addr,e)}function T3(i,e){i.uniform3uiv(this.addr,e)}function A3(i,e){i.uniform4uiv(this.addr,e)}function w3(i,e,t){let n=this.cache,s=e.length,r=F0(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=O0(Wu):a=Hu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function E3(i,e,t){let n=this.cache,s=e.length,r=F0(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yu,r[a])}function R3(i,e,t){let n=this.cache,s=e.length,r=F0(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=O0(Xu):a=Ku;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function C3(i,e,t){let n=this.cache,s=e.length,r=F0(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qu,r[a])}function I3(i){switch(i){case 5126:return u3;case 35664:return d3;case 35665:return f3;case 35666:return p3;case 35674:return m3;case 35675:return g3;case 35676:return _3;case 5124:case 35670:return x3;case 35667:case 35671:return v3;case 35668:case 35672:return y3;case 35669:case 35673:return M3;case 5125:return S3;case 36294:return b3;case 36295:return T3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return w3;case 35679:case 36299:case 36307:return E3;case 35680:case 36300:case 36308:case 36293:return R3;case 36289:case 36303:case 36311:case 36292:return C3}}var Ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h3(t.type)}},wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I3(t.type)}},Ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Eu(i,e){i.seq.push(e),i.map[e.id]=e}function P3(i,e,t){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),a=Sc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Eu(t,c===void 0?new Ac(o,i,e):new wc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ec(o),Eu(t,d)),t=d}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);P3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L3=37297,D3=0;function N3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Cu=new ct;function U3(i){Tt._getMatrix(Cu,Tt.workingColorSpace,i);let e=`mat3( ${Cu.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Iu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N3(i.getShaderSource(e),o)}else return r}function F3(i,e){let t=U3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O3={[ql]:"Linear",[Yl]:"Reinhard",[Kl]:"Cineon",[Zl]:"ACESFilmic",[Jl]:"AgX",[la]:"Neutral",[$l]:"Custom"};function k3(i,e){let t=O3[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var L0=new B;function B3(){Tt.getLuminanceCoefficients(L0);let i=L0.x.toFixed(4),e=L0.y.toFixed(4),t=L0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function G3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xa(i){return i!==""}function Pu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(H3,W3)}function W3(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rc(t)}var X3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(X3,q3)}function q3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Y3={[as]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function K3(i){return Y3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z3={[Wi]:"ENVMAP_MODE_REFRACTION"};function $3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J3={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[Kh]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function j3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J3[i.combine]||"ENVMAP_BLENDING_NONE"}function Q3(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=K3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$3(t),d=j3(t),u=z3(t),p=G3(r),_=s.createProgram(),b,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),b.length>0&&(b+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),f.length>0&&(f+=`
`)):(b=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),f=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?vt.tonemapping_pars_fragment:"",t.toneMapping!==ui?k3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,F3("linearToOutputTexel",t.outputColorSpace),B3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=Rc(a),a=Pu(a,t),a=Lu(a,t),o=Rc(o),o=Pu(o,t),o=Lu(o,t),a=Du(a),o=Du(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,f=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=g+b+a,A=g+f+o,M=Ru(s,s.VERTEX_SHADER,v),E=Ru(s,s.FRAGMENT_SHADER,A);s.attachShader(_,M),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(E)||"",W=k.trim(),Y=V.trim(),te=O.trim(),q=!0,ae=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,E);else{let $=Iu(s,M,"vertex"),ie=Iu(s,E,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+$+`
`+ie)}else W!==""?at("WebGLProgram: Program Info Log:",W):(Y===""||te==="")&&(ae=!1);ae&&(R.diagnostics={runnable:q,programLog:W,vertexShader:{log:Y,prefix:b},fragmentShader:{log:te,prefix:f}})}s.deleteShader(M),s.deleteShader(E),m=new rr(s,_),S=V3(s,_)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,L3)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D3++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=E,this}var eg=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ic(e),t.set(e,n)),n}},Ic=class{constructor(e){this.id=eg++,this.code=e,this.usedTimes=0}};function tg(i){return i===Xi||i===ma||i===ga}function ng(i,e,t,n,s,r){let a=new Xs,o=new Cc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,S,U,R,k,V){let O=R.fog,W=k.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,te=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,q=e.get(m.envMap||Y,te),ae=u[m.type],$=n.precision;m.precision!==null&&($=n.getMaxPrecision(m.precision),$!==m.precision&&at("WebGLProgram.getParameters:",m.precision,"not supported, using",$,"instead."));let ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ue=ie!==void 0?ie.length:0,Pe=0;W.morphAttributes.position!==void 0&&(Pe=1),W.morphAttributes.normal!==void 0&&(Pe=2),W.morphAttributes.color!==void 0&&(Pe=3);let nt,ne,Ce,Oe;if(ae){let Re=pi[ae];nt=Re.vertexShader,ne=Re.fragmentShader}else{nt=m.vertexShader,ne=m.fragmentShader;let Re=o.getVertexShaderStage(m),mt=o.getFragmentShaderStage(m);o.update(m,Re,mt),Ce=Re.id,Oe=mt.id}let Ze=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Ye=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,je=!!m.map,it=!!m.matcap,St=!!q,oe=St&&q.isPMREMTexture===!0,xe=!!m.aoMap,me=!!m.lightMap,Be=!!m.bumpMap&&m.wireframe===!1,Se=!!m.normalMap,lt=!!m.displacementMap,ye=!!m.emissiveMap,et=!!m.metalnessMap,xt=!!m.roughnessMap,Et=m.anisotropy>0,P=m.clearcoat>0,Ut=m.diffuseRoughness>0,pt=m.dispersion>0,Rt=m.retroreflectivity>0,ve=m.iridescence>0,Ot=m.sheen>0,Qe=m.transmission>0,rt=Et&&!!m.anisotropyMap,w=P&&!!m.clearcoatMap,x=P&&!!m.clearcoatNormalMap,H=P&&!!m.clearcoatRoughnessMap,he=Ut&&!!m.diffuseRoughnessMap,se=ve&&!!m.iridescenceMap,_e=ve&&!!m.iridescenceThicknessMap,Te=Ot&&!!m.sheenColorMap,ee=Ot&&!!m.sheenRoughnessMap,Q=!!m.specularMap,ge=!!m.specularColorMap,Fe=!!m.specularIntensityMap,L=Qe&&!!m.transmissionMap,J=Qe&&!!m.thicknessMap,le=!!m.gradientMap,de=!!m.alphaMap,we=m.alphaTest>0,Ee=!!m.alphaHash,Je=!!m.extensions,ce=ui;m.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(ce=i.toneMapping);let ut=oe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ve={shaderID:ae,shaderType:m.type,shaderName:m.name,vertexShader:nt,fragmentShader:ne,defines:m.defines,customVertexShaderID:Ce,customFragmentShaderID:Oe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:$,batching:Nt,batchingColor:Nt&&k._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&k.instanceColor!==null,instancingMorph:Ye&&k.morphTexture!==null,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:je,matcap:it,envMap:St,envMapMode:St&&q.mapping,envMapPMREM:oe,envMapMaxLod:oe?ut.length-1:null,envMapSize:oe?ut[0].width:null,aoMap:xe,lightMap:me,bumpMap:Be,normalMap:Se,displacementMap:lt,emissiveMap:ye,normalMapObjectSpace:Se&&m.normalMapType===jh,normalMapTangentSpace:Se&&m.normalMapType===C0,packedNormalMap:Se&&m.normalMapType===C0&&tg(m.normalMap.format),metalnessMap:et,roughnessMap:xt,anisotropy:Et,anisotropyMap:rt,clearcoat:P,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:H,diffuseRoughness:Ut,diffuseRoughnessMap:he,dispersion:pt,retroreflection:Rt,iridescence:ve,iridescenceMap:se,iridescenceThicknessMap:_e,sheen:Ot,sheenColorMap:Te,sheenRoughnessMap:ee,specularMap:Q,specularColorMap:ge,specularIntensityMap:Fe,transmission:Qe,transmissionMap:L,thicknessMap:J,gradientMap:le,opaque:m.transparent===!1&&m.blending===nr&&m.alphaToCoverage===!1,alphaMap:de,alphaTest:we,alphaHash:Ee,combine:m.combine,mapUv:je&&p(m.map.channel),aoMapUv:xe&&p(m.aoMap.channel),lightMapUv:me&&p(m.lightMap.channel),bumpMapUv:Be&&p(m.bumpMap.channel),normalMapUv:Se&&p(m.normalMap.channel),displacementMapUv:lt&&p(m.displacementMap.channel),emissiveMapUv:ye&&p(m.emissiveMap.channel),metalnessMapUv:et&&p(m.metalnessMap.channel),roughnessMapUv:xt&&p(m.roughnessMap.channel),anisotropyMapUv:rt&&p(m.anisotropyMap.channel),clearcoatMapUv:w&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(m.sheenRoughnessMap.channel),specularMapUv:Q&&p(m.specularMap.channel),specularColorMapUv:ge&&p(m.specularColorMap.channel),specularIntensityMapUv:Fe&&p(m.specularIntensityMap.channel),transmissionMapUv:L&&p(m.transmissionMap.channel),thicknessMapUv:J&&p(m.thicknessMap.channel),alphaMapUv:de&&p(m.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Se||Et),vertexNormals:!!W.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(je||de),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||W.attributes.normal===void 0&&Se===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:je&&m.map.isVideoTexture===!0&&Tt.getTransfer(m.map.colorSpace)===It,decodeVideoTextureEmissive:ye&&m.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(m.emissiveMap.colorSpace)===It,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Dn,flipSided:m.side===sn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Je&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&m.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function b(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)S.push(U),S.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(f(S,m),g(S,m)),S.push(m.customProgramCacheKey),S.join()}function f(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function g(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){let S=u[m.type],U;if(S){let R=pi[S];U=mu.clone(R.uniforms)}else U=m.uniforms;return U}function A(m,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new Q3(i,S,m,s),c.push(U),h.set(S,U)),U}function M(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function ig(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Uu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,b,f,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:f,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=_,v.materialVariant=a(u),v.groupOrder=b,v.renderOrder=u.renderOrder,v.z=f,v.group=g),e++,v}function l(u,p,_,b,f,g,v){v.reversedDepth===!0&&(f=-f);let A=o(u,p,_,b,f,g);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(u,p,_,b,f,g){let v=o(u,p,_,b,f,g);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,p){t.length>1&&t.sort(u||sg),n.length>1&&n.sort(p||Uu),s.length>1&&s.sort(p||Uu)}function d(){for(let u=e,p=i.length;u<p;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function rg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Fu,i.set(n,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new qe};break;case"SpotLight":t={position:new B,direction:new B,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lg=0;function cg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hg(i){let e=new ag,t=og(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Lt,a=new Lt;function o(c){let h=0,d=0,u=0,p=0,_=0,b=0,f=0,g=0,v=0,A=0,M=0,E=0,T=0,m=0,S=0,U=0;c.sort(cg);for(let k=0,V=c.length;k<V;k++){let O=c[k],W=O.color,Y=O.intensity,te=O.distance,q=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Xi?q=O.shadow.map.texture:q=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=W.r*Y,d+=W.g*Y,u+=W.b*Y;else if(O.isSunLight){let ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,ie=t.get(O);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[_]=ie,n.sunShadowMap[_]=q;let ue=$.getViewportCount();for(let Pe=0;Pe<ue;Pe++)n.sunShadowMatrix[b+Pe]=$.getMatrix(Pe),n.sunShadowCascade[b+Pe]=$._cascadeData[Pe];b+=ue,_++}n.sun[p]=ae,p++}else if(O.isDirectionalLight){let ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,ie=t.get(O);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.directionalShadow[f]=ie,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=O.shadow.matrix,E++}n.directional[f]=ae,f++}else if(O.isSpotLight){let ae=e.get(O);ae.position.setFromMatrixPosition(O.matrixWorld),ae.color.copy(W).multiplyScalar(Y),ae.distance=te,ae.coneCos=Math.cos(O.angle),ae.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ae.decay=O.decay,n.spot[v]=ae;let $=O.shadow;if(O.map&&(n.spotLightMap[S]=O.map,S++,$.updateMatrices(O),O.castShadow&&U++),n.spotLightMatrix[v]=$.matrix,O.castShadow){let ie=t.get(O);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=q,m++}v++}else if(O.isRectAreaLight){let ae=e.get(O);ae.color.copy(W).multiplyScalar(Y),ae.halfWidth.set(O.width*.5,0,0),ae.halfHeight.set(0,O.height*.5,0),n.rectArea[A]=ae,A++}else if(O.isPointLight){let ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),ae.distance=O.distance,ae.decay=O.decay,O.castShadow){let $=O.shadow,ie=t.get(O);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=O.shadow.matrix,T++}n.point[g]=ae,g++}else if(O.isHemisphereLight){let ae=e.get(O);ae.skyColor.copy(O.color).multiplyScalar(Y),ae.groundColor.copy(O.groundColor).multiplyScalar(Y),n.hemi[M]=ae,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==A||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==m||R.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=f,n.spot.length=v,n.rectArea.length=A,n.point.length=g,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,R.sunLength=p,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=A,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=m,R.numSpotMaps=S,n.version=lg++)}function l(c,h){let d=0,u=0,p=0,_=0,b=0,f=0,g=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let M=c[v];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(M.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),_++}else if(M.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function Ou(i){let e=new hg(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ug(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ou(i),e.set(s,[o])):r>=a.length?(o=new Ou(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pg=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],mg=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ku=new Lt,_a=new B,bc=new B;function gg(i,e,t){let n=new ki,s=new pe,r=new pe,a=new Bt,o=new Po,l=new Lo,c={},h=t.maxTextureSize,d={[Hi]:sn,[sn]:Hi,[Dn]:Dn},u=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:dg,fragmentShader:fg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new nn;_.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _t(_,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let g=this.type;this.render=function(T,m,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===Ch&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let U=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),V=i.state;V.setBlending(os),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=g!==this.type;O&&m.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Y=>Y.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Y=T.length;W<Y;W++){let te=T[W],q=te.shadow;if(q===void 0){at("WebGLShadowMap:",te,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ae=q.getFrameExtents();s.multiply(ae),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,q.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=$,q.map===null||O===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===tr){if(te.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Cn(s.x,s.y,{format:Xi,type:$n,minFilter:mn,magFilter:mn,generateMipmaps:!1}),q.map.texture.name=te.name+".shadowMap",q.map.depthTexture=new bi(s.x,s.y,Nn),q.map.depthTexture.name=te.name+".shadowMapDepth",q.map.depthTexture.format=ai,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Wt,q.map.depthTexture.magFilter=Wt}else te.isPointLight?(q.map=new va(s.x),q.map.depthTexture=new Hr(s.x,Zn)):(q.map=new Cn(s.x,s.y),q.map.depthTexture=new bi(s.x,s.y,Zn)),q.map.depthTexture.name=te.name+".shadowMap",q.map.depthTexture.format=ai,this.type===as?(q.map.depthTexture.compareFunction=$?oc:ac,q.map.depthTexture.minFilter=mn,q.map.depthTexture.magFilter=mn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Wt,q.map.depthTexture.magFilter=Wt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ie=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();te.isPointLight!==!0&&q.updateMatrices(te,S);let ue=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let Pe=0;Pe<ie;Pe++){let nt=q.getCamera(Pe);if(te.isPointLight){let ne=q.camera,Ce=q.matrix,Oe=te.distance||ne.far;Oe!==ne.far&&(ne.far=Oe,ne.updateProjectionMatrix()),_a.setFromMatrixPosition(te.matrixWorld),ne.position.copy(_a),bc.copy(ne.position),bc.add(pg[Pe]),ne.up.copy(mg[Pe]),ne.lookAt(bc),ne.updateMatrixWorld(),Ce.makeTranslation(-_a.x,-_a.y,-_a.z),ku.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ku,ne.coordinateSystem,ne.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(q.map),i.clear());let ne=q.getViewport(Pe);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),V.viewport(a)}n=q.getFrustum(Pe),M(m,S,nt,te,ue,this.type)}q.isPointLightShadow!==!0&&this.type===tr&&v(q,S),q.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(U,R,k)};function v(T,m){let S=e.update(b);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Cn(s.x,s.y,{format:Xi,type:$n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(m,null,S,u,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(m,null,S,p,b,null)}function A(T,m,S,U){let R=null,k=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)R=k;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let V=R.uuid,O=m.uuid,W=c[V];W===void 0&&(W={},c[V]=W);let Y=W[O];Y===void 0&&(Y=R.clone(),W[O]=Y,m.addEventListener("dispose",E)),R=Y}if(R.visible=m.visible,R.wireframe=m.wireframe,U===tr?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=i.properties.get(R);V.light=S}return R}function M(T,m,S,U,R,k){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===tr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let W=e.update(T),Y=T.material;if(Array.isArray(Y)){let te=W.groups;for(let q=0,ae=te.length;q<ae;q++){let $=te[q],ie=Y[$.materialIndex];if(ie&&ie.visible){let ue=A(T,ie,U,k);T.onBeforeShadow(i,T,m,S,W,ue,$),i.renderBufferDirect(S,null,W,ue,T,$),T.onAfterShadow(i,T,m,S,W,ue,$)}}}else if(Y.visible){let te=A(T,Y,U,k);T.onBeforeShadow(i,T,m,S,W,te,null),i.renderBufferDirect(S,null,W,te,T,null),T.onAfterShadow(i,T,m,S,W,te,null)}}let O=T.children;for(let W=0,Y=O.length;W<Y;W++)M(O[W],m,S,U,R,k)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let U=c[S],R=T.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function _g(i,e){function t(){let L=!1,J=new Bt,le=null,de=new Bt(0,0,0,0);return{setMask:function(we){le!==we&&!L&&(i.colorMask(we,we,we,we),le=we)},setLocked:function(we){L=we},setClear:function(we,Ee,Je,ce,ut){ut===!0&&(we*=ce,Ee*=ce,Je*=ce),J.set(we,Ee,Je,ce),de.equals(J)===!1&&(i.clearColor(we,Ee,Je,ce),de.copy(J))},reset:function(){L=!1,le=null,de.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,le=null,de=null,we=null;return{setReversed:function(Ee){if(J!==Ee){let Je=e.get("EXT_clip_control");Ee?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),J=Ee;let ce=we;we=null,this.setClear(ce)}},getReversed:function(){return J},setTest:function(Ee){Ee?Le(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(Ee){le!==Ee&&!L&&(i.depthMask(Ee),le=Ee)},setFunc:function(Ee){if(J&&(Ee=cu[Ee]),de!==Ee){switch(Ee){case oo:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case ho:i.depthFunc(i.EQUAL);break;case uo:i.depthFunc(i.GEQUAL);break;case fo:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Ee}},setLocked:function(Ee){L=Ee},setClear:function(Ee){we!==Ee&&(we=Ee,J&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){L=!1,le=null,de=null,we=null,J=!1}}}function s(){let L=!1,J=null,le=null,de=null,we=null,Ee=null,Je=null,ce=null,ut=null;return{setTest:function(Ve){L||(Ve?Le(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(Ve){J!==Ve&&!L&&(i.stencilMask(Ve),J=Ve)},setFunc:function(Ve,Re,mt){(le!==Ve||de!==Re||we!==mt)&&(i.stencilFunc(Ve,Re,mt),le=Ve,de=Re,we=mt)},setOp:function(Ve,Re,mt){(Ee!==Ve||Je!==Re||ce!==mt)&&(i.stencilOp(Ve,Re,mt),Ee=Ve,Je=Re,ce=mt)},setLocked:function(Ve){L=Ve},setClear:function(Ve){ut!==Ve&&(i.clearStencil(Ve),ut=Ve)},reset:function(){L=!1,J=null,le=null,de=null,we=null,Ee=null,Je=null,ce=null,ut=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,_=[],b=null,f=!1,g=null,v=null,A=null,M=null,E=null,T=null,m=null,S=new qe(0,0,0),U=0,R=!1,k=null,V=null,O=null,W=null,Y=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ae=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),q=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=ae>=2);let ie=null,ue={},Pe=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),ne=new Bt().fromArray(Pe),Ce=new Bt().fromArray(nt);function Oe(L,J,le,de){let we=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(L,Ee),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<le;Je++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(J+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ee}let Ze={};Ze[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Le(i.DEPTH_TEST),a.setFunc(Gs),Se(!1),lt(Bl),Le(i.CULL_FACE),me(os);function Le(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ye(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Nt(L,J){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[L]===J?!1:(i.bindFramebuffer(L,J),u[L]=J,!0)}function je(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function it(L,J){let le=_,de=!1;if(L){le=p.get(J),le===void 0&&(le=[],p.set(J,le));let we=L.textures;if(le.length!==we.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Je=we.length;Ee<Je;Ee++)le[Ee]=i.COLOR_ATTACHMENT0+Ee;le.length=we.length,de=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,de=!0);de&&i.drawBuffers(le)}function St(L){return b!==L?(i.useProgram(L),b=L,!0):!1}let oe={[ls]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};oe[Dh]=i.MIN,oe[Nh]=i.MAX;let xe={[Uh]:i.ZERO,[Fh]:i.ONE,[Oh]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[Bh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Wh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[qh]:i.CONSTANT_ALPHA,[Yh]:i.ONE_MINUS_CONSTANT_ALPHA};function me(L,J,le,de,we,Ee,Je,ce,ut,Ve){if(L===os){f===!0&&(Ye(i.BLEND),f=!1);return}if(f===!1&&(Le(i.BLEND),f=!0),L!==Ih){if(L!==g||Ve!==R){if((v!==ls||E!==ls)&&(i.blendEquation(i.FUNC_ADD),v=ls,E=ls),Ve)switch(L){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",L);break}else switch(L){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",L);break}A=null,M=null,T=null,m=null,S.set(0,0,0),U=0,g=L,R=Ve}return}we=we||J,Ee=Ee||le,Je=Je||de,(J!==v||we!==E)&&(i.blendEquationSeparate(oe[J],oe[we]),v=J,E=we),(le!==A||de!==M||Ee!==T||Je!==m)&&(i.blendFuncSeparate(xe[le],xe[de],xe[Ee],xe[Je]),A=le,M=de,T=Ee,m=Je),(ce.equals(S)===!1||ut!==U)&&(i.blendColor(ce.r,ce.g,ce.b,ut),S.copy(ce),U=ut),g=L,R=!1}function Be(L,J){L.side===Dn?Ye(i.CULL_FACE):Le(i.CULL_FACE);let le=L.side===sn;J&&(le=!le),Se(le),L.blending===nr&&L.transparent===!1?me(os):me(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let de=L.stencilWrite;o.setTest(de),de&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),et(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Le(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function lt(L){L!==Eh?(Le(i.CULL_FACE),L!==V&&(L===Bl?i.cullFace(i.BACK):L===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),V=L}function ye(L){L!==O&&(q&&i.lineWidth(L),O=L)}function et(L,J,le){L?(Le(i.POLYGON_OFFSET_FILL),(W!==J||Y!==le)&&(W=J,Y=le,a.getReversed()&&(J=-J,le=-le),i.polygonOffset(J,le))):Ye(i.POLYGON_OFFSET_FILL)}function xt(L){L?Le(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function Et(L){L===void 0&&(L=i.TEXTURE0+te-1),ie!==L&&(i.activeTexture(L),ie=L)}function P(L,J,le){le===void 0&&(ie===null?le=i.TEXTURE0+te-1:le=ie);let de=ue[le];de===void 0&&(de={type:void 0,texture:void 0},ue[le]=de),(de.type!==L||de.texture!==J)&&(ie!==le&&(i.activeTexture(le),ie=le),i.bindTexture(L,J||Ze[L]),de.type=L,de.texture=J)}function Ut(){let L=ue[ie];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function ve(){try{i.texSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function w(){try{i.texStorage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function x(){try{i.texStorage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function H(){try{i.texImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function he(){try{i.texImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function se(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function _e(L,J){d[L]!==J&&(i.pixelStorei(L,J),d[L]=J)}function Te(L){ne.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ne.copy(L))}function ee(L){Ce.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ce.copy(L))}function Q(L,J){let le=c.get(J);le===void 0&&(le=new WeakMap,c.set(J,le));let de=le.get(L);de===void 0&&(de=i.getUniformBlockIndex(J,L.name),i.uniformBlockBinding(J,de,de),le.set(L,de))}function ge(L,J,le){let we=c.get(J).get(L);l[we]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,le),l[we]=le)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,ue={},u={},l={},p=new WeakMap,_=[],b=null,f=!1,g=null,v=null,A=null,M=null,E=null,T=null,m=null,S=new qe(0,0,0),U=0,R=!1,k=null,V=null,O=null,W=null,Y=null,ne.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Le,disable:Ye,bindFramebuffer:Nt,getBoundFramebuffer:je,drawBuffers:it,useProgram:St,setBlending:me,setMaterial:Be,setFlipSided:Se,setCullFace:lt,setLineWidth:ye,setPolygonOffset:et,setScissorTest:xt,activeTexture:Et,bindTexture:P,unbindTexture:Ut,compressedTexImage2D:pt,compressedTexImage3D:Rt,texImage2D:H,texImage3D:he,pixelStorei:_e,getParameter:se,updateUBOMapping:Q,uniformBlockBinding:ge,texStorage2D:w,texStorage3D:x,texSubImage2D:ve,texSubImage3D:Ot,compressedTexSubImage2D:Qe,compressedTexSubImage3D:rt,scissor:Te,viewport:ee,reset:Fe}}function xg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,d=new Set,u,p=new WeakMap,_=new Set,b=new FinalizationRegistry(w=>_.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return f?new OffscreenCanvas(w,x):Dr("canvas")}function v(w,x,H){let he=1,se=rt(w);if((se.width>H||se.height>H)&&(he=H/Math.max(se.width,se.height)),he<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let _e=Math.floor(he*se.width),Te=Math.floor(he*se.height);u===void 0&&(u=g(_e,Te));let ee=x?g(_e,Te):u;return ee.width=_e,ee.height=Te,ee.getContext("2d").drawImage(w,0,0,_e,Te),at("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+_e+"x"+Te+")."),ee}else return"data"in w&&at("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function A(w){return w.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,x,H,he,se,_e=!1){if(w!==null){if(i[w]!==void 0)return i[w];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Te;he&&(Te=e.get("EXT_texture_norm16"),Te||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=x;if(x===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8),H===i.UNSIGNED_SHORT&&Te&&(ee=Te.R16_EXT),H===i.SHORT&&Te&&(ee=Te.R16_SNORM_EXT)),x===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),x===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8),H===i.UNSIGNED_SHORT&&Te&&(ee=Te.RG16_EXT),H===i.SHORT&&Te&&(ee=Te.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),x===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),x===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),x===i.RGB&&(H===i.UNSIGNED_SHORT&&Te&&(ee=Te.RGB16_EXT),H===i.SHORT&&Te&&(ee=Te.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),x===i.RGBA){let Q=_e?Lr:Tt.getTransfer(se);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=Q===It?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Te&&(ee=Te.RGBA16_EXT),H===i.SHORT&&Te&&(ee=Te.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function m(w,x){let H;return w?x===null||x===Zn||x===hs?H=i.DEPTH24_STENCIL8:x===Nn?H=i.DEPTH32F_STENCIL8:x===ir&&(H=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Zn||x===hs?H=i.DEPTH_COMPONENT24:x===Nn?H=i.DEPTH_COMPONENT32F:x===ir&&(H=i.DEPTH_COMPONENT16),H}function S(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Wt&&w.minFilter!==mn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function U(w){let x=new WeakRef(w);n.get(w).__ref=x,_.add(x),b.register(w,x,x)}function R(w){let x=n.get(w).__ref;x!==void 0&&(_.delete(x),b.unregister(x))}function k(w){O(w.target)}function V(w){W(w.target)}function O(w){w.removeEventListener("dispose",k),R(w),te(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function W(w){w.removeEventListener("dispose",V),R(w),ae(w)}function Y(){for(let w of _){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?W(x):O(x))}_.clear(),d.clear()}function te(w){let x=n.get(w);if(x.__webglInit===void 0)return;let H=w.source,he=p.get(H);if(he){let se=he[x.__cacheKey];se.usedTimes--,se.usedTimes===0&&q(w),Object.keys(he).length===0&&p.delete(H)}n.remove(w)}function q(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let H=w.source,he=p.get(H);delete he[x.__cacheKey],a.memory.textures--}function ae(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let H=w.depthTexture;if(H&&H.renderTarget===w&&O(H),w.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(x.__webglFramebuffer[se]))for(let _e=0;_e<x.__webglFramebuffer[se].length;_e++)i.deleteFramebuffer(x.__webglFramebuffer[se][_e]);else i.deleteFramebuffer(x.__webglFramebuffer[se]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[se])}else{if(Array.isArray(x.__webglFramebuffer))for(let se=0;se<x.__webglFramebuffer.length;se++)i.deleteFramebuffer(x.__webglFramebuffer[se]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let se=0;se<x.__webglColorRenderbuffer.length;se++)x.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[se]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let he=w.textures;for(let se=0,_e=he.length;se<_e;se++){let Te=n.get(he[se]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(he[se])}n.remove(w)}let $=0;function ie(){$=0}function ue(){return $}function Pe(w){$=w}function nt(){let w=$;return w>=s.maxTextures&&at("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,w}function ne(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Ce(w,x){let H=n.get(w);if(w.isVideoTexture&&Ot(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){let he=w.image;if(he===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{me(H,w,x);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+x)}function Oe(w,x){let H=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){me(H,w,x);return}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+x)}function Ze(w,x){let H=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){me(H,w,x);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+x)}function Le(w,x){let H=n.get(w);if(w.version>0&&H.__version!==w.version){Be(H,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+x)}let Ye={[mo]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},Nt={[Wt]:i.NEAREST,[Xo]:i.NEAREST_MIPMAP_NEAREST,[Ql]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[$h]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},je={[eu]:i.NEVER,[lc]:i.ALWAYS,[tu]:i.LESS,[ac]:i.LEQUAL,[nu]:i.EQUAL,[oc]:i.GEQUAL,[iu]:i.GREATER,[su]:i.NOTEQUAL};function it(w,x){let H=x.magFilter,he=x.minFilter;if(x.type===Nn&&x.format!==ai&&x.format!==di&&e.has("OES_texture_float_linear")===!1&&((H!==Wt||he!==Wt&&he!==Xo)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Wt,he=he!==Wt&&he!==mn&&x.mipmaps.length>0?Xo:Wt),i.texParameteri(w,i.TEXTURE_WRAP_S,Ye[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ye[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ye[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Nt[H]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Nt[he]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,je[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Wt||x.minFilter!==Ql&&x.minFilter!==cs||x.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function St(w,x){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",k),U(x));let he=x.source,se=p.get(he);se===void 0&&(se={},p.set(he,se));let _e=ne(x);if(_e!==w.__cacheKey){se[_e]===void 0&&(se[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[_e].usedTimes++;let Te=se[w.__cacheKey];Te!==void 0&&(se[w.__cacheKey].usedTimes--,Te.usedTimes===0&&q(x)),w.__cacheKey=_e,w.__webglTexture=se[_e].texture}return H}function oe(w,x,H){return Math.floor(Math.floor(w/H)/x)}function xe(w,x,H,he){let _e=w.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,H,he,x.data);else{_e.sort((Fe,L)=>Fe.start-L.start);let Te=0;for(let Fe=1;Fe<_e.length;Fe++){let L=_e[Te],J=_e[Fe],le=L.start+L.count,de=oe(J.start,x.width,4),we=oe(L.start,x.width,4);J.start<=le+1&&de===we&&oe(J.start+J.count-1,x.width,4)===de?L.count=Math.max(L.count,J.start+J.count-L.start):(++Te,_e[Te]=J)}_e.length=Te+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Fe=0,L=_e.length;Fe<L;Fe++){let J=_e[Fe],le=Math.floor(J.start/4),de=Math.ceil(J.count/4),we=le%x.width,Ee=Math.floor(le/x.width),Je=de,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,we,Ee,Je,ce,H,he,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function me(w,x,H){let he=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(he=i.TEXTURE_3D);let se=St(w,x),_e=x.source;t.bindTexture(he,w.__webglTexture,i.TEXTURE0+H);let Te=n.get(_e);if(_e.version!==Te.__version||se===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ce=Tt.getPrimaries(Tt.workingColorSpace),ut=x.colorSpace===wi?null:Tt.getPrimaries(x.colorSpace),Ve=x.colorSpace===wi||ce===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=v(x.image,!1,s.maxTextureSize);Q=Qe(x,Q);let ge=r.convert(x.format,x.colorSpace),Fe=r.convert(x.type),L=T(x.internalFormat,ge,Fe,x.normalized,x.colorSpace,x.isVideoTexture);it(he,x);let J,le=x.mipmaps,de=x.isVideoTexture!==!0,we=Te.__version===void 0||se===!0,Ee=_e.dataReady,Je=S(x,Q);if(x.isDepthTexture)L=m(x.format===di,x.type),we&&(de?t.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ge,Fe,null));else if(x.isDataTexture)if(le.length>0){de&&we&&t.texStorage2D(i.TEXTURE_2D,Je,L,le[0].width,le[0].height);for(let ce=0,ut=le.length;ce<ut;ce++)J=le[ce],de?Ee&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,ge,Fe,J.data):t.texImage2D(i.TEXTURE_2D,ce,L,J.width,J.height,0,ge,Fe,J.data);x.generateMipmaps=!1}else de?(we&&t.texStorage2D(i.TEXTURE_2D,Je,L,Q.width,Q.height),Ee&&xe(x,Q,ge,Fe)):t.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ge,Fe,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){de&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,L,le[0].width,le[0].height,Q.depth);for(let ce=0,ut=le.length;ce<ut;ce++)if(J=le[ce],x.format!==Jn)if(ge!==null)if(de){if(Ee)if(x.layerUpdates.size>0){let Ve=gc(J.width,J.height,x.format,x.type);for(let Re of x.layerUpdates){let mt=J.data.subarray(Re*Ve/J.data.BYTES_PER_ELEMENT,(Re+1)*Ve/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Re,J.width,J.height,1,ge,mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,ge,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,L,J.width,J.height,Q.depth,0,J.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,ge,Fe,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,L,J.width,J.height,Q.depth,0,ge,Fe,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{de&&we&&t.texStorage2D(i.TEXTURE_2D,Je,L,le[0].width,le[0].height);for(let ce=0,ut=le.length;ce<ut;ce++)J=le[ce],x.format!==Jn?ge!==null?de?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,L,J.width,J.height,0,J.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ee&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,ge,Fe,J.data):t.texImage2D(i.TEXTURE_2D,ce,L,J.width,J.height,0,ge,Fe,J.data)}else if(x.isDataArrayTexture)if(de){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,L,Q.width,Q.height,Q.depth),Ee)if(x.layerUpdates.size>0){let ce=gc(Q.width,Q.height,x.format,x.type);for(let ut of x.layerUpdates){let Ve=Q.data.subarray(ut*ce/Q.data.BYTES_PER_ELEMENT,(ut+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,Q.width,Q.height,1,ge,Fe,Ve)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,Fe,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ge,Fe,Q.data);else if(x.isData3DTexture)de?(we&&t.texStorage3D(i.TEXTURE_3D,Je,L,Q.width,Q.height,Q.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,Fe,Q.data)):t.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ge,Fe,Q.data);else if(x.isFramebufferTexture){if(we)if(de)t.texStorage2D(i.TEXTURE_2D,Je,L,Q.width,Q.height);else{let ce=Q.width,ut=Q.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,L,ce,ut,0,ge,Fe,null),ce>>=1,ut>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ce){ce.appendChild(Q),d.add(x),ce.onpaint=mt=>{let kt=mt.changedElements;for(let xn of d)kt.includes(xn.image)&&(xn.needsUpdate=!0)},ce.requestPaint();return}let ut;try{ut=ce.getElementImageDefaultSize(Q)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;ce.requestPaint();return}let Ve=Math.ceil(ut.width),Re=Math.ceil(ut.height);if(Ve===0||Re===0)return;(we||w.__width!==Ve||w.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Ve,w.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ve,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(de&&we){let ce=rt(le[0]);t.texStorage2D(i.TEXTURE_2D,Je,L,ce.width,ce.height)}for(let ce=0,ut=le.length;ce<ut;ce++)J=le[ce],de?Ee&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ge,Fe,J):t.texImage2D(i.TEXTURE_2D,ce,L,ge,Fe,J);x.generateMipmaps=!1}else if(de){if(we){let ce=rt(Q);t.texStorage2D(i.TEXTURE_2D,Je,L,ce.width,ce.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Fe,Q)}else t.texImage2D(i.TEXTURE_2D,0,L,ge,Fe,Q);A(x)&&x.mipmapsAutoUpdate===!0&&M(he),Te.__version=_e.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Be(w,x,H){if(x.image.length!==6)return;let he=St(w,x),se=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+H);let _e=n.get(se);if(se.version!==_e.__version||he===!0){t.activeTexture(i.TEXTURE0+H);let Te=Tt.getPrimaries(Tt.workingColorSpace),ee=x.colorSpace===wi?null:Tt.getPrimaries(x.colorSpace),Q=x.colorSpace===wi||Te===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=x.isCompressedTexture||x.image[0].isCompressedTexture,Fe=x.image[0]&&x.image[0].isDataTexture,L=[];for(let Re=0;Re<6;Re++)!ge&&!Fe?L[Re]=v(x.image[Re],!0,s.maxCubemapSize):L[Re]=Fe?x.image[Re].image:x.image[Re],L[Re]=Qe(x,L[Re]);let J=L[0],le=r.convert(x.format,x.colorSpace),de=r.convert(x.type),we=T(x.internalFormat,le,de,x.normalized,x.colorSpace),Ee=x.isVideoTexture!==!0,Je=_e.__version===void 0||he===!0,ce=se.dataReady,ut=S(x,J);it(i.TEXTURE_CUBE_MAP,x);let Ve;if(x.isDepthTexture){if(we=m(x.format===di,x.type),Je)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,J.width,J.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,J.width,J.height,0,le,de,null)}else if(ge){Ee&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,we,J.width,J.height);for(let Re=0;Re<6;Re++){Ve=L[Re].mipmaps;for(let mt=0;mt<Ve.length;mt++){let kt=Ve[mt];x.format!==Jn?le!==null?Ee?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,mt,0,0,kt.width,kt.height,le,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,mt,we,kt.width,kt.height,0,kt.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,mt,0,0,kt.width,kt.height,le,de,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,mt,we,kt.width,kt.height,0,le,de,kt.data)}}}else{if(Ve=x.mipmaps,Ee&&Je){Ve.length>0&&ut++;let Re=rt(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,we,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Fe){Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,L[Re].width,L[Re].height,le,de,L[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,L[Re].width,L[Re].height,0,le,de,L[Re].data);for(let mt=0;mt<Ve.length;mt++){let xn=Ve[mt].image[Re].image;Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,mt+1,0,0,xn.width,xn.height,le,de,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,mt+1,we,xn.width,xn.height,0,le,de,xn.data)}}else{Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,le,de,L[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,le,de,L[Re]);for(let mt=0;mt<Ve.length;mt++){let kt=Ve[mt];Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,mt+1,0,0,le,de,kt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,mt+1,we,le,de,kt.image[Re])}}}A(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_e.__version=se.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Se(w,x,H,he,se,_e){let Te=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),Q=T(H.internalFormat,Te,ee,H.normalized,H.colorSpace),ge=n.get(x),Fe=n.get(H);if(Fe.__renderTarget=x,!ge.__hasExternalTextures){let L=Math.max(1,x.width>>_e),J=Math.max(1,x.height>>_e);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,_e,Q,L,J,x.depth,0,Te,ee,null):t.texImage2D(se,_e,Q,L,J,0,Te,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,se,Fe.__webglTexture,0,Rt(x)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,se,Fe.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(w,x,H){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let he=x.depthTexture,se=he&&he.isDepthTexture?he.type:null,_e=m(x.stencilBuffer,se),Te=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(x),_e,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(x),_e,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,_e,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,w)}else{let he=x.textures;for(let se=0;se<he.length;se++){let _e=he[se],Te=r.convert(_e.format,_e.colorSpace),ee=r.convert(_e.type),Q=T(_e.internalFormat,Te,ee,_e.normalized,_e.colorSpace);ve(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(x),Q,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(w,x,H){let he=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(x.depthTexture);se.__renderTarget=x;let _e=he?x.depthTexture.image[0]:x.depthTexture.image;(!se.__webglTexture||_e.width!==x.width||_e.height!==x.height)&&(_e.width=x.width,_e.height=x.height,x.depthTexture.needsUpdate=!0),he?Le(x.depthTexture,0):Ce(x.depthTexture,0);let Te=se.__webglTexture,ee=Rt(x),Q=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ge=x.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===ai)ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,Te,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,Te,0);else if(x.depthTexture.format===di)ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,Te,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(w){let x=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let he=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),he){let se=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,he.removeEventListener("dispose",se)};he.addEventListener("dispose",se),x.__depthDisposeCallback=se}x.__boundDepthTexture=he}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(H)for(let he=0;he<6;he++)ye(x.__webglFramebuffer[he],w,he);else w.texture.mipmaps.length>0?ye(x.__webglFramebuffer[0],w,0):ye(x.__webglFramebuffer,w,0);else if(H){x.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[he]),x.__webglDepthbuffer[he]===void 0)x.__webglDepthbuffer[he]=i.createRenderbuffer(),lt(x.__webglDepthbuffer[he],w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=x.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,_e)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),lt(x.__webglDepthbuffer,w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(w,x,H){let he=n.get(w);x!==void 0&&Se(he.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&et(w)}function Et(w){let x=w.texture,H=n.get(w),he=n.get(x);w.addEventListener("dispose",V),U(w);let se=w.textures,_e=w.isWebGLCubeRenderTarget===!0,Te=se.length>1;if(Te||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=x.version,a.memory.textures++),_e){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(x.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let Q=0;Q<x.mipmaps.length;Q++)H.__webglFramebuffer[ee][Q]=i.createFramebuffer()}else H.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(x.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<x.mipmaps.length;ee++)H.__webglFramebuffer[ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ee=0,Q=se.length;ee<Q;ee++){let ge=n.get(se[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ve(w)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let Q=se[ee];H.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let ge=r.convert(Q.format,Q.colorSpace),Fe=r.convert(Q.type),L=T(Q.internalFormat,ge,Fe,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),J=Rt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,L,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),it(i.TEXTURE_CUBE_MAP,x);for(let ee=0;ee<6;ee++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Se(H.__webglFramebuffer[ee][Q],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Q);else Se(H.__webglFramebuffer[ee],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);A(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ee=0,Q=se.length;ee<Q;ee++){let ge=se[ee],Fe=n.get(ge),L=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(L=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Fe.__webglTexture),it(L,ge),Se(H.__webglFramebuffer,w,ge,i.COLOR_ATTACHMENT0+ee,L,0),A(ge)&&M(L)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ee=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,he.__webglTexture),it(ee,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Se(H.__webglFramebuffer[Q],w,x,i.COLOR_ATTACHMENT0,ee,Q);else Se(H.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,ee,0);A(x)?M(ee):x.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&et(w)}function P(w){let x=w.textures;for(let H=0,he=x.length;H<he;H++){let se=x[H];if(A(se)&&se.mipmapsAutoUpdate===!0){let _e=E(w),Te=n.get(se).__webglTexture;t.bindTexture(_e,Te),M(_e),t.unbindTexture()}}}let Ut=[];function pt(w){if(w.samples>0){if(ve(w)===!1){let x=w.textures,H=w.width,he=w.height,se=i.COLOR_BUFFER_BIT,_e=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(w),ee=x.length>1;if(ee)for(let ge=0;ge<x.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ge=0;ge<x.length;ge++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let Fe=n.get(x[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,H,he,0,0,H,he,se,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+ge),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ut.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ge=0;ge<x.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let Fe=n.get(x[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Rt(w){return Math.min(s.maxSamples,w.samples)}function ve(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ot(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Qe(w,x){let H=w.colorSpace,he=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==Pr&&H!==wi&&(Tt.getTransfer(H)===It?(he!==Jn||se!==Tn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",H)),x}function rt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=ie,this.getTextureUnits=ue,this.setTextureUnits=Pe,this.setTexture2D=Ce,this.setTexture2DArray=Oe,this.setTexture3D=Ze,this.setTextureCube=Le,this.rebindTextures=xt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ve,this.dispose=Y}function vg(i,e){function t(n,s=wi){let r,a=Tt.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ec)return i.BYTE;if(n===tc)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===qo)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===sc)return i.ALPHA;if(n===rc)return i.RGB;if(n===Jn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Zo)return i.RED;if(n===$o)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===ua||n===da||n===fa||n===pa)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===e0||n===t0||n===n0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===e0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===t0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===n0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===i0||n===s0||n===r0||n===a0||n===o0||n===ma||n===l0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===i0||n===s0)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===r0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===a0)return r.COMPRESSED_R11_EAC;if(n===o0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ma)return r.COMPRESSED_RG11_EAC;if(n===l0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===c0||n===h0||n===u0||n===d0||n===f0||n===p0||n===m0||n===g0||n===_0||n===x0||n===v0||n===y0||n===M0||n===S0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===c0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===h0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===u0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===d0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===f0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===p0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===m0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===g0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===x0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===v0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===y0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===M0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===S0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===b0||n===T0||n===A0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===b0)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===T0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===A0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===w0||n===E0||n===ga||n===R0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===w0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===E0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===R0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:yg,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,_=null,b=typeof XRWebGLBinding<"u",f=new Pc,g={},v=t.getContextAttributes(),A=null,M=null,E=[],T=[],m=new pe,S=null,U=null,R=new ln;R.viewport=new Bt;let k=new ln;k.viewport=new Bt;let V=[R,k],O=new Ho,W=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Ce=E[ne];return Ce===void 0&&(Ce=new qs,E[ne]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(ne){let Ce=E[ne];return Ce===void 0&&(Ce=new qs,E[ne]=Ce),Ce.getGripSpace()},this.getHand=function(ne){let Ce=E[ne];return Ce===void 0&&(Ce=new qs,E[ne]=Ce),Ce.getHandSpace()};function te(ne){let Ce=T.indexOf(ne.inputSource);if(Ce===-1)return;let Oe=E[Ce];Oe!==void 0&&(Oe.update(ne.inputSource,ne.frame,c||a),Oe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function q(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ae);for(let ne=0;ne<E.length;ne++){let Ce=T[ne];Ce!==null&&(T[ne]=null,E[ne].disconnect(Ce))}W=null,Y=null,f.reset();for(let ne in g)delete g[ne];if(e.setRenderTarget(A),p=null,u=null,d=null,s=null,M=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),U!==null){let ne=U.camera;ne.fov=U.fov,ne.zoom=U.zoom,ne.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ae),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Ze=null,Le=null;v.depth&&(Le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=v.stencil?di:ai,Ze=v.stencil?hs:Zn);let Ye={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Cn(u.textureWidth,u.textureHeight,{format:Jn,type:Tn,depthTexture:new bi(u.textureWidth,u.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Cn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ae(ne){for(let Ce=0;Ce<ne.removed.length;Ce++){let Oe=ne.removed[Ce],Ze=T.indexOf(Oe);Ze>=0&&(T[Ze]=null,E[Ze].disconnect(Oe))}for(let Ce=0;Ce<ne.added.length;Ce++){let Oe=ne.added[Ce],Ze=T.indexOf(Oe);if(Ze===-1){for(let Ye=0;Ye<E.length;Ye++)if(Ye>=T.length){T.push(Oe),Ze=Ye;break}else if(T[Ye]===null){T[Ye]=Oe,Ze=Ye;break}if(Ze===-1)break}let Le=E[Ze];Le&&Le.connect(Oe)}}function $(ne,Ce){Ce===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Ce.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Ce=ne.near,Oe=ne.far;f.texture!==null&&(f.depthNear>0&&(Ce=f.depthNear),f.depthFar>0&&(Oe=f.depthFar)),O.near=k.near=R.near=Ce,O.far=k.far=R.far=Oe,(W!==O.near||Y!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,Y=O.far),O.layers.mask=ne.layers.mask|6,R.layers.mask=O.layers.mask&-5,k.layers.mask=O.layers.mask&-3;let Ze=ne.parent,Le=O.cameras;$(O,Ze);for(let Ye=0;Ye<Le.length;Ye++)$(Le[Ye],Ze);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&ne.isPerspectiveCamera&&(U={camera:ne,fov:ne.fov,zoom:ne.zoom}),ie(ne,O,Ze)};function ie(ne,Ce,Oe){Oe===null?ne.matrix.copy(Ce.matrixWorld):(ne.matrix.copy(Oe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Ce.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Ce.projectionMatrix),ne.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=xo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(ne){return g[ne]};let ue=null;function Pe(ne,Ce){if(h=Ce.getViewerPose(c||a),_=Ce,h!==null){let Oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ze=!1;Oe.length!==O.cameras.length&&(O.cameras.length=0,Ze=!0);for(let je=0;je<Oe.length;je++){let it=Oe[je],St=null;if(p!==null)St=p.getViewport(it);else{let xe=d.getViewSubImage(u,it);St=xe.viewport,je===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let oe=V[je];oe===void 0&&(oe=new ln,oe.layers.enable(je),oe.viewport=new Bt,V[je]=oe),oe.matrix.fromArray(it.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(it.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(St.x,St.y,St.width,St.height),je===0&&(O.matrix.copy(oe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ze===!0&&O.cameras.push(oe)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let je=d.getDepthInformation(Oe[0]);je&&je.isValid&&je.texture&&f.init(je,s.renderState)}if(Le&&Le.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let je=0;je<Oe.length;je++){let it=Oe[je].camera;if(it){let St=g[it];St||(St=new Wr,g[it]=St);let oe=d.getCameraImage(it);St.sourceTexture=oe}}}}for(let Oe=0;Oe<E.length;Oe++){let Ze=T[Oe],Le=E[Oe];Ze!==null&&Le!==void 0&&Le.update(Ze,Ce,c||a)}ue&&ue(ne,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),_=null}let nt=new Bu;nt.setAnimationLoop(Pe),this.setAnimationLoop=function(ne){ue=ne},this.dispose=function(){}}},Sg=new Lt,Zu=new ct;Zu.set(-1,0,0,0,1,0,0,0,1);function bg(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,fc(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,v,A,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),u(f,g),g.isMeshPhysicalMaterial&&p(f,g,M)):g.isMeshMatcapMaterial?(r(f,g),_(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),b(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,v,A):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===sn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===sn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let v=e.get(g),A=v.envMap,M=v.envMapRotation;A&&(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Zu),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,v,A){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*v,f.scale.value=A*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function u(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,v){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,g){g.matcap&&(f.matcap.value=g.matcap)}function b(f,g){let v=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tg(i,e,t,n){let s={},r={};function a(v,A){let M=A.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,A){let M=s[v.id];M===void 0&&(_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",f));let E=A.program;n.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,m=M.length;T<m;T++){let S=M[T];if(Array.isArray(S))for(let U=0,R=S.length;U<R;U++)h(S[U],T,U,E);else h(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,M,E){if(u(v,A,M,E)===!0){let T=v.__offset,m=v.value;if(Array.isArray(m)){let S=0;for(let U=0;U<m.length;U++){let R=m[U],k=b(R,!0);d(R,v.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function u(v,A,M,E){let T=v.value,m=A+"_"+M;if(Array.isArray(T)){E[m]===void 0&&(E[m]=[]);let S=E[m],U=!1;for(let R=0;R<T.length;R++)p(T[R],S,R)===!0&&(U=!0);return U}return p(T,E,m)}function p(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let E=A[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function _(v){let A=v.uniforms,M=0,E=16;for(let m=0,S=A.length;m<S;m++){let U=Array.isArray(A[m])?A[m]:[A[m]];for(let R=0,k=U.length;R<k;R++){let V=U[R],O=Array.isArray(V.value)?V.value:[V.value],W=Array.isArray(A[m])||Array.isArray(V.value),Y=M;for(let q=0,ae=O.length;q<ae;q++){let $=O[q],ie=b($,W),ue=M%E,Pe=ue%ie.boundary,nt=ue+Pe;M+=Pe,nt!==0&&E-nt<ie.storage&&(M+=E-nt),q===0&&(Y=M),M+=ie.storage}let te=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new te((M-Y)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Y}}let T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function b(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):at("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(v){let A=v.target;A.removeEventListener("dispose",f),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function wg(){return fi===null&&(fi=new Br(Ag,16,16,Xi,$n),fi.name="DFG_LUT",fi.minFilter=mn,fi.magFilter=mn,fi.wrapS=si,fi.wrapT=si,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var U0=class{constructor(e={}){let{canvas:t=au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Tn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=p,f=new Set([jo,Jo,$o]),g=new Set([Tn,Zn,ir,hs,Yo,Ko]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,m=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,V=null,O=null,W=null,Y=null;this._outputColorSpace=pn;let te=0,q=0,ae=null,$=-1,ie=null,ue=new Bt,Pe=new Bt,nt=null,ne=new qe(0),Ce=0,Oe=t.width,Ze=t.height,Le=1,Ye=null,Nt=null,je=new Bt(0,0,Oe,Ze),it=new Bt(0,0,Oe,Ze),St=!1,oe=new ki,xe=new So,me=!1,Be=!1,Se=new Lt,lt=new B,ye=new Bt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Et(){return ae===null?Le:1}let P=n;function Ut(y,N){return t.getContext(y,N)}let pt,Rt,ve,Ot,Qe,rt,w,x,H,he,se,_e,Te,ee,Q,ge,Fe,L,J,le,de,we,Ee;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Re,!1),P===null){let N="webgl2";if(P=Ut(N,y),P===null)throw Ut(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(y){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),tt("WebGLRenderer: "+y.message),y}function Je(){pt=new Om(P),pt.init(),de=new vg(P,pt),Rt=new wm(P,pt,e,de),ve=new _g(P,pt),Rt.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),O=P.createFramebuffer(),W=P.createFramebuffer(),Y=P.createFramebuffer(),Ot=new zm(P),Qe=new ig,rt=new xg(P,pt,ve,Qe,Rt,de,Ot),w=new Fm(R),x=new Bf(P),we=new Tm(P,x),H=new km(P,x,Ot,we),he=new Vm(P,H,x,we,Ot),L=new Gm(P,Rt,rt),Q=new Em(Qe),se=new ng(R,w,pt,Rt,we,Q),_e=new bg(R,Qe),Te=new rg,ee=new ug(pt),Fe=new bm(R,w,ve,he,_,l),ge=new gg(R,he,Rt),Ee=new Tg(P,Ot,Rt,ve),J=new Am(P,pt,Ot),le=new Bm(P,pt,Ot),Ot.programs=se.programs,R.capabilities=Rt,R.extensions=pt,R.properties=Qe,R.renderLists=Te,R.shadowMap=ge,R.state=ve,R.info=Ot}b!==Tn&&(U=new Wm(b,t.width,t.height,o,s,r));let ce=new Lc(R,P);this.xr=ce,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=pt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=pt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(y){y===void 0||y===Le||(Le=y,this.setSize(Oe,Ze,!1))},this.getSize=function(y){return y.set(Oe,Ze)},this.setSize=function(y,N,K=!0){if(ce.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=y,Ze=N,t.width=Math.floor(y*Le),t.height=Math.floor(N*Le),K===!0&&(t.style.width=y+"px",t.style.height=N+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Oe*Le,Ze*Le).floor()},this.setDrawingBufferSize=function(y,N,K){Oe=y,Ze=N,Le=K,t.width=Math.floor(y*K),t.height=Math.floor(N*K),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(b===Tn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ue)},this.getViewport=function(y){return y.copy(je)},this.setViewport=function(y,N,K,G){y.isVector4?je.set(y.x,y.y,y.z,y.w):je.set(y,N,K,G),ve.viewport(ue.copy(je).multiplyScalar(Et()).round())},this.getScissor=function(y){return y.copy(it)},this.setScissor=function(y,N,K,G){y.isVector4?it.set(y.x,y.y,y.z,y.w):it.set(y,N,K,G),ve.scissor(Pe.copy(it).multiplyScalar(Et()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(y){ve.setScissorTest(St=y)},this.setOpaqueSort=function(y){Ye=y},this.setTransparentSort=function(y){Nt=y},this.getClearColor=function(y){return y.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,K=!0){let G=0;if(y){let X=!1;if(ae!==null){let be=ae.texture.format;X=f.has(be)}if(X){let be=ae.texture.type,ze=g.has(be),Me=Fe.getClearColor(),Ie=Fe.getClearAlpha(),He=Me.r,st=Me.g,ft=Me.b;ze?(v[0]=He,v[1]=st,v[2]=ft,v[3]=Ie,P.clearBufferuiv(P.COLOR,0,v)):(A[0]=He,A[1]=st,A[2]=ft,A[3]=Ie,P.clearBufferiv(P.COLOR,0,A))}else G|=P.COLOR_BUFFER_BIT}N&&(G|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),V=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),U!==null&&U.dispose(),Fe.dispose(),Te.dispose(),ee.dispose(),rt.dispose(),Qe.dispose(),w.dispose(),he.dispose(),H.dispose(),we.dispose(),Ee.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",vs),ce.removeEventListener("sessionend",Ia),jt.stop()};function ut(y){y.preventDefault(),hc("WebGLRenderer: Context Lost."),k=!0}function Ve(){hc("WebGLRenderer: Context Restored."),k=!1;let y=Ot.autoReset,N=ge.enabled,K=ge.autoUpdate,G=ge.needsUpdate,X=ge.type;Je(),Ot.autoReset=y,ge.enabled=N,ge.autoUpdate=K,ge.needsUpdate=G,ge.type=X}function Re(y){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function mt(y){let N=y.target;N.removeEventListener("dispose",mt),kt(N)}function kt(y){xn(y),Qe.remove(y)}function xn(y){let N=Qe.get(y).programs;N!==void 0&&(N.forEach(function(K){se.releaseProgram(K)}),(y.isShaderMaterial||y.isNodeMaterial)&&se.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,K,G,X,be){N===null&&(N=et);let ze=X.isMesh&&X.matrixWorld.determinantAffine()<0,Me=Qn(y,N,K,G,X);ve.setMaterial(G,ze);let Ie=K.index,He=1;if(G.wireframe===!0){if(Ie=H.getWireframeAttribute(K),Ie===void 0)return;He=2}let st=K.drawRange,ft=K.attributes.position,Ge=st.start*He,gt=(st.start+st.count)*He;be!==null&&(Ge=Math.max(Ge,be.start*He),gt=Math.min(gt,(be.start+be.count)*He)),Ie!==null?(Ge=Math.max(Ge,0),gt=Math.min(gt,Ie.count)):ft!=null&&(Ge=Math.max(Ge,0),gt=Math.min(gt,ft.count));let Vt=gt-Ge;if(Vt<0||Vt===1/0)return;we.setup(X,G,Me,K,Ie);let Ct,Xe=J;if(Ie!==null&&(Ct=x.get(Ie),Xe=le,Xe.setIndex(Ct)),X.isMesh)G.wireframe===!0?(ve.setLineWidth(G.wireframeLinewidth*Et()),Xe.setMode(P.LINES)):Xe.setMode(P.TRIANGLES);else if(X.isLine){let Qt=G.linewidth;Qt===void 0&&(Qt=1),ve.setLineWidth(Qt*Et()),X.isLineSegments?Xe.setMode(P.LINES):X.isLineLoop?Xe.setMode(P.LINE_LOOP):Xe.setMode(P.LINE_STRIP)}else X.isPoints?Xe.setMode(P.POINTS):X.isSprite&&Xe.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Qt=X._multiDrawStarts,ke=X._multiDrawCounts,en=X._multiDrawCount,At=Ie?x.get(Ie).bytesPerElement:1,zn=Qe.get(G).currentProgram.getUniforms();for(let Zt=0;Zt<en;Zt++)zn.setValue(P,"_gl_DrawID",Zt),Xe.render(Qt[Zt]/At,ke[Zt])}else if(X.isInstancedMesh)Xe.renderInstances(Ge,Vt,X.count);else if(K.isInstancedBufferGeometry){let Qt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ke=Math.min(K.instanceCount,Qt);Xe.renderInstances(Ge,Vt,ke)}else Xe.render(Ge,Vt)};function xr(y,N,K,G){V!==null&&y.isNodeMaterial&&V.setObject(G,y),me===!0&&Q.setState(y,K,!1),y.transparent===!0&&y.side===Dn&&y.forceSinglePass===!1?(y.side=sn,y.needsUpdate=!0,yn(y,N,G),y.side=Hi,y.needsUpdate=!0,yn(y,N,G),y.side=Dn):yn(y,N,G)}this.compile=function(y,N,K=null){K===null&&(K=y),V!==null&&V.renderStart(y,N,K),T=ee.get(K),T.init(N),S.push(T),K.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),y!==K&&y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Be=this.localClippingEnabled,me=Q.init(this.clippingPlanes,Be),me===!0&&Q.setGlobalState(this.clippingPlanes,N),V!==null&&ge.render(T.state.shadowsArray,K,N);let G=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let be=X.material;if(be)if(Array.isArray(be))for(let ze=0;ze<be.length;ze++){let Me=be[ze];xr(Me,K,N,X),G.add(Me)}else xr(be,K,N,X),G.add(be)}),T=S.pop(),V!==null&&V.renderEnd(),G},this.compileAsync=function(y,N,K=null){let G=this.compile(y,N,K);return new Promise(X=>{function be(){if(G.forEach(function(ze){let Ie=Qe.get(ze).currentProgram;(Ie===void 0||Ie.isReady())&&G.delete(ze)}),G.size===0){X(y);return}setTimeout(be,10)}pt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let xs=null;function $0(y){xs&&xs(y)}function vs(){jt.stop()}function Ia(){jt.start()}let jt=new Bu;jt.setAnimationLoop($0),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(y){xs=y,ce.setAnimationLoop(y),y===null?jt.stop():jt.start()},ce.addEventListener("sessionstart",vs),ce.addEventListener("sessionend",Ia),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(y,N);let K=ce.enabled===!0&&ce.isPresenting===!0,G=U!==null&&(ae===null||K)&&U.begin(R,ae);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,N,ae),T=ee.get(y,S.length),T.init(N),T.state.textureUnits=rt.getTextureUnits(),S.push(T),Se.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?xe.setFromArrayCamera(N):oe.setFromProjectionMatrix(Se,On,N.reversedDepth),Be=this.localClippingEnabled,me=Q.init(this.clippingPlanes,Be),E=Te.get(y,m.length),E.init(),m.push(E),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let ze=R.xr.getDepthSensingMesh();ze!==null&&vn(ze,N,-1/0,R.sortObjects)}vn(y,N,0,R.sortObjects),E.finish(),V!==null&&V.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Ye,Nt),xt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,xt&&Fe.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),me===!0&&Q.beginShadows();let X=T.state.shadowsArray;if(ge.render(X,y,N),me===!0&&Q.endShadows(),(G&&U.hasRenderPass())===!1){let ze=E.opaque,Me=E.transmissive;if(T.setupLights(),N.isArrayCamera){let Ie=N.cameras;if(Me.length>0)for(let He=0,st=Ie.length;He<st;He++){let ft=Ie[He];vr(ze,Me,y,ft)}xt&&Fe.render(y);for(let He=0,st=Ie.length;He<st;He++){let ft=Ie[He];fn(E,y,ft,ft.viewport)}}else Me.length>0&&vr(ze,Me,y,N),xt&&Fe.render(y),fn(E,y,N)}ae!==null&&q===0&&(rt.updateMultisampleRenderTarget(ae),rt.updateRenderTargetMipmap(ae)),G&&U.end(R),y.isScene===!0&&y.onAfterRender(R,y,N),we.resetDefaultState(),$=-1,ie=null,S.pop(),S.length>0?(T=S[S.length-1],rt.setTextureUnits(T.state.textureUnits),me===!0&&Q.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,V!==null&&V.renderEnd()};function vn(y,N,K,G){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)K=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let ze=N.isArrayCamera?xe:oe;if(!y.frustumCulled||y.intersectsFrustum(ze)){G&&ye.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Se);let Me=he.update(y),Ie=y.material;Ie.visible&&E.push(y,Me,Ie,K,ye.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let ze=N.isArrayCamera?xe:oe;if(!y.frustumCulled||y.intersectsFrustum(ze)){let Me=he.update(y),Ie=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ye.copy(y.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ye.copy(Me.boundingSphere.center)),ye.applyMatrix4(y.matrixWorld).applyMatrix4(Se)),Array.isArray(Ie)){let He=Me.groups;for(let st=0,ft=He.length;st<ft;st++){let Ge=He[st],gt=Ie[Ge.materialIndex];gt&&gt.visible&&E.push(y,Me,gt,K,ye.z,Ge,N)}}else Ie.visible&&E.push(y,Me,Ie,K,ye.z,null,N)}}}let be=y.children;for(let ze=0,Me=be.length;ze<Me;ze++)vn(be[ze],N,K,G)}function fn(y,N,K,G){let{opaque:X,transmissive:be,transparent:ze}=y;T.setupLightsView(K),me===!0&&Q.setGlobalState(R.clippingPlanes,K),G&&ve.viewport(ue.copy(G)),X.length>0&&Ci(X,N,K),be.length>0&&Ci(be,N,K),ze.length>0&&Ci(ze,N,K),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function vr(y,N,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ge=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Cn(1,1,{generateMipmaps:!0,type:Ge?$n:Tn,minFilter:cs,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let be=T.state.transmissionRenderTarget[G.id],ze=G.viewport||ue;be.setSize(ze.z*R.transmissionResolutionScale,ze.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Ie=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(ne),Ce=R.getClearAlpha(),Ce<1&&R.setClearColor(16777215,.5),R.clear(),xt&&Fe.render(K);let st=R.toneMapping;R.toneMapping=ui;let ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),me===!0&&Q.setGlobalState(R.clippingPlanes,G),Ci(y,K,G),rt.updateMultisampleRenderTarget(be),rt.updateRenderTargetMipmap(be),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let gt=0,Vt=N.length;gt<Vt;gt++){let Ct=N[gt],{object:Xe,geometry:Qt,material:ke,group:en}=Ct;if(ke.side===Dn&&Xe.layers.test(G.layers)){let At=ke.side;ke.side=sn,ke.needsUpdate=!0,Dt(Xe,K,G,Qt,ke,en),ke.side=At,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(rt.updateMultisampleRenderTarget(be),rt.updateRenderTargetMipmap(be))}R.setRenderTarget(Me,Ie,He),R.setClearColor(ne,Ce),ft!==void 0&&(G.viewport=ft),R.toneMapping=st}function Ci(y,N,K){let G=N.isScene===!0?N.overrideMaterial:null;for(let X=0,be=y.length;X<be;X++){let ze=y[X],{object:Me,geometry:Ie,group:He}=ze,st=ze.material;st.allowOverride===!0&&G!==null&&(st=G),Me.layers.test(K.layers)&&Dt(Me,N,K,Ie,st,He)}}function Dt(y,N,K,G,X,be){V!==null&&X.isNodeMaterial&&V.setObject(y,X),y.onBeforeRender(R,N,K,G,X,be),y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(R,N,K,G,y,be),X.transparent===!0&&X.side===Dn&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,R.renderBufferDirect(K,N,G,X,y,be),X.side=Hi,X.needsUpdate=!0,R.renderBufferDirect(K,N,G,X,y,be),X.side=Dn):R.renderBufferDirect(K,N,G,X,y,be),y.onAfterRender(R,N,K,G,X,be)}function J0(y){let N=0;for(let K of y)K.texture!==null&&N++;return N}function yn(y,N,K){N.isScene!==!0&&(N=et);let G=Qe.get(y),X=T.state.lights,be=T.state.shadowsArray,ze=X.state.version,Me=se.getParameters(y,X.state,be,N,K,T.state.lightProbeGridArray),Ie=se.getProgramCacheKey(Me),He=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let st=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=w.get(y.envMap||G.environment,st),G.envMapRotation=G.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,He===void 0&&(y.addEventListener("dispose",mt),He=new Map,G.programs=He,G.programVariants=new Map);let ft=He.get(Ie);if(ft!==void 0){if(G.currentProgram===ft&&G.lightsStateVersion===ze)return Un(y,Me),ft}else Me.uniforms=se.getUniforms(y),V!==null&&y.isNodeMaterial&&V.build(y,K,Me),y.onBeforeCompile(Me,R),ft=se.acquireProgram(Me,Ie),He.set(Ie,ft),G.uniforms=Me.uniforms;let Ge=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ge.clippingPlanes=Q.uniform),Un(y,Me),G.needsLights=Ms(y),G.lightsStateVersion=ze,G.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.sunLights.value=X.state.sun,Ge.sunLightShadows.value=X.state.sunShadow,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.sunShadowMatrix.value=X.state.sunShadowMatrix,Ge.sunShadowCascade.value=X.state.sunShadowCascade,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=J0(T.state.lightProbeGridArray),G.currentProgram=ft,G.uniformsList=null,ft}function yr(y,N,K,G,X){let be=Qe.get(y),ze=be.currentProgram.id+","+G+","+X,Me=be.programVariants.get(ze);return Me===void 0?(Me=yn(y,N,K),be.programVariants.set(ze,Me)):(be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=G,be.toneMapping=X),Me}function ys(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=rr.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Un(y,N){let K=Qe.get(y);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function Qn(y,N,K,G,X){N.isScene!==!0&&(N=et),rt.resetTextureUnits();let be=N.fog,ze=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,Me=ae===null?R.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Tt.workingColorSpace,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,He=w.get(G.envMap||ze,Ie),st=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ft=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ge=!!K.morphAttributes.position,gt=!!K.morphAttributes.normal,Vt=!!K.morphAttributes.color,Ct=ui;G.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let Xe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Qt=Xe!==void 0?Xe.length:0,ke=Qe.get(G),en=T.state.lights;if(me===!0&&(Be===!0||y!==ie)){let Pt=y===ie&&G.id===$;Q.setState(G,y,Pt)}let At=!1,zn=!1;G.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==en.state.version||X.isBatchedMesh&&ke.batching===!1||!X.isBatchedMesh&&ke.batching===!0||X.isBatchedMesh&&ke.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ke.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ke.instancing===!1||!X.isInstancedMesh&&ke.instancing===!0||X.isSkinnedMesh&&ke.skinning===!1||!X.isSkinnedMesh&&ke.skinning===!0||X.isInstancedMesh&&ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ke.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ke.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ke.instancingMorph===!1&&X.morphTexture!==null||ke.envMap!==He||G.fog===!0&&ke.fog!==be||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Q.numPlanes||ke.numIntersection!==Q.numIntersection)||ke.vertexAlphas!==st||ke.vertexTangents!==ft||ke.morphTargets!==Ge||ke.morphNormals!==gt||ke.morphColors!==Vt||ke.morphTargetsCount!==Qt||ke.numLightProbeGrids!==J0(T.state.lightProbeGridArray)?At=!0:(ke.outputColorSpace!==Me||ke.toneMapping!==Ct)&&(zn=!0):(At=!0,ke.__version=G.version);let Zt=ke.currentProgram;(At===!0||zn===!0)&&(Zt=zn===!0?yr(G,N,X,Me,Ct):yn(G,N,X),V&&G.isNodeMaterial&&V.onUpdateProgram(G,Zt,ke));let ei=!1,Mn=!1,Gn=!1,bt=Zt.getUniforms(),qt=ke.uniforms;if(ve.useProgram(Zt.program)&&(ei=!0,Mn=!0,Gn=!0),G.id!==$&&($=G.id,Mn=!0),ei||ie!==y){ve.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),bt.setValue(P,"projectionMatrix",y.projectionMatrix),bt.setValue(P,"viewMatrix",y.matrixWorldInverse);let Yt=bt.map.cameraPosition;Yt!==void 0&&Yt.setValue(P,lt.setFromMatrixPosition(y.matrixWorld)),Rt.logarithmicDepthBuffer&&bt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&bt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),ie!==y&&(ie=y,Mn=!0,Gn=!0)}if(ke.needsLights&&(en.state.sunShadowMap.length>0&&bt.setValue(P,"sunShadowMap",en.state.sunShadowMap,rt),en.state.directionalShadowMap.length>0&&bt.setValue(P,"directionalShadowMap",en.state.directionalShadowMap,rt),en.state.spotShadowMap.length>0&&bt.setValue(P,"spotShadowMap",en.state.spotShadowMap,rt),en.state.pointShadowMap.length>0&&bt.setValue(P,"pointShadowMap",en.state.pointShadowMap,rt)),X.isSkinnedMesh){bt.setOptional(P,X,"bindMatrix"),bt.setOptional(P,X,"bindMatrixInverse");let Pt=X.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),bt.setValue(P,"boneTexture",Pt.boneTexture,rt))}X.isBatchedMesh&&(bt.setOptional(P,X,"batchingTexture"),bt.setValue(P,"batchingTexture",X._matricesTexture,rt),bt.setOptional(P,X,"batchingIdTexture"),bt.setValue(P,"batchingIdTexture",X._indirectTexture,rt),bt.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&bt.setValue(P,"batchingColorTexture",X._colorsTexture,rt));let Sn=K.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&L.update(X,K,Zt),(Mn||ke.receiveShadow!==X.receiveShadow)&&(ke.receiveShadow=X.receiveShadow,bt.setValue(P,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(qt.envMapIntensity.value=N.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=wg()),Mn){if(bt.setValue(P,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&Ji(qt,Gn),be&&G.fog===!0&&_e.refreshFogUniforms(qt,be),_e.refreshMaterialUniforms(qt,G,Le,Ze,T.state.transmissionRenderTarget[y.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Pt=M,Yt=0;for(let bn of T.state.lightProbeGridArray)bn.texture!==null&&(Pt.textures[Yt]=bn.texture,Pt.min[Yt]=bn.boundingBox.min,Pt.max[Yt]=bn.boundingBox.max,Pt.resolution[Yt]=bn.resolution,Pt.intensity[Yt]=bn.intensity,Yt++);for(let bn in Pt)Pt[bn].length=Yt;qt.probesSH.value=Pt.textures,qt.probesMin.value=Pt.min,qt.probesMax.value=Pt.max,qt.probesResolution.value=Pt.resolution,qt.probesIntensity.value=Pt.intensity}rr.upload(P,ys(ke),qt,rt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(rr.upload(P,ys(ke),qt,rt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&bt.setValue(P,"center",X.center),bt.setValue(P,"modelViewMatrix",X.modelViewMatrix),bt.setValue(P,"normalMatrix",X.normalMatrix),bt.setValue(P,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Pt=G.uniformsGroups;for(let Yt=0,bn=Pt.length;Yt<bn;Yt++){let Ss=Pt[Yt];Ee.update(Ss,Zt),Ee.bind(Ss,Zt)}}return Zt}function Ji(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Ms(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(y,N,K){let G=Qe.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Qe.get(y.texture).__webglTexture=N,Qe.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let K=Qe.get(y);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,K=0){ae=y,te=N,q=K;let G=null,X=!1,be=!1;if(y){let Me=Qe.get(y);if(Me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(P.FRAMEBUFFER,Me.__webglFramebuffer),ue.copy(y.viewport),Pe.copy(y.scissor),nt=y.scissorTest,ve.viewport(ue),ve.scissor(Pe),ve.setScissorTest(nt),$=-1;return}else if(Me.__webglFramebuffer===void 0)rt.setupRenderTarget(y);else if(Me.__hasExternalTextures)rt.rebindTextures(y,Qe.get(y.texture).__webglTexture,Qe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let st=y.depthTexture;if(Me.__boundDepthTexture!==st){if(st!==null&&Qe.has(st)&&(y.width!==st.image.width||y.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(y)}}let Ie=y.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);let He=Qe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(He[N])?G=He[N][K]:G=He[N],X=!0):y.samples>0&&rt.useMultisampledRTT(y)===!1?G=Qe.get(y).__webglMultisampledFramebuffer:Array.isArray(He)?G=He[K]:G=He,ue.copy(y.viewport),Pe.copy(y.scissor),nt=y.scissorTest}else ue.copy(je).multiplyScalar(Le).round(),Pe.copy(it).multiplyScalar(Le).round(),nt=St;if(K!==0&&(G=O),ve.bindFramebuffer(P.FRAMEBUFFER,G)&&ve.drawBuffers(y,G),ve.viewport(ue),ve.scissor(Pe),ve.setScissorTest(nt),X){let Me=Qe.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,K)}else if(be){let Me=N;for(let Ie=0;Ie<y.textures.length;Ie++){let He=Qe.get(y.textures[Ie]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ie,He.__webglTexture,K,Me)}}else if(y!==null&&K!==0){let Me=Qe.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,K)}$=-1};function Ii(y){let N=Qe.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=Rt.textureFormatReadable(y.format),N.__typeReadable=Rt.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,K,G,X,be,ze,Me=0){if(!(y&&y.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Qe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let He=ve.getBoundFramebuffer(P.READ_FRAMEBUFFER);ve.bindFramebuffer(P.READ_FRAMEBUFFER,Ie);try{let st=y.textures[Me],ft=st.format,Ge=st.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me);let gt=Ii(st);if(gt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-G&&K>=0&&K<=y.height-X&&P.readPixels(N,K,G,X,de.convert(ft),de.convert(Ge),be)}finally{ve.bindFramebuffer(P.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(y,N,K,G,X,be,ze,Me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Qe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(N>=0&&N<=y.width-G&&K>=0&&K<=y.height-X){let He=ve.getBoundFramebuffer(P.READ_FRAMEBUFFER);ve.bindFramebuffer(P.READ_FRAMEBUFFER,Ie);let st=y.textures[Me],ft=st.format,Ge=st.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me);let gt=Ii(st);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.bufferData(P.PIXEL_PACK_BUFFER,be.byteLength,P.STREAM_READ),P.readPixels(N,K,G,X,de.convert(ft),de.convert(Ge),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(P.READ_FRAMEBUFFER,He);let Ct=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await lu(P,Ct,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,be),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Vt),P.deleteSync(Ct),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,K=0){let G=Math.pow(2,-K),X=Math.floor(y.image.width*G),be=Math.floor(y.image.height*G),ze=N!==null?N.x:0,Me=N!==null?N.y:0;rt.setTexture2D(y,0),ve.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,ze,Me,X,be),ve.unbindTexture()},this.copyTextureToTexture=function(y,N,K=null,G=null,X=0,be=0){let ze,Me,Ie,He,st,ft,Ge,gt,Vt,Ct=y.isCompressedTexture?y.mipmaps[be]:y.image;if(K!==null)ze=K.max.x-K.min.x,Me=K.max.y-K.min.y,Ie=K.isBox3?K.max.z-K.min.z:1,He=K.min.x,st=K.min.y,ft=K.isBox3?K.min.z:0;else{let bt=Math.pow(2,-X);ze=Math.floor(y.width*bt),Me=Math.floor(y.height*bt),y.isDataArrayTexture?Ie=Ct.depth:y.isData3DTexture?Ie=Math.floor(Ct.depth*bt):Ie=1,He=0,st=0,ft=0}G!==null?(Ge=G.x,gt=G.y,Vt=G.z):(Ge=0,gt=0,Vt=0);let Xe=de.convert(N.format),Qt=de.convert(N.type),ke;N.isData3DTexture?(rt.setTexture3D(N,0),ke=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(rt.setTexture2DArray(N,0),ke=P.TEXTURE_2D_ARRAY):(rt.setTexture2D(N,0),ke=P.TEXTURE_2D),ve.activeTexture(P.TEXTURE0),ve.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),ve.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ve.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let en=ve.getParameter(P.UNPACK_ROW_LENGTH),At=ve.getParameter(P.UNPACK_IMAGE_HEIGHT),zn=ve.getParameter(P.UNPACK_SKIP_PIXELS),Zt=ve.getParameter(P.UNPACK_SKIP_ROWS),ei=ve.getParameter(P.UNPACK_SKIP_IMAGES);ve.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),ve.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),ve.pixelStorei(P.UNPACK_SKIP_PIXELS,He),ve.pixelStorei(P.UNPACK_SKIP_ROWS,st),ve.pixelStorei(P.UNPACK_SKIP_IMAGES,ft);let Mn=y.isDataArrayTexture||y.isData3DTexture,Gn=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let bt=Qe.get(y),qt=Qe.get(N),Sn=Qe.get(bt.__renderTarget),Pt=Qe.get(qt.__renderTarget);ve.bindFramebuffer(P.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Yt=0;Yt<Ie;Yt++)Mn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qe.get(y).__webglTexture,X,ft+Yt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qe.get(N).__webglTexture,be,Vt+Yt)),P.blitFramebuffer(He,st,He+ze,st+Me,Ge,gt,Ge+ze,gt+Me,P.DEPTH_BUFFER_BIT,P.NEAREST);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Qe.has(y)){let bt=Qe.get(y),qt=Qe.get(N);ve.bindFramebuffer(P.READ_FRAMEBUFFER,W),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,Y);for(let Sn=0;Sn<Ie;Sn++)Mn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.__webglTexture,X,ft+Sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bt.__webglTexture,X),Gn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qt.__webglTexture,be,Vt+Sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qt.__webglTexture,be),X!==0?P.blitFramebuffer(He,st,He+ze,st+Me,Ge,gt,Ge+ze,gt+Me,P.COLOR_BUFFER_BIT,P.NEAREST):Gn?P.copyTexSubImage3D(ke,be,Ge,gt,Vt+Sn,He,st,ze,Me):P.copyTexSubImage2D(ke,be,Ge,gt,He,st,ze,Me);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Gn?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(ke,be,Ge,gt,Vt,ze,Me,Ie,Xe,Qt,Ct.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(ke,be,Ge,gt,Vt,Ct.width,Ct.height,Ie,Xe,Ct.data):P.texSubImage3D(ke,be,Ge,gt,Vt,ze,Me,Ie,Xe,Qt,Ct):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,be,Ge,gt,ze,Me,Xe,Qt,Ct.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,be,Ge,gt,Ct.width,Ct.height,Xe,Ct.data):P.texSubImage2D(P.TEXTURE_2D,be,Ge,gt,ze,Me,Xe,Qt,Ct);ve.pixelStorei(P.UNPACK_ROW_LENGTH,en),ve.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At),ve.pixelStorei(P.UNPACK_SKIP_PIXELS,zn),ve.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),ve.pixelStorei(P.UNPACK_SKIP_IMAGES,ei),be===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&P.generateMipmap(ke),ve.unbindTexture()},this.initRenderTarget=function(y){Qe.get(y).__webglFramebuffer===void 0&&rt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?rt.setTextureCube(y,0):y.isData3DTexture?rt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?rt.setTexture2DArray(y,0):rt.setTexture2D(y,0),ve.unbindTexture()},this.resetState=function(){te=0,q=0,ae=null,ve.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var qi={A:{en:.969,k:[[[[.64,-.055],[.596,-.033],[.564,.116],[.38,.114],[.351,-.032],[.306,-.055],[.003,-.055],[-.022,-.049],[-.051,-.009],[.253,1.016],[.273,1.044],[.306,1.055],[.68,1.055],[.713,1.044],[.733,1.015],[1.008,-.011],[.978,-.049],[.954,-.055]]]],b:[[[[.64,0],[.611,.17],[.459,.173],[.332,.167],[.306,0],[.003,0],[.306,1],[.68,1],[.954,0]],[[.496,.723],[.478,.723],[.391,.396],[.478,.394],[.564,.396]]]],p:[{h:[[[.042,.13],[.236,.77],[.275,.696],[.32,.573],[.36,.437],[.286,.364],[.138,.216]]],d:[[1,0,0,0,0,0,0]],m:[.215,.449],a:.075},{h:[[[.003,0],[.003,0],[.042,.13],[.042,.13],[.042,.13],[.138,.216],[.138,.216],[.286,.364],[.36,.437],[.36,.437],[.36,.437],[.372,.396],[.372,.396],[.421,.27],[.421,.27],[.421,.27],[.459,.215],[.489,.172],[.489,.172],[.489,.172],[.459,.173],[.459,.173],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.306,0],[.306,0],[.306,0],[.003,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.242,.171],a:.099},{h:[[[.64,0],[.611,.17],[.489,.172],[.459,.215],[.477,.221],[.688,.323],[.837,.427],[.954,0]]],d:[[1,1,0,0,0,0,1,1]],m:[.748,.176],a:.113},{h:[[[.715,.874],[.837,.427],[.688,.323],[.477,.221],[.459,.215],[.421,.27],[.372,.396],[.36,.437],[.414,.49],[.418,.498],[.391,.396],[.478,.394],[.564,.396],[.51,.657],[.511,.659],[.66,.798]]],d:[[1,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0]],m:[.629,.505],a:.141},{h:[[[.236,.77],[.306,1],[.68,1],[.715,.874],[.66,.798],[.511,.659],[.51,.657],[.496,.723],[.478,.723],[.418,.498],[.414,.49],[.36,.437],[.32,.573],[.275,.696]]],d:[[1,1,1,0,0,1,1,1,1,1,0,0,0,0]],m:[.451,.804],a:.15}]},B:{en:.972,k:[[[[.863,.525],[.947,.446],[.983,.353],[.988,.287],[.976,.19],[.951,.13],[.914,.077],[.86,.03],[.731,-.029],[.524,-.063],[.09,-.055],[.044,-.025],[.053,.295],[.038,.999],[.065,1.047],[.61,1.054],[.732,1.031],[.833,.984],[.883,.942],[.925,.883],[.946,.826],[.956,.749],[.938,.637]],[[.562,.315],[.521,.34],[.436,.339],[.438,.251],[.543,.26],[.56,.278]],[[.446,.74],[.443,.645],[.493,.643],[.517,.656],[.53,.688],[.525,.723]]]],b:[[[[.928,.23],[.922,.203],[.913,.178],[.902,.154],[.888,.132],[.871,.112],[.852,.093],[.83,.076],[.806,.061],[.75,.035],[.718,.024],[.647,.007],[.608,.001],[.521,-.008],[.474,-.01],[.304,-.009],[.093,0],[.108,.294],[.093,1],[.539,1.002],[.604,.999],[.635,.996],[.691,.985],[.717,.978],[.764,.96],[.805,.936],[.84,.907],[.867,.874],[.877,.855],[.892,.815],[.897,.793],[.901,.745],[.9,.715],[.895,.686],[.887,.659],[.876,.633],[.862,.608],[.845,.585],[.825,.565],[.802,.546],[.776,.529],[.748,.515],[.802,.496],[.846,.472],[.87,.453],[.898,.421],[.918,.383],[.93,.339],[.934,.289],[.932,.259]],[[.619,.315],[.615,.333],[.61,.344],[.594,.363],[.572,.379],[.532,.396],[.382,.393],[.38,.325],[.385,.199],[.458,.194],[.496,.193],[.519,.196],[.54,.2],[.568,.211],[.583,.221],[.597,.233],[.611,.255],[.618,.281]],[[.393,.796],[.386,.592],[.502,.587],[.526,.597],[.552,.613],[.566,.628],[.576,.645],[.581,.659],[.585,.682],[.585,.711],[.582,.73],[.576,.746],[.567,.76],[.555,.771],[.54,.779],[.507,.788],[.463,.794]]]],p:[{h:[[[.093,0],[.093,0],[.098,.102],[.102,.17],[.102,.17],[.102,.17],[.168,.174],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.377,.312],[.377,.312],[.377,.312],[.381,.312],[.381,.312],[.381,.312],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.458,.194],[.458,.194],[.496,.193],[.496,.193],[.519,.196],[.519,.196],[.54,.2],[.54,.2],[.54,.2],[.557,.207],[.557,.207],[.557,.207],[.61,.114],[.61,.114],[.61,.114],[.624,.003],[.624,.003],[.624,.003],[.608,.001],[.608,.001],[.521,-.008],[.521,-.008],[.474,-.01],[.474,-.01],[.304,-.009],[.304,-.009],[.093,-0]]],d:[[1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.355,.102],a:.109},{h:[[[.928,.23],[.922,.203],[.913,.178],[.902,.154],[.888,.132],[.871,.112],[.852,.093],[.83,.076],[.806,.061],[.75,.035],[.718,.024],[.647,.007],[.624,.003],[.61,.114],[.557,.207],[.568,.211],[.583,.221],[.597,.233],[.611,.255],[.618,.281],[.619,.315],[.615,.333],[.61,.344],[.594,.363],[.579,.374],[.632,.399],[.808,.432],[.876,.445],[.898,.421],[.918,.383],[.93,.339],[.934,.289],[.932,.259]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1]],m:[.754,.236],a:.117},{h:[[[.579,.374],[.572,.379],[.532,.396],[.4,.393],[.396,.397],[.366,.477],[.509,.55],[.625,.655],[.727,.803],[.847,.899],[.867,.874],[.877,.855],[.892,.815],[.897,.793],[.901,.745],[.9,.715],[.895,.686],[.887,.659],[.876,.633],[.862,.608],[.845,.585],[.825,.565],[.802,.546],[.776,.529],[.748,.515],[.802,.496],[.846,.472],[.87,.453],[.876,.445],[.808,.432],[.632,.399]]],d:[[1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.686,.587],a:.131},{h:[[[.093,1],[.093,1],[.139,1],[.139,1],[.139,1],[.188,.894],[.188,.894],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.374,.624],[.374,.624],[.374,.624],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.366,.477],[.396,.397],[.396,.397],[.396,.397],[.396,.397],[.396,.397],[.4,.393],[.4,.393],[.4,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.392],[.382,.392],[.38,.325],[.38,.325],[.381,.312],[.381,.312],[.381,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.208,.176],[.208,.176],[.208,.176],[.168,.174],[.102,.17],[.102,.17],[.102,.17],[.108,.294],[.108,.294],[.093,1]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1]],m:[.214,.525],a:.159},{h:[[[.139,1],[.539,1.002],[.604,.999],[.635,.996],[.691,.985],[.717,.978],[.764,.96],[.805,.936],[.84,.907],[.847,.899],[.727,.803],[.625,.655],[.509,.55],[.366,.477],[.36,.493],[.374,.624],[.269,.695],[.188,.894]],[[.393,.796],[.386,.592],[.502,.587],[.526,.597],[.552,.613],[.566,.628],[.576,.645],[.581,.659],[.585,.682],[.585,.711],[.582,.73],[.576,.746],[.567,.76],[.555,.771],[.54,.779],[.507,.788],[.463,.794]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.473,.838],a:.169}]},C:{en:.794,k:[[[[.811,1.028],[.847,.991],[.848,.964],[.787,.698],[.725,.662],[.588,.704],[.471,.7],[.425,.65],[.409,.527],[.424,.392],[.469,.318],[.507,.3],[.576,.295],[.749,.327],[.816,.281],[.797,.007],[.784,-.023],[.757,-.041],[.67,-.061],[.477,-.071],[.332,-.049],[.21,-0],[.141,.048],[.062,.137],[.02,.216],[-.016,.341],[-.029,.49],[-.023,.595],[.007,.73],[.046,.815],[.095,.888],[.187,.973],[.348,1.047],[.445,1.066],[.598,1.07]]]],b:[[[[.794,.975],[.742,.73],[.722,.717],[.688,.733],[.65,.746],[.598,.759],[.559,.764],[.532,.765],[.496,.763],[.48,.76],[.451,.751],[.425,.738],[.414,.73],[.396,.71],[.388,.698],[.374,.671],[.369,.655],[.361,.618],[.356,.575],[.354,.527],[.356,.47],[.362,.42],[.371,.376],[.385,.339],[.393,.323],[.412,.295],[.435,.273],[.463,.257],[.479,.251],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.598,-.014],[.527,-.017],[.479,-.016],[.432,-.012],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.128,.14],[.107,.17],[.088,.201],[.072,.236],[.058,.272],[.046,.311],[.038,.353],[.031,.397],[.028,.443],[.026,.491],[.028,.54],[.032,.587],[.038,.632],[.048,.674],[.06,.714],[.075,.751],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.22,.929],[.253,.95],[.288,.967],[.325,.983],[.364,.995],[.406,1.005],[.45,1.011],[.496,1.016],[.544,1.017],[.597,1.015],[.648,1.01],[.698,1.002],[.747,.99]]]],p:[{h:[[[.529,-.017],[.527,-.017],[.479,-.016],[.432,-.012],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.14,.126],[.24,.204],[.355,.267],[.388,.27],[.385,.187],[.462,.097],[.526,-.014]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.334,.109],a:.057},{h:[[[.434,.275],[.435,.273],[.463,.257],[.479,.251],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.598,-.014],[.529,-.017],[.526,-.014],[.462,.097],[.385,.187],[.388,.27]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.592,.137],a:.082},{h:[[[.794,.975],[.742,.73],[.722,.717],[.688,.733],[.65,.746],[.598,.759],[.559,.764],[.532,.765],[.496,.763],[.48,.76],[.451,.751],[.425,.738],[.414,.73],[.396,.71],[.388,.698],[.374,.671],[.369,.655],[.361,.618],[.356,.575],[.354,.527],[.356,.47],[.362,.42],[.371,.376],[.385,.339],[.393,.323],[.412,.295],[.434,.275],[.388,.27],[.39,.322],[.298,.486],[.216,.59],[.234,.613],[.306,.709],[.375,.795],[.556,.933],[.706,1],[.747,.99]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1]],m:[.523,.766],a:.102},{h:[[[.078,.757],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.22,.929],[.253,.95],[.288,.967],[.325,.983],[.364,.995],[.406,1.005],[.45,1.011],[.496,1.016],[.544,1.017],[.597,1.015],[.648,1.01],[.698,1.002],[.706,1],[.556,.933],[.375,.795],[.306,.709],[.234,.613],[.216,.59],[.15,.672]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0]],m:[.323,.849],a:.102},{h:[[[.078,.757],[.078,.757],[.15,.672],[.15,.672],[.216,.59],[.298,.486],[.298,.486],[.298,.486],[.39,.322],[.39,.322],[.39,.322],[.388,.27],[.388,.27],[.388,.27],[.355,.267],[.355,.267],[.355,.267],[.355,.267],[.355,.267],[.24,.204],[.24,.204],[.24,.204],[.14,.126],[.14,.126],[.14,.126],[.128,.14],[.128,.14],[.107,.17],[.107,.17],[.088,.201],[.088,.201],[.072,.236],[.072,.236],[.058,.272],[.058,.272],[.046,.311],[.046,.311],[.038,.353],[.038,.353],[.031,.397],[.031,.397],[.028,.431],[.028,.443],[.028,.443],[.026,.491],[.026,.492],[.028,.54],[.028,.54],[.032,.587],[.032,.587],[.038,.632],[.038,.632],[.048,.674],[.048,.674],[.06,.714],[.06,.714],[.075,.751],[.075,.751],[.078,.757]]],d:[[1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.173,.413],a:.13}]},Ç:{en:.794,k:[[[[.349,-.117],[.359,-.055],[.248,-.019],[.141,.048],[.062,.137],[.006,.253],[-.023,.389],[-.027,.542],[-.015,.644],[.024,.772],[.069,.853],[.152,.946],[.223,.996],[.308,1.035],[.441,1.066],[.546,1.072],[.679,1.061],[.811,1.028],[.847,.991],[.848,.964],[.787,.698],[.726,.662],[.588,.705],[.49,.706],[.435,.67],[.412,.59],[.416,.429],[.435,.362],[.467,.318],[.509,.299],[.576,.295],[.749,.327],[.816,.281],[.797,.007],[.784,-.023],[.757,-.041],[.65,-.064],[.687,-.1],[.714,-.159],[.705,-.258],[.642,-.335],[.566,-.368],[.471,-.376],[.358,-.349],[.302,-.31],[.296,-.276],[.313,-.16]]]],b:[[[[.742,.73],[.722,.717],[.669,.74],[.639,.749],[.598,.759],[.569,.763],[.532,.765],[.48,.76],[.451,.751],[.437,.745],[.425,.738],[.405,.721],[.388,.698],[.374,.671],[.369,.655],[.358,.597],[.354,.552],[.356,.47],[.362,.42],[.371,.376],[.385,.339],[.402,.308],[.423,.284],[.435,.273],[.463,.257],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.62,-.012],[.551,-.017],[.543,-.065],[.602,-.098],[.621,-.111],[.641,-.129],[.655,-.153],[.662,-.175],[.663,-.203],[.656,-.234],[.647,-.253],[.626,-.278],[.608,-.292],[.576,-.308],[.551,-.316],[.523,-.32],[.478,-.321],[.434,-.316],[.406,-.308],[.378,-.298],[.351,-.284],[.368,-.168],[.38,-.164],[.399,-.179],[.419,-.191],[.44,-.2],[.462,-.206],[.473,-.207],[.486,-.205],[.494,-.199],[.497,-.19],[.496,-.178],[.486,-.166],[.402,-.121],[.423,-.01],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.128,.14],[.107,.17],[.088,.201],[.072,.236],[.058,.272],[.046,.311],[.038,.353],[.031,.397],[.028,.443],[.026,.491],[.028,.54],[.032,.587],[.038,.632],[.048,.674],[.06,.714],[.075,.751],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.22,.929],[.253,.95],[.288,.967],[.325,.983],[.364,.995],[.406,1.005],[.45,1.011],[.496,1.016],[.544,1.017],[.597,1.015],[.673,1.007],[.747,.99],[.794,.975]]]],p:[{h:[[[.464,.257],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.62,-.012],[.551,-.017],[.543,-.065],[.602,-.098],[.621,-.111],[.641,-.129],[.655,-.153],[.662,-.175],[.663,-.203],[.656,-.234],[.647,-.253],[.626,-.278],[.608,-.292],[.605,-.294],[.6,-.269],[.544,-.101],[.507,.041],[.477,.237]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.621,.071],a:.082},{h:[[[.032,.395],[.031,.397],[.028,.443],[.026,.491],[.028,.54],[.032,.587],[.038,.632],[.048,.674],[.06,.714],[.075,.751],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.192,.907],[.287,.755],[.328,.64],[.221,.531],[.093,.451]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.16,.655],a:.085},{h:[[[.032,.395],[.032,.395],[.093,.451],[.093,.451],[.093,.451],[.221,.531],[.221,.531],[.221,.531],[.328,.64],[.378,.691],[.378,.691],[.378,.691],[.385,.693],[.385,.693],[.385,.693],[.374,.671],[.374,.671],[.369,.655],[.369,.655],[.358,.597],[.358,.597],[.355,.565],[.354,.552],[.354,.552],[.356,.47],[.356,.47],[.362,.42],[.362,.42],[.371,.376],[.371,.376],[.385,.339],[.385,.339],[.385,.339],[.385,.338],[.385,.338],[.385,.338],[.375,.321],[.375,.321],[.375,.321],[.227,.214],[.227,.214],[.135,.133],[.135,.133],[.135,.133],[.128,.14],[.128,.14],[.107,.17],[.107,.17],[.088,.201],[.088,.201],[.072,.236],[.072,.236],[.058,.272],[.058,.272],[.046,.311],[.046,.311],[.038,.353],[.038,.353],[.032,.395]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.217,.38],a:.1},{h:[[[.385,.338],[.402,.308],[.423,.284],[.435,.273],[.463,.257],[.464,.257],[.477,.237],[.507,.041],[.544,-.101],[.6,-.269],[.605,-.294],[.576,-.308],[.551,-.316],[.523,-.32],[.478,-.321],[.434,-.316],[.406,-.308],[.378,-.298],[.351,-.284],[.368,-.168],[.38,-.164],[.399,-.179],[.419,-.191],[.44,-.2],[.462,-.206],[.473,-.207],[.486,-.205],[.494,-.199],[.497,-.19],[.496,-.178],[.486,-.166],[.402,-.121],[.423,-.01],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.135,.133],[.227,.214],[.375,.321]]],d:[[1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.401,.014],a:.128},{h:[[[.192,.907],[.192,.907],[.22,.929],[.22,.929],[.253,.95],[.253,.95],[.288,.967],[.288,.967],[.325,.983],[.325,.983],[.364,.995],[.364,.995],[.406,1.005],[.406,1.005],[.45,1.011],[.45,1.011],[.496,1.016],[.496,1.016],[.544,1.017],[.544,1.017],[.597,1.015],[.597,1.015],[.673,1.007],[.673,1.007],[.747,.99],[.747,.99],[.794,.975],[.794,.975],[.794,.975],[.78,.907],[.742,.73],[.742,.73],[.742,.73],[.722,.717],[.722,.717],[.722,.717],[.669,.74],[.669,.74],[.639,.749],[.639,.749],[.598,.759],[.598,.759],[.594,.759],[.569,.763],[.569,.763],[.532,.765],[.532,.765],[.532,.765],[.48,.76],[.48,.76],[.48,.76],[.451,.751],[.451,.751],[.437,.745],[.437,.745],[.425,.738],[.425,.738],[.425,.738],[.405,.721],[.405,.721],[.405,.721],[.388,.699],[.388,.698],[.388,.698],[.385,.693],[.385,.693],[.385,.693],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.328,.64],[.328,.64],[.328,.64],[.287,.755],[.287,.755],[.287,.755],[.192,.907]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.503,.869],a:.141}]},D:{en:1.028,k:[[[[1.055,.487],[1.032,.331],[.981,.199],[.902,.09],[.796,.008],[.673,-.043],[.525,-.067],[.33,-.067],[.063,-.046],[.038,.003],[.053,.295],[.045,1.027],[.092,1.055],[.589,1.06],[.717,1.041],[.828,.997],[.924,.923],[1.008,.798],[1.045,.675]],[[.622,.486],[.613,.606],[.59,.678],[.548,.707],[.456,.707],[.448,.278],[.545,.273],[.588,.298],[.61,.346]]]],b:[[[[1,.489],[.996,.439],[.989,.392],[.98,.347],[.967,.304],[.952,.265],[.934,.227],[.914,.192],[.89,.16],[.864,.13],[.835,.103],[.804,.078],[.771,.057],[.735,.038],[.697,.022],[.656,.009],[.613,-.001],[.568,-.008],[.52,-.012],[.47,-.014],[.332,-.012],[.093,0],[.108,.294],[.093,1],[.544,1.006],[.587,1.005],[.628,1.001],[.667,.995],[.704,.987],[.739,.976],[.772,.963],[.803,.947],[.832,.93],[.859,.909],[.883,.886],[.906,.861],[.926,.834],[.944,.805],[.959,.774],[.972,.74],[.983,.705],[.991,.667],[.997,.627],[1,.585],[1.002,.541]],[[.677,.487],[.673,.566],[.667,.615],[.662,.643],[.646,.689],[.636,.708],[.619,.73],[.605,.742],[.589,.751],[.562,.76],[.541,.764],[.483,.765],[.402,.759],[.391,.325],[.394,.229],[.487,.218],[.543,.217],[.556,.219],[.581,.226],[.593,.231],[.613,.245],[.631,.263],[.646,.287],[.653,.301],[.663,.333],[.674,.392],[.677,.439]]]],p:[{h:[[[.655,.308],[.663,.333],[.674,.392],[.677,.439],[.677,.487],[.673,.566],[.667,.615],[.662,.643],[.646,.689],[.64,.701],[.786,.803],[.872,.897],[.883,.886],[.906,.861],[.926,.834],[.944,.805],[.959,.774],[.972,.74],[.983,.705],[.991,.667],[.993,.654],[.874,.542],[.73,.397]]],d:[[1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.806,.643],a:.1},{h:[[[.238,1.002],[.544,1.006],[.587,1.005],[.628,1.001],[.667,.995],[.704,.987],[.739,.976],[.772,.963],[.803,.947],[.832,.93],[.859,.909],[.872,.897],[.786,.803],[.64,.701],[.636,.708],[.619,.73],[.605,.742],[.589,.751],[.562,.76],[.541,.764],[.483,.765],[.402,.759],[.398,.615],[.297,.818]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0]],m:[.536,.873],a:.136},{h:[[[.093,0],[.093,0],[.107,.273],[.107,.273],[.107,.273],[.223,.35],[.223,.35],[.223,.35],[.336,.457],[.336,.457],[.396,.505],[.396,.505],[.396,.505],[.391,.325],[.391,.325],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.487,.218],[.487,.218],[.491,.218],[.491,.218],[.491,.218],[.503,.152],[.523,.039],[.523,.039],[.523,.039],[.523,.039],[.55,-.01],[.55,-.01],[.55,-.01],[.52,-.012],[.52,-.012],[.47,-.014],[.47,-.014],[.344,-.012],[.332,-.012],[.332,-.012],[.093,-0]]],d:[[1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.301,.172],a:.141},{h:[[[.107,.273],[.108,.294],[.093,1],[.238,1.002],[.297,.818],[.398,.615],[.396,.505],[.336,.457],[.223,.35]]],d:[[1,1,1,0,0,1,0,0,0]],m:[.216,.651],a:.15},{h:[[[.491,.218],[.491,.218],[.543,.217],[.543,.217],[.543,.217],[.556,.219],[.556,.219],[.581,.226],[.581,.226],[.581,.226],[.582,.226],[.593,.231],[.593,.231],[.593,.231],[.613,.245],[.613,.245],[.613,.245],[.631,.263],[.631,.263],[.631,.263],[.646,.287],[.646,.287],[.653,.301],[.653,.301],[.655,.308],[.655,.308],[.655,.308],[.73,.397],[.73,.397],[.874,.542],[.874,.542],[.993,.654],[.993,.654],[.993,.654],[.997,.627],[.997,.627],[1,.585],[1,.585],[1.002,.541],[1.002,.541],[1,.489],[1,.489],[.996,.439],[.996,.439],[.989,.392],[.989,.392],[.98,.347],[.98,.347],[.967,.304],[.967,.304],[.952,.265],[.952,.265],[.934,.227],[.934,.227],[.914,.192],[.914,.192],[.89,.16],[.89,.16],[.864,.13],[.864,.13],[.835,.103],[.835,.103],[.804,.078],[.804,.078],[.771,.057],[.771,.057],[.735,.038],[.735,.038],[.697,.022],[.697,.022],[.656,.009],[.656,.009],[.613,-.001],[.613,-.001],[.568,-.008],[.568,-.008],[.55,-.01],[.55,-.01],[.55,-.01],[.523,.039],[.523,.039],[.523,.039],[.503,.152],[.491,.218]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.775,.269],a:.159}]},E:{en:.836,k:[[[[.797,.302],[.842,.281],[.871,.221],[.852,-.005],[.824,-.048],[.064,-.047],[.038,.003],[.053,.295],[.038,.999],[.065,1.047],[.81,1.055],[.853,1.034],[.882,.973],[.862,.748],[.832,.704],[.456,.707],[.455,.676],[.736,.676],[.773,.638],[.784,.6],[.757,.348],[.71,.324],[.446,.328],[.447,.293]]]],b:[[[[.799,.247],[.816,.226],[.798,0],[.093,0],[.108,.294],[.093,1],[.81,1],[.827,.978],[.807,.753],[.561,.762],[.402,.762],[.399,.621],[.552,.621],[.713,.626],[.73,.604],[.711,.379],[.532,.383],[.393,.383],[.391,.325],[.394,.238],[.543,.238]]]],p:[{h:[[[.441,.621],[.441,.621],[.552,.621],[.552,.621],[.713,.626],[.713,.626],[.713,.626],[.73,.604],[.73,.604],[.73,.604],[.728,.584],[.711,.379],[.711,.379],[.711,.379],[.571,.382],[.571,.382],[.571,.382],[.561,.417],[.561,.417],[.561,.417],[.561,.417],[.526,.472],[.465,.569],[.465,.569],[.441,.621]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.611,.517],a:.052},{h:[[[.1,.131],[.1,.131],[.108,.294],[.108,.294],[.108,.323],[.108,.323],[.108,.323],[.215,.384],[.215,.384],[.215,.384],[.29,.454],[.29,.454],[.29,.454],[.29,.454],[.29,.454],[.363,.607],[.363,.607],[.363,.607],[.399,.632],[.399,.632],[.399,.632],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.441,.621],[.441,.621],[.441,.621],[.465,.569],[.465,.569],[.526,.472],[.561,.417],[.561,.417],[.561,.417],[.571,.382],[.571,.382],[.571,.382],[.532,.383],[.532,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.391,.329],[.391,.329],[.391,.329],[.336,.244],[.336,.244],[.336,.244],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.118,.181],[.118,.181],[.118,.181],[.118,.181],[.1,.131]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.327,.39],a:.09},{h:[[[.169,1],[.169,1],[.81,1],[.81,1],[.81,1],[.827,.978],[.827,.978],[.827,.978],[.818,.875],[.807,.753],[.807,.753],[.807,.753],[.6,.761],[.561,.762],[.561,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.401,.712],[.401,.712],[.401,.712],[.374,.772],[.374,.772],[.374,.772],[.374,.772],[.276,.886],[.276,.886],[.169,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.545,.888],a:.13},{h:[[[.108,.323],[.093,1],[.169,1],[.276,.886],[.374,.772],[.401,.712],[.399,.632],[.363,.607],[.29,.454],[.215,.384]]],d:[[1,1,0,0,0,1,0,0,0,0]],m:[.216,.675],a:.137},{h:[[[.093,0],[.093,0],[.1,.131],[.1,.131],[.1,.131],[.118,.181],[.119,.181],[.119,.181],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.391,.329],[.391,.329],[.391,.329],[.391,.325],[.391,.325],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.543,.238],[.543,.238],[.659,.242],[.799,.247],[.799,.247],[.799,.247],[.816,.226],[.816,.226],[.816,.226],[.803,.069],[.798,0],[.798,0],[.798,0],[.093,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.465,.119],a:.166}]},F:{en:.743,k:[[[[.455,.707],[.454,.638],[.68,.642],[.705,.637],[.742,.6],[.753,.561],[.726,.31],[.679,.285],[.448,.29],[.458,.002],[.431,-.047],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.76,1.055],[.804,1.034],[.832,.973],[.803,.722],[.755,.698]]]],b:[[[[.402,.762],[.397,.583],[.502,.583],[.682,.587],[.699,.566],[.68,.34],[.481,.345],[.391,.345],[.403,0],[.093,0],[.108,.294],[.093,1],[.76,1],[.777,.978],[.757,.753],[.51,.762]]]],p:[{h:[[[.434,.583],[.434,.583],[.502,.583],[.502,.583],[.682,.587],[.682,.587],[.682,.587],[.699,.566],[.699,.566],[.699,.566],[.698,.557],[.68,.34],[.68,.34],[.68,.34],[.511,.344],[.511,.344],[.511,.344],[.497,.376],[.497,.376],[.49,.402],[.448,.537],[.434,.583]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.58,.472],a:.053},{h:[[[.393,.295],[.403,0],[.093,0],[.098,.108],[.209,.233]]],d:[[1,1,1,0,0]],m:[.266,.12],a:.069},{h:[[[.098,.108],[.098,.108],[.108,.294],[.108,.294],[.107,.355],[.107,.355],[.107,.355],[.141,.396],[.141,.396],[.141,.396],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.361,.575],[.361,.575],[.361,.575],[.397,.593],[.397,.593],[.397,.593],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.434,.583],[.434,.583],[.434,.583],[.448,.537],[.448,.537],[.49,.402],[.497,.376],[.497,.376],[.511,.344],[.511,.344],[.511,.344],[.481,.345],[.481,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.393,.295],[.393,.295],[.393,.295],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.098,.108]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.295,.371],a:.084},{h:[[[.368,1],[.368,1],[.76,1],[.76,1],[.76,1],[.777,.978],[.777,.978],[.777,.978],[.76,.787],[.757,.753],[.757,.753],[.757,.753],[.712,.754],[.51,.762],[.51,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.4,.695],[.4,.695],[.4,.695],[.387,.738],[.387,.738],[.387,.738],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.368,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.589,.88],a:.087},{h:[[[.4,.695],[.397,.593],[.361,.575],[.263,.435],[.141,.396],[.107,.355],[.093,1],[.368,1],[.437,.901],[.387,.738]]],d:[[1,0,0,0,0,1,1,0,0,0]],m:[.241,.73],a:.164}]},G:{en:.921,k:[[[[.544,.27],[.54,.438],[.565,.485],[.874,.514],[.904,.508],[.926,.487],[.933,.457],[.928,.049],[.918,.017],[.891,-.003],[.706,-.055],[.467,-.072],[.287,-.039],[.142,.043],[.04,.17],[-.017,.337],[-.029,.478],[-.023,.584],[.03,.775],[.077,.854],[.167,.947],[.248,.999],[.378,1.048],[.482,1.066],[.627,1.071],[.782,1.055],[.897,1.023],[.919,1.008],[.933,.958],[.866,.684],[.837,.647],[.765,.647],[.629,.703],[.555,.714],[.48,.71],[.433,.678],[.407,.554],[.407,.435],[.424,.329],[.46,.283]]]],b:[[[[.879,.971],[.813,.697],[.788,.697],[.744,.718],[.69,.741],[.643,.756],[.608,.764],[.558,.769],[.518,.769],[.469,.764],[.439,.755],[.415,.742],[.402,.729],[.385,.706],[.371,.676],[.365,.652],[.357,.609],[.352,.557],[.351,.495],[.352,.432],[.359,.363],[.371,.311],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.515,.216],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.802,.025],[.73,.006],[.694,-.002],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.176,.086],[.15,.111],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.046,.305],[.037,.345],[.031,.388],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.236,.929],[.271,.95],[.309,.967],[.35,.983],[.393,.995],[.439,1.005],[.487,1.011],[.537,1.016],[.623,1.017],[.687,1.013],[.775,1],[.829,.987]]]],p:[{h:[[[.351,.479],[.352,.432],[.359,.363],[.371,.311],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.494,.218],[.43,.174],[.278,.137],[.196,.07],[.176,.086],[.15,.111],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.047,.301],[.057,.323],[.267,.399]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,0,0,0]],m:[.246,.255],a:.085},{h:[[[.595,.439],[.595,.439],[.868,.458],[.878,.459],[.878,.459],[.878,.459],[.873,.323],[.873,.323],[.873,.049],[.873,.049],[.873,.049],[.806,.026],[.806,.026],[.806,.026],[.771,.071],[.771,.071],[.771,.071],[.617,.215],[.617,.215],[.617,.215],[.599,.271],[.599,.271],[.599,.271],[.598,.283],[.595,.439]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.753,.275],a:.093},{h:[[[.494,.218],[.515,.216],[.553,.215],[.6,.221],[.599,.271],[.617,.215],[.771,.071],[.806,.026],[.802,.025],[.73,.006],[.694,-.002],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.196,.07],[.278,.137],[.43,.174]]],d:[[1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.509,.087],a:.094},{h:[[[.375,.683],[.371,.676],[.365,.652],[.357,.609],[.352,.557],[.351,.495],[.351,.479],[.267,.399],[.057,.323],[.047,.301],[.046,.305],[.037,.345],[.031,.388],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.204,.906],[.31,.785],[.369,.693]]],d:[[1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1]],m:[.189,.597],a:.139},{h:[[[.204,.906],[.204,.906],[.236,.929],[.236,.929],[.271,.95],[.271,.95],[.309,.967],[.309,.967],[.35,.983],[.35,.983],[.393,.995],[.393,.995],[.439,1.005],[.439,1.005],[.487,1.011],[.487,1.011],[.537,1.016],[.537,1.016],[.623,1.017],[.623,1.017],[.687,1.013],[.687,1.013],[.775,1],[.775,1],[.829,.987],[.829,.987],[.857,.978],[.879,.971],[.879,.971],[.879,.971],[.813,.697],[.813,.697],[.813,.697],[.788,.697],[.788,.697],[.788,.697],[.744,.718],[.744,.718],[.69,.741],[.69,.741],[.643,.756],[.643,.756],[.623,.76],[.608,.764],[.608,.764],[.558,.769],[.558,.769],[.518,.769],[.518,.769],[.469,.764],[.469,.764],[.469,.764],[.439,.755],[.439,.755],[.439,.755],[.415,.742],[.415,.742],[.415,.742],[.402,.729],[.402,.729],[.402,.729],[.385,.706],[.385,.706],[.385,.706],[.375,.683],[.375,.683],[.375,.683],[.369,.693],[.369,.693],[.31,.784],[.31,.785],[.204,.906]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[.566,.875],a:.152}]},Ğ:{en:.921,k:[[[[.429,1.059],[.361,1.079],[.299,1.115],[.254,1.155],[.206,1.224],[.179,1.303],[.249,1.422],[.269,1.44],[.337,1.446],[.36,1.441],[.425,1.387],[.514,1.369],[.595,1.387],[.656,1.441],[.748,1.44],[.829,1.329],[.834,1.276],[.758,1.154],[.703,1.108],[.627,1.071],[.787,1.054],[.919,1.008],[.933,.958],[.866,.684],[.837,.647],[.788,.642],[.599,.709],[.521,.714],[.448,.697],[.423,.657],[.412,.602],[.414,.372],[.445,.293],[.486,.275],[.544,.27],[.54,.438],[.565,.485],[.874,.514],[.904,.508],[.926,.487],[.933,.457],[.928,.049],[.918,.017],[.891,-.003],[.741,-.048],[.593,-.071],[.464,-.072],[.329,-.052],[.243,-.021],[.142,.043],[.082,.105],[.021,.208],[-.016,.334],[-.029,.481],[-.014,.638],[.03,.775],[.102,.885],[.171,.95],[.29,1.019]]]],b:[[[[.879,.971],[.813,.697],[.788,.697],[.744,.718],[.69,.741],[.643,.756],[.608,.764],[.558,.769],[.518,.769],[.469,.764],[.439,.755],[.415,.742],[.402,.729],[.385,.706],[.371,.676],[.365,.652],[.357,.609],[.352,.557],[.351,.495],[.352,.432],[.359,.363],[.371,.311],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.515,.216],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.802,.025],[.73,.006],[.694,-.002],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.176,.086],[.15,.111],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.046,.305],[.037,.345],[.031,.388],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.236,.929],[.271,.95],[.309,.967],[.35,.983],[.393,.995],[.439,1.005],[.487,1.011],[.537,1.016],[.623,1.017],[.687,1.013],[.775,1],[.829,.987]]],[[[.784,1.298],[.768,1.263],[.739,1.216],[.716,1.19],[.676,1.156],[.631,1.131],[.597,1.119],[.543,1.109],[.504,1.107],[.447,1.111],[.412,1.119],[.38,1.131],[.335,1.156],[.297,1.19],[.275,1.216],[.256,1.247],[.233,1.298],[.295,1.391],[.337,1.391],[.354,1.37],[.375,1.353],[.4,1.338],[.428,1.327],[.469,1.317],[.515,1.314],[.556,1.317],[.594,1.327],[.621,1.338],[.644,1.353],[.664,1.37],[.68,1.391],[.722,1.391]]]],p:[{h:[[[.365,.654],[.365,.652],[.359,.62],[.347,.619],[.202,.565],[.029,.411],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.205,.907],[.299,.756],[.359,.667]]],d:[[1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1]],m:[.172,.669],a:.083},{h:[[[.372,.31],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.515,.216],[.551,.215],[.574,.142],[.658,.032],[.654,-.008],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.176,.086],[.15,.111],[.132,.131],[.254,.219]]],d:[[1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0]],m:[.403,.114],a:.099},{h:[[[.359,.62],[.357,.609],[.352,.557],[.351,.495],[.352,.432],[.359,.363],[.371,.311],[.372,.31],[.254,.219],[.132,.131],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.046,.305],[.037,.345],[.031,.388],[.029,.411],[.202,.565],[.347,.619]]],d:[[1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.208,.378],a:.105},{h:[[[.551,.215],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.802,.025],[.73,.006],[.694,-.002],[.654,-.008],[.658,.032],[.574,.142]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.734,.237],a:.119},{h:[[[.205,.907],[.205,.907],[.236,.929],[.236,.929],[.271,.95],[.271,.95],[.309,.967],[.309,.967],[.35,.983],[.35,.983],[.393,.995],[.393,.995],[.439,1.005],[.439,1.005],[.487,1.011],[.487,1.011],[.537,1.016],[.537,1.016],[.623,1.017],[.623,1.017],[.687,1.013],[.687,1.013],[.775,1],[.775,1],[.829,.987],[.829,.987],[.879,.971],[.879,.971],[.879,.971],[.844,.823],[.813,.697],[.813,.697],[.813,.697],[.788,.697],[.788,.697],[.788,.697],[.744,.718],[.744,.718],[.732,.723],[.69,.741],[.69,.741],[.643,.756],[.643,.756],[.608,.764],[.608,.764],[.558,.769],[.558,.769],[.518,.769],[.518,.769],[.469,.764],[.469,.764],[.469,.764],[.439,.755],[.439,.755],[.439,.755],[.415,.742],[.415,.742],[.415,.742],[.402,.729],[.402,.729],[.402,.729],[.385,.706],[.385,.706],[.385,.706],[.371,.676],[.371,.676],[.365,.654],[.365,.654],[.365,.654],[.359,.667],[.359,.667],[.299,.756],[.299,.756],[.205,.907]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[.558,.871],a:.157},{h:[[[.784,1.298],[.768,1.263],[.739,1.216],[.716,1.19],[.676,1.156],[.631,1.131],[.597,1.119],[.543,1.109],[.504,1.107],[.447,1.111],[.412,1.119],[.38,1.131],[.335,1.156],[.297,1.19],[.275,1.216],[.256,1.247],[.233,1.298],[.295,1.391],[.337,1.391],[.354,1.37],[.375,1.353],[.4,1.338],[.428,1.327],[.469,1.317],[.515,1.314],[.556,1.317],[.594,1.327],[.621,1.338],[.644,1.353],[.664,1.37],[.68,1.391],[.722,1.391]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.507,1.247],a:.104}]},H:{en:1.099,k:[[[[.46,.316],[.472,.002],[.445,-.047],[.107,-.055],[.058,-.026],[.067,.295],[.059,1.027],[.107,1.055],[.45,1.047],[.477,.999],[.469,.675],[.569,.673],[.655,.675],[.648,.999],[.675,1.047],[1.046,1.047],[1.074,.999],[1.057,.325],[1.062,-.026],[1.014,-.055],[.675,-.047],[.648,.003],[.663,.317]]]],b:[[[[1.002,.325],[1.014,0],[.703,0],[.719,.294],[.717,.371],[.55,.374],[.406,.369],[.405,.325],[.417,0],[.107,0],[.122,.294],[.107,1],[.422,1],[.413,.621],[.569,.618],[.711,.621],[.703,1],[1.019,1]]]],p:[{h:[[[.703,0],[.703,0],[.703,0],[.703,0],[.717,.262],[.719,.294],[.719,.294],[.719,.294],[.719,.294],[.718,.345],[.718,.345],[.718,.345],[.718,.345],[.718,.345],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.893,.395],[.893,.395],[.893,.395],[1.004,.41],[1.004,.41],[1.004,.41],[1.002,.325],[1.002,.325],[1.008,.159],[1.008,.159],[1.008,.159],[1.008,.159],[1.014,0],[1.014,0],[1.014,0],[1.014,0],[1.014,0],[.703,0]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.867,.182],a:.108},{h:[[[.121,.276],[.122,.294],[.11,.836],[.251,.72],[.382,.585],[.504,.551],[.441,.435],[.263,.353]]],d:[[1,1,0,0,0,0,0,0]],m:[.25,.533],a:.112},{h:[[[.107,0],[.107,0],[.121,.276],[.121,.276],[.121,.276],[.263,.353],[.263,.353],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.504,.551],[.504,.551],[.504,.551],[.603,.524],[.603,.524],[.603,.524],[.699,.371],[.699,.371],[.699,.371],[.55,.374],[.55,.374],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.406,.369],[.406,.369],[.406,.369],[.406,.369],[.406,.369],[.405,.325],[.405,.325],[.413,.114],[.417,0],[.417,0],[.417,0],[.107,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.338,.239],a:.136},{h:[[[.773,.306],[.718,.345],[.717,.371],[.699,.371],[.603,.524],[.504,.551],[.517,.576],[.709,.618],[.793,.735],[.913,.772],[1.013,.864],[1.015,.864],[1.004,.41],[.893,.395]]],d:[[0,1,1,0,0,0,0,0,0,0,1,1,0,0]],m:[.83,.558],a:.138},{h:[[[.11,.836],[.107,1],[.422,1],[.413,.621],[.569,.618],[.711,.621],[.703,1],[1.019,1],[1.015,.864],[1.013,.864],[.913,.772],[.793,.735],[.709,.618],[.517,.576],[.504,.551],[.382,.585],[.251,.72]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0]],m:[.537,.84],a:.178}]},I:{en:.505,k:[[[[.446,.325],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047],[.408,1.055],[.456,1.027]]]],b:[[[[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1]]]],p:[{h:[[[.103,.524],[.093,1],[.182,1],[.152,.897],[.212,.723],[.274,.644],[.109,.526]]],d:[[1,1,0,0,0,0,1]],m:[.152,.748],a:.044},{h:[[[.391,.325],[.396,.181],[.303,.334],[.308,.502],[.285,.63],[.274,.644],[.277,.646],[.351,.751],[.402,.777]]],d:[[1,0,0,0,0,0,0,0,1]],m:[.352,.509],a:.046},{h:[[[.182,1],[.408,1],[.402,.777],[.351,.751],[.277,.646],[.274,.644],[.212,.723],[.152,.897]]],d:[[1,1,0,0,0,0,0,0]],m:[.286,.858],a:.066},{h:[[[.396,.181],[.403,0],[.093,0],[.108,.294],[.103,.524],[.109,.526],[.274,.644],[.285,.63],[.308,.502],[.303,.334]]],d:[[1,1,1,1,1,0,0,0,0,0]],m:[.23,.264],a:.142}]},İ:{en:.505,k:[[[[.142,1.055],[.082,1.106],[.049,1.182],[.047,1.274],[.074,1.355],[.132,1.415],[.198,1.444],[.3,1.447],[.371,1.42],[.407,1.389],[.439,1.337],[.454,1.217],[.422,1.123],[.345,1.055],[.436,1.047],[.463,.999],[.446,.325],[.458,.002],[.432,-.047],[.403,-.055],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047]]]],b:[[[[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1]]],[[[.4,1.249],[.399,1.22],[.394,1.194],[.385,1.171],[.374,1.15],[.35,1.123],[.331,1.109],[.309,1.099],[.285,1.092],[.258,1.089],[.217,1.09],[.193,1.094],[.161,1.107],[.144,1.119],[.123,1.142],[.108,1.172],[.102,1.195],[.099,1.235],[.101,1.263],[.106,1.289],[.12,1.324],[.133,1.343],[.16,1.368],[.18,1.38],[.216,1.392],[.257,1.396],[.295,1.392],[.317,1.386],[.346,1.371],[.37,1.349],[.387,1.321],[.397,1.288]]]],p:[{h:[[[.104,.497],[.093,1],[.123,1],[.178,.834],[.241,.706],[.237,.553],[.239,.544],[.231,.539]]],d:[[1,1,0,0,0,0,0,0]],m:[.156,.712],a:.049},{h:[[[.391,.325],[.403,0],[.38,0],[.335,.212],[.279,.364],[.239,.544],[.377,.634],[.399,.641]]],d:[[1,1,0,0,0,0,0,1]],m:[.342,.383],a:.054},{h:[[[.123,1],[.408,1],[.399,.641],[.377,.634],[.239,.544],[.237,.553],[.241,.706],[.178,.834]]],d:[[1,1,0,0,0,0,0,0]],m:[.292,.82],a:.085},{h:[[[.38,0],[.093,0],[.108,.294],[.104,.497],[.231,.539],[.239,.544],[.279,.364],[.335,.212]]],d:[[1,1,1,0,0,0,0,0]],m:[.213,.228],a:.11},{h:[[[.4,1.249],[.399,1.22],[.394,1.194],[.385,1.171],[.374,1.15],[.35,1.123],[.331,1.109],[.309,1.099],[.285,1.092],[.258,1.089],[.217,1.09],[.193,1.094],[.161,1.107],[.144,1.119],[.123,1.142],[.108,1.172],[.102,1.195],[.099,1.235],[.101,1.263],[.106,1.289],[.12,1.324],[.133,1.343],[.16,1.368],[.18,1.38],[.216,1.392],[.257,1.396],[.295,1.392],[.317,1.386],[.346,1.371],[.37,1.349],[.387,1.321],[.397,1.288]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.25,1.242],a:.075}]},J:{en:.56,k:[[[[.518,1.027],[.51,.152],[.498,.075],[.471,.001],[.424,-.068],[.36,-.123],[.249,-.182],[.125,-.226],[.076,-.217],[-.027,-.014],[-.019,.039],[.098,.13],[.115,.203],[.105,.725],[.006,.727],[-.031,.762],[-.044,.801],[-.032,1.003],[-.003,1.048],[.47,1.055]]]],b:[[[[.453,.329],[.456,.192],[.455,.154],[.451,.119],[.444,.086],[.435,.056],[.423,.028],[.409,.002],[.38,-.034],[.357,-.056],[.331,-.077],[.301,-.096],[.266,-.114],[.227,-.132],[.159,-.157],[.108,-.173],[.028,-.014],[.028,.011],[.057,.026],[.095,.05],[.115,.066],[.132,.083],[.144,.1],[.154,.119],[.162,.139],[.167,.162],[.17,.201],[.17,.298],[.159,.782],[.028,.777],[.011,.798],[.023,1],[.47,1]]]],p:[{h:[[[.453,.329],[.456,.192],[.455,.154],[.451,.119],[.449,.108],[.438,.215],[.383,.324],[.36,.513],[.321,.568],[.328,.575],[.418,.68],[.463,.729]]],d:[[1,1,1,1,0,0,0,0,0,0,0,1]],m:[.414,.475],a:.039},{h:[[[.167,.418],[.159,.782],[.028,.777],[.011,.798],[.023,1],[.155,1],[.17,.976],[.256,.763],[.285,.62],[.321,.568],[.168,.419]]],d:[[1,1,1,1,1,0,0,0,0,0,1]],m:[.163,.757],a:.077},{h:[[[.155,1],[.47,1],[.463,.729],[.418,.68],[.328,.575],[.321,.568],[.285,.62],[.256,.763],[.17,.976]]],d:[[1,1,0,0,0,0,0,0,0]],m:[.34,.834],a:.086},{h:[[[.449,.108],[.444,.086],[.435,.056],[.423,.028],[.409,.002],[.38,-.034],[.357,-.056],[.331,-.077],[.301,-.096],[.266,-.114],[.227,-.132],[.159,-.157],[.108,-.173],[.028,-.014],[.028,.011],[.057,.026],[.095,.05],[.115,.066],[.132,.083],[.144,.1],[.154,.119],[.162,.139],[.167,.162],[.17,.201],[.17,.298],[.167,.418],[.168,.419],[.321,.568],[.36,.513],[.383,.324],[.438,.215]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.262,.156],a:.169}]},K:{en:.971,k:[[[[.449,.245],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.045,1.027],[.093,1.055],[.436,1.047],[.463,.999],[.457,.784],[.612,1.047],[.641,1.055],[.997,1.047],[1.017,1.027],[1.016,.971],[.741,.528],[1.044,.098],[1.054,.057],[1.035,-.007],[1.006,-.023],[.815,-.058],[.693,-.073],[.66,-.067],[.605,-.027]]]],b:[[[[1,.065],[.995,.031],[.899,.012],[.806,-.004],[.686,-.019],[.652,0],[.509,.25],[.394,.459],[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1],[.397,.583],[.589,.892],[.641,1],[.969,1],[.675,.527],[.764,.392],[.828,.3],[.894,.207]]]],p:[{h:[[[.104,.491],[.104,.491],[.198,.614],[.198,.614],[.302,.735],[.302,.735],[.302,.735],[.365,.767],[.402,.786],[.402,.786],[.402,.786],[.397,.586],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.399,.585],[.399,.585],[.399,.585],[.507,.47],[.507,.47],[.507,.47],[.444,.424],[.444,.424],[.444,.424],[.416,.418],[.416,.418],[.416,.418],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.393,.414],[.393,.414],[.393,.414],[.206,.374],[.206,.374],[.206,.374],[.206,.374],[.11,.322],[.11,.322],[.11,.322],[.108,.321],[.108,.321],[.108,.321],[.104,.491]]],d:[[1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1]],m:[.288,.53],a:.094},{h:[[[.093,1],[.093,1],[.408,1],[.408,1],[.408,1],[.402,.786],[.402,.786],[.402,.786],[.365,.767],[.302,.735],[.302,.735],[.302,.735],[.302,.735],[.302,.735],[.198,.614],[.198,.614],[.104,.491],[.104,.491],[.104,.491],[.093,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1]],m:[.228,.821],a:.103},{h:[[[.393,.414],[.391,.325],[.403,0],[.093,0],[.108,.294],[.108,.321],[.11,.322],[.206,.374]]],d:[[1,1,1,1,1,1,0,0]],m:[.254,.187],a:.111},{h:[[[.399,.585],[.399,.585],[.589,.892],[.589,.892],[.631,.978],[.641,1],[.641,1],[.641,1],[.969,1],[.969,1],[.969,1],[.714,.589],[.714,.589],[.714,.589],[.631,.561],[.631,.561],[.631,.561],[.631,.561],[.507,.47],[.507,.47],[.507,.47],[.399,.585]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.667,.767],a:.146},{h:[[[.416,.418],[.416,.418],[.444,.424],[.444,.424],[.444,.424],[.444,.424],[.444,.424],[.507,.47],[.631,.561],[.631,.561],[.631,.561],[.714,.589],[.714,.589],[.714,.589],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.764,.392],[.764,.392],[.828,.3],[.828,.3],[.894,.207],[.894,.207],[1,.065],[1,.065],[1,.065],[.995,.031],[.995,.031],[.995,.031],[.899,.012],[.899,.012],[.806,-.004],[.806,-.004],[.705,-.016],[.686,-.019],[.686,-.019],[.686,-.019],[.652,-0],[.652,0],[.652,0],[.509,.25],[.509,.25],[.416,.418]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.697,.245],a:.174}]},L:{en:.699,k:[[[[.742,.266],[.753,.227],[.735,-.004],[.706,-.048],[.085,-.055],[.036,-.026],[.045,.295],[.03,.999],[.057,1.047],[.4,1.055],[.448,1.027],[.439,.308],[.682,.308],[.706,.303]]]],b:[[[[.699,.232],[.68,0],[.085,0],[.1,.294],[.085,1],[.4,1],[.383,.325],[.386,.253],[.682,.253]]]],p:[{h:[[[.699,.232],[.68,0],[.449,0],[.458,.103],[.426,.248],[.423,.253],[.682,.253]]],d:[[1,1,0,0,1,1,1]],m:[.568,.13],a:.062},{h:[[[.171,1],[.4,1],[.39,.577],[.314,.555],[.299,.542],[.29,.689],[.225,.824],[.175,.972]]],d:[[1,1,0,0,0,0,0,0]],m:[.312,.82],a:.066},{h:[[[.085,0],[.085,0],[.089,.085],[.089,.085],[.089,.085],[.126,.122],[.126,.122],[.126,.122],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.316,.269],[.316,.269],[.316,.269],[.371,.321],[.384,.333],[.384,.333],[.384,.333],[.383,.325],[.383,.325],[.384,.304],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.423,.253],[.423,.253],[.423,.253],[.426,.248],[.426,.248],[.426,.248],[.458,.103],[.458,.103],[.458,.103],[.449,0],[.449,0],[.449,0],[.085,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.303,.108],a:.069},{h:[[[.089,.085],[.089,.085],[.1,.294],[.1,.294],[.098,.384],[.098,.384],[.098,.384],[.137,.397],[.137,.397],[.137,.397],[.137,.397],[.137,.397],[.299,.542],[.314,.555],[.314,.555],[.314,.555],[.39,.577],[.39,.577],[.39,.577],[.384,.333],[.384,.333],[.384,.333],[.371,.321],[.316,.269],[.316,.269],[.316,.269],[.316,.269],[.316,.269],[.254,.128],[.254,.128],[.254,.128],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.089,.085]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.24,.331],a:.088},{h:[[[.098,.384],[.085,1],[.171,1],[.175,.972],[.225,.824],[.29,.689],[.299,.542],[.137,.397]]],d:[[1,1,0,0,0,0,0,0]],m:[.172,.686],a:.089}]},M:{en:1.246,k:[[[[.368,.309],[.345,-.029],[.298,-.055],[.011,-.047],[-.009,-.024],[-.015,.005],[.092,1.031],[.138,1.055],[.519,1.049],[.548,1.011],[.624,.678],[.71,1.012],[.74,1.05],[1.116,1.055],[1.162,1.03],[1.251,.004],[1.245,-.025],[1.225,-.047],[.924,-.055],[.877,-.028],[.86,.327],[.772,.076],[.752,.049],[.72,.039],[.487,.039],[.454,.05],[.434,.079]]]],b:[[[[1.196,0],[.924,0],[.917,.303],[.9,.555],[.881,.555],[.72,.094],[.487,.094],[.354,.555],[.335,.555],[.314,.332],[.298,0],[.04,0],[.138,1],[.495,1],[.524,.858],[.612,.495],[.631,.495],[.728,.847],[.764,1],[1.116,1]]]],p:[{h:[[[.831,.413],[.72,.094],[.487,.094],[.463,.177],[.492,.197],[.573,.31],[.724,.479],[.75,.489],[.783,.478]]],d:[[1,1,1,0,0,0,0,0,0]],m:[.662,.261],a:.082},{h:[[[.085,.465],[.085,.465],[.138,1],[.138,1],[.138,1],[.495,1],[.495,1],[.495,1],[.524,.858],[.524,.858],[.535,.812],[.535,.812],[.535,.812],[.504,.783],[.433,.716],[.433,.716],[.433,.716],[.297,.639],[.297,.639],[.297,.639],[.134,.498],[.134,.498],[.086,.465]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1]],m:[.286,.8],a:.146},{h:[[[.9,.553],[.9,.553],[1.089,.667],[1.089,.667],[1.14,.7],[1.14,.7],[1.14,.7],[1.196,0],[1.196,0],[1.196,0],[.924,0],[.924,0],[.924,0],[.917,.299],[.917,.303],[.917,.303],[.9,.553]]],d:[[1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[1.047,.31],a:.162},{h:[[[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.728,.847],[.728,.847],[.728,.847],[.728,.847],[.756,.966],[.764,1],[.764,1],[.764,1],[.764,1],[.764,1],[1.116,1],[1.116,1],[1.116,1],[1.116,1],[1.116,1],[1.14,.7],[1.14,.7],[1.14,.7],[1.14,.7],[1.14,.7],[1.089,.667],[1.089,.667],[1.089,.667],[1.089,.667],[.9,.553],[.9,.553],[.9,.553],[.9,.553],[.9,.553],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.876,.54],[.876,.54],[.876,.54],[.876,.54],[.831,.413],[.831,.413],[.831,.413],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.639,.526]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.894,.758],a:.188},{h:[[[.04,0],[.04,0],[.085,.465],[.085,.465],[.085,.465],[.085,.465],[.086,.465],[.134,.498],[.134,.498],[.134,.498],[.134,.498],[.297,.639],[.297,.639],[.297,.639],[.297,.639],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.504,.783],[.535,.812],[.535,.812],[.535,.812],[.535,.812],[.535,.812],[.588,.592],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.573,.31],[.573,.31],[.573,.31],[.573,.31],[.492,.197],[.492,.197],[.492,.197],[.492,.197],[.492,.197],[.463,.177],[.463,.177],[.463,.177],[.463,.177],[.463,.177],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.314,.332],[.314,.332],[.314,.332],[.314,.332],[.302,.07],[.302,.07],[.302,.07],[.302,.07],[.298,0],[.298,0],[.298,0],[.158,0],[.158,-0],[.158,0],[.158,0],[.04,0],[.04,0],[.04,0]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.336,.382],a:.256}]},N:{en:1.097,k:[[[[.417,.349],[.422,-.026],[.374,-.055],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.458,1.047],[.671,.659],[.672,1.015],[.717,1.044],[1.031,1.055],[1.052,1.034],[1.06,1.005],[1.043,.326],[1.048,-.026],[1,-.055],[.635,-.047]]]],b:[[[[.988,.326],[1,0],[.663,0],[.382,.535],[.363,.535],[.362,.362],[.374,0],[.093,0],[.108,.294],[.093,1],[.43,1],[.711,.465],[.73,.465],[.72,.989],[1.005,1.006]]]],p:[{h:[[[.547,.22],[.504,.301],[.533,.318],[.693,.45],[.717,.465],[.73,.465],[.729,.473],[.847,.547],[.937,.637],[.996,.677],[.991,.447],[.967,.431],[.866,.394],[.666,.296]]],d:[[1,0,0,0,1,1,0,0,0,1,0,0,0,0]],m:[.79,.435],a:.073},{h:[[[.729,.473],[.72,.989],[1.005,1.006],[.996,.677],[.937,.637],[.847,.547]]],d:[[1,1,1,0,0,0]],m:[.852,.782],a:.118},{h:[[[.988,.326],[1,0],[.663,0],[.547,.22],[.666,.296],[.866,.394],[.967,.431],[.991,.447]]],d:[[1,1,1,0,0,0,0,1]],m:[.813,.185],a:.14},{h:[[[.504,.301],[.382,.535],[.38,.535],[.33,.639],[.242,.74],[.156,.924],[.121,1],[.43,1],[.711,.465],[.717,.465],[.693,.45],[.533,.318]]],d:[[1,1,0,0,0,0,1,1,1,0,0,0]],m:[.431,.694],a:.189},{h:[[[.093,1],[.093,1],[.093,1],[.093,1],[.121,1],[.121,1],[.121,1],[.121,1],[.121,1],[.156,.924],[.156,.924],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.33,.639],[.33,.639],[.33,.639],[.33,.639],[.33,.639],[.38,.535],[.38,.535],[.38,.535],[.38,.535],[.38,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.362,.362],[.362,.362],[.362,.362],[.362,.362],[.366,.224],[.37,.123],[.37,.123],[.37,.123],[.37,.123],[.374,0],[.374,0],[.374,0],[.093,0],[.093,0],[.093,0],[.094,.018],[.094,.018],[.094,.018],[.094,.018],[.097,.079],[.108,.294],[.108,.294],[.108,.294],[.108,.294],[.093,1]]],d:[[1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.221,.404],a:.208}]},O:{en:1.009,k:[[[[1.037,.473],[1.016,.325],[.986,.233],[.922,.122],[.86,.054],[.757,-.016],[.67,-.049],[.534,-.072],[.394,-.068],[.306,-.05],[.199,-.003],[.131,.048],[.057,.137],[.017,.215],[-.017,.337],[-.028,.434],[-.023,.585],[-.006,.684],[.04,.808],[.09,.885],[.179,.972],[.257,1.019],[.38,1.059],[.479,1.072],[.615,1.068],[.703,1.05],[.81,1.004],[.932,.894],[.975,.826],[1.017,.712],[1.033,.62]],[[.416,.655],[.412,.381],[.438,.288],[.482,.267],[.567,.275],[.596,.337],[.603,.506],[.588,.652],[.561,.703],[.499,.716],[.432,.697]]]],b:[[[[.982,.475],[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.616,-.006],[.574,-.013],[.529,-.017],[.482,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.983,.526]],[[.351,.499],[.354,.411],[.358,.375],[.365,.329],[.375,.293],[.384,.273],[.394,.256],[.405,.242],[.419,.231],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.657,.403],[.658,.507],[.652,.607],[.642,.665],[.634,.689],[.626,.709],[.616,.726],[.604,.739],[.59,.75],[.566,.762],[.535,.769],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.361,.666],[.353,.597]]]],p:[{h:[[[.982,.475],[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.631,-.002],[.548,.078],[.521,.109],[.561,.157],[.761,.248],[.787,.404],[.891,.456],[.982,.567],[.983,.526]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1]],m:[.788,.23],a:.099},{h:[[[.094,.184],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.093,.788],[.095,.771],[.22,.636],[.339,.505],[.332,.501],[.244,.409],[.171,.266]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0]],m:[.142,.486],a:.1},{h:[[[.094,.184],[.094,.184],[.094,.184],[.094,.184],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.244,.409],[.244,.409],[.244,.409],[.244,.409],[.244,.409],[.332,.501],[.332,.501],[.332,.501],[.332,.501],[.332,.501],[.339,.505],[.351,.51],[.351,.51],[.351,.51],[.351,.51],[.351,.51],[.351,.499],[.351,.499],[.351,.499],[.351,.499],[.351,.492],[.354,.411],[.354,.411],[.354,.411],[.354,.411],[.358,.375],[.358,.375],[.358,.375],[.358,.375],[.365,.329],[.365,.329],[.365,.329],[.365,.329],[.375,.293],[.375,.293],[.375,.293],[.375,.293],[.383,.273],[.383,.273],[.384,.273],[.384,.273],[.394,.256],[.394,.256],[.394,.256],[.394,.256],[.394,.256],[.394,.256],[.405,.242],[.405,.242],[.405,.242],[.405,.242],[.405,.242],[.405,.242],[.419,.231],[.419,.231],[.419,.231],[.419,.231],[.419,.231],[.419,.231],[.423,.23],[.423,.23],[.423,.23],[.423,.23],[.423,.23],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.521,.109],[.521,.109],[.521,.109],[.548,.078],[.548,.078],[.631,-.002],[.631,-.002],[.631,-.002],[.616,-.006],[.616,-.006],[.574,-.013],[.574,-.013],[.529,-.017],[.529,-.017],[.482,-.019],[.482,-.019],[.44,-.017],[.44,-.017],[.428,-.016],[.428,-.016],[.428,-.016],[.428,-.016],[.399,-.013],[.399,-.013],[.399,-.013],[.399,-.013],[.36,-.007],[.36,-.007],[.36,-.007],[.36,-.007],[.324,.002],[.324,.002],[.324,.002],[.324,.002],[.289,.014],[.289,.014],[.289,.014],[.289,.014],[.256,.028],[.256,.028],[.256,.028],[.256,.028],[.226,.045],[.226,.045],[.226,.045],[.226,.045],[.197,.065],[.197,.065],[.197,.065],[.197,.065],[.17,.087],[.17,.087],[.17,.087],[.17,.087],[.145,.112],[.145,.112],[.145,.112],[.145,.112],[.123,.139],[.123,.139],[.123,.139],[.123,.139],[.102,.169],[.102,.169],[.102,.169],[.102,.169],[.094,.184]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.33,.176],a:.122},{h:[[[.521,.109],[.425,.219],[.423,.23],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.657,.403],[.658,.507],[.652,.607],[.642,.665],[.634,.689],[.626,.709],[.616,.726],[.614,.727],[.71,.769],[.764,.926],[.789,.951],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.982,.567],[.891,.456],[.787,.404],[.761,.248],[.561,.157]]],d:[[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.769,.564],a:.167},{h:[[[.093,.788],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.789,.951],[.764,.926],[.71,.769],[.614,.727],[.604,.739],[.59,.75],[.566,.762],[.535,.769],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.361,.666],[.353,.597],[.351,.51],[.339,.505],[.22,.636],[.095,.771]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.421,.834],a:.176}]},Ö:{en:1.009,k:[[[[.372,1.058],[.272,1.071],[.221,1.103],[.19,1.145],[.172,1.2],[.172,1.277],[.184,1.323],[.226,1.384],[.279,1.418],[.358,1.434],[.439,1.419],[.508,1.366],[.55,1.404],[.623,1.431],[.695,1.431],[.763,1.406],[.805,1.368],[.832,1.314],[.834,1.199],[.783,1.106],[.735,1.073],[.673,1.058],[.81,1.004],[.903,.929],[.972,.83],[1.017,.712],[1.033,.62],[1.037,.47],[1.016,.325],[.986,.233],[.922,.122],[.86,.054],[.757,-.016],[.67,-.049],[.579,-.068],[.434,-.072],[.31,-.051],[.23,-.02],[.162,.023],[.08,.104],[.035,.177],[-.008,.293],[-.027,.431],[-.023,.585],[-.006,.684],[.04,.808],[.09,.885],[.179,.972],[.257,1.019]],[[.406,.477],[.421,.329],[.444,.282],[.51,.265],[.575,.281],[.596,.337],[.603,.506],[.588,.652],[.561,.703],[.499,.716],[.432,.697],[.414,.645]]]],b:[[[[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.616,-.006],[.574,-.013],[.529,-.017],[.482,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.983,.526],[.982,.475]],[[.351,.475],[.358,.375],[.368,.316],[.375,.293],[.384,.273],[.394,.256],[.405,.242],[.419,.231],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.657,.403],[.658,.507],[.652,.607],[.642,.665],[.634,.689],[.626,.709],[.616,.726],[.604,.739],[.59,.75],[.566,.762],[.535,.769],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.367,.687],[.359,.654],[.352,.58]]],[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]]],p:[{h:[[[.106,.163],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.036,.355],[.103,.381],[.161,.513],[.316,.677],[.37,.696],[.367,.687],[.359,.654],[.352,.58],[.351,.475],[.358,.375],[.359,.369],[.231,.191],[.107,.163]]],d:[[1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,0,0,1]],m:[.221,.397],a:.096},{h:[[[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.808,.082],[.806,.132],[.761,.251],[.652,.346],[.657,.403],[.658,.507],[.655,.56],[.78,.603],[.97,.67],[.972,.657],[.978,.615],[.982,.571],[.983,.526],[.982,.475]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,0,0,1,1,1,1,1,1]],m:[.829,.414],a:.125},{h:[[[.456,1.015],[.456,1.015],[.48,1.017],[.48,1.017],[.527,1.019],[.527,1.019],[.57,1.017],[.57,1.017],[.61,1.013],[.61,1.013],[.649,1.007],[.649,1.007],[.686,.998],[.686,.998],[.72,.986],[.72,.986],[.75,.974],[.753,.972],[.753,.972],[.784,.955],[.784,.955],[.812,.936],[.812,.936],[.839,.914],[.839,.914],[.864,.889],[.864,.889],[.887,.863],[.887,.863],[.907,.834],[.907,.834],[.925,.803],[.925,.803],[.94,.769],[.94,.769],[.953,.734],[.953,.734],[.964,.697],[.964,.697],[.97,.67],[.97,.67],[.97,.67],[.78,.603],[.655,.56],[.655,.56],[.655,.56],[.652,.607],[.652,.607],[.642,.665],[.642,.665],[.634,.688],[.634,.689],[.626,.709],[.626,.709],[.616,.726],[.616,.726],[.616,.726],[.604,.739],[.604,.739],[.604,.739],[.59,.75],[.59,.75],[.59,.75],[.566,.762],[.566,.762],[.566,.762],[.535,.769],[.535,.769],[.535,.769],[.501,.771],[.499,.771],[.499,.771],[.499,.771],[.499,.771],[.499,.771],[.505,.893],[.505,.893],[.505,.893],[.505,.893],[.505,.893],[.456,1.015]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.712,.807],a:.138},{h:[[[.036,.355],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.456,1.015],[.505,.893],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.37,.696],[.316,.677],[.161,.513],[.103,.381]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,0,0,0,0]],m:[.243,.741],a:.151},{h:[[[.808,.082],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.616,-.006],[.574,-.013],[.529,-.017],[.482,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.106,.163],[.107,.163],[.231,.191],[.359,.369],[.368,.316],[.375,.293],[.384,.273],[.394,.256],[.405,.242],[.419,.231],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.652,.346],[.761,.251],[.806,.132]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.486,.134],a:.153},{h:[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.355,1.245],a:.057},{h:[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.654,1.245],a:.057}]},P:{en:.917,k:[[[[.971,.66],[.939,.507],[.893,.422],[.828,.35],[.747,.294],[.658,.256],[.528,.23],[.45,.229],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047],[.6,1.056],[.764,1.022],[.844,.975],[.922,.887],[.961,.784]],[[.537,.663],[.514,.717],[.456,.731],[.452,.557],[.497,.555],[.513,.569],[.532,.604]]]],b:[[[[.916,.66],[.912,.614],[.903,.571],[.889,.531],[.871,.492],[.849,.456],[.823,.423],[.794,.393],[.76,.367],[.723,.344],[.683,.324],[.639,.307],[.594,.295],[.52,.285],[.393,.283],[.403,0],[.093,0],[.108,.294],[.093,1],[.6,1.001],[.661,.994],[.716,.981],[.741,.972],[.765,.961],[.807,.935],[.843,.902],[.872,.863],[.894,.819],[.908,.769],[.916,.713]],[[.592,.665],[.587,.701],[.576,.73],[.566,.745],[.545,.763],[.518,.776],[.484,.784],[.457,.787],[.402,.782],[.396,.505],[.512,.499],[.535,.514],[.554,.532],[.564,.545],[.58,.574],[.585,.591],[.59,.62]]]],p:[{h:[[[.589,.613],[.589,.613],[.59,.62],[.59,.62],[.59,.62],[.591,.651],[.591,.651],[.591,.651],[.678,.702],[.678,.702],[.678,.702],[.678,.702],[.784,.807],[.784,.807],[.867,.87],[.867,.87],[.867,.87],[.872,.863],[.872,.863],[.872,.863],[.894,.819],[.894,.819],[.894,.819],[.908,.769],[.908,.769],[.908,.769],[.916,.713],[.916,.713],[.916,.66],[.916,.66],[.912,.614],[.912,.614],[.903,.571],[.903,.571],[.889,.531],[.889,.531],[.871,.492],[.871,.492],[.871,.492],[.852,.46],[.852,.46],[.852,.46],[.85,.461],[.815,.491],[.815,.491],[.815,.491],[.815,.491],[.621,.57],[.621,.57],[.621,.57],[.589,.613]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.786,.653],a:.076},{h:[[[.852,.46],[.849,.456],[.823,.423],[.794,.393],[.76,.367],[.723,.344],[.683,.324],[.639,.307],[.594,.295],[.52,.285],[.393,.283],[.403,0],[.093,0],[.1,.133],[.195,.208],[.312,.253],[.508,.374],[.636,.409],[.832,.435],[.85,.461]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1]],m:[.374,.191],a:.099},{h:[[[.85,.461],[.832,.435],[.636,.409],[.508,.374],[.312,.253],[.195,.208],[.1,.133],[.108,.294],[.107,.343],[.121,.361],[.317,.451],[.396,.523],[.396,.505],[.512,.499],[.535,.514],[.554,.532],[.564,.545],[.58,.574],[.585,.591],[.589,.613],[.621,.57],[.815,.491]]],d:[[1,0,0,0,0,0,1,1,0,0,0,1,1,1,1,1,1,1,1,0,0,0]],m:[.42,.393],a:.117},{h:[[[.107,.343],[.093,.979],[.207,.895],[.355,.79],[.401,.766],[.396,.523],[.317,.451],[.121,.361]]],d:[[1,0,0,0,1,0,0,0]],m:[.228,.651],a:.132},{h:[[[.591,.651],[.592,.665],[.587,.701],[.576,.73],[.566,.745],[.545,.763],[.518,.776],[.484,.784],[.457,.787],[.402,.782],[.401,.766],[.355,.79],[.207,.895],[.093,.979],[.093,1],[.6,1.001],[.661,.994],[.716,.981],[.741,.972],[.765,.961],[.807,.935],[.843,.902],[.867,.87],[.784,.807],[.678,.702]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.517,.881],a:.142}]},R:{en:.975,k:[[[[.825,.383],[1.018,.105],[1.024,.031],[1.011,.003],[.984,-.014],[.821,-.054],[.642,-.071],[.579,-.017],[.46,.243],[.45,.243],[.458,.002],[.431,-.047],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.634,1.053],[.758,1.025],[.859,.966],[.917,.902],[.947,.843],[.969,.755],[.972,.669],[.959,.59],[.93,.515],[.886,.446]],[[.456,.731],[.452,.576],[.496,.574],[.53,.612],[.535,.685],[.513,.72]]]],b:[[[[.969,.039],[.906,.021],[.813,0],[.751,-.01],[.658,-.019],[.629,.006],[.547,.181],[.496,.298],[.393,.298],[.403,0],[.093,0],[.108,.294],[.093,1],[.567,1.002],[.632,.998],[.69,.989],[.742,.973],[.787,.951],[.827,.922],[.844,.905],[.873,.868],[.895,.825],[.903,.801],[.914,.75],[.917,.722],[.918,.675],[.914,.641],[.907,.607],[.896,.574],[.882,.543],[.865,.512],[.844,.483],[.809,.442],[.781,.417],[.751,.394],[.862,.227],[.974,.073]],[[.402,.782],[.396,.524],[.509,.518],[.532,.531],[.558,.553],[.572,.572],[.582,.594],[.59,.63],[.592,.662],[.589,.696],[.581,.724],[.566,.747],[.554,.759],[.538,.769],[.519,.777],[.497,.782],[.457,.787]]]],p:[{h:[[[.108,.32],[.099,.694],[.192,.672],[.26,.699],[.347,.544],[.437,.464],[.426,.46],[.25,.347]]],d:[[1,0,0,0,0,0,0,0]],m:[.225,.507],a:.082},{h:[[[.093,1],[.093,1],[.106,1],[.567,1.002],[.567,1.002],[.632,.998],[.632,.998],[.69,.989],[.69,.989],[.742,.973],[.742,.973],[.742,.973],[.766,.961],[.766,.961],[.766,.961],[.726,.958],[.726,.958],[.726,.958],[.726,.958],[.576,.899],[.576,.899],[.576,.899],[.576,.899],[.576,.899],[.482,.804],[.482,.804],[.482,.804],[.445,.786],[.445,.786],[.445,.786],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.401,.765],[.401,.765],[.401,.765],[.292,.711],[.292,.711],[.26,.699],[.192,.672],[.192,.672],[.192,.672],[.099,.694],[.099,.694],[.099,.694],[.093,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1]],m:[.329,.874],a:.131},{h:[[[.752,-.009],[.751,-.01],[.658,-.019],[.629,.006],[.547,.181],[.496,.298],[.393,.298],[.403,0],[.093,0],[.108,.294],[.108,.32],[.25,.347],[.426,.46],[.437,.464],[.451,.452],[.506,.314],[.57,.192],[.7,.062]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0]],m:[.324,.187],a:.14},{h:[[[.766,.961],[.787,.951],[.827,.922],[.844,.905],[.873,.868],[.895,.825],[.903,.801],[.914,.75],[.917,.722],[.918,.675],[.916,.66],[.807,.615],[.618,.572],[.536,.503],[.437,.464],[.347,.544],[.26,.699],[.292,.711],[.401,.765],[.396,.524],[.509,.518],[.532,.531],[.558,.553],[.572,.572],[.582,.594],[.59,.63],[.592,.662],[.589,.696],[.581,.724],[.566,.747],[.554,.759],[.538,.769],[.519,.777],[.497,.782],[.457,.787],[.445,.786],[.482,.804],[.576,.899],[.726,.958]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.654,.737],a:.14},{h:[[[.969,.039],[.906,.021],[.813,0],[.752,-.009],[.7,.062],[.57,.192],[.506,.314],[.451,.452],[.437,.464],[.536,.503],[.618,.572],[.807,.615],[.916,.66],[.914,.641],[.907,.607],[.896,.574],[.882,.543],[.865,.512],[.844,.483],[.809,.442],[.781,.417],[.751,.394],[.862,.227],[.974,.073]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.715,.317],a:.181}]},S:{en:.816,k:[[[[.413,.267],[.148,.405],[.044,.513],[.018,.57],[.002,.671],[.011,.76],[.04,.841],[.079,.902],[.14,.965],[.215,1.014],[.303,1.05],[.422,1.072],[.562,1.069],[.78,1.017],[.815,.98],[.816,.954],[.755,.678],[.666,.639],[.534,.701],[.427,.724],[.686,.59],[.745,.54],[.796,.473],[.83,.381],[.833,.278],[.811,.188],[.76,.097],[.699,.035],[.623,-.014],[.534,-.05],[.436,-.069],[.322,-.073],[.12,-.044],[.012,-.013],[-.024,.023],[.018,.318],[.027,.34],[.075,.375],[.105,.383],[.134,.373],[.304,.283]]]],b:[[[[.762,.964],[.713,.713],[.669,.694],[.618,.723],[.554,.753],[.494,.772],[.447,.78],[.413,.778],[.387,.769],[.375,.761],[.369,.754],[.364,.743],[.362,.734],[.363,.718],[.367,.707],[.373,.697],[.387,.684],[.436,.655],[.578,.587],[.652,.546],[.684,.522],[.703,.504],[.73,.473],[.747,.449],[.766,.411],[.777,.367],[.781,.318],[.778,.281],[.772,.246],[.762,.212],[.739,.163],[.718,.133],[.694,.105],[.666,.079],[.635,.056],[.6,.036],[.562,.018],[.521,.003],[.478,-.007],[.432,-.015],[.384,-.018],[.327,-.018],[.23,-.009],[.13,.01],[.028,.04],[.073,.309],[.104,.328],[.162,.288],[.224,.255],[.287,.23],[.343,.215],[.391,.21],[.415,.212],[.434,.215],[.45,.222],[.461,.231],[.468,.241],[.473,.257],[.472,.274],[.468,.286],[.461,.297],[.446,.311],[.396,.341],[.255,.407],[.182,.448],[.151,.472],[.132,.49],[.106,.521],[.09,.544],[.072,.583],[.061,.627],[.057,.675],[.059,.714],[.066,.75],[.076,.785],[.091,.819],[.121,.866],[.145,.895],[.173,.921],[.204,.944],[.238,.964],[.276,.982],[.316,.997],[.379,1.011],[.424,1.017],[.471,1.019],[.559,1.014],[.646,.999],[.704,.984]]]],p:[{h:[[[.626,.56],[.652,.546],[.684,.522],[.703,.504],[.73,.473],[.747,.449],[.766,.411],[.777,.367],[.781,.318],[.778,.281],[.772,.246],[.762,.212],[.739,.163],[.718,.133],[.694,.105],[.666,.079],[.635,.056],[.626,.051],[.618,.182],[.564,.34],[.556,.503],[.587,.546]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.666,.33],a:.075},{h:[[[.351,1.005],[.351,1.005],[.379,1.011],[.379,1.011],[.424,1.017],[.424,1.017],[.471,1.019],[.471,1.019],[.559,1.014],[.559,1.014],[.562,1.013],[.646,.999],[.646,.999],[.704,.984],[.704,.984],[.762,.964],[.762,.964],[.762,.964],[.713,.713],[.713,.713],[.713,.713],[.669,.694],[.669,.694],[.669,.694],[.618,.723],[.618,.723],[.554,.753],[.554,.753],[.494,.772],[.494,.772],[.494,.772],[.447,.78],[.447,.78],[.447,.78],[.413,.778],[.413,.778],[.413,.778],[.413,.778],[.4,.774],[.4,.774],[.4,.774],[.402,.786],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.351,1.005]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.575,.877],a:.089},{h:[[[.136,.486],[.136,.486],[.195,.53],[.195,.53],[.195,.53],[.195,.53],[.195,.53],[.255,.636],[.255,.636],[.255,.636],[.368,.752],[.368,.752],[.368,.752],[.364,.743],[.364,.743],[.364,.743],[.364,.743],[.362,.734],[.362,.734],[.362,.734],[.362,.734],[.363,.718],[.363,.718],[.363,.718],[.363,.718],[.367,.707],[.367,.707],[.367,.707],[.373,.697],[.373,.697],[.373,.697],[.387,.684],[.387,.684],[.387,.684],[.425,.662],[.436,.655],[.436,.655],[.578,.587],[.578,.587],[.626,.56],[.626,.56],[.626,.56],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.556,.503],[.491,.41],[.491,.41],[.491,.41],[.392,.343],[.392,.343],[.392,.343],[.255,.407],[.255,.407],[.182,.448],[.182,.448],[.151,.472],[.151,.472],[.136,.486]]],d:[[1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1]],m:[.373,.525],a:.096},{h:[[[.136,.486],[.136,.486],[.132,.49],[.132,.49],[.106,.521],[.106,.521],[.09,.544],[.09,.544],[.09,.544],[.072,.583],[.072,.583],[.072,.583],[.061,.627],[.061,.627],[.061,.627],[.057,.675],[.057,.675],[.059,.714],[.059,.714],[.066,.75],[.066,.75],[.076,.785],[.076,.785],[.091,.819],[.091,.819],[.091,.819],[.121,.866],[.121,.866],[.145,.895],[.145,.895],[.173,.921],[.173,.921],[.204,.944],[.204,.944],[.238,.964],[.238,.964],[.276,.982],[.276,.982],[.315,.997],[.316,.997],[.351,1.005],[.351,1.005],[.351,1.005],[.417,.942],[.417,.942],[.417,.942],[.402,.786],[.4,.774],[.4,.774],[.4,.774],[.387,.769],[.387,.769],[.387,.769],[.387,.769],[.381,.765],[.375,.761],[.375,.761],[.375,.761],[.369,.754],[.369,.754],[.369,.754],[.369,.754],[.368,.752],[.368,.752],[.368,.752],[.255,.636],[.255,.636],[.254,.636],[.254,.636],[.195,.53],[.195,.53],[.195,.53],[.136,.486]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.226,.769],a:.11},{h:[[[.028,.04],[.028,.04],[.039,.106],[.073,.309],[.073,.309],[.073,.309],[.104,.328],[.104,.328],[.104,.328],[.162,.288],[.162,.288],[.224,.255],[.224,.255],[.241,.249],[.287,.23],[.287,.23],[.343,.215],[.343,.215],[.343,.215],[.391,.21],[.391,.21],[.391,.21],[.415,.212],[.415,.212],[.434,.215],[.434,.215],[.434,.215],[.45,.222],[.45,.222],[.45,.222],[.45,.222],[.461,.231],[.461,.231],[.461,.231],[.461,.231],[.468,.241],[.468,.241],[.468,.241],[.468,.241],[.468,.241],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.468,.286],[.468,.286],[.468,.286],[.461,.297],[.461,.297],[.461,.297],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.396,.341],[.396,.341],[.392,.343],[.392,.343],[.392,.343],[.491,.41],[.491,.41],[.491,.41],[.491,.41],[.491,.41],[.556,.503],[.556,.503],[.556,.503],[.564,.34],[.564,.34],[.564,.34],[.564,.34],[.618,.182],[.618,.182],[.618,.182],[.626,.051],[.626,.051],[.626,.051],[.6,.036],[.6,.036],[.562,.018],[.562,.018],[.521,.003],[.521,.003],[.478,-.007],[.478,-.007],[.432,-.015],[.432,-.015],[.384,-.018],[.384,-.018],[.327,-.018],[.327,-.018],[.23,-.009],[.23,-.009],[.13,.01],[.13,.01],[.028,.04]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.346,.157],a:.167}]},Ş:{en:.816,k:[[[[.25,-.117],[.257,-.067],[.012,-.012],[-.024,.023],[.027,.34],[.105,.383],[.261,.299],[.354,.269],[.413,.267],[.155,.4],[.059,.492],[.021,.562],[.004,.641],[.007,.738],[.035,.829],[.089,.914],[.153,.975],[.251,1.031],[.325,1.056],[.506,1.073],[.599,1.064],[.779,1.017],[.815,.98],[.816,.954],[.755,.678],[.666,.639],[.533,.701],[.427,.724],[.711,.571],[.79,.483],[.828,.391],[.827,.238],[.784,.132],[.721,.054],[.668,.013],[.531,-.051],[.589,-.101],[.61,-.141],[.619,-.199],[.598,-.274],[.536,-.34],[.46,-.37],[.344,-.373],[.254,-.347],[.203,-.31],[.198,-.276],[.215,-.16]]]],b:[[[[.713,.713],[.669,.694],[.618,.723],[.554,.753],[.505,.769],[.455,.78],[.425,.78],[.396,.774],[.375,.761],[.365,.747],[.362,.73],[.365,.713],[.373,.697],[.387,.684],[.436,.655],[.564,.594],[.63,.559],[.674,.53],[.713,.494],[.747,.449],[.766,.411],[.774,.382],[.779,.351],[.78,.3],[.772,.246],[.755,.195],[.739,.163],[.718,.133],[.68,.091],[.635,.056],[.581,.026],[.521,.003],[.453,-.012],[.444,-.065],[.503,-.098],[.528,-.115],[.549,-.138],[.56,-.164],[.564,-.192],[.56,-.224],[.548,-.253],[.535,-.27],[.509,-.292],[.488,-.304],[.452,-.316],[.424,-.32],[.379,-.321],[.35,-.318],[.307,-.308],[.279,-.298],[.252,-.284],[.269,-.168],[.281,-.164],[.305,-.182],[.326,-.193],[.35,-.203],[.371,-.207],[.383,-.206],[.393,-.202],[.398,-.193],[.398,-.18],[.392,-.17],[.384,-.164],[.303,-.121],[.323,-.018],[.23,-.009],[.164,.003],[.096,.019],[.028,.04],[.073,.309],[.104,.328],[.147,.297],[.177,.279],[.24,.248],[.302,.226],[.343,.215],[.368,.211],[.391,.21],[.415,.212],[.434,.215],[.45,.222],[.461,.231],[.47,.245],[.473,.257],[.472,.274],[.465,.291],[.457,.302],[.446,.311],[.425,.325],[.373,.352],[.255,.407],[.182,.448],[.141,.481],[.106,.521],[.083,.557],[.072,.583],[.064,.612],[.059,.643],[.058,.695],[.062,.732],[.07,.768],[.083,.802],[.11,.851],[.132,.881],[.158,.908],[.188,.933],[.221,.954],[.276,.982],[.336,1.002],[.379,1.011],[.424,1.017],[.501,1.018],[.588,1.01],[.675,.992],[.762,.964]]]],p:[{h:[[[.028,.04],[.028,.04],[.049,.17],[.073,.309],[.073,.309],[.073,.309],[.104,.328],[.104,.328],[.104,.328],[.147,.297],[.147,.297],[.177,.279],[.177,.279],[.229,.254],[.24,.248],[.24,.248],[.285,.232],[.285,.232],[.285,.232],[.194,.056],[.194,.056],[.194,.056],[.143,.008],[.143,.008],[.143,.008],[.096,.019],[.096,.019],[.028,.04]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1]],m:[.139,.163],a:.05},{h:[[[.232,.96],[.232,.96],[.253,.934],[.253,.934],[.253,.934],[.276,.693],[.276,.693],[.276,.693],[.276,.692],[.347,.52],[.347,.52],[.391,.416],[.391,.416],[.394,.408],[.412,.364],[.412,.364],[.412,.364],[.394,.342],[.394,.342],[.394,.342],[.373,.352],[.373,.352],[.361,.358],[.255,.407],[.255,.407],[.182,.448],[.182,.448],[.182,.448],[.141,.481],[.141,.481],[.141,.481],[.106,.521],[.106,.521],[.106,.521],[.083,.557],[.083,.557],[.083,.557],[.072,.583],[.072,.583],[.064,.612],[.064,.612],[.059,.643],[.059,.643],[.058,.695],[.058,.695],[.062,.732],[.062,.732],[.07,.768],[.07,.768],[.083,.802],[.083,.802],[.083,.802],[.11,.851],[.11,.851],[.132,.881],[.132,.881],[.158,.908],[.158,.908],[.188,.933],[.188,.933],[.221,.954],[.221,.954],[.232,.96]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.21,.638],a:.11},{h:[[[.539,.01],[.521,.003],[.453,-.012],[.444,-.065],[.503,-.098],[.528,-.115],[.549,-.138],[.56,-.164],[.564,-.192],[.56,-.224],[.548,-.253],[.535,-.27],[.509,-.292],[.488,-.304],[.452,-.316],[.424,-.32],[.379,-.321],[.35,-.318],[.307,-.308],[.279,-.298],[.252,-.284],[.269,-.168],[.281,-.164],[.305,-.182],[.326,-.193],[.35,-.203],[.371,-.207],[.383,-.206],[.393,-.202],[.398,-.193],[.398,-.18],[.392,-.17],[.384,-.164],[.303,-.121],[.323,-.018],[.23,-.009],[.164,.003],[.143,.008],[.194,.056],[.285,.232],[.302,.226],[.343,.215],[.368,.211],[.391,.21],[.415,.212],[.434,.215],[.45,.222],[.461,.231],[.463,.235],[.477,.2]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0]],m:[.384,-.044],a:.131},{h:[[[.394,.342],[.394,.342],[.394,.342],[.394,.342],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.394,.408],[.394,.408],[.394,.408],[.491,.567],[.491,.567],[.491,.567],[.534,.608],[.534,.608],[.534,.608],[.564,.594],[.564,.594],[.629,.56],[.629,.56],[.629,.56],[.629,.56],[.63,.559],[.63,.559],[.63,.559],[.63,.559],[.674,.53],[.674,.53],[.674,.53],[.674,.53],[.713,.494],[.713,.494],[.713,.494],[.713,.494],[.747,.45],[.747,.449],[.747,.449],[.747,.449],[.766,.411],[.766,.411],[.766,.411],[.766,.411],[.774,.382],[.774,.382],[.774,.382],[.774,.382],[.779,.351],[.779,.351],[.779,.351],[.779,.351],[.78,.3],[.78,.3],[.78,.3],[.78,.3],[.772,.246],[.772,.246],[.772,.246],[.772,.246],[.755,.195],[.755,.195],[.755,.195],[.755,.195],[.739,.163],[.739,.163],[.739,.163],[.739,.163],[.718,.133],[.718,.133],[.718,.133],[.718,.133],[.68,.091],[.68,.091],[.68,.091],[.68,.091],[.635,.056],[.635,.056],[.635,.056],[.635,.056],[.581,.026],[.581,.026],[.581,.026],[.581,.026],[.539,.01],[.539,.01],[.539,.01],[.539,.01],[.539,.01],[.477,.2],[.477,.2],[.477,.2],[.477,.2],[.463,.235],[.463,.235],[.463,.235],[.463,.235],[.463,.235],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.457,.302],[.457,.302],[.457,.302],[.457,.302],[.457,.302],[.457,.302],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.428,.323],[.425,.325],[.425,.325],[.425,.325],[.425,.325],[.394,.342]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.596,.322],a:.147},{h:[[[.232,.96],[.232,.96],[.276,.982],[.276,.982],[.336,1.002],[.336,1.002],[.379,1.011],[.379,1.011],[.424,1.017],[.424,1.017],[.501,1.018],[.501,1.018],[.588,1.01],[.588,1.01],[.675,.992],[.675,.992],[.762,.964],[.762,.964],[.762,.964],[.719,.745],[.719,.745],[.719,.745],[.719,.745],[.718,.741],[.713,.713],[.713,.713],[.713,.713],[.713,.713],[.713,.713],[.692,.704],[.669,.694],[.669,.694],[.669,.694],[.669,.694],[.669,.694],[.64,.711],[.64,.711],[.64,.711],[.64,.711],[.618,.723],[.618,.723],[.554,.753],[.554,.753],[.505,.769],[.505,.769],[.455,.78],[.455,.78],[.455,.78],[.425,.78],[.425,.78],[.425,.78],[.396,.774],[.396,.774],[.396,.774],[.396,.774],[.375,.761],[.375,.761],[.375,.761],[.375,.761],[.375,.761],[.365,.747],[.365,.747],[.365,.747],[.365,.747],[.365,.747],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.365,.713],[.365,.713],[.365,.713],[.365,.713],[.373,.697],[.373,.697],[.373,.697],[.373,.697],[.387,.684],[.387,.684],[.387,.684],[.436,.655],[.436,.655],[.534,.608],[.534,.608],[.534,.608],[.491,.567],[.491,.567],[.491,.567],[.491,.567],[.394,.408],[.394,.408],[.394,.408],[.391,.416],[.391,.416],[.347,.52],[.276,.693],[.276,.693],[.276,.693],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.232,.96]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.478,.81],a:.163}]},T:{en:.802,k:[[[[.836,1.012],[.848,.974],[.822,.722],[.774,.698],[.607,.705],[.606,-.026],[.558,-.055],[.221,-.047],[.194,.003],[.209,.295],[.203,.705],[.033,.698],[.009,.702],[-.029,.739],[-.042,.778],[-.017,1.03],[.029,1.055],[.776,1.055],[.8,1.049]]]],b:[[[[.793,.978],[.776,.753],[.553,.762],[.546,.325],[.558,0],[.249,0],[.264,.294],[.257,.762],[.031,.753],[.012,.774],[.029,1],[.776,1]]]],p:[{h:[[[.237,.761],[.031,.753],[.012,.774],[.029,1],[.194,1],[.196,.988],[.223,.867],[.234,.764]]],d:[[1,1,1,1,0,0,0,1]],m:[.119,.872],a:.048},{h:[[[.249,0],[.249,0],[.255,.124],[.255,.124],[.255,.124],[.442,.19],[.442,.19],[.442,.19],[.442,.19],[.442,.19],[.515,.255],[.531,.27],[.531,.27],[.531,.27],[.547,.281],[.547,.281],[.547,.281],[.558,0],[.558,0],[.558,0],[.249,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1]],m:[.423,.098],a:.056},{h:[[[.255,.124],[.264,.294],[.257,.736],[.257,.736],[.344,.631],[.344,.506],[.468,.363],[.515,.255],[.442,.19]]],d:[[1,1,1,0,0,0,0,0,0]],m:[.347,.366],a:.08},{h:[[[.194,1],[.194,1],[.776,1],[.776,1],[.776,1],[.793,.978],[.793,.978],[.793,.978],[.791,.953],[.791,.953],[.791,.953],[.718,.91],[.718,.91],[.718,.91],[.595,.808],[.595,.808],[.595,.808],[.415,.785],[.415,.785],[.415,.785],[.257,.736],[.257,.736],[.257,.736],[.257,.736],[.257,.737],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.256,.762],[.256,.762],[.256,.762],[.256,.762],[.237,.761],[.237,.761],[.237,.761],[.234,.764],[.234,.764],[.234,.764],[.223,.867],[.223,.867],[.196,.988],[.196,.988],[.194,1]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.454,.9],a:.106},{h:[[[.791,.953],[.776,.753],[.553,.762],[.546,.325],[.547,.281],[.531,.27],[.515,.255],[.468,.363],[.344,.506],[.344,.631],[.257,.736],[.415,.785],[.595,.808],[.718,.91]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0]],m:[.506,.639],a:.116}]},U:{en:1.009,k:[[[[.623,1.055],[.966,1.047],[.993,.999],[.979,.3],[.958,.191],[.913,.101],[.848,.031],[.787,-.009],[.611,-.065],[.449,-.073],[.333,-.058],[.23,-.025],[.167,.012],[.076,.107],[.047,.166],[.024,.261],[.023,1.027],[.071,1.055],[.382,1.055],[.43,1.027],[.423,.351],[.449,.291],[.522,.282],[.566,.3],[.581,.351],[.575,1.027]]]],b:[[[[.938,1],[.924,.301],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.762,.04],[.735,.026],[.674,.004],[.606,-.01],[.529,-.018],[.449,-.018],[.411,-.015],[.342,-.004],[.28,.014],[.252,.026],[.225,.04],[.201,.055],[.179,.073],[.158,.092],[.14,.112],[.124,.134],[.111,.158],[.099,.184],[.09,.21],[.083,.239],[.078,.269],[.076,.301],[.08,.493],[.071,1],[.382,1],[.368,.376],[.369,.346],[.375,.308],[.387,.277],[.398,.261],[.421,.243],[.45,.231],[.487,.226],[.528,.227],[.563,.235],[.583,.243],[.606,.261],[.617,.277],[.63,.308],[.636,.346],[.637,.376],[.623,1]]]],p:[{h:[[[.071,1],[.071,1],[.382,1],[.382,1],[.382,1],[.376,.749],[.376,.749],[.376,.749],[.333,.721],[.333,.721],[.327,.718],[.242,.669],[.242,.669],[.079,.586],[.079,.586],[.079,.586],[.071,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.215,.83],a:.102},{h:[[[.93,.597],[.924,.301],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.788,.055],[.751,.107],[.68,.271],[.635,.338],[.636,.346],[.637,.376],[.635,.473],[.707,.496],[.897,.58]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,0,0,0]],m:[.798,.341],a:.106},{h:[[[.079,.586],[.079,.586],[.242,.669],[.242,.669],[.327,.718],[.333,.721],[.333,.721],[.376,.749],[.376,.749],[.376,.749],[.374,.63],[.368,.376],[.368,.376],[.368,.363],[.368,.363],[.368,.363],[.35,.354],[.35,.354],[.35,.354],[.35,.354],[.35,.354],[.256,.247],[.256,.247],[.256,.247],[.099,.183],[.099,.183],[.099,.183],[.099,.184],[.099,.184],[.09,.21],[.09,.21],[.083,.239],[.083,.239],[.078,.269],[.078,.269],[.076,.301],[.076,.301],[.08,.493],[.08,.493],[.079,.586]]],d:[[1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.224,.458],a:.12},{h:[[[.623,1],[.623,1],[.938,1],[.938,1],[.938,1],[.93,.597],[.93,.597],[.93,.597],[.897,.58],[.897,.58],[.707,.496],[.707,.496],[.635,.473],[.635,.473],[.635,.473],[.625,.893],[.623,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1]],m:[.774,.766],a:.143},{h:[[[.788,.055],[.762,.04],[.735,.026],[.674,.004],[.606,-.01],[.529,-.018],[.449,-.018],[.411,-.015],[.342,-.004],[.28,.014],[.252,.026],[.225,.04],[.201,.055],[.179,.073],[.158,.092],[.14,.112],[.124,.134],[.111,.158],[.099,.183],[.256,.247],[.35,.354],[.368,.363],[.369,.346],[.375,.308],[.387,.277],[.398,.261],[.421,.243],[.45,.231],[.487,.226],[.528,.227],[.563,.235],[.583,.243],[.606,.261],[.617,.277],[.63,.308],[.635,.338],[.68,.271],[.751,.107]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.451,.133],a:.152}]},Ü:{en:1.009,k:[[[[.981,.333],[.96,.195],[.916,.105],[.844,.028],[.726,-.037],[.577,-.069],[.409,-.07],[.264,-.038],[.167,.012],[.076,.107],[.047,.166],[.024,.261],[.023,1.027],[.071,1.055],[.382,1.055],[.43,1.027],[.425,.339],[.442,.296],[.501,.281],[.562,.296],[.58,.339],[.575,1.027],[.623,1.055],[.966,1.047],[.993,.999]]],[[[.501,1.125],[.447,1.079],[.379,1.058],[.282,1.066],[.221,1.103],[.182,1.163],[.169,1.243],[.184,1.323],[.219,1.377],[.279,1.418],[.358,1.434],[.439,1.419],[.508,1.366],[.578,1.418],[.657,1.434],[.737,1.419],[.795,1.379],[.832,1.314],[.839,1.233],[.82,1.157],[.772,1.096],[.707,1.063],[.61,1.059],[.544,1.083]]]],b:[[[[.926,.334],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.762,.04],[.735,.026],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.252,.026],[.225,.04],[.201,.055],[.179,.073],[.158,.092],[.14,.112],[.124,.134],[.111,.158],[.099,.184],[.09,.21],[.083,.239],[.078,.269],[.076,.334],[.08,.493],[.071,1],[.382,1],[.368,.376],[.37,.332],[.375,.308],[.382,.286],[.392,.269],[.405,.254],[.421,.243],[.44,.235],[.462,.229],[.501,.226],[.541,.229],[.563,.235],[.583,.243],[.599,.254],[.612,.269],[.622,.286],[.63,.308],[.635,.332],[.637,.376],[.623,1],[.938,1],[.927,.493]]],[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]]],p:[{h:[[[.761,.039],[.735,.026],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.258,.023],[.378,.188],[.538,.219],[.563,.234],[.563,.235],[.576,.24],[.705,.142]]],d:[[1,1,1,1,1,1,1,1,1,0,0,1,1,1,0,0]],m:[.515,.091],a:.085},{h:[[[.926,.334],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.762,.04],[.761,.039],[.705,.142],[.576,.24],[.583,.243],[.599,.254],[.604,.26],[.67,.301],[.818,.458],[.929,.562],[.927,.493]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,0,0,0,1,1]],m:[.798,.277],a:.087},{h:[[[.071,1],[.071,1],[.382,1],[.382,1],[.382,1],[.377,.777],[.377,.777],[.377,.777],[.345,.74],[.345,.74],[.345,.74],[.217,.689],[.141,.659],[.141,.659],[.078,.639],[.078,.639],[.078,.639],[.075,.803],[.071,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.216,.846],a:.093},{h:[[[.604,.26],[.604,.26],[.612,.269],[.612,.269],[.612,.269],[.622,.286],[.622,.286],[.622,.286],[.63,.308],[.63,.308],[.63,.308],[.635,.332],[.635,.332],[.637,.376],[.637,.376],[.626,.876],[.623,1],[.623,1],[.623,1],[.938,1],[.938,1],[.938,1],[.929,.562],[.929,.562],[.929,.562],[.818,.458],[.818,.458],[.67,.301],[.67,.301],[.67,.301],[.604,.26]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.768,.706],a:.177},{h:[[[.078,.639],[.078,.639],[.141,.659],[.141,.659],[.217,.689],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.377,.777],[.377,.777],[.377,.777],[.37,.46],[.368,.376],[.368,.376],[.37,.332],[.37,.332],[.375,.308],[.375,.308],[.382,.286],[.382,.286],[.382,.286],[.392,.269],[.392,.269],[.392,.269],[.405,.254],[.405,.254],[.405,.254],[.421,.243],[.421,.243],[.421,.243],[.44,.235],[.44,.235],[.44,.235],[.462,.229],[.462,.229],[.462,.229],[.501,.226],[.501,.226],[.501,.226],[.541,.229],[.541,.229],[.541,.229],[.563,.234],[.563,.234],[.563,.234],[.538,.219],[.538,.219],[.538,.219],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.258,.024],[.258,.024],[.258,.024],[.252,.026],[.252,.026],[.225,.04],[.225,.04],[.201,.055],[.201,.055],[.179,.073],[.179,.073],[.158,.092],[.158,.092],[.14,.112],[.14,.112],[.124,.134],[.124,.134],[.111,.158],[.111,.158],[.099,.184],[.099,.184],[.09,.21],[.09,.21],[.083,.239],[.083,.239],[.078,.269],[.078,.269],[.076,.334],[.076,.334],[.08,.493],[.08,.493],[.078,.639]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.239,.39],a:.181},{h:[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.355,1.245],a:.057},{h:[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.654,1.245],a:.057}]},V:{en:.951,k:[[[[.478,.477],[.571,.827],[.609,1.032],[.654,1.055],[.957,1.055],[1.001,1.033],[1.009,.984],[.706,-.016],[.687,-.044],[.654,-.055],[.28,-.055],[.246,-.044],[.227,-.015],[-.047,.985],[-.038,1.033],[.006,1.055],[.32,1.055],[.364,1.033]]]],b:[[[[.654,0],[.28,0],[.006,1],[.32,1],[.348,.835],[.464,.277],[.482,.277],[.624,.816],[.654,1],[.957,1]]]],p:[{h:[[[.36,.14],[.358,.223],[.414,.301],[.448,.354],[.464,.277],[.482,.277],[.533,.468],[.623,.552],[.795,.698],[.877,.736],[.791,.454],[.74,.423],[.627,.317],[.47,.221],[.376,.158]]],d:[[0,0,0,1,1,1,0,0,0,1,0,0,0,0,0]],m:[.636,.445],a:.089},{h:[[[.269,.04],[.269,.04],[.283,.051],[.283,.051],[.283,.051],[.36,.14],[.376,.158],[.376,.158],[.376,.158],[.47,.221],[.47,.221],[.627,.317],[.627,.317],[.627,.317],[.74,.423],[.74,.423],[.74,.423],[.791,.454],[.791,.454],[.791,.454],[.654,0],[.654,0],[.654,0],[.448,0],[.28,0],[.28,0],[.28,0],[.269,.04]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.552,.155],a:.103},{h:[[[.006,1],[.006,1],[.078,1],[.078,1],[.078,1],[.078,1],[.078,1],[.12,.866],[.12,.866],[.12,.866],[.12,.866],[.185,.762],[.185,.762],[.185,.762],[.24,.588],[.24,.588],[.295,.397],[.295,.397],[.295,.397],[.295,.397],[.356,.303],[.356,.303],[.356,.303],[.358,.223],[.36,.14],[.36,.14],[.36,.14],[.283,.051],[.283,.051],[.283,.051],[.269,.04],[.269,.04],[.269,.04],[.244,.131],[.006,1]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.202,.501],a:.106},{h:[[[.533,.468],[.624,.816],[.654,1],[.957,1],[.877,.736],[.795,.698],[.623,.552]]],d:[[1,1,1,1,0,0,0]],m:[.741,.805],a:.107},{h:[[[.078,1],[.32,1],[.348,.835],[.448,.354],[.414,.301],[.358,.223],[.356,.303],[.295,.397],[.24,.588],[.185,.762],[.12,.866],[.078,1]]],d:[[1,1,1,0,0,0,0,0,0,0,0,1]],m:[.288,.687],a:.123}]},Y:{en:.918,k:[[[[.463,.737],[.602,1.045],[.634,1.055],[.949,1.055],[.996,1.028],[.998,.974],[.648,.307],[.651,-.026],[.603,-.055],[.294,-.055],[.265,-.047],[.239,.003],[.253,.298],[-.062,.977],[-.059,1.03],[-.012,1.055],[.312,1.055],[.345,1.044],[.365,1.016]]]],b:[[[[.59,.263],[.603,0],[.294,0],[.309,.263],[.308,.311],[-.012,1],[.312,1],[.337,.917],[.45,.615],[.468,.615],[.598,.906],[.634,1],[.949,1],[.594,.321]]]],p:[{h:[[[.308,.306],[.308,.311],[.197,.549],[.261,.568],[.424,.611],[.447,.622],[.45,.615],[.454,.615],[.485,.492],[.509,.457],[.434,.392]]],d:[[1,1,0,0,0,1,1,0,0,0,0]],m:[.357,.479],a:.055},{h:[[[.454,.615],[.454,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.478,.638],[.478,.638],[.478,.638],[.533,.664],[.533,.664],[.654,.713],[.654,.713],[.796,.755],[.809,.758],[.809,.758],[.825,.764],[.825,.764],[.825,.764],[.598,.33],[.598,.33],[.598,.33],[.509,.457],[.485,.492],[.485,.492],[.485,.492],[.454,.615]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,1]],m:[.618,.571],a:.073},{h:[[[.478,.638],[.478,.638],[.598,.906],[.598,.906],[.634,1],[.634,1],[.634,1],[.949,1],[.949,1],[.949,1],[.832,.776],[.825,.764],[.825,.764],[.825,.764],[.809,.758],[.809,.758],[.796,.755],[.654,.713],[.654,.713],[.533,.664],[.533,.664],[.478,.638]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.714,.854],a:.087},{h:[[[.59,.263],[.603,0],[.294,0],[.309,.263],[.308,.306],[.434,.392],[.509,.457],[.598,.33],[.594,.321]]],d:[[1,1,1,1,0,0,0,1,1]],m:[.455,.191],a:.112},{h:[[[-.012,1],[-.012,1],[.312,1],[.312,1],[.312,1],[.337,.917],[.337,.917],[.347,.889],[.383,.795],[.447,.622],[.447,.622],[.447,.622],[.424,.611],[.424,.611],[.424,.611],[.261,.568],[.261,.568],[.197,.549],[.197,.549],[.197,.549],[-.012,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.229,.796],a:.125}]},Z:{en:.881,k:[[[[.887,.779],[.875,.745],[.518,.284],[.841,.298],[.891,.273],[.909,.223],[.875,-.039],[.828,-.063],[.201,-.055],[.047,-.064],[-.004,-.038],[-.012,.212],[-0,.245],[.364,.716],[.052,.701],[.007,.72],[-.018,.773],[.013,1.035],[.06,1.06],[.859,1.049],[.887,1.002]]]],b:[[[[.832,.779],[.406,.229],[.655,.229],[.845,.243],[.855,.229],[.83,-.008],[.555,0],[.199,0],[.043,-.009],[.043,.212],[.476,.771],[.233,.771],[.048,.756],[.037,.768],[.059,1.005],[.291,1],[.714,1],[.832,1.002]]]],p:[{h:[[[.7,.608],[.433,.263],[.396,.316],[.305,.424],[.473,.57]]],d:[[1,0,0,0,0]],m:[.483,.456],a:.056},{h:[[[.458,.229],[.655,.229],[.845,.243],[.855,.229],[.83,-.008],[.555,0],[.486,0],[.494,.179]]],d:[[1,1,1,1,1,1,0,0]],m:[.668,.117],a:.084},{h:[[[.037,.768],[.037,.768],[.055,.96],[.059,1.005],[.059,1.005],[.059,1.005],[.291,1],[.291,1],[.703,1],[.703,1],[.703,1],[.569,.895],[.569,.895],[.446,.814],[.446,.814],[.393,.771],[.393,.771],[.393,.771],[.233,.771],[.233,.771],[.15,.764],[.048,.756],[.048,.756],[.048,.756],[.037,.768]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1]],m:[.304,.896],a:.117},{h:[[[.832,.779],[.7,.608],[.473,.57],[.305,.424],[.277,.457],[.271,.506],[.476,.771],[.393,.771],[.446,.814],[.569,.895],[.703,1],[.714,1],[.832,1.002]]],d:[[1,0,0,0,0,1,1,0,0,0,1,1,1]],m:[.594,.742],a:.146},{h:[[[.043,.212],[.043,.212],[.083,.263],[.271,.506],[.271,.506],[.271,.506],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.305,.424],[.396,.316],[.396,.316],[.433,.263],[.433,.263],[.433,.263],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.458,.229],[.458,.229],[.458,.229],[.494,.179],[.494,.179],[.494,.179],[.486,0],[.486,0],[.486,0],[.199,0],[.199,-0],[.043,-.009],[.043,-.009],[.043,-.009],[.043,.212]]],d:[[1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1]],m:[.261,.182],a:.154}]},Q:{en:1.022,k:[[[[.878,.072],[1.152,-.041],[1.196,-.098],[1.194,-.146],[1.136,-.243],[1.036,-.356],[1,-.377],[.95,-.376],[.794,-.291],[.487,-.073],[.351,-.061],[.23,-.02],[.162,.023],[.08,.104],[.035,.177],[-.009,.297],[-.028,.434],[-.023,.588],[.006,.725],[.043,.812],[.09,.885],[.179,.972],[.257,1.019],[.38,1.059],[.479,1.072],[.615,1.068],[.779,1.02],[.847,.978],[.929,.898],[.975,.826],[1.017,.712],[1.037,.49],[1.024,.366],[.993,.252],[.942,.151]],[[.52,.266],[.571,.277],[.587,.303],[.602,.406],[.6,.567],[.588,.651],[.569,.696],[.543,.711],[.48,.715],[.437,.703],[.42,.671],[.406,.56],[.411,.397],[.441,.285]]]],b:[[[[1.133,-.144],[1.093,-.209],[1.047,-.267],[.997,-.317],[.975,-.328],[.923,-.3],[.821,-.243],[.725,-.183],[.634,-.12],[.59,-.087],[.507,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.982,.493],[.978,.432],[.97,.374],[.957,.32],[.94,.269],[.919,.222],[.895,.179],[.866,.14],[.833,.105],[.816,.089],[.777,.06],[.885,.007],[.957,-.025],[1.028,-.054],[1.133,-.093],[1.145,-.121]],[[.522,.21],[.563,.215],[.58,.22],[.601,.231],[.613,.241],[.623,.253],[.632,.268],[.639,.285],[.65,.328],[.657,.403],[.658,.484],[.655,.571],[.65,.623],[.642,.665],[.63,.699],[.621,.718],[.61,.733],[.59,.75],[.575,.758],[.556,.765],[.524,.77],[.476,.77],[.446,.766],[.429,.761],[.415,.754],[.402,.746],[.391,.735],[.382,.722],[.367,.687],[.357,.641],[.351,.562],[.351,.475],[.356,.392],[.362,.343],[.371,.304],[.384,.273],[.399,.249],[.419,.231],[.444,.22],[.474,.213]]]],p:[{h:[[[.642,.661],[.642,.661],[.711,.695],[.711,.695],[.711,.695],[.711,.695],[.838,.825],[.838,.825],[.838,.825],[.903,.84],[.903,.84],[.903,.84],[.907,.834],[.907,.834],[.925,.803],[.925,.803],[.94,.769],[.94,.769],[.953,.734],[.953,.734],[.964,.697],[.964,.697],[.972,.657],[.972,.657],[.978,.615],[.978,.615],[.982,.571],[.982,.571],[.982,.493],[.982,.493],[.98,.462],[.978,.432],[.978,.432],[.97,.374],[.97,.374],[.957,.32],[.957,.32],[.941,.27],[.941,.27],[.941,.27],[.92,.292],[.92,.292],[.872,.332],[.745,.437],[.745,.437],[.658,.5],[.658,.5],[.658,.5],[.655,.571],[.655,.571],[.65,.623],[.65,.623],[.642,.661]]],d:[[1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1]],m:[.839,.571],a:.122},{h:[[[.069,.233],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.144,.864],[.253,.791],[.366,.684],[.357,.641],[.351,.562],[.351,.475],[.354,.422],[.315,.373],[.184,.316]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,0,0,0]],m:[.183,.551],a:.149},{h:[[[.144,.864],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.903,.84],[.838,.825],[.711,.695],[.642,.661],[.642,.665],[.63,.699],[.621,.718],[.61,.733],[.59,.75],[.575,.758],[.556,.765],[.524,.77],[.476,.77],[.446,.766],[.429,.761],[.415,.754],[.402,.746],[.391,.735],[.382,.722],[.367,.687],[.366,.684],[.253,.791]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0]],m:[.527,.866],a:.16},{h:[[[1.133,-.144],[1.093,-.209],[1.047,-.267],[.997,-.317],[.975,-.328],[.923,-.3],[.821,-.243],[.725,-.183],[.634,-.12],[.59,-.087],[.507,-.019],[.495,-.018],[.526,.039],[.706,.13],[.85,.295],[.872,.332],[.92,.292],[.941,.27],[.94,.269],[.919,.222],[.895,.179],[.866,.14],[.833,.105],[.816,.089],[.777,.06],[.885,.007],[.957,-.025],[1.028,-.054],[1.133,-.093],[1.145,-.121]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.83,-.049],a:.17},{h:[[[.495,-.018],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.233],[.184,.316],[.315,.373],[.354,.422],[.356,.392],[.362,.343],[.371,.304],[.384,.273],[.399,.249],[.419,.231],[.444,.22],[.474,.213],[.522,.21],[.563,.215],[.58,.22],[.601,.231],[.613,.241],[.623,.253],[.632,.268],[.639,.285],[.65,.328],[.657,.403],[.658,.484],[.658,.5],[.745,.437],[.872,.332],[.85,.295],[.706,.13],[.526,.039]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0]],m:[.457,.201],a:.184}]},W:{en:1.413,k:[[[[.456,.526],[.517,.767],[.467,.988],[.47,1.02],[.49,1.045],[.521,1.055],[.833,1.055],[.878,1.031],[.972,.522],[1.084,1.032],[1.128,1.055],[1.413,1.055],[1.457,1.033],[1.465,.984],[1.17,-.016],[1.15,-.044],[1.117,-.055],[.766,-.05],[.737,-.014],[.688,.172],[.644,-.013],[.614,-.05],[.261,-.055],[.218,-.034],[-.027,.987],[-.025,1.02],[-.005,1.045],[.026,1.055],[.326,1.055],[.372,1.031]]]],b:[[[[1.117,0],[.79,0],[.696,.362],[.677,.362],[.59,0],[.261,0],[.026,1],[.326,1],[.342,.845],[.439,.311],[.457,.311],[.573,.767],[.521,1],[.833,1],[.855,.815],[.96,.311],[.978,.311],[1.1,.827],[1.128,1],[1.413,1]]]],p:[{h:[[[.026,1],[.026,1],[.326,1],[.326,1],[.326,1],[.332,.939],[.342,.845],[.342,.845],[.375,.663],[.375,.663],[.375,.663],[.322,.578],[.322,.578],[.322,.578],[.159,.461],[.159,.461],[.159,.461],[.153,.459],[.153,.459],[.153,.459],[.026,1]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1]],m:[.209,.773],a:.126},{h:[[[.521,1],[.521,1],[.833,1],[.833,1],[.833,1],[.855,.815],[.855,.815],[.903,.584],[.903,.584],[.903,.584],[.807,.518],[.807,.518],[.807,.518],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.637,.563],[.637,.563],[.637,.563],[.553,.687],[.553,.687],[.553,.687],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.566,.799],[.521,1]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.715,.777],a:.135},{h:[[[.26,.007],[.153,.459],[.159,.461],[.322,.578],[.375,.663],[.439,.311],[.457,.311],[.553,.687],[.637,.563],[.783,.544],[.807,.518],[.753,.48],[.624,.347],[.518,.228],[.381,.07]]],d:[[1,1,0,0,1,1,1,0,0,0,0,0,0,0,0]],m:[.418,.36],a:.19},{h:[[[.979,.313],[.979,.313],[1.096,.808],[1.1,.827],[1.1,.827],[1.128,1],[1.128,1],[1.128,1],[1.413,1],[1.413,1],[1.413,1],[1.155,.126],[1.155,.126],[1.155,.126],[1.016,.255],[1.016,.255],[1.016,.255],[.979,.313]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[1.179,.618],a:.197},{h:[[[.26,.007],[.26,.007],[.381,.07],[.381,.07],[.381,.07],[.381,.07],[.381,.07],[.518,.228],[.518,.228],[.624,.347],[.624,.347],[.753,.48],[.753,.48],[.753,.48],[.807,.518],[.903,.584],[.903,.584],[.903,.584],[.95,.359],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.979,.313],[.979,.313],[.979,.313],[1.016,.255],[1.016,.255],[1.016,.255],[1.016,.255],[1.155,.126],[1.155,.126],[1.155,.126],[1.117,0],[1.117,0],[1.117,0],[.79,0],[.79,0],[.79,0],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.59,0],[.59,0],[.59,0],[.261,0],[.261,0],[.261,0],[.26,.007]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.791,.206],a:.215}]},X:{en:1.019,k:[[[[.772,.528],[1.057,.027],[1.057,-.028],[1.037,-.048],[.64,-.055],[.61,-.046],[.494,.177],[.363,-.046],[.02,-.055],[-.028,-.027],[-.027,.029],[.253,.481],[-.037,.972],[-.037,1.027],[-.017,1.048],[.382,1.055],[.412,1.046],[.525,.829],[.641,1.046],[.671,1.055],[1.022,1.047],[1.049,.999],[1.041,.971]]]],b:[[[[.708,.529],[1.009,0],[.64,0],[.587,.122],[.498,.284],[.383,.107],[.334,0],[.02,0],[.317,.481],[.011,1],[.382,1],[.436,.875],[.524,.717],[.624,.892],[.671,1],[.994,1]]]],p:[{h:[[[.14,.194],[.317,.481],[.213,.657],[.329,.716],[.398,.791],[.41,.775],[.487,.605],[.532,.451],[.505,.435],[.328,.362],[.175,.211]]],d:[[1,1,0,0,0,0,0,0,0,0,0]],m:[.363,.531],a:.085},{h:[[[.011,1],[.011,1],[.382,1],[.382,1],[.382,1],[.436,.875],[.436,.875],[.455,.84],[.455,.84],[.455,.84],[.409,.804],[.409,.804],[.409,.804],[.398,.791],[.329,.716],[.329,.716],[.329,.716],[.213,.657],[.213,.657],[.213,.657],[.011,1]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1]],m:[.247,.866],a:.092},{h:[[[.645,0],[.64,0],[.587,.122],[.498,.284],[.383,.107],[.334,0],[.02,0],[.14,.194],[.175,.211],[.328,.362],[.505,.435],[.532,.451],[.551,.386],[.578,.196],[.612,.078]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.323,.194],a:.12},{h:[[[.708,.529],[1.009,0],[.645,0],[.612,.078],[.578,.196],[.551,.386],[.532,.451],[.641,.515],[.784,.654]]],d:[[1,1,1,0,0,0,0,0,1]],m:[.732,.233],a:.149},{h:[[[.398,.791],[.398,.791],[.409,.804],[.409,.804],[.409,.804],[.455,.84],[.455,.84],[.455,.84],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.624,.892],[.624,.892],[.662,.979],[.671,1],[.671,1],[.671,1],[.994,1],[.994,1],[.994,1],[.784,.654],[.784,.654],[.784,.654],[.641,.515],[.641,.515],[.641,.515],[.532,.451],[.532,.451],[.532,.451],[.487,.605],[.487,.605],[.41,.775],[.41,.775],[.41,.775],[.398,.791]]],d:[[0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0]],m:[.685,.766],a:.152}]}};var ju=[{x:0,t:"KeyQ Q ls|KeyW W ly|KeyE E lo|KeyR R li|KeyT T li|KeyY Y ri|KeyU U ri|KeyI I ro|KeyO O ry|KeyP P rs|BracketLeft Ğ rs|BracketRight Ü rs"},{x:.3,t:"KeyA A ls|KeyS S ly|KeyD D lo|KeyF F li|KeyG G li|KeyH H ri|KeyJ J ri|KeyK K ro|KeyL L ry|Semicolon Ş rs|Quote İ rs"},{x:.8,t:"KeyZ Z ls|KeyX X ly|KeyC C lo|KeyV V li|KeyB B li|KeyN N ri|KeyM M ri|Comma Ö ro|Period Ç ry"}],Cg={s:"serçe",y:"yüzük",o:"orta",i:"işaret",b:"başparmak"},Yi={},Ki={};ju.forEach(i=>i.t.split("|").forEach(e=>{let[t,n,s]=e.split(" ");Yi[n]={kod:t,k:s,parmak:(s[0]==="l"?"sol ":"sağ ")+Cg[s[1]]},Ki[t]=n}));Yi[" "]={kod:"Space",k:"rb",parmak:"başparmak"};Ki.Space=" ";var ur={bordo:{ad:"Bordo",ic:"#78183a",dis:"#12030a",zemin:"#54112a",vurgu:"#16e0cc",oz:"#f0fffc",kir:"#ff9db0"},lacivert:{ad:"Lâcivert",ic:"#1c3f9c",dis:"#040818",zemin:"#122a6c",vurgu:"#ff8a2b",oz:"#fff6e8",kir:"#9db8ff"},zumrut:{ad:"Zümrüt",ic:"#0f6a54",dis:"#02100c",zemin:"#0a4638",vurgu:"#ff5d79",oz:"#fff0f2",kir:"#a8ffe2"},erguvan:{ad:"Erguvan",ic:"#6a2092",dis:"#0e0316",zemin:"#471464",vurgu:"#5cf2ff",oz:"#f0feff",kir:"#e0a8ff"},siyah:{ad:"Kara",ic:"#3a3532",dis:"#060505",zemin:"#26221f",vurgu:"#ff4a2e",oz:"#fff3ec",kir:"#ffd9c0"}},ot=(i,e)=>i+Math.random()*(e-i),ds=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),rn=(i,e,t)=>i+(e-i)*t,Ig={kup:i=>1-(1-i)**3,dort:i=>1-(1-i)**4,ust:i=>i>=1?1:1-2**(-10*i),geri:(i,e=1.4)=>1+(e+1)*(i-1)**3+e*(i-1)**2},{kup:cr,dort:Pg,ust:$u,geri:Ju}=Ig,hr="#f1e6cf",ya="#12060a";function Qu(i,e){let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new U0({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.kayit});n.toneMapping=la,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=as;let s=Math.min(devicePixelRatio||1,2);n.setPixelRatio(s);let r=new Ys,a=new ln(38,1,.1,120),o={ic:{value:new qe},dis:{value:new qe},vurgu:{value:new qe},duz:{value:0},duzZ:{value:new qe},duzH:{value:new qe(hr)},duzK:{value:new qe(ya)},ekran:{value:new pe(1,1)},guc:{value:0},nefes:{value:0},sis:{value:0},ucuz:{value:0}},l=`uniform vec3 ic,dis,vurgu,duzZ; uniform float duz,guc,nefes; uniform vec2 ekran;
    vec3 fon(vec2 f){ vec2 u=f/ekran; vec2 q=(u-vec2(.5,.60))*vec2(ekran.x/ekran.y>1.?1.05:.8,1.35); float d=length(q);
      vec3 c=mix(ic*(1.+.30*guc+.05*nefes),dis,smoothstep(.02,.80,d)); c+=vurgu*.055*guc*smoothstep(.5,.0,d);
      float g=fract(sin(dot(floor(f*.75),vec2(12.9898,78.233)))*43758.5453); c*=.965+.07*g; return c; }`,c=new Bn({uniforms:o,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:l+`void main(){ gl_FragColor=vec4(mix(fon(gl_FragCoord.xy),duzZ,duz),1.);
#include <colorspace_fragment>
}`}),h=new _t(new hi(2,2),c);h.frustumCulled=!1,h.renderOrder=-10,r.add(h);let d="float gh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float gn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z); } vec3 tasD(vec3 p,vec3 c){ if(ucuz>.5) return c; float a=gn(p*3.1+gn(p*6.)*1.4), v=abs(gn(p*2.3+vec3(7.))-.5)*2., t=gn(p*38.); c*=mix(.84,1.06,a); c=mix(c*vec3(.62,.52,.47),c,smoothstep(.0,.13,v)*.55+.45); return c*mix(.90,1.05,t); }";function u(C,z,Z){return C.onBeforeCompile=j=>{j.uniforms.duz=o.duz,j.uniforms.ucuz=o.ucuz,j.uniforms.duzR=z==="K"?o.duzK:o.duzH,j.uniforms.duzK=o.duzK,j.uniforms.vurguR=o.vurgu,Z?.u&&Object.assign(j.uniforms,Z.u),j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
`+(Z?.ic?"attribute float ic; varying float vIc;":"")+"varying vec3 vK,vKay;").replace("#include <begin_vertex>",`#include <begin_vertex>
vK=position; vKay=vec3(floor(modelMatrix[3].x*.4),0.,0.);`+(Z?.ic?"vIc=ic;":"")),j.fragmentShader=j.fragmentShader.replace("#include <common>",`#include <common>
uniform float duz,ucuz; uniform vec3 duzR,duzK,vurguR; varying vec3 vK,vKay;`+(Z?.ic?"varying float vIc;":"")+(Z?.bas||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(Z?.renk||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(Z?.puruz?"if(ucuz<.5){ vec3 gp=vK*26.; float g0=gn(gp); vec3 gg=vec3(gn(gp+vec3(.35,0,0))-g0,gn(gp+vec3(0,.35,0))-g0,gn(gp+vec3(0,0,.35))-g0); normal=normalize(normal-"+(Z.puruz===1?"":Z.puruz)+".34*gg); }":"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(Z?.metal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(Z?.isik||"")).replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+(Z?.son||"")+"if(duz>.5) gl_FragColor=vec4("+(Z?.ic?"mix(duzR,duzK,step(.5,vIc))":"duzR")+",1.);")},C.customProgramCacheKey=()=>z+(Z?.ad||""),C}let p=new Pn({roughness:.95,metalness:0});p.onBeforeCompile=C=>{Object.assign(C.uniforms,o),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;`+l).replace("#include <opaque_fragment>",`#include <opaque_fragment>
      float uz=smoothstep(1.5,9.,length(vec2(vD.x*.62,vD.z+2.))); gl_FragColor.rgb=mix(gl_FragColor.rgb,fon(gl_FragCoord.xy),uz); if(duz>.5) gl_FragColor.rgb=duzZ;`)},p.toneMapped=!1;let _=new _t(new hi(90,60),p);_.rotation.x=-Math.PI/2,_.position.z=-8,_.receiveShadow=!0,r.add(_);let b=-2,f=new rs("#fffaf2",3.5);f.position.set(-7.5,10,8),f.target.position.set(0,0,b+2),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),Object.assign(f.shadow.camera,{left:-10,right:10,top:8,bottom:-7,near:2,far:30}),f.shadow.bias=-8e-4,f.shadow.normalBias=.035,f.shadow.radius=3,r.add(f,f.target);let g=new rs("#fff",3.4);g.position.set(7,2.6,-9),r.add(g);let v=new rs("#fff",1.6);v.position.set(-9,2,-7),r.add(v);let A=new na("#fff","#000",.42);r.add(A);let M=new ra("#fff",0,13,1.5);r.add(M);let E=(()=>{let C=new Ys;C.background=new qe("#0b0608");let z=(fe,De,F,D,re,Ue,Ke="#fff")=>{let $e=new _t(new hi(D,re),new ci({color:new qe(Ke).multiplyScalar(Ue),side:Dn}));$e.position.set(fe,De,F),$e.lookAt(0,0,0),C.add($e)};z(-5,6,4,7,2,9,"#fff2dd"),z(7,2.5,1,1,8,7),z(-8,1,-3,1,8,5),z(0,3,9,12,1,3.5),z(0,-5,4,12,3,.6);let Z=new ar(n),j=Z.fromScene(C,.02).texture;return Z.dispose(),j})(),T=u(new Pn({color:"#fdf6e8",roughness:.55,envMap:E,envMapIntensity:.32}),"H",{ad:"tas",u:{sis:o.sis,icS:o.ic},bas:"uniform float sis; uniform vec3 icS;"+d,puruz:1,renk:"diffuseColor.rgb=tasD(vK+vKay,diffuseColor.rgb);diffuseColor.rgb*=mix(vec3(.80,.74,.72),vec3(1.05),smoothstep(-.05,.95,vK.y));",son:"gl_FragColor.rgb=mix(gl_FragColor.rgb,icS*.5,sis*.93);"}),m=new ci({toneMapped:!1}),S=u(new Pn({color:"#fdf6e8",roughness:.6,envMap:E,envMapIntensity:.28}),"H",{ad:"kirik",ic:1,u:{kor:{value:1}},bas:"uniform float kor;"+d,puruz:1,renk:"diffuseColor.rgb=tasD(vK+vKay,diffuseColor.rgb); diffuseColor.rgb=mix(diffuseColor.rgb,vurguR*.28,vIc);",isik:"float dm=gn(vK*9.+vKay); totalEmissiveRadiance+=vIc*vurguR*kor*(.35+1.1*smoothstep(-.3,.3,vK.z)*mix(.55,1.25,dm));"}),U=Array.from({length:14},()=>{let C={value:0},z={value:-3},Z=u(new Pn({color:"#fdf6e8",roughness:.3,envMap:E,envMapIntensity:1.25,transparent:!0}),"H",{ad:"altin",u:{sil:C,parla:z},puruz:"(1.-.8*vA)*",bas:d+"uniform float sil,parla; float vA,vC;",renk:"vC=(vK.x*.82+vK.y*.57)+.45; vA=(1.-smoothstep(sil*2.-.06,sil*2.,vC))*step(.001,sil); diffuseColor.rgb=mix(tasD(vK+vKay,diffuseColor.rgb)*mix(vec3(.80,.74,.72),vec3(1.05),smoothstep(-.05,.95,vK.y)),diffuseColor.rgb,vA); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.60,.12),vA);",metal:"metalnessFactor=vA*.62; roughnessFactor=mix(.6,.24,vA);",isik:"totalEmissiveRadiance+=vA*vec3(.50,.24,.018)+vec3(1.,.95,.8)*1.6*(smoothstep(.10,.0,abs(vC-sil*2.)) * step(.01,sil)*step(sil,.98) + .8*smoothstep(.16,.0,abs(vC-parla)));"});return Z.userData={sil:C,parla:z,bos:!0},Z}),R=C=>{let[z,...Z]=C,j=new Ti(z.map(fe=>new pe(...fe)));return j.holes=Z.map(fe=>new is(fe.map(De=>new pe(...De)))),j},k=.5,V={},O=(C,z)=>V[C]??=z(),W=C=>O("b"+C,()=>{let z=new Js(qi[C].b.map(R),{depth:k-.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05,bevelSegments:3,curveSegments:1});return z.translate(-qi[C].en/2,0,-(k-.1)/2),z}),Y=(C,z)=>O((z?"d":"y")+C,()=>{let Z=new js(qi[C][z?"k":"b"].map(R),1);return Z.translate(-qi[C].en/2,-.5,0),Z}),te=C=>O("p"+C,()=>qi[C].p.map(z=>{let Z=[],j=[],[fe,De]=z.m,F=k/2,D=.035,re=(ht,Ft,Vn,ti)=>{Z.push(ht-fe,Ft-De,Vn),j.push(ti)},Ue=z.h.map(ht=>ht.map(Ft=>new pe(...Ft))),Ke=Ue.flat();for(let ht of Rn.triangulateShape(Ue[0],Ue.slice(1))){for(let Ft of ht)re(Ke[Ft].x,Ke[Ft].y,F,0);for(let Ft of[...ht].reverse())re(Ke[Ft].x,Ke[Ft].y,-F,0)}Ue.forEach((ht,Ft)=>{let Vn=Rn.isClockWise(ht)!==Ft>0;ht.forEach((ti,Hc)=>{let Wc=ht[(Hc+1)%ht.length],bs=z.d[Ft][Hc]?0:1,[Ts,As]=Vn?[Wc,ti]:[ti,Wc];re(Ts.x,Ts.y,-F,bs),re(As.x,As.y,-F,bs),re(As.x,As.y,F,bs),re(Ts.x,Ts.y,-F,bs),re(As.x,As.y,F,bs),re(Ts.x,Ts.y,F,bs)})});let $e=new nn;return $e.setAttribute("position",new wt(Z,3)),$e.setAttribute("ic",new wt(j,1)),$e.computeVertexNormals(),{g:$e,x:fe-qi[C].en/2,y:De,a:z.a}})),q=(C,z)=>{let Z=new Ti;for(let j=0;j<C;j++){let[fe,De]=z(j);j?Z.lineTo(fe,De):Z.moveTo(fe,De)}return new js(Z)},ae=(C,z)=>q(16,Z=>{let j=Z*Math.PI/8+Math.PI/8,fe=Z%2?C*z:C;return[Math.cos(j)*fe,Math.sin(j)*fe]}),$=q(4,C=>[[0,.5],[.5,0],[0,-.5],[-.5,0]][C].map(z=>z*1)),ie=(C,z)=>new ci({color:C,toneMapped:!1,side:Dn,...z}),ue=.96,Pe=new tn;Pe.position.set(0,1,3.15),Pe.rotation.x=.26,r.add(Pe);function nt(C,z,Z,j,fe=.12,De=.05){let F=new Ti,D=-C/2,re=-z/2;F.moveTo(D+j,re),F.lineTo(D+C-j,re),F.quadraticCurveTo(D+C,re,D+C,re+j),F.lineTo(D+C,re+z-j),F.quadraticCurveTo(D+C,re+z,D+C-j,re+z),F.lineTo(D+j,re+z),F.quadraticCurveTo(D,re+z,D,re+z-j),F.lineTo(D,re+j),F.quadraticCurveTo(D,re,D+j,re);let Ue=new Js(F,{depth:Z,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:4,curveSegments:5});Ue.rotateX(-Math.PI/2);let Ke=Ue.attributes.position;for(let $e=0;$e<Ke.count;$e++){let ht=ds(Ke.getY($e)/Z),Ft=1-fe*ht;Ke.setX($e,Ke.getX($e)*Ft),Ke.setZ($e,Ke.getZ($e)*Ft-.03*ht)}if(Ue.computeVertexNormals(),De){let $e=Ue.attributes.normal;for(let ht=0;ht<Ke.count;ht++)if($e.getY(ht)>.95){let Ft=new B(-Ke.getX(ht)/C*2*De*4,1,-Ke.getZ(ht)/z*2*De*2).normalize();$e.setXYZ(ht,Ft.x,Ft.y,Ft.z)}}return Ue}let ne=u(new Pn({color:"#2a1a1f",roughness:.33,metalness:.1,envMap:E,envMapIntensity:.75}),"K"),Ce=u(new Pn({color:"#1b0f14",roughness:.6,metalness:0,envMap:E,envMapIntensity:.35}),"K"),Oe=new _t(nt(12.15,4.5,.1,.22,0,0),Ce);Oe.position.set(0,-.12,1.62),Oe.castShadow=Oe.receiveShadow=!0,Pe.add(Oe);let Ze=nt(ue*.84,ue*.84,.3,.1),Le=nt(5.3,ue*.78,.26,.1,.03),Ye=new hi(.76,.76);Ye.rotateX(-Math.PI/2);let Nt=()=>u(new Pn({color:"#2a1a1f",roughness:.33,metalness:.1,envMap:E,envMapIntensity:.75,emissive:"#000"}),"K",{ad:"tus",isik:"float kn=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6); float ph=smoothstep(.20,.33,vK.y)*(1.-smoothstep(.55,.9,abs(normal.y)*1.0)); totalEmissiveRadiance+=vec3(.95,.86,.80)*(kn*.07+ph*.05);"});function je(C){let z=document.createElement("canvas");z.width=z.height=128;let Z=z.getContext("2d");Z.font='900 92px "Alegreya Sans", sans-serif',Z.textAlign="center",Z.fillStyle="#fff",Z.fillText(C,64,92),(C==="F"||C==="J")&&(Z.beginPath(),Z.roundRect(44,108,40,8,4),Z.fill());let j=new Vr(z);return j.colorSpace=pn,j.anisotropy=8,j}let it={};function St(C,z,Z,j){let fe=new tn,De=Nt(),F=new _t(j,De);F.castShadow=F.receiveShadow=!0,F.userData.harf=C,fe.add(F);let D=null;C!==" "&&(D=new _t(Ye,new ci({map:je(C),color:hr,transparent:!0,depthWrite:!1,toneMapped:!1})),D.position.set(0,.375,-.02),fe.add(D)),fe.position.set(z,0,Z),Pe.add(fe),it[C]={k:fe,m:De,kap:F,y:D,x:z,z:Z,bas:9,isi:0,yan:0,kilavuz:0}}ju.forEach((C,z)=>C.t.split("|").forEach((Z,j)=>St(Z.split(" ")[1],(C.x+j-5.5)*ue,z*ue,Ze))),St(" ",(.8+4-5.5)*ue,3*ue-.02,Le);{let C=(z,Z,j)=>{let fe=new _t(nt((Z-z)*ue-.16,ue*.84,.26,.1,.08),Ce);fe.position.set(((z+Z)/2-6)*ue,0,j*ue),fe.receiveShadow=!0,Pe.add(fe)};C(11.3,12,1),C(0,.8,2),C(9.8,12,2),C(0,2.5,3),C(8.1,12,3)}let oe={},xe={ls:"A",ly:"S",lo:"D",li:"F",lb:" ",rb:" ",ri:"J",ro:"K",ry:"L",rs:"Ş"},me=u(new Pn({color:"#8d5526",roughness:.42,envMap:E,envMapIntensity:.5}),"H"),Be=ie("#fff"),Se=new Ks(.075,.12,2.6,14);Se.translate(0,2.08,0),Se.rotateX(Math.PI/2);let lt=new Ks(.078,.012,.8,14);lt.translate(0,.4,0),lt.rotateX(Math.PI/2);for(let C in xe){let z=new tn,Z=new _t(Se,me),j=new _t(lt,Be);Z.castShadow=!0,z.add(Z,j);let fe=it[xe[C]],De=C[1]==="b"?C[0]==="l"?-.85:.85:0;z.userData={x:fe.x+De,z:3.7},z.position.set(fe.x+De,.1,3.7),z.rotation.x=-.06,Pe.add(z),oe[C]=z}let ye=new cn,et=new B,xt=new B,Et=new kn,P={vurgu:new qe,oz:new qe,altin:new qe("#ffc23a"),fil:new qe(hr),kara:new qe(ya)},Ut=ie("#fff"),pt=ie("#fff"),Rt=ie(ya),ve=ie("#ffc23a"),Ot=(C,z,Z)=>q(4,j=>[[-C,0],[C,0],[C*Z*.2,-z],[-C*Z,-z*.9]][j]),Qe=Ot(.36,1.5,.5),rt=Ot(.3,1.4,.45),w=Ot(.13,1.02,.5),x=Array.from({length:9},(C,z)=>{let Z=new tn,j=new tn,fe=new _t(Qe,Rt),De=new _t(rt,Ut),F=new _t(w,pt),D=new _t($,Rt),re=new _t($,Ut);return fe.position.z=-.03,F.position.z=.01,D.position.z=.04,re.position.z=.06,j.add(fe,De,F),Z.add(j,D,re),Z.visible=!1,Z.renderOrder=6,r.add(Z),{g:Z,kg:j,hd:D,hy:re,t:9}}),H=ae(1.1,.56),he=ae(1,.52),se=ae(.62,.5),_e=Array.from({length:9},()=>{let C=new tn,z=new _t(H,Rt),Z=new _t(he,ie("#fff")),j=new _t(se,pt);return Z.position.z=.02,j.position.z=.04,C.add(z,Z,j),C.visible=!1,r.add(C),{g:C,b:Z,c:j,t:9}}),Te=new jr(.945,1,64),ee=Array.from({length:12},()=>{let C=new _t(Te,ie("#fff",{transparent:!0,depthWrite:!1}));return C.visible=!1,r.add(C),{m:C,t:9}});function Q(C,z,Z,j,fe,De,F,D,re){let Ue=ee.find(Ke=>Ke.t>=1)||ee[0];(re?Pe:r).add(Ue.m),Ue.m.rotation.x=-Math.PI/2,Ue.m.position.set(z,Z,j),Ue.R0=fe,Ue.R1=De,Ue.sure=F,Ue.t=0,Ue.m.material.color.copy(D),Ue.m.visible=!0}let ge=240,Fe=new Oi($,ie("#fff"),ge),L=Array.from({length:ge},()=>({o:0})),J=0;Fe.frustumCulled=!1;for(let C=0;C<ge;C++)Fe.setColorAt(C,P.fil);r.add(Fe);function le(C,z,Z,j,fe,De,F){t&&(j=Math.ceil(j/3));for(let D=0;D<j;D++){let re=L[J=(J+1)%ge],Ue=De==="kivilcim"?Math.PI*2*(D+Math.random()*.7)/j:ot(.15,2.99),Ke=(De==="kivilcim"?ot(5.5,9):ot(2.5,6.5))*F;Object.assign(re,{tur:De,x:C,y:z,z:Z+ot(-.05,.3),vx:Math.cos(Ue)*Ke,vy:Math.sin(Ue)*Ke,vz:De==="nokta"?ot(-1,4):ot(0,2),o:1,h:De==="kivilcim"?ot(4.2,6):De==="yaprak"?ot(1.1,1.6):ot(1.3,2),b:(De==="kivilcim"?ot(.2,.34):ot(.05,.11))*F,a:ot(0,6),b2:ot(0,6),w:ot(-9,9),g:De==="kivilcim"?4:De==="yaprak"?2.2:15}),De==="yaprak"&&(re.vx*=.35,re.vy*=.5),Fe.setColorAt(J,fe)}Fe.instanceColor.needsUpdate=!0}let de=54,we=new Qr(1,14,10),Ee=new Oi(we,ie(hr),de),Je=new Oi(we,ie(ya,{side:sn}),de),ce=Array.from({length:de},()=>({t:9})),ut=0;Ee.frustumCulled=Je.frustumCulled=!1,r.add(Je,Ee);function Ve(C,z,Z,j,fe=.5){for(let De=0;De<6;De++){let F=De*1.05+ot(-.3,.3),D=ce[ut=(ut+1)%de];Object.assign(D,{x:C+Math.cos(F)*j*.62*(De?1:0),y:z+Math.abs(Math.sin(F))*j*.55,z:Z+ot(0,.1),R:j*ot(.42,.72),t:0,sure:fe*ot(.8,1.15),vx:Math.cos(F)*j*.8})}}let Re=90,mt=(()=>{let C=new ea(1),z=C.attributes.position.count;return C.setAttribute("ic",new wt(Array.from({length:z},(Z,j)=>j<6?1:0),1)),C.computeVertexNormals(),C})(),kt=new Oi(mt,S,Re),xn=Array.from({length:Re},()=>({o:0})),xr=0;kt.frustumCulled=!1,kt.castShadow=!0,r.add(kt);function xs(C,z,Z,j,fe,De=1){for(let F=0;F<j;F++)Object.assign(xn[xr=(xr+1)%Re],{x:C+ot(-.25,.25)*fe,y:z+ot(-.3,.3)*fe,z:Z+.2,vx:ot(-3.4,3.4)*fe*De,vy:ot(1.5,6)*fe*De,vz:ot(-3,2.5)*fe,b:ot(.03,.07)*fe,a:ot(0,6),c:ot(0,6),wa:ot(-12,12),wc:ot(-12,12),o:ot(.5,.8)})}let $0=new Bi(ue*.8,.06,ue*.8),vs=Array.from({length:10},()=>{let C=new tn,z=new _t(Ze,u(new Pn({color:"#2a1a1f",roughness:.33,envMap:E,envMapIntensity:.9,emissive:"#000"}),"K")),Z=new _t(Ye,new ci({color:"#fff",transparent:!0,depthWrite:!1,toneMapped:!1})),j=new _t($0,Ut);return Z.position.y=.377,j.position.y=-.04,C.add(z,Z,j),C.visible=!1,Pe.add(C),{g:C,k:z,y:Z,t:9}}),Ia=(()=>{let C=[];for(let Z=0;Z<46;Z++){let j=Z/46*Math.PI*2+ot(-.05,.05),fe=ot(3.2,4.6),De=ot(.006,.035),F=ot(9,15);C.push(Math.cos(j)*fe,Math.sin(j)*fe*.72,0,Math.cos(j-De)*F,Math.sin(j-De)*F,0,Math.cos(j+De)*F,Math.sin(j+De)*F,0)}let z=new nn;return z.setAttribute("position",new wt(C,3)),z})(),jt=new _t(Ia,ie(hr,{depthTest:!1})),vn=new _t(ae(3.3,.74),ie(hr));jt.visible=vn.visible=!1,jt.renderOrder=-2,vn.renderOrder=-3,vn.material.depthTest=!1,r.add(jt,vn);let fn=new tn,vr=new _t($,ie(ya)),Ci=new _t($,Ut);vr.scale.setScalar(.4),Ci.scale.setScalar(.27),Ci.position.z=.02,fn.add(vr,Ci),fn.visible=!1,r.add(fn);let Dt=null,J0=[],yn=[],yr=10,ys=2.4,Un=!1,Qn=0,Ji=0,Ms=0,Ii=1,y=0,N=9,K=0,G=0,X=0,be=-9,ze=0,Me=0,Ie=[],He=0;function st(C,z){let j=[...C].map(Ue=>qi[Ue].en),fe=j.reduce((Ue,Ke)=>Ue+Ke,0)+.07*(C.length-1),De=Math.min(ys,yr/fe),F=new tn,D=-fe/2,re=[...C].map((Ue,Ke)=>{let $e=T;z&&($e=U.find(Ft=>Ft.userData.bos)||U[Ke],$e.userData.bos=!1,$e.userData.sil.value=0,$e.userData.parla.value=-3,$e.opacity=1);let ht=new _t(W(Ue),$e);return ht.castShadow=ht.receiveShadow=!0,ht.position.x=D+j[Ke]/2,D+=j[Ke]+.07,F.add(ht),{c:Ue,m:ht,x:ht.position.x,durum:0,at:0,par:null}});return F.scale.setScalar(.001),F.visible=!1,r.add(F),Dt={g:F,hr:re,al:z,o:De,t:-(ft?.14:0),en:fe*De,z:b,yuk:.26*De+.02,vuran:0},ft=!1,Dt}let ft=!1;function Ge(C,z,Z){let j=C.hr[z],fe=j.x*C.o,De=C.yuk+.5*C.o,F=C.z+k/2*C.o,D=C.o;if(j.durum=1,j.at=0,C.vuran++,Xe.vakur){M.color.copy(P.altin),M.position.set(fe,De+.2,F+1.5),M.intensity=16;return}let re=_e.find(Ue=>Ue.t>=1)||_e[0];if(re.t=0,re.g.visible=!0,re.g.position.set(fe,De,C.z-.34*D),re.g.rotation.z=ot(-.2,.2),re.R=D*(C.al?1.05:1.25+He*.1),re.b.material.color.copy(C.al?P.altin:P.vurgu),M.color.copy(C.al?P.altin:P.vurgu),M.position.set(fe,De+.2,F+1.3),M.intensity=34,y=1,C.al){le(fe,De,F,7,P.altin,"yaprak",D);return}le(fe,De,F+.1,9+He*2,Math.random()<.5?P.oz:P.vurgu,"kivilcim",D),xs(fe,De,F,3,D),j.m.visible=!1,j.par=te(j.c).map(Ue=>{let Ke=new _t(Ue.g,S);Ke.castShadow=Ke.receiveShadow=!0;let $e=j.x+Ue.x,ht=Ue.y;Ke.position.set($e,ht,0),C.g.add(Ke);let Ft=Ue.x,Vn=Ue.y-.5,ti=Math.hypot(Ft,Vn)||1;return{m:Ke,bx:$e,by:ht,hx:Ft/ti*ot(.035,.065),hy:Math.max(-.01,Vn/ti*ot(.03,.055)),hz:-ot(.02,.12),hr:[ot(-.1,.05),ot(-.1,.1),ot(-.09,.09)],s:0,v:14}}),Vt(j,C,fe)}let gt=Array.from({length:6},()=>{let C=new _t($,ie("#fff"));return C.visible=!1,r.add(C),{m:C,t:9}});function Vt(C,z,Z){let j=gt.find(fe=>fe.t>=1)||gt[0];j.t=0,j.m.geometry=Y(C.c),j.m.material.color.copy(P.oz),j.m.position.set(Z,z.yuk+.5*z.o,z.z+(k/2+.03)*z.o),j.o=z.o,j.m.visible=!0}function Ct(C,z){C.al||C.hr.forEach((j,fe)=>{j.durum||Ge(C,fe,!0)}),C.bitti=0,yn.push(C),Dt===C&&(Dt=null);let Z=C.o;if(!Xe.vakur)if(!t&&Xe.parlama!==!1&&Qn-be>.65&&(X=C.al?.066:.05,be=Qn,Ji=X,o.duzZ.value.copy(C.al?o.ic.value:P.fil),jt.material.color.copy(P.vurgu),vn.material.color.copy(C.al?P.fil:P.vurgu),o.duzH.value.copy(C.al?P.altin:P.fil),jt.visible=!C.al,vn.visible=!0,jt.position.set(0,C.yuk+.5*Z,C.z-1),vn.position.set(0,C.yuk+.5*Z,C.z-1.2),jt.scale.setScalar(Z*.62+.3),vn.scale.set(Math.max(Z,C.en*.2),Z*.8,1),jt.rotation.z=ot(0,6)),C.al)G=.7,le(0,C.yuk+.6*Z,C.z+.5,26,P.altin,"yaprak",Z*1.4),Q(0,0,.03,C.z,.5*Z,5.5*Z,.7,P.altin);else{N=0,K=1+He*.12,G=1,Me=(Math.random()<.5?1:-1)*.014,Ms=.08,Q(0,0,.03,C.z+.2,.5*Z,7*Z,.55,P.vurgu),Q(0,0,.035,C.z+.2,.3*Z,4.6*Z,.7,P.fil);let j=C.en/2;for(let fe=0;fe<4;fe++)Ve(rn(-j,j,(fe+.5)/4)+ot(-.3,.3),.12*Z,C.z+.5*Z,ot(.2,.34)*Z,.5);le(0,C.yuk+.5*Z,C.z+.6,16+He*8,P.vurgu,"nokta",Z*1.25),le(0,C.yuk+.5*Z,C.z+.6,10,P.fil,"nokta",Z*1.25);for(let fe of C.hr)xs(fe.x*Z,C.yuk+.4*Z,C.z,3,Z,1.3);for(let fe of C.hr)for(let De of fe.par||[]){let F=De.m.position.x*Z/(C.en/2+.1);Object.assign(De,{uc:1,vx:F*4+ot(-1.4,1.4),vy:ot(1,4.6),vz:ot(-7,-2.5),wx:ot(-7,7),wy:ot(-5,5),wz:ot(-7,7)})}}}let Xe={tuslar:it,kelimeKoy:st,get kelime(){return Dt},hedef:null,kalemGoster:!0,kor:!1,sis:0,yavasT:0,vakur:!1,kapakta:!0,kam:a,sahne:r,cizici:n,kendiKir(C){let z=Dt;z&&!z.hr[C].durum&&Ge(z,C,!1)},yuru(C){Dt&&(Dt.z=C,Dt.t>.24&&(Dt.g.position.z=C))},yerlestir(){Dt&&Dt.t<.2&&(Dt.t=Math.max(Dt.t,.2))},yavaslat(C){t||(Xe.yavasT=C)},at(C,z,Z){let j=it[C],fe=Dt;if(!fe)return;Ms=0,j.bas=0,j.isi=1;let De=vs.find(re=>re.t>=1)||vs.reduce((re,Ue)=>re.t>Ue.t?re:Ue);De.t=0,De.g.visible=!0,De.y.material.map=j.y?.material.map||null,De.y.visible=!!j.y,De.x=j.x,De.z=j.z,De.yon=j.x>0?1:-1,De.k.material.emissive.copy(P.vurgu),(t||Xe.vakur)&&(De.t=9,De.g.visible=!1),Q(0,j.x,.5,j.z,.2,1.15,.24,P.vurgu,!0),j.k.getWorldPosition(et),et.y+=.5,Xe.vakur||le(et.x,et.y,et.z,5,P.vurgu,"nokta",.8);let F=x.find(re=>re.t>=1)||x[0],D=fe.hr[z];D.yolda=!0,F.t=0,F.a=et.clone(),F.b=new B(D.x*fe.o,fe.yuk+.5*fe.o,fe.z+.6*fe.o),F.hd.geometry=Y(C,!0),F.hy.geometry=Y(C),F.H=Math.min(fe.o,2.2)*.56,F.hy.material=fe.al?ve:Ut,F.kg.children[1].material=F.hy.material,F.g.visible=!Xe.vakur,Ie.push({t:.083,f:()=>{Ge(fe,z,Z),e.carpti?.(z,fe.al,Z),Z&&(Ct(fe),e.yikildi?.(fe.al,fe))}}),Z&&(Dt=null,ft=!0,ke=fe)},patlat(){let C=Dt;C&&(Dt=null,ft=!0,Ct(C))},bosluk(C){let z=it[" "];z.bas=0,z.isi=1,Q(0,z.x,.45,z.z,.4,2.6,.28,P.vurgu,!0),Ie.push({t:.05,f:()=>{Ct(C),e.yikildi?.(C.al,C)}}),Dt=null,ft=!0},yanlis(C){let z=it[C];z&&(z.yan=1,z.bas=.02)},sonraki(C){Xe.hedef=C},temizle(){Ie=[];for(let C of[Dt,ke,...yn])C&&zn(C);Dt=ke=null,yn=[],ft=!1,jt.visible=vn.visible=!1,o.duz.value=0,X=Ji=0},kademe(C){C>He&&!t&&(G=1.6,Q(0,0,.5,1.4,1,8,.6,P.vurgu,!0)),He=C},cilt(C,z){let Z=ur[C]||ur.bordo;en={ic:new qe(Z.ic),dis:new qe(Z.dis),zemin:new qe(Z.zemin),vurgu:new qe(Z.vurgu),oz:new qe(Z.oz),kir:new qe(Z.kir)},z&&Zt(1)},sakinlik(C){t=C||matchMedia("(prefers-reduced-motion: reduce)").matches},ekranKonum(C,z,Z){return et.set(C,z,Z).project(a),[(et.x+1)/2,(1-et.y)/2]},HZ:b,tusBul(C,z){let Z=i.getBoundingClientRect();return At.setFromCamera({x:(C-Z.left)/Z.width*2-1,y:-(z-Z.top)/Z.height*2+1},a),At.intersectObjects(Object.values(it).map(j=>j.kap),!1)[0]?.object.userData.harf},boyut:Pt,adim:Yt},Qt=new qe("#fff4e6"),ke=null,en=null,At=new oa;function zn(C){r.remove(C.g);for(let z of C.hr)C.al&&(z.m.material.userData.bos=!0)}function Zt(C){let z=en;z&&(o.ic.value.lerp(z.ic,C),o.dis.value.lerp(z.dis,C),o.vurgu.value.lerp(z.vurgu,C),p.color.lerp(z.zemin,C),P.vurgu.copy(o.vurgu.value),P.oz.lerp(z.oz,C),Ut.color.copy(P.vurgu),Be.color.copy(P.vurgu),pt.color.copy(P.oz),g.color.lerp(Qt.clone().lerp(z.kir,.38),C),v.color.copy(g.color),A.color.copy(z.kir))}let ei=12,Mn=5,Gn=1.5,bt=1,qt=1,Sn=38;function Pt(C,z){n.setSize(C,z,!1),n.getDrawingBufferSize(o.ekran.value),a.aspect=C/z,Un=C/z<.95,Sn=a.fov=Un?48:38;let Z=Math.tan(a.fov*Math.PI/360),j=12.7,fe=j/2/(Z*a.aspect),De=Math.max(Un?0:9.4,fe);ei=6.3+De,Mn=Un?6+De*.2:5.1,!Un&&a.aspect<1.5&&(Mn+=(1.5-a.aspect)*4);let F=Math.atan((Mn-.1)/(ei-7.35)),D=$e=>Mn-Math.tan(F-Math.atan($e*Z))*ei,re=a.aspect<.62;Gn=D(re?.56:Un?.8:.95),bt=D(re?.3:Un?.55:1.34)-Gn;let Ue=ei-b,Ke=2*Ue*Z;yr=Ke*a.aspect*(Un?.9:.8),ys=Ke*(Un?.17:.275),a.updateProjectionMatrix()}function Yt(C){C=Math.min(Math.max(C,0),.05);let z=C;if(Ji>0){let F=Math.min(Ji,C);Ji-=F,z=C-F}Xe.yavasT>0?(Xe.yavasT-=C,z*=.22):Ms>0&&(Ms-=C,z*=.45),Qn+=C,o.sis.value+=(Xe.sis-o.sis.value)*Math.min(1,C*(Xe.sis?3:14)),Ii+=((Xe.kor?0:1)-Ii)*Math.min(1,C*6),X>0?(o.duz.value=1,X-=C):o.duz.value&&(o.duz.value=0,jt.visible=vn.visible=!1);for(let F of Ie.filter(D=>(D.t-=z)<=0))Ie.splice(Ie.indexOf(F),1),F.f();Zt(Math.min(1,C*3)),o.guc.value+=(He/4-o.guc.value)*Math.min(1,C*2.5),o.nefes.value=Math.sin(Qn*1.7),M.intensity*=Math.exp(-C*16),S.userData.kor=1;for(let F in it){let D=it[F];D.bas+=z,D.isi=Math.max(0,D.isi-z*2.4),D.yan=Math.max(0,D.yan-z*4.5);let re=D.bas,Ue=Xe.hedef===F&&Xe.kalemGoster&&!Xe.kor&&!Xe.sis?1:0;D.kilavuz+=(Ue-D.kilavuz)*Math.min(1,z*18);let Ke=re<.016?-.14*re/.016:re<.09?-.34:re<.2?rn(-.34,0,Ju((re-.09)/.11,2)):0;(F===" "||t||Xe.vakur)&&(Ke=re<.05?-.13:re<.16?rn(-.13,0,cr((re-.05)/.11)):0),D.k.position.y=Ke,D.k.position.x=D.x+(D.yan?Math.sin(D.yan*24)*.045*D.yan:0);let $e=D.isi*D.isi*1.5+D.kilavuz*(.42+.1*Math.sin(Qn*7));D.m.emissive.copy(P.vurgu).multiplyScalar($e),D.y&&(D.y.material.opacity=Ii,D.y.visible=Ii>.02),D.y&&D.y.material.color.copy(P.fil).multiplyScalar(rn(.8,1.15,Math.min(1,$e)))}for(let F of vs)if(F.t<1){F.t+=z/.52;let D=F.t;if(D>=1){F.g.visible=!1;continue}F.g.position.set(F.x+F.yon*D*1.1,.1+3.1*D-5.6*D*D*.72,F.z+D*D*2.7),F.g.rotation.set(D*2.5,F.yon*D*.5,-F.yon*D*1.5),F.g.scale.setScalar(1+D*.35),F.k.material.emissiveIntensity=.95*(1-D*.6)}let Z=Xe.hedef&&Yi[Xe.hedef].k;for(let F in oe){let D=oe[F],re=D.userData,Ue=F===Z&&Xe.kalemGoster&&!Xe.kor&&!Xe.sis,Ke=re.x,$e=-.2,ht=re.z+2.4,Ft=-.06;if(Ue){let ti=it[Xe.hedef];Ke=ti.x+(Xe.hedef===" "?.85:0),$e=.62+.05*Math.sin(Qn*7),ht=ti.z+.44,Ft=-.34}let Vn=Math.min(1,z*20);D.position.x+=(Ke-D.position.x)*Vn,D.position.y+=($e-D.position.y)*Vn,D.position.z+=(ht-D.position.z)*Vn,D.rotation.x+=(Ft-D.rotation.x)*Vn,D.visible=Xe.kalemGoster&&Ii>.5&&D.position.z<re.z+2.2}for(let F of x)if(F.t<1){F.t+=z/.083;let D=Math.min(1,F.t)**1.45;F.g.position.lerpVectors(F.a,F.b,D),F.g.position.y+=Math.sin(D*Math.PI)*.35,F.g.quaternion.copy(a.quaternion),et.copy(F.a).project(a),xt.copy(F.b).project(a);let re=Math.atan2(xt.y-et.y,(xt.x-et.x)*a.aspect)-Math.PI/2;F.kg.rotation.z=re;let Ue=F.H*rn(.75,1.15,D);F.g.scale.setScalar(Ue),F.kg.scale.set(1.25,rn(.5,1.5,Math.min(1,D*2)),1),F.hd.rotation.z=F.hy.rotation.z=re*.35,F.t>=1&&(F.g.visible=!1)}for(let F of _e)if(F.t<1){F.t+=z/.2;let D=F.t;if(D>=1){F.g.visible=!1;continue}let re=D<.6?$u(D/.6):1-((D-.6)/.4)**2;F.g.scale.setScalar(F.R*Math.max(.01,D<.6?rn(.45,1,re):re)),F.c.visible=D<.5,F.g.quaternion.copy(a.quaternion),F.g.rotateZ(D*.25)}for(let F of gt)F.t<1&&(F.t+=z/.05,F.m.scale.setScalar(F.o*1.07),F.t>=1&&(F.m.visible=!1));for(let F of ee)if(F.t<1){F.t+=z/F.sure;let D=Pg(Math.min(1,F.t));F.m.scale.setScalar(rn(F.R0,F.R1,D)),F.m.material.opacity=1-F.t**2,F.t>=1&&(F.m.visible=!1)}if(Dt){let F=Dt;F.t+=z;let D=F.t/(t?.05:.24);if(D>0){F.g.visible=!0;let re=Math.min(1,D),Ue=Ju(re,1.3);F.g.scale.setScalar(F.o*rn(.3,1,Ue)),F.g.position.set(0,rn(F.yuk+2.3*ys,F.yuk,cr(re)),rn(F.z-2.5,F.z,cr(re)))}F.t>.24&&!F.indi&&(F.indi=1,t||(Ve(-F.en*.36,.05,F.z+.4,.13*F.o,.32),Ve(F.en*.36,.05,F.z+.4,.13*F.o,.32),y=Math.max(y,.5)))}{let F=Dt,D=F?F.hr.findIndex(Ue=>!Ue.durum&&!Ue.yolda):-1,re=F&&D>=0&&F.t>.2&&!Xe.sis;if(fn.visible=!!re,re){let Ue=F.hr[D],Ke=Ue.x*F.o,$e=/[ĞİÖÜ]/.test(Ue.c)?1.38:1.1;fn.userData.k!==F&&(fn.userData.k=F,fn.position.x=Ke),fn.position.x+=(Ke-fn.position.x)*Math.min(1,z*26),fn.position.y=F.yuk+F.o*$e+.2+.05*Math.sin(Qn*7),fn.position.z=F.z+.3,fn.quaternion.copy(a.quaternion)}}for(let F of[Dt,ke,...yn])if(F){for(let D of F.hr)if(D.durum){if(D.at+=z,F.al){D.m.material.userData.sil.value=ds(D.at/.15);let re=Math.sin(ds(D.at/.2)*Math.PI);D.m.scale.setScalar(1+.09*re)}if(D.par)for(let re of D.par){let Ue=re.m;if(!re.uc){let Ke=(1-re.s)*420-re.v*22;re.v+=Ke*z,re.s+=re.v*z,Ue.position.set(re.bx+re.hx*re.s,re.by+re.hy*re.s,re.hz*re.s),Ue.rotation.set(re.hr[0]*re.s,re.hr[1]*re.s,re.hr[2]*re.s)}}}}for(let F=yn.length-1;F>=0;F--){let D=yn[F];ke===D&&(ke=null),D.bitti+=z;let re=D.bitti;if(D.al){let Ue=cr(ds((re-.02)/.26)),Ke=ds((re-.62)/.3);D.g.position.set(rn(0,-yr*.46,Ke*Ke),rn(D.yuk,D.yuk+1.15*D.o,Ue)+Ke*Ke*1.6,D.z-2.6*Ue),D.g.scale.setScalar(D.o*rn(rn(1,.62,Ue),.1,Ke*Ke));for(let $e of D.hr)$e.m.material.userData.parla.value=rn(-.4,1.6,ds((re-.2-$e.x*.02)/.32)),$e.m.material.opacity=1-ds((Ke-.8)/.2);re>.92&&(zn(D),yn.splice(F,1),e.altinVardi?.())}else{let Ue=.13-D.g.position.y/D.o;for(let Ke of D.hr)for(let $e of Ke.par||[]){let ht=$e.m;$e.vy-=22*z,ht.position.x+=$e.vx*z,ht.position.y+=$e.vy*z,ht.position.z+=$e.vz*z,ht.position.y<Ue&&$e.vy<0&&(ht.position.y=Ue,$e.vy*=-.28,$e.vx*=.7,$e.vz*=.7),ht.rotation.x+=$e.wx*z,ht.rotation.y+=$e.wy*z,ht.rotation.z+=$e.wz*z,re>.36&&(ht.position.y-=z*1.2,ht.scale.setScalar(Math.max(.001,1-(re-.36)/.24)))}re>.58&&(zn(D),yn.splice(F,1))}}for(let F=0;F<ge;F++){let D=L[F];if(D.o>0){if(D.o-=z*D.h,D.vy-=D.g*z,D.tur==="kivilcim"){let re=Math.exp(-z*5);D.vx*=re,D.vy*=re}D.x+=D.vx*z,D.y+=D.vy*z,D.z+=D.vz*z,D.tur==="nokta"&&D.y<.04&&D.z<1.5&&(D.y=.04,D.vy*=-.35),ye.position.set(D.x,D.y,D.z),D.tur==="kivilcim"?(ye.quaternion.copy(a.quaternion),ye.rotateZ(Math.atan2(D.vy,D.vx)-Math.PI/2),ye.scale.set(D.b*.2,D.b*(.5+D.o),1)):(D.a+=D.w*z,ye.rotation.set(D.a,D.b2,D.a*.6),ye.scale.setScalar(D.b*2*Math.min(1,D.o*4)))}else ye.scale.setScalar(0),ye.position.set(0,-9,0);ye.updateMatrix(),Fe.setMatrixAt(F,ye.matrix)}Fe.instanceMatrix.needsUpdate=!0,ye.rotation.set(0,0,0);for(let F=0;F<de;F++){let D=ce[F];if(D.t<1){D.t+=z/D.sure;let re=Math.min(1,D.t),Ue=D.R*(re<.35?rn(.3,1,$u(re/.35)):1-cr((re-.35)/.65));ye.position.set(D.x+D.vx*cr(re),D.y+re*.25,D.z),ye.scale.setScalar(Math.max(1e-4,Ue)),ye.updateMatrix(),Ee.setMatrixAt(F,ye.matrix),ye.scale.setScalar(Ue>.01?Ue+.045:0)}else ye.scale.setScalar(0);ye.updateMatrix(),D.t>=1&&Ee.setMatrixAt(F,ye.matrix),Je.setMatrixAt(F,ye.matrix)}Ee.instanceMatrix.needsUpdate=Je.instanceMatrix.needsUpdate=!0;for(let F=0;F<Re;F++){let D=xn[F];D.o>0?(D.o-=z,D.vy-=26*z,D.x+=D.vx*z,D.y+=D.vy*z,D.z+=D.vz*z,D.y<.06&&D.vy<0&&(D.y=.06,D.vy*=-.32,D.vx*=.6,D.vz*=.6),D.a+=D.wa*z,D.c+=D.wc*z,ye.position.set(D.x,D.y,D.z),ye.rotation.set(D.a,D.c,0),ye.scale.setScalar(D.b*Math.min(1,D.o*6))):(ye.scale.setScalar(0),ye.position.set(0,-9,0)),ye.updateMatrix(),kt.setMatrixAt(F,ye.matrix)}kt.instanceMatrix.needsUpdate=!0,y=Math.max(0,y-C/.09),N+=C,G*=Math.exp(-C*9),Me*=Math.exp(-C*9),ze+=(Me-ze)*Math.min(1,C*26),qt+=((Xe.kapakta?1:0)-qt)*Math.min(1,C*4);let j=t?0:1,fe=Math.exp(-N/.15)*K*.0046*j;a.position.set(Math.sin(Qn*.25)*.14*j,Mn,ei),a.lookAt(0,Gn+qt*bt,0),a.rotateX(-y*.0036*(1+He*.15)*j+fe*Math.sin(N*50)),a.rotateY(fe*Math.cos(N*50)),a.rotateZ(ze*j);let De=Sn*(1-.03*G*j);Math.abs(De-a.fov)>.001&&(a.fov=De,a.updateProjectionMatrix()),Xe.cizme||n.render(r,a)}let bn=0,Ss=0,j0=0,bd=0;return Xe.hizOlc=(C,z,Z)=>{if((bd+=C)<2.5||(bn+=C,++Ss<45))return;let j=Ss/bn;if(bn=Ss=0,j>=44){j0=0;return}if(!(++j0<3)){if(j0=0,!o.ucuz.value&&j<36){o.ucuz.value=1;return}s>1?(s=Math.max(1,s*.78),n.setPixelRatio(s),Pt(z,Z)):f.castShadow&&j<36?f.castShadow=!1:s>.7&&j<30&&(s=.7,n.setPixelRatio(s),Pt(z,Z))}},Xe.cilt("bordo",!0),Xe}var ed=i=>i.trim().split(/\s+/),Lg=ed(`
taş kaya buz kum toz çakıl tuğla kiremit beton mermer granit tebeşir kireç maden demir bakır çelik cam kil disk asfalt
meteor krater gayzer girdap kasırga kıvılcım alev lav kristal elmas zümrüt safir kuvars bazalt sarkıt dikit fosil
labirent hazine define roket uydu galaksi gezegen yörünge lazer radar hologram helikopter paraşüt zeplin denizaltı periskop
mikroskop teleferik lunapark bumerang kaykay gökdelen mancınık lokomotif jeneratör vinç buldozer
duvar kule köprü kemer sütun basamak merdiven çatı baca pencere kapı kilit anahtar zil koridor balkon bodrum
masa sandalye koltuk dolap çekmece raf ayna halı perde yastık yorgan battaniye lamba avize saat takvim vazo
kaşık çatal tabak bardak tencere tava kepçe süzgeç sürahi fincan çaydanlık tepsi kavanoz şişe kapak
ceket kazak gömlek pantolon etek çorap eldiven atkı bere şapka çizme terlik düğme fermuar cep kumaş
ip iplik iğne makas çekiç çivi testere pense vida tornavida kürek balta fırça boya kova hortum
araba otobüs kamyon bisiklet tren uçak gemi vapur kayık yelken çapa pusula direk motor tekerlek fren korna
bagaj bilet durak garaj baraj plaj liman tünel kavşak kaldırım
top balon uçurtma misket topaç salıncak kaydırak kızak satranç domino yapboz kukla maske davul düdük flüt
piyano gitar keman kemençe zurna jeton pijama jöle projektör jimnastik jant
kar dolu sis fırtına şimşek bulut gökkuşağı dalga göl nehir şelale ada yarımada sahil
dağ tepe vadi ova orman bozkır çöl buzul mağara yanardağ volkan uçurum gölge çamur
dal kök gövde kabuk çalı diken yosun saman sarmaşık kutu çanta bavul sepet çuval torba paket zarf pul cetvel silgi pergel
telefon ekran klavye kablo pil fener mercek dürbün teleskop mikrofon hoparlör radyo televizyon robot
mıknatıs termometre terazi huni şemsiye baston çadır hamak mangal fırın soba ocak kazan kömür
hızlı yavaş büyük küçük uzun kısa ince sert yumuşak sıcak soğuk parlak ağır hafif derin
kırmızı sarı mavi yeşil turuncu mor pembe siyah gri lacivert üçgen kare daire silindir küp koni piramit çember köşe
salkım şal şaka
`),td=ed(`
anne baba dede nine kardeş aile evlat komşu dost arkadaş misafir öğretmen talebe
ekmek kitap kalem defter okul vatan bayrak toprak yuva emek
dua şükür sabır iyilik merhamet sevgi saygı selam niyet edep vefa tevazu bereket ilim gönül huzur yardım
teşekkür güven umut adalet doğruluk dürüstlük çalışkanlık cömertlik hürmet kanaat gayret samimiyet
tebessüm nezaket hoşgörü paylaşmak affetmek öğrenmek güzellik fazilet hikmet marifet hayır
ezan cami oruç bayram ramazan seher rahmet nur
`),fs=[{h:"FJ",ad:"İşaret parmakları",not:"Çıkıntılı iki tuş. Parmakların yeri burası."},{h:"DK",ad:"Orta parmaklar",not:"Ellerin yerinden kalkmadan."},{h:"SL",ad:"Yüzük parmakları",not:"Bu parmaklar zor alışır, yavaş yaz."},{h:"AŞİ",ad:"Serçe parmaklar",not:"Temel sıra tamam. İlk kelimeler geliyor."},{h:"GH",ad:"İçe uzanış",not:"İşaret parmakları bir tuş içeri."},{h:"EI",ad:"Üst sıraya çıkış",not:"I noktasız, sağ orta parmakta."},{h:"RU",ad:"Üst sıra, işaret",not:"Uzan, bas, yerine dön."},{h:"TY",ad:"Üst sıra, orta",not:"Kelimeler çoğalıyor."},{h:"OP",ad:"Üst sıra, sağ",not:"Sağ yüzük ve serçe."},{h:"ĞÜ",ad:"Serçenin uzağı",not:"Türkçenin en sağdaki harfleri."},{h:"NM",ad:"Alt sıra, sağ",not:"Sağ işaret parmağı aşağı iner."},{h:"BV",ad:"Alt sıra, sol",not:"İkisi de sol işaret parmağının."},{h:"CÖ",ad:"Alt sıra, orta",not:"Orta parmaklar aşağıda."},{h:"ZÇ",ad:"Alt sıra, dış",not:"Alfabe tamam."},{h:"QWX",ad:"Misafir harfler",not:"Türkçede yok ama klavyede var."}],Ma=[{grup:"Âyet-i kerîmeler",alt:"meâlen",liste:[{m:"Oku! Rabbin, en büyük kerem sahibidir. O, kalemle öğretti. İnsana bilmediğini öğretti.",k:"Alak sûresi, 3-5"},{m:"Nûn. Kaleme ve yazdıklarına andolsun.",k:"Kalem sûresi, 1"},{m:"Kim zerre kadar hayır yapmışsa onu görür.",k:"Zilzâl sûresi, 7"},{m:"Elbette zorlukla beraber bir kolaylık vardır.",k:"İnşirâh sûresi, 6"},{m:"İnsan için ancak çalıştığı vardır.",k:"Necm sûresi, 39"},{m:"Rabbim, ilmimi artır.",k:"Tâhâ sûresi, 114"}]},{grup:"Hadîs-i şerîfler",alt:"meâlen",liste:[{m:"Ameller niyetlere göredir.",k:"Buhârî, Bed’ü’l-vahy, 1"},{m:"Amellerin Allahü teâlâya en sevimli olanı, az da olsa devamlı yapılanıdır.",k:"Buhârî, Rikâk, 18; Müslim, Müsâfirîn, 218"},{m:"Kim ilim öğrenmek için bir yola girerse, Allahü teâlâ ona Cennetin yolunu kolaylaştırır.",k:"Müslim, Zikir, 39"},{m:"İki nimet vardır ki, insanların çoğu bunlarda aldanmıştır: Sağlık ve boş vakit.",k:"Buhârî, Rikâk, 1"},{m:"İnsan ölünce, üç ameli dışında bütün amellerinin sevabı kesilir: Sadaka-i câriye, kendisinden istifade edilen ilim, arkasından dua eden hayırlı evlât.",k:"Müslim, Vasıyyet, 14"}]},{grup:"Yunus Emre hazretleri",alt:"şiir",liste:[{m:"İlim ilim bilmektir, ilim kendin bilmektir. Sen kendini bilmezsin, ya nice okumaktır.",k:"Yunus Emre hazretleri"},{m:"Gelin tanış olalım, işi kolay kılalım, sevelim sevilelim, dünya kimseye kalmaz.",k:"Yunus Emre hazretleri"}]},{grup:"Atasözleri",alt:"dilimizin hazinesi",liste:[{m:"Damlaya damlaya göl olur.",k:"Atasözü"},{m:"Emek olmadan yemek olmaz.",k:"Atasözü"},{m:"İşleyen demir ışıldar.",k:"Atasözü"},{m:"Bir elin nesi var, iki elin sesi var.",k:"Atasözü"},{m:"Bugünün işini yarına bırakma.",k:"Atasözü"},{m:"Söz gümüşse sükût altındır.",k:"Atasözü"},{m:"Tatlı dil yılanı deliğinden çıkarır.",k:"Atasözü"},{m:"Ağaç yaşken eğilir.",k:"Atasözü"},{m:"Sabrın sonu selamettir.",k:"Atasözü"}]}],Dc=["İlim öğrenmek ve öğretmek için","Ailemin ve işimin yükünü hafifletmek için","Ardımdan okunacak faydalı bir söz bırakmak için","Vaktimi boşa harcamamak için"],Dg={Â:"A",Î:"İ",Û:"U"},ps=i=>i.toLocaleUpperCase("tr").replace(/[ÂÎÛ]/g,e=>Dg[e]),Ng=/[^ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWX]/g,Ug=i=>ps(i).replace(Ng,"");function Nc(i){return i.replace(/[-–—/]/g," ").split(/\s+/).map(e=>({y:e,h:Ug(e)})).filter(e=>e.h)}var Fg=new Set(td.map(ps)),Sa=[...new Set([...Lg,...td])].map(i=>{let e=ps(i);return{h:e,altin:Fg.has(e)}});function nd(i){let e=fs[i].h,t=new Set(fs.slice(0,i+1).map(r=>r.h).join("")),n=Sa.filter(r=>!r.altin),s=r=>{let a=[...r.h].filter(l=>t.has(l)).length,o=[...r.h].filter(l=>e.includes(l)).length;return a/r.h.length*2+o*.6};return{bilinen:t,sec(r,a){let o=e[r%e.length],l=n.filter(c=>c.h.includes(o)&&!a.includes(c.h));return i===14||!l.length?{h:Og(e)}:(l=l.map(c=>[c,s(c)+Math.random()*.8]).sort((c,h)=>h[1]-c[1]).slice(0,14),l[Math.random()*l.length|0][0])}}}function Og(i){let e="";for(;e.length<4;){let t=i[Math.random()*i.length|0];e.endsWith(t)||(e+=t)}return e}var dt,dr,B0,z0,Uc,k0,sd=!0,rd=!0,G0=[1,11/10,32/27,4/3,3/2,33/20,16/9,2],un=146.83,ad=i=>10**(i/20),Zi=(i,e)=>i+Math.random()*(e-i);function kg(){if(dt)return dt.state==="suspended"&&dt.resume(),!0;let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;dt=new i({latencyHint:"interactive"});let e=dt.createDynamicsCompressor();e.threshold.value=-6,e.ratio.value=12,e.attack.value=.002,e.release.value=.08;let t=dt.createBiquadFilter();t.type="highshelf",t.frequency.value=5e3,t.gain.value=-1.5,dr=dt.createGain(),dr.gain.value=1,dr.connect(t).connect(e).connect(dt.destination),B0=dt.createGain(),B0.connect(dr),z0=dt.createGain(),z0.connect(dr),Uc=dt.createBuffer(1,dt.sampleRate,dt.sampleRate);let n=Uc.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=Math.random()*2-1;let s=dt.sampleRate*1.4|0,r=dt.createBuffer(2,s,dt.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*(1-c/s)**3.2}k0=dt.createConvolver(),k0.buffer=r;let a=dt.createGain();return a.gain.value=.16,k0.connect(a).connect(dr),!0}function od(i,e,t){let n=dt.createStereoPanner?dt.createStereoPanner():dt.createGain();if(n.pan&&(n.pan.value=e||0),n.connect(i),t){let s=dt.createGain();s.gain.value=t,n.connect(s).connect(k0)}return n}function An(i,e,t,{q:n=1,tip:s="bandpass",dbv:r=-20,son:a,pan:o,yankı:l,hedef:c=B0}={}){let h=dt.createBufferSource(),d=dt.createBiquadFilter(),u=dt.createGain();h.buffer=Uc,d.type=s,d.Q.value=n,d.frequency.setValueAtTime(t,i),a&&d.frequency.exponentialRampToValueAtTime(a,i+e),u.gain.setValueAtTime(ad(r+Zi(-1.5,1.5)),i),u.gain.exponentialRampToValueAtTime(5e-4,i+e),h.connect(d).connect(u).connect(od(c,o,l)),h.start(i,Math.random()*.8,e+.03)}function _n(i,e,t,{tip:n="sine",dbv:s=-20,son:r,lp:a,pan:o,yankı:l,hedef:c=B0,gir:h=.003}={}){let d=dt.createOscillator(),u=dt.createGain();d.type=n,d.frequency.setValueAtTime(t,i),r&&d.frequency.exponentialRampToValueAtTime(r,i+e*.8),u.gain.setValueAtTime(0,i),u.gain.linearRampToValueAtTime(ad(s),i+h),u.gain.exponentialRampToValueAtTime(5e-4,i+e);let p=d;if(a){let _=dt.createBiquadFilter();_.type="lowpass",_.frequency.value=a,d.connect(_),p=_}p.connect(u).connect(od(c,o,l)),d.start(i),d.stop(i+e+.05)}var jn=(i,e,t,n=.5,s={})=>{_n(i,n,e,{tip:"triangle",dbv:t,lp:e*6,yankı:.5,...s}),_n(i,n*.35,e*2.01,{dbv:t-9,...s})},Ei=i=>(...e)=>{if(!(!sd||!kg()))try{i(...e)}catch{}},id=(i,e,t=2)=>{let n=i>=e-1?0:[4,3,5,4,2,3,1,2][(i*3+e)%8];return un*t*G0[n]},Xt={ayarla(i,e){sd=i,rd=e,(!i||!e)&&fr.dur()},hazirla:Ei(()=>{}),vurus:Ei(({i,n:e,pan:t,altin:n,son:s,ara:r,kademe:a})=>{let o=dt.currentTime+.002,l=o+.083,c=r<110;if(fr.dokun(r),An(o,.014,1400*Zi(.95,1.05),{q:1.2,dbv:-16,pan:t}),_n(o,.04,170,{tip:"triangle",son:130,dbv:-19,pan:t}),c||An(o+.01,.07,600,{q:2,son:2600,dbv:-25,pan:t*.5}),n){jn(l,id(i,e,4),-17,.7,{pan:t*.5}),An(l,.05,5200,{q:3,dbv:-30,pan:t});return}if(_n(l,.1,132*Zi(.97,1.03),{son:66,dbv:-12}),An(l,.09,6200,{tip:"lowpass",q:.5,son:1400,dbv:-11,pan:t}),An(l,.03,3400,{tip:"highpass",q:.5,dbv:-19,pan:t}),!c)for(let h=0,d=l;h<3;h++)An(d,.007,Zi(1200,3e3),{q:1.5,dbv:-16,pan:t}),d+=Zi(.008,.025);jn(l,id(i,e),-20+a*.8,.24,{pan:t*.4})}),yikim:Ei((i,e)=>{let t=dt.currentTime+.085;if(i){[1,3/2,2,3].forEach((n,s)=>{jn(t+s*.05,un*2*n,-13-s,1.1,{pan:(s-1.5)*.2}),_n(t+s*.05,.5,un*2*n*2.76,{dbv:-27})}),_n(t,.3,80,{son:45,dbv:-14});return}_n(t,.42,92,{son:41,dbv:-5}),_n(t,.2,184,{tip:"triangle",son:70,dbv:-12}),An(t,.5,7500,{tip:"lowpass",son:260,q:.6,dbv:-3,yankı:.7}),An(t,.16,2600,{tip:"highpass",q:.5,dbv:-11});for(let n=0;n<6;n++)An(t+.06+n*.045+Zi(0,.03),.02,Zi(1400,4200),{q:2,dbv:-13-n,pan:Zi(-.5,.5)});jn(t,un*2,-15,.6),e>2&&jn(t+.02,un*4,-19,.6),fr.kis()}),kademe:Ei(()=>{let i=dt.currentTime;An(i,.3,400,{son:4200,q:1.4,dbv:-20}),_n(i+.28,.8,un/2,{tip:"triangle",dbv:-9}),jn(i+.28,un*1.5,-12,.8),jn(i+.28,un*3,-16,.8)}),yanlis:Ei(()=>_n(dt.currentTime,.12,196,{son:165,dbv:-21,lp:600})),bitis:Ei(()=>{let i=dt.currentTime;[0,2,4,7].forEach((e,t)=>jn(i+t*.085,un*2*G0[e],-13,1.2)),_n(i+.26,1.2,un/2,{tip:"triangle",dbv:-12})}),say:Ei(()=>An(dt.currentTime,.008,3200,{q:3,dbv:-28})),sec:Ei(()=>{An(dt.currentTime,.012,1800,{q:1.5,dbv:-18}),jn(dt.currentTime,un*3,-22,.2)}),basla:Ei(()=>fr.ac()),dur(){fr.dur()},kademeYaz(i){fr.k=i}},fr={k:0,bpm:92,hedef:92,adim:0,t:0,son:0,aralar:[],kim:0,desen:0,ac(){rd&&(this.kim||(this.g=dt.createGain(),this.g.gain.value=0,this.g.connect(z0),this.t=dt.currentTime+.1,this.adim=0,this.kim=setInterval(()=>this.it(),40)))},dur(){if(this.kim){clearInterval(this.kim),this.kim=0;let i=this.g;i.gain.setTargetAtTime(0,dt.currentTime,.2),setTimeout(()=>i.disconnect(),1500)}},dokun(i){if(this.son=dt.currentTime,i>50&&i<1500){this.aralar.push(i),this.aralar.length>16&&this.aralar.shift();let t=6e4/[...this.aralar].sort((n,s)=>n-s)[this.aralar.length>>1];for(;t>132;)t/=2;for(;t<66;)t*=2;this.hedef=t}},kis(){if(this.kim){let i=z0.gain,e=dt.currentTime;i.cancelScheduledValues(e),i.setValueAtTime(.55,e+.08),i.linearRampToValueAtTime(1,e+.4)}},it(){let i=dt.currentTime-this.son>2.2;for(this.g.gain.setTargetAtTime(i?0:1,dt.currentTime,i?.7:.25);this.t<dt.currentTime+.12;){this.bpm+=Math.max(-.35,Math.min(.35,this.hedef-this.bpm));let e=30/this.bpm,t=this.adim%8,n=this.adim>>3,s=this.t,r=this.g,a=n%48>40;if(t===0&&(_n(s,e*8.4,un/2,{tip:"triangle",lp:300,dbv:-27,hedef:r,gir:.2}),_n(s,e*8.4,un*.75,{tip:"triangle",lp:420,dbv:-33,hedef:r,gir:.3})),this.k>=1&&!a&&((t===0||t===4)&&_n(s,.16,96,{son:58,dbv:-22,hedef:r}),(t===1||t===3||t===6)&&An(s,.035,1800,{q:2.2,dbv:t===6?-27:-30,hedef:r,pan:.15}),this.k>=3&&t%2&&An(s,.015,6200,{q:1,dbv:-34,hedef:r,pan:-.2})),this.k>=2&&[0,3,4,6].includes(t)&&_n(s,e*1.3,un/2*[1,1,32/27,4/3][n%4]*(t===6?1.5:1),{tip:"triangle",lp:420,dbv:-24,hedef:r}),this.k>=3&&!a){let o=[[0,,2,,4,,3,2],[4,,3,,2,1,0,,],[7,,5,4,,3,4,,],[3,2,1,,0,,4,,]][(n+this.desen)%4][t];o!==void 0&&jn(s,un*2*G0[o],-25,.5,{hedef:r,pan:-.25})}this.k>=4&&t%2===0&&jn(s+e/2,un*4*G0[[4,7,5,4][(t/2+n)%4]],-30,.4,{hedef:r,pan:.3}),this.adim%384===383&&this.desen++,this.adim++,this.t+=e}}};var We=(i,e=document)=>e.querySelector(i),Ca=(i,e=document)=>[...e.querySelectorAll(i)],hd=(...i)=>window.sayac?.olay?.(...i),mr=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Aa=(i,e,t)=>Math.min(t,Math.max(e,i)),wa=i=>i[Math.random()*i.length|0],gr=i=>i.toLocaleString("tr-TR"),Ea=Sa.filter(i=>i.altin).map(i=>i.h),Ta=Sa.filter(i=>!i.altin),Bg=Ta.filter(i=>i.h.length>=8),ud="onkalem-v2",Bc=()=>({harf:{},altin:{},enIyi:{},tur:0,gordu:{},wpm:0,cilt:"bordo",ciltler:["bordo"],ders:{},niyet:"",gecmis:[]}),Mt={kim:"Misafir",kisiler:{Misafir:Bc()},ses:!0,muzik:!0,kalem:"oto",parlama:!0};try{let i=JSON.parse(localStorage.getItem(ud));if(i?.kisiler?.[i.kim]){Mt={...Mt,...i};for(let e in Mt.kisiler)Mt.kisiler[e]={...Bc(),...Mt.kisiler[e]}}}catch{}var mi=()=>{try{localStorage.setItem(ud,JSON.stringify(Mt))}catch{}},zt=()=>Mt.kisiler[Mt.kim],$i={sade:{ad:"Sade",not:"Yalnız sen ve taşlar."},yuru:{ad:"Yürüyen Taş",not:"Kelime üstüne geliyor. Varmadan kır."},domino:{ad:"Domino",not:"Her kelime, öncekinin son harfiyle başlar."},sis:{ad:"Sis",not:"Kelime sise gömülür. Aklında tut."},kor:{ad:"Kör Klavye",not:"Tuşların yazısı silinir. Parmağına güven."}},W0=[0,12,30,60,100],zg=["","Kalem ısındı","Mürekkep aktı","Söz taştı","Usta eli"],Gg=["ÇAT!","GÜM!","ŞAK!","PAT!","TAK!","KÜT!"],Vg={lacivert:"İlk turunu bitir",zumrut:"Üç ayrı oyun çeşidi dene",erguvan:"Kendi puanını geç",siyah:"35 altın söz topla"},q0=We("#tuval"),Ae=null,I=null,V0=0,Ri=0,X0=0,ms=null,gs=null;async function Hg(){try{await Promise.race([document.fonts.load('900 92px "Alegreya Sans"',"ĞŞİABC"),new Promise(i=>setTimeout(i,3e3))])}catch{}try{Ae=Qu(q0,{kayit:/kayit/.test(location.hash),yikildi:e2})}catch{document.body.classList.add("sahnesiz");return}Ae.cilt(zt().cilt,!0),_s(),ld(),addEventListener("resize",ld),document.addEventListener("visibilitychange",cd),_r(),document.body.classList.add("hazir"),cd(),/kayit/.test(location.hash)&&(window.__ok={S:Ae,K:Mt,adim:i=>{fd(i),Ae.adim(i)},dur(){cancelAnimationFrame(Ri),Ri=-1},get M(){return I},basla:dn,bas:Y0,evde:_r,bitir:K0,HEPSI:Sa})}var ld=()=>Ae.boyut(innerWidth,innerHeight);function cd(){Ri!==-1&&(!document.hidden&&!Ri?(V0=performance.now(),Ri=requestAnimationFrame(dd)):document.hidden&&Ri&&(cancelAnimationFrame(Ri),Ri=0,Xt.dur()))}function dd(i){Ri=requestAnimationFrame(dd);let e=Math.min(.1,Math.max(0,(i-V0)/1e3));V0=Math.max(V0,i),fd(e),Ae.adim(e),Ae.hizOlc(e,innerWidth,innerHeight)}function _r(){I=null,ms=null,X0=0,Ae.temizle(),Ae.kapakta=!0,Ae.vakur=!1,Ae.kor=!1,Ae.sis=0,Ae.kademe(0),Ae.cilt(zt().cilt),Ae.kelimeKoy("KALEM",!0),Ae.sonraki("K"),document.body.className="hazir ev",Xt.dur(),We("#ilk").hidden=!1}var pr=["METEOR","EMEK","KRİSTAL","GÖKKUŞAĞI","KİTAP","YANARDAĞ","DAVUL","GÖNÜL","ŞİMŞEK"];function Wg(i){let e=ms;if(e.s-=i,e.s>0)return;let t=pr[e.n%pr.length],n=e.i===t.length-1;if(Ae.at(t[e.i],e.i,n),e.v++,Ae.kademe(Math.min(3,e.v/22|0)),n){e.n++,e.i=0,e.s=.74;let s=pr[e.n%pr.length];Ae.kelimeKoy(s,Ea.includes(s)),Ae.sonraki(s[0])}else e.i++,e.s=.14+Math.random()*.06,Ae.sonraki(t[e.i])}function fd(i){if(!I){if(gs||document.body.classList.contains("panelli"))return;X0+=i,ms?Wg(i):X0>6&&(We("#ilk").hidden=!0,ms={n:0,i:0,s:.1,v:0},Ae.temizle(),Ae.kelimeKoy(pr[0],!1),Ae.sonraki(pr[0][0]));return}if(!(I.bitti||I.durdu)&&(I.kelT+=i,I.cesit==="sis"&&I.dalga>0&&(Ae.sis=I.kelT>I.sisT?1:0),I.cesit==="yuru"&&I.dalga>0&&!I.dev&&Ae.kelime)){let e=I.sira[I.no],t=1.6+e.h.length*12/Aa(I.wpm,12,110)*1.75,n=I.kelT/t;Ae.yuru(-7.5+7.9*n**1.25),n>=1&&(Ae.patlat(),Xt.yikim(!1,0),I.kacan++,I.temiz=!1,Fc(!0))}}var Xg=i=>{let e=zt().harf[i];return!e||e.n<4?1:1+5*e.y/e.n+Math.max(0,e.t-380)/300};function ba(i,e,t){let n=0,s=[];for(let a=0;a<16;a++){let o=wa(i);if(e.includes(o.h))continue;let l=1;if(t){l=0;for(let c of o.h)l+=Xg(c);l=(l/o.h.length)**2.4}s.push([o,l]),n+=l}let r=Math.random()*n;for(let[a,o]of s)if((r-=o)<=0)return a;return s[0]?.[0]||wa(i)}function qg(){let i=Aa(Math.round(I.wpm*.26),4,12),e=[],t=zt().gecmis.slice(-40),n=I.wpm<22;if(I.tur==="ders"){let a=nd(I.ders);for(let o=0;o<12;o++){let l=a.sec(o,e.map(c=>c.h));e.push({h:l.h,altin:!1,oto:[...l.h].map(c=>!a.bilinen.has(c)),dalga:o/4|0})}return e}let s=Ea.filter(a=>!zt().altin[a]&&(!n||a.length<8)),r=new Set;for(;r.size<3;)r.add(2+Math.random()*(i*3-3)|0);for(let a=0;a<3;a++)for(let o=0;o<i;o++){let l=e.length,c=d=>a===0?d.h.length<=6:n?d.h.length<=7:d.h.length>=4,h;if(I.cesit==="domino"&&l){let d=e[l-1].h.at(-1),u=Ta.filter(p=>p.h[0]===d&&!e.some(_=>_.h===p.h));h=u.length?ba(u,[],a===2):ba(Ta.filter(c),e.map(p=>p.h))}else r.has(l)?h={h:wa(s.length?s:Ea),altin:!0}:h=ba(Ta.filter(c),[...t,...e.map(d=>d.h)],a===2);e.some(d=>d.h===h.h)&&(h=ba(Ta.filter(c),e.map(d=>d.h))),e.push({h:h.h,altin:!!h.altin,dalga:a})}return e.push({h:ba(Bg,t).h,altin:!1,dalga:3,dev:!0}),e}function dn(i,e={}){if(!Ae)return;Xt.hazirla(),Xt.basla(),Vc();let t=e.devralKalem;if(t||Ae.temizle(),ms=null,Ae.kapakta=!1,Ae.kor=!1,Ae.sis=0,Ae.vakur=i==="metin",Ae.kademe(0),Xt.kademeYaz(0),I={tur:i,cesit:"sade",...e,wpm:zt().wpm||16,no:0,i:0,puan:0,seri:0,kademe:0,enSeri:0,dogru:0,yanlis:0,ms:0,sonT:0,kelT:0,kelMs:0,temiz:!0,sonHata:-99,izler:[],altin:[],once:{},hizlar:{},kacan:0,dalga:0,sisT:1.3,aralar:[],g0:0},i==="metin"){if(I.sira=Nc(I.metin).map(n=>({h:n.h,y:n.y,altin:!0,dalga:0})),!I.sira.length){_r();return}We("#metin").innerHTML=I.sira.map(n=>`<span>${mr(n.y)}</span>`).join(" ")}else I.sira=qg(),t&&I.sira.unshift({h:"KALEM",altin:!0,dalga:0}),zt().gecmis=[...zt().gecmis,...I.sira.map(n=>n.h)].slice(-60);document.body.className=`hazir oyunda tur-${i}`,We("#sonuc").hidden=!0,We("#ilk").hidden=!0,We("#puan").textContent="0",zc(),xd(),pd(t),q0.focus({preventScroll:!0}),hd("basladi",i==="tur"?I.cesit:i),I.cesit!=="sade"&&I.cesit&&(zt().gordu[I.cesit]=(zt().gordu[I.cesit]||0)+1)}function pd(i){let e=I.sira[I.no];I.i=0,I.kelT=0,I.kelMs=0,I.temiz=!0,I.bosluk=!1,I.dev=!!e.dev,I.vurus=0,i||Ae.kelimeKoy(e.h,e.altin),I.cesit==="yuru"&&I.dalga>0&&!e.dev&&Ae.yuru(-7.5),(e.dalga!==I.dalga||!I.acildi)&&(I.acildi=!0,I.dalga=e.dalga,xd(),e.dalga===1&&I.cesit!=="sade"&&I.tur==="tur"?H0($i[I.cesit].ad,1):e.dalga===2&&I.tur==="tur"?H0("Son dalga",0):e.dev&&H0("Büyük taş",1),Ae.kor=I.cesit==="kor"&&e.dalga>0),Ae.sis=0,e.oto?(I.i=-1,md(.34)):Ae.sonraki(e.h[0]),Oc(),vd()}function md(i=.11){let e=I.sira[I.no],t=Ae.kelime,n=I.i+1,s=[];for(;e.oto?.[n];)s.push(n++);I.i=n,s.forEach((r,a)=>setTimeout(()=>{Ae.kelime===t&&t&&Ae.kendiKir(r)},(i+a*.05)*1e3)),Ae.sonraki(e.h[n]||null)}var Yg=i=>i.oto?i.oto.slice(I.i+1).some(e=>!e):I.i<i.h.length-1;function Y0(i,e){if(!I||I.bitti||I.durdu)return;let t=I.sira[I.no];if(!t)return;let n=I.bosluk?" ":t.h[I.i],s=i===" "?" ":ps(i||""),r=s===n||e&&Ki[e]===n,a=performance.now();if(!r&&(!Yi[s]&&!Ki[e]||s===" "))return;let o=I.sonT?a-I.sonT:0;if(I.sonT=a,o&&(I.ms+=Math.min(o,2e3),I.kelMs+=Math.min(o,2e3)),I.durgun=0,!r)return Zg(n,Yi[s]?s:Ki[e]);let l=(Ae.tuslar[n].x||0)/9;if(I.dogru++,I.hataUst=0,n!==" "&&gd(n,0,o&&o<2e3?o:0),I.dogru<16&&o>0&&o<3e3&&I.aralar.push(o),Kg(),Ae.sis&&(Ae.sis=0,I.sisT=I.kelT+.35),n===" ")return Ae.bosluk(Ae.kelime),Xt.vurus({i:0,n:2,pan:0,altin:!0,son:!0,ara:o,kademe:0}),Xt.yikim(!0,0),Fc();let c=!Yg(t),h=I.tur==="metin"&&I.no<I.sira.length-1;_d(10*(I.kademe+1)*(t.altin?2:1)),I.vurus++,Ae.at(n,I.i,c&&!h),Xt.vurus({i:I.i,n:t.h.length,pan:l,altin:t.altin,son:c,ara:o,kademe:I.kademe}),c?h?(I.bosluk=!0,Ae.sonraki(" "),Oc()):(Xt.yikim(t.altin,I.kademe),$g(t),Fc()):(md(),t.dev&&I.i===t.h.length-1&&Ae.yavaslat(.34),Oc()),zc()}function Kg(){I.seri++,I.enSeri=Math.max(I.enSeri,I.seri);let i=W0.findLastIndex(e=>I.seri>=e);i>I.kademe&&(I.kademe=i,I.tur==="tur"&&(Ae.kademe(i),Xt.kademe(),Xt.kademeYaz(i),H0(zg[i],2)))}function Zg(i,e){I.yanlis++,I.temiz=!1,!I.hataUst++&&i!==" "&&gd(i,1);let t=I.dogru-I.sonHata<5&&I.hataUst===1;I.sonHata=I.dogru;let n=Math.max(0,I.kademe-(t?1:0));I.seri=Math.min(I.seri,W0[n]),n<I.kademe&&(I.kademe=n,Ae.kademe(n),Xt.kademeYaz(n)),Ae.yanlis(e),Xt.yanlis(),(I.cesit==="sis"||I.cesit==="kor")&&(Ae.sis=0,I.sisT=I.kelT+1.1),I.cesit==="kor"&&I.hataUst>1&&(Ae.kor=!1,clearTimeout(I.korT),I.korT=setTimeout(()=>{I?.cesit==="kor"&&I.dalga>0&&(Ae.kor=!0)},1400)),zc()}function gd(i,e,t){let n=zt().harf[i]??={n:0,y:0,t:380};I.once[i]??=n.t,e?n.y++:n.n++,t&&(n.t+=(t-n.t)*.1,(I.hizlar[i]??=[]).push(t)),n.n>80&&(n.n*=.6,n.y*=.6)}function $g(i){let e=I.kademe+1,t=i.h.length,n=I.kelMs?t/5/(I.kelMs/6e4):I.wpm,s=e*(I.temiz?10*t:0)+e*Math.round(Math.min(n,120)*t/5);if(i.altin&&(s*=2),i.dev&&(s*=2),I.tur!=="tur"&&(s=Math.round(s/2)),_d(s),Qg(s,i.altin,I.temiz),i.altin&&I.tur==="tur"&&I.temiz){let r=!zt().altin[i.h];zt().altin[i.h]=(zt().altin[i.h]||0)+1,r&&I.altin.push(i.h)}}function _d(i){if(I.tur==="metin")return;I.puan+=i;let e=We("#puan");e.textContent=gr(I.puan),e.classList.remove("zip"),e.offsetWidth,e.classList.add("zip")}function Fc(){if(I.izler.push(I.puan),I.no++,I.no>=I.sira.length){I.bitti=!0,Ae.sonraki(null),Ae.sis=0,vd(),setTimeout(()=>I?.bitti&&K0(),I.tur==="metin"?1e3:820);return}pd(),I.no===3&&!zt().wpm&&I.tur==="tur"&&Jg()}function Jg(){let i=[...I.aralar].sort((t,n)=>t-n),e=i[i.length>>1]||500;if(I.olculen=e,Mt.kalem==="oto"&&(Ae.kalemGoster=e>240),e>430){let t=We("#oneri");t.hidden=!1,setTimeout(()=>t.hidden=!0,7e3)}}function zc(){let i=We("#kat");i.textContent="×"+(I.kademe+1),i.dataset.k=I.kademe;let e=W0[I.kademe],t=W0[I.kademe+1];We("#dolu").style.transform=`scaleX(${t?(I.seri-e)/(t-e):1})`}function xd(){let i=I.tur==="metin"?0:I.tur==="ders"?3:4;We("#dalgalar").innerHTML=Array.from({length:i},(e,t)=>`<i class="${t<I.dalga?"gecti":t===I.dalga?"simdi":""}${i===4&&t===3?" dev":""}"></i>`).join("")}function vd(){if(I.tur==="metin"){Ca("#metin span").forEach((n,s)=>{n.className=s<I.no?"bitti":s===I.no?"simdi":""});let e=We("#metin .simdi"),t=We("#metin");e&&(t.scrollTop=e.offsetTop-t.clientHeight/2);return}let i=I.sira.slice(I.no+1,I.no+3);We("#kuyruk").innerHTML=i.map(e=>`<span${e.altin?' class="altin"':""}>${e.h}</span>`).join("")}function Oc(){let i=I.sira[I.no],e=I.bosluk?" ":i.h[I.i],t=We("#parmak");t.hidden=!(Ae.kalemGoster&&(I.wpm<24||I.tur==="ders"))||Ae.kor,e&&!t.hidden&&(t.textContent=Yi[e].parmak)}var jg=We("#yazilar");function Gc(i,e,t,n,s){let r=document.createElement("div");r.className=e,r.textContent=i,r.style.left=t*100+"%",r.style.top=n*100+"%",jg.append(r),setTimeout(()=>r.remove(),s)}function H0(i,e){Gc(i,"afis t"+e,.5,.5,1300)}function Qg(i,e,t){let n=Ae.ekranKonum(0,2.8,Ae.HZ)[1];setTimeout(()=>Gc("+"+gr(i),"arti"+(e?" altin":"")+(t?" temiz":""),.5+(Math.random()-.5)*.34,Aa(n,.17,.6),900),90)}function e2(i,e){if(!I||i)return;let[t,n]=Ae.ekranKonum((Math.random()<.5?-1:1)*(e.en/2+.5),e.yuk+e.o*.7,e.z);Gc(wa(Gg),"cat",Aa(t,.1,.9),Aa(n,.12,.8),620)}function K0(){if(!I)return;if(I.dogru<4)return _r();I.bitti=!0,I.durdu=!0;let i=zt(),e=I.ms/6e4,t=Math.round(I.dogru/5/e)||0,n=I.no>=I.sira.length,s=I.dogru/(I.dogru+I.yanlis),r=I.tur==="tur"?I.cesit:I.tur+(I.ders??""),a=i.enIyi[r];Ae.sonraki(null),Ae.sis=0,Ae.kor=!1,I.dogru>12&&t<260&&(i.wpm=i.wpm?i.wpm*.65+t*.35:t);let o=null,l=v=>{i.ciltler.includes(v)||(i.ciltler.push(v),i.cilt=v,o=v)},c=n&&I.tur!=="metin"&&(!a||I.puan>a.p);n&&I.tur==="tur"&&(i.tur++,i.tur>=1&&l("lacivert"),Object.keys(i.gordu).length>=3&&l("zumrut"),c&&a&&l("erguvan"),Object.keys(i.altin).length>=35&&l("siyah")),n&&I.tur==="ders"&&(i.ders[I.ders]=1),c&&(i.enIyi[r]={p:I.puan,iz:I.izler,w:t}),mi(),Ae.kademe(0),Xt.dur(),Xt.bitis();let h="",d=Object.entries(I.hizlar).filter(([,v])=>v.length>=3).map(([v,A])=>[v,A.reduce((M,E)=>M+E)/A.length/I.once[v]]).sort((v,A)=>v[1]-A[1])[0];d&&d[1]<.9&&i.tur>1?h=`${d[0]} bugün hızlandı.`:I.altin.length?h=`${I.altin.length} yeni söz defterine geçti.`:I.yanlis===0&&(h="Tek harf bile sürçmedi.");let u=We("#sonuc");u.className="tur-"+I.tur,We("#s-ad").textContent=I.tur==="tur"?$i[I.cesit].ad:I.tur==="ders"?fs[I.ders].ad:I.kaynak||"Kendi metnin",We("#s-rutbe").textContent=n?s>=.96?"Levha":s>=.9?"Meşk":"Karalama":"Yarım kaldı, olsun",We("#s-rutbe").dataset.r=s>=.96?3:s>=.9?2:1,We("#s-alt").innerHTML=[`<b>${t}</b> kelime/dk`,s>=.9?`<b>%${Math.round(s*100)}</b> doğru`:`<b>${I.dogru}</b> temiz harf`,I.enSeri>11?`<b>${I.enSeri}</b> harflik seri`:""].filter(Boolean).map(v=>`<span>${v}</span>`).join(""),We("#s-cumle").textContent=[c&&a?`Kendi puanını ${gr(I.puan-a.p)} geçtin.`:"",h].filter(Boolean).join(" "),We("#s-altin").innerHTML=I.altin.map(v=>`<span>${v}</span>`).join(""),n2(a?.iz,I.izler);let p=We("#s-cilt");p.hidden=!o,o&&(p.innerHTML=`Yeni cilt: <b>${ur[o].ad}</b>`,Ae.cilt(o),Z0());let _=We("#s-soz"),b=I.tur==="tur"&&i.tur%4===0;if(_.hidden=!b,b){let v=wa([...Ma[0].liste,...Ma[1].liste].filter(A=>A.m.length<110));_.innerHTML=`${mr(v.m)}<cite>${mr(v.k)}</cite><small>${i.niyet?"Niyetin: "+mr(i.niyet)+". ":""}İyi bir mola yeri.</small>`}let f=Object.keys($i).filter(v=>v!=="sade").sort((v,A)=>(i.gordu[v]||0)-(i.gordu[A]||0)||Math.random()-.5),g=i.wpm<14?["sade",f[0],f[1]]:[f[0],f[1],"sade"];I.kartlar=I.tur==="tur"?g.map(v=>({ad:$i[v].ad,not:$i[v].not,yeni:v!=="sade"&&!i.gordu[v],f:()=>dn("tur",{cesit:v})})):I.tur==="ders"?[I.ders<fs.length-1&&{ad:"Sıradaki harfler",not:[...fs[I.ders+1].h].join(" "),f:()=>dn("ders",{ders:I.ders+1})},{ad:"Bir daha",not:"Aynı harfler, başka taşlar.",f:()=>dn("ders",{ders:I.ders})},{ad:"Oyuna geç",not:"Bütün harflerle.",f:()=>dn("tur")}].filter(Boolean):[I.sonraki&&{ad:"Sıradaki söz",not:"",f:()=>yd(...I.sonraki)},{ad:"Bir daha",not:"",f:()=>dn("metin",{metin:I.metin,kaynak:I.kaynak,sonraki:I.sonraki})},{ad:"Oyuna geç",not:"",f:()=>dn("tur")}].filter(Boolean),We("#s-kartlar").innerHTML=I.kartlar.map((v,A)=>`<button data-kart="${A}"><kbd>${A?A+1:"↵"}</kbd><b>${v.ad}</b><small>${v.not}</small>${v.yeni?"<em>Denemedin</em>":""}</button>`).join(""),u.hidden=!1,I.acT=performance.now(),document.body.classList.add("sonlu"),t2(We("#s-puan"),I.puan),hd("bitti",r)}function t2(i,e){let t=performance.now(),n=0;(function s(){let r=Math.min(1,(performance.now()-t)/800),a=Math.round(e*(1-(1-r)**3));i.textContent=gr(a),a-n>e/14&&(n=a,Xt.say()),r<1&&!We("#sonuc").hidden?requestAnimationFrame(s):i.textContent=gr(e)})()}function n2(i,e){let t=We("#s-iz");t.toggleAttribute("hidden",e.length<3||I.tur==="metin");let n=Math.max(...e,...i||[0],1),s=r=>r.map((a,o)=>`${(o/(r.length-1)*300).toFixed(1)},${(60-a/n*54).toFixed(1)}`).join(" ");t.innerHTML=(i?.length>2?`<polyline class="eski" points="${s(i)}"/>`:"")+`<polyline points="${s(e)}"/>`,t.nextElementSibling.hidden=!(i?.length>2)||I.tur==="metin"}function kc(i){!I?.kartlar?.[i]||performance.now()-I.acT<260||(Xt.sec(),I.kartlar[i].f())}function yd(i,e){let t=Ma[i].liste,n=t[e];dn("metin",{metin:n.m,kaynak:n.k,sonraki:t.length>1?[i,(e+1)%t.length]:null})}addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey&&!i.getModifierState("AltGraph"))return;let e=/^(INPUT|TEXTAREA)$/.test(i.target.tagName),t=i.key.length===1?i.key:"";if(i.key==="Escape"){if(gs)return Vc();if(I)if(i.preventDefault(),We("#sonuc").hidden){if(I.no>=I.sira.length)return;K0()}else _r();return}if(e||!Ae||gs)return;if(I&&!We("#sonuc").hidden){i.key==="Enter"?(i.preventDefault(),kc(0)):"123".includes(t)&&t&&kc(+t-1);return}if(I){if(i.key==="Enter"&&!We("#oneri").hidden)return We("#oneri").hidden=!0,dn("ders",{ders:0});(t||Ki[i.code])&&(i.preventDefault(),i.repeat||Y0(t,i.code));return}if(i.key==="Enter"&&i.target.tagName!=="BUTTON")return dn("tur",{cesit:"sade"});let n=Yi[ps(t)]?ps(t):Ki[i.code];t&&t!==" "&&n&&!i.repeat&&(i.preventDefault(),Md(t,i.code))});function Md(i,e){ms&&(Ae.temizle(),ms=null,Ae.kelimeKoy("KALEM",!0),Ae.yerlestir()),dn("tur",{cesit:"sade",devralKalem:!0}),Y0(i,e)}q0.addEventListener("pointerdown",i=>{if(!Ae)return;Xt.hazirla();let e=Ae.tusBul(i.clientX,i.clientY);e&&(i.preventDefault(),I?Y0(e):gs||Md(e))});function i2(i){i==="defter"&&Sd(),i==="ayar"&&Ra(),gs=i,Ca(".pano").forEach(t=>t.hidden=t.id!=="p-"+i),document.body.classList.add("panelli"),I&&(I.durdu=!0);let e=We("#p-"+i);e.scrollTop=0,We(".kapat",e).focus({preventScroll:!0}),Xt.sec()}function Vc(){gs&&(gs=null,Ca(".pano").forEach(i=>i.hidden=!0),document.body.classList.remove("panelli"),I&&We("#sonuc").hidden&&(I.durdu=!1,I.sonT=0),X0=0,q0.focus({preventScroll:!0}))}function Z0(){let i=ur[zt().cilt];document.documentElement.style.cssText=`--v:${i.vurgu};--ic:${i.ic};--dis:${i.dis};--ze:${i.zemin}`}function Sd(){let i=zt(),e=Object.keys(i.altin).length;We("#d-say").textContent=`${e} / ${Ea.length}`,We("#d-altin").innerHTML=[...Ea].sort((n,s)=>n.localeCompare(s,"tr")).map(n=>i.altin[n]?`<span class="var${i.altin[n]>=3?" uc":""}">${n}</span>`:`<span>${"·".repeat(n.length)}</span>`).join(""),We("#d-cilt").innerHTML=Object.entries(ur).map(([n,s])=>{let r=i.ciltler.includes(n);return`<button data-cilt="${n}" ${r?"":"disabled"} aria-pressed="${i.cilt===n}" style="--c:${s.ic};--cz:${s.dis};--cv:${s.vurgu}"><i></i><b>${s.ad}</b><small>${r?i.cilt===n?"Açık duran":"":Vg[n]}</small></button>`}).join("");let t=Object.entries(i.enIyi).filter(([n])=>$i[n]);We("#d-puan").innerHTML=t.length?t.map(([n,s])=>`<li>${$i[n].ad}<b>${gr(s.p)}</b></li>`).join(""):"<li>İlk turunu bitirince burada görünecek.</li>"}function Ra(){We("#a-ses").checked=Mt.ses,We("#a-muzik").checked=Mt.muzik,We("#a-parlama").checked=Mt.parlama,Ca("[name=kalem]").forEach(e=>e.checked=e.value===Mt.kalem),We("#kisiler").innerHTML=Object.keys(Mt.kisiler).map(e=>`<button data-kisi="${mr(e)}" aria-pressed="${e===Mt.kim}">${mr(e)}</button>`).join("");let i=zt().niyet;We("#niyetler").innerHTML=Dc.map(e=>`<button data-niyet aria-pressed="${e===i}">${e}</button>`).join(""),We("#niyet-yaz").value=Dc.includes(i)?"":i}function _s(){Xt.ayarla(Mt.ses,Mt.muzik),Ae&&(Ae.kalemGoster=Mt.kalem==="ac"||Mt.kalem==="oto"&&(zt().wpm||0)<45,Ae.parlama=Mt.parlama),We("#sessiz").textContent=Mt.ses?"Ses":"Sessiz",We("#sessiz").setAttribute("aria-pressed",Mt.ses),We("#kim").textContent=Mt.kim==="Misafir"?"Ayarlar":Mt.kim,Z0()}We("#dersler").innerHTML=fs.map((i,e)=>`<button data-ders="${e}"><b>${[...i.h].map(t=>`<i>${t}</i>`).join("")}</b><small>${i.ad}</small></button>`).join("");We("#cesitler").innerHTML=Object.entries($i).map(([i,e])=>`<button data-cesit="${i}"><b>${e.ad}</b><small>${e.not}</small></button>`).join("");We("#metinler").innerHTML=Ma.map((i,e)=>`<section><h3>${i.grup}</h3>${i.liste.map((t,n)=>`<button data-g="${e}" data-i="${n}"><q>${t.m}</q>${e<2?`<cite>${t.k}, meâlen</cite>`:""}</button>`).join("")}</section>`).join("");document.addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset;t.pano?i2(t.pano):e.classList.contains("kapat")?Vc():t.ders?dn("ders",{ders:+t.ders}):t.cesit?dn("tur",{cesit:t.cesit}):t.g?yd(+t.g,+t.i):t.kart?kc(+t.kart):t.cilt?(zt().cilt=t.cilt,mi(),Ae.cilt(t.cilt),Z0(),Sd()):t.kisi?(Mt.kim=t.kisi,mi(),_s(),Ra(),Ae.cilt(zt().cilt)):"niyet"in t?(zt().niyet=zt().niyet===e.textContent?"":e.textContent,mi(),Ra()):e.id==="oyna"?dn("tur",{cesit:"sade"}):e.id==="bitir"?K0():e.id==="s-ev"?_r():e.id==="oneri"?(e.hidden=!0,dn("ders",{ders:0})):e.id==="sessiz"&&(Mt.ses=!Mt.ses,mi(),_s(),Mt.ses&&I&&Xt.basla(),e.blur())});We("#kisi-form").addEventListener("submit",i=>{i.preventDefault();let e=We("#kisi-ad").value.trim().slice(0,18);e&&(Mt.kisiler[e]||(Mt.kim==="Misafir"?(Mt.kisiler[e]=Mt.kisiler.Misafir,delete Mt.kisiler.Misafir):Mt.kisiler[e]=Bc()),Mt.kim=e,We("#kisi-ad").value="",mi(),_s(),Ra(),Ae?.cilt(zt().cilt))});We("#kendi").addEventListener("submit",i=>{i.preventDefault();let e=We("#kendi-metin").value.trim(),t=Nc(e),n=We("#kendi-uyari");n.hidden=t.length&&!t.some(s=>s.h.length>16),n.textContent=t.length?"İçinde 16 harften uzun bir kelime var; onu böl.":"Önce bir şeyler yaz.",n.hidden&&dn("metin",{metin:e,kaynak:"Kendi metnin"})});We("#niyet-yaz").addEventListener("change",i=>{zt().niyet=i.target.value.trim().slice(0,90),mi(),Ra()});for(let[i,e]of[["a-ses","ses"],["a-muzik","muzik"],["a-parlama","parlama"]])We("#"+i).addEventListener("change",t=>{Mt[e]=t.target.checked,mi(),_s()});Ca("[name=kalem]").forEach(i=>i.addEventListener("change",()=>{Mt.kalem=i.value,mi(),_s()}));addEventListener("pagehide",mi);Z0();_s();Hg();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
