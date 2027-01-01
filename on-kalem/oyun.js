var Th=0,Ul=1,Ah=2;var as=1,wh=2,js=3,Vi=0,sn=1,Pn=2,os=0,Qs=1,Fl=2,Ol=3,kl=4,Eh=5;var ls=100,Rh=101,Ch=102,Ih=103,Ph=104,Lh=200,Dh=201,Nh=202,Uh=203,Bl=204,zl=205,Fh=206,Oh=207,kh=208,Bh=209,zh=210,Gh=211,Vh=212,Hh=213,Wh=214,ao=0,oo=1,lo=2,ks=3,co=4,ho=5,uo=6,fo=7,Gl=0,Xh=1,qh=2,ci=0,Vl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,oa=7;var Kl=300,Ai=301,Hi=302,la=303,ca=304,po=1e3,ni=1001,mo=1002,Xt=1003,Wo=1004;var Zl=1005;var mn=1006,Yh=1007;var cs=1008;var vn=1009,$l=1010,Jl=1011,er=1012,Xo=1013,Zn=1014,Ln=1015,$n=1016,qo=1017,Yo=1018,hs=1020,jl=35902,Ql=35899,ec=1021,tc=1022,Jn=1023,si=1026,hi=1027,Ko=1028,Zo=1029,Wi=1030,$o=1031;var Jo=1033,ha=33776,ua=33777,da=33778,fa=33779,jo=35840,Qo=35841,e0=35842,t0=35843,n0=36196,i0=37492,s0=37496,r0=37488,a0=37489,pa=37490,o0=37491,l0=37808,c0=37809,h0=37810,u0=37811,d0=37812,f0=37813,p0=37814,m0=37815,g0=37816,_0=37817,x0=37818,v0=37819,y0=37820,M0=37821,S0=36492,b0=36494,T0=36495,A0=36283,w0=36284,ma=36285,E0=36286;var Cr=2300,go=2301,so=2302,Sl=2303,bl=2400,Tl=2401,Al=2402;var Kh=3200;var R0=0,Zh=1,wi="",pn="srgb",Ir="srgb-linear",Pr="linear",It="srgb";var ro=7680;var $h=519,Jh=512,jh=513,Qh=514,nc=515,eu=516,tu=517,ic=518,sc=519,nu=35044;var rc="300 es",Un=2e3,Bs=2001;function yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Md={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Md.Float16Array=Float16Array);function Sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iu(){let i=Lr("canvas");return i.style.display="block",i}var Vc={},zs=null;function ac(...i){let e="THREE."+i.shift();zs?zs("log",e,...i):console.log(e,...i)}function su(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=su(i);let e="THREE."+i.shift();if(zs)zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=su(i);let e="THREE."+i.shift();if(zs)zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){let e=i.join(" ");e in Vc||(Vc[e]=!0,rt(...i))}function ru(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var au={[ao]:ao,[lo]:uo,[co]:co,[ks]:ho,[oo]:oo,[uo]:lo,[fo]:fo,[ho]:ks},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Z0=Math.PI/180,_o=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function $0(i,e,t){return(1-t)*i+t*e}function C0(i){return Math.pow(2,Math.floor(Math.log2(i)))}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Td(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fc=class fc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fc.prototype.isVector2=!0;var fe=fc,Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==f||h!==_){let p=l*u+c*f+h*_+d*S;p<0&&(u=-u,f=-f,_=-_,S=-S,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),A=Math.sin(v);g=Math.sin(g*v)/A,o=Math.sin(o*v)/A,l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+S*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+S*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*d+l*f-c*u,e[t+1]=l*_+h*u+c*d-o*f,e[t+2]=c*_+h*f+o*u-l*d,e[t+3]=h*_-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pc=class pc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return J0.copy(this).projectOnVector(e),this.sub(J0)}reflect(e){return this.sub(J0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pc.prototype.isVector3=!0;var B=pc,J0=new B,Hc=new Fn,mc=class mc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],S=s[0],p=s[3],g=s[6],v=s[1],A=s[4],M=s[7],E=s[2],T=s[5],m=s[8];return r[0]=a*S+o*v+l*E,r[3]=a*p+o*A+l*T,r[6]=a*g+o*M+l*m,r[1]=c*S+h*v+d*E,r[4]=c*p+h*A+d*T,r[7]=c*g+h*M+d*m,r[2]=u*S+f*v+_*E,r[5]=u*p+f*A+_*T,r[8]=u*g+f*M+_*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=t*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=d*S,e[1]=(s*c-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(j0.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(j0.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(j0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mc.prototype.isMatrix3=!0;var ct=mc,j0=new ct,Wc=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var At=wd();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=Lr("canvas")),bs.width=e.width,bs.height=e.height;let s=bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ed=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Q0(s[a].image)):r.push(Q0(s[a]))}else r=Q0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Q0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Rd=0,el=new B,gn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=mn,a=cs,o=Jn,l=vn,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=tr(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case po:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case po:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Kl;gn.DEFAULT_ANISOTROPY=1;var gc=class gc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],S=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,M=(f+1)/2,E=(g+1)/2,T=(h+u)/4,m=(d+S)/4,b=(_+p)/4;return A>M&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=m/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=m/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-_)*(p-_)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(d-S)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gc.prototype.isVector4=!0;var Ot=gc,vo=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ho=class Ho{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,_,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,_,S,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,_,S,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=_,g[11]=S,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,_=o*h,S=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+_*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,_=c*h,S=c*d;t[0]=u+S*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,_=c*h,S=c*d;t[0]=u-S*o,t[4]=-a*d,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,_=o*h,S=o*d;t[0]=l*h,t[4]=_*c-f,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,_=o*l,S=o*c;t[0]=l*h,t[4]=S-u*d,t[8]=_*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+_,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*l,f=a*c,_=o*l,S=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+S,t[5]=a*h,t[9]=f*d-_,t[2]=_*d-f,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Id)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ii.crossVectors(n,Tn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ii.crossVectors(n,Tn)),Ii.normalize(),Ia.crossVectors(Tn,Ii),s[0]=Ii.x,s[4]=Ia.x,s[8]=Tn.x,s[1]=Ii.y,s[5]=Ia.y,s[9]=Tn.y,s[2]=Ii.z,s[6]=Ia.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],S=n[6],p=n[10],g=n[14],v=n[3],A=n[7],M=n[11],E=n[15],T=s[0],m=s[4],b=s[8],N=s[12],R=s[1],k=s[5],G=s[9],O=s[13],H=s[2],Y=s[6],te=s[10],q=s[14],re=s[3],K=s[7],ie=s[11],pe=s[15];return r[0]=a*T+o*R+l*H+c*re,r[4]=a*m+o*k+l*Y+c*K,r[8]=a*b+o*G+l*te+c*ie,r[12]=a*N+o*O+l*q+c*pe,r[1]=h*T+d*R+u*H+f*re,r[5]=h*m+d*k+u*Y+f*K,r[9]=h*b+d*G+u*te+f*ie,r[13]=h*N+d*O+u*q+f*pe,r[2]=_*T+S*R+p*H+g*re,r[6]=_*m+S*k+p*Y+g*K,r[10]=_*b+S*G+p*te+g*ie,r[14]=_*N+S*O+p*q+g*pe,r[3]=v*T+A*R+M*H+E*re,r[7]=v*m+A*k+M*Y+E*K,r[11]=v*b+A*G+M*te+E*ie,r[15]=v*N+A*O+M*q+E*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],_=e[3],S=e[7],p=e[11],g=e[15],v=l*f-c*u,A=o*f-c*d,M=o*u-l*d,E=a*f-c*h,T=a*u-l*h,m=a*d-o*h;return t*(S*v-p*A+g*M)-n*(_*v-p*E+g*T)+s*(_*A-S*E+g*m)-r*(_*M-S*T+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],_=e[12],S=e[13],p=e[14],g=e[15],v=t*o-n*a,A=t*l-s*a,M=t*c-r*a,E=n*l-s*o,T=n*c-r*o,m=s*c-r*l,b=h*S-d*_,N=h*p-u*_,R=h*g-f*_,k=d*p-u*S,G=d*g-f*S,O=u*g-f*p,H=v*O-A*G+M*k+E*R-T*N+m*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/H;return e[0]=(o*O-l*G+c*k)*Y,e[1]=(s*G-n*O-r*k)*Y,e[2]=(S*m-p*T+g*E)*Y,e[3]=(u*T-d*m-f*E)*Y,e[4]=(l*R-a*O-c*N)*Y,e[5]=(t*O-s*R+r*N)*Y,e[6]=(p*M-_*m-g*A)*Y,e[7]=(h*m-u*M+f*A)*Y,e[8]=(a*G-o*R+c*b)*Y,e[9]=(n*R-t*G-r*b)*Y,e[10]=(_*T-S*M+g*v)*Y,e[11]=(d*M-h*T-f*v)*Y,e[12]=(o*N-a*k-l*b)*Y,e[13]=(t*k-n*N+s*b)*Y,e[14]=(S*A-_*E-p*v)*Y,e[15]=(h*E-d*A+u*v)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,S=a*h,p=a*d,g=o*d,v=l*c,A=l*h,M=l*d,E=n.x,T=n.y,m=n.z;return s[0]=(1-(S+g))*E,s[1]=(f+M)*E,s[2]=(_-A)*E,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(u+g))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(_+A)*m,s[9]=(p-v)*m,s[10]=(1-(u+S))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,d=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,t.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===Un)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Bs)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===Un)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===Bs)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ho.prototype.isMatrix4=!0;var Dt=Ho,Ts=new B,Hn=new Dt,Cd=new B(0,0,0),Id=new B(1,1,1),Ii=new B,Ia=new B,Tn=new B,qc=new Dt,Yc=new Fn,Si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pd=0,Kc=new B,As=new Fn,gi=new Dt,Pa=new B,yr=new B,Ld=new B,Dd=new Fn,Zc=new B(1,0,0),$c=new B(0,1,0),Jc=new B(0,0,1),jc={type:"added"},Nd={type:"removed"},ws={type:"childadded",child:null},tl={type:"childremoved",child:null},nl=!0,il=!0,hn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Si,n=new Fn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new ct}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis($c,e)}rotateZ(e){return this.rotateOnAxis(Jc,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis($c,e)}translateZ(e){return this.translateOnAxis(Jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(yr,Pa,this.up):gi.lookAt(Pa,yr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(gi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),ws.child=e,this.dispatchEvent(ws),ws.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=e}};hn.DEFAULT_UP=new B(0,1,0);var tn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),g=this._getHandJoint(c,S);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=bd(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=sl(a,r,e+1/3),this.g=sl(a,r,e),this.b=sl(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=ou[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return At.workingToColorSpace(ln.copy(this),e),Math.round(Mt(ln.r*255,0,255))*65536+Math.round(Mt(ln.g*255,0,255))*256+Math.round(Mt(ln.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=pn){At.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(ji),Wn.s===0&&(Wn.h=ji.h),ji.s===0&&(ji.h=Wn.h);let n=$0(Wn.h,ji.h,t),s=$0(Wn.s,ji.s,t),r=$0(Wn.l,ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ze;Ze.NAMES=ou;var Ws=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new B,_i=new B,rl=new B,xi=new B,Es=new B,Rs=new B,Qc=new B,al=new B,ol=new B,ll=new B,cl=new Ot,hl=new Ot,ul=new Ot,Nr=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),_i.subVectors(n,t),rl.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(_i),l=Xn.dot(rl),c=_i.dot(_i),h=_i.dot(rl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),_i.subVectors(e,t),Xn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Xn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),Rs.subVectors(r,n),al.subVectors(e,n);let l=Es.dot(al),c=Rs.dot(al);if(l<=0&&c<=0)return t.copy(n);ol.subVectors(e,s);let h=Es.dot(ol),d=Rs.dot(ol);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Es,a);ll.subVectors(e,r);let f=Es.dot(ll),_=Rs.dot(ll);if(_>=0&&f<=_)return t.copy(r);let S=f*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Rs,o);let p=h*_-f*d;if(p<=0&&d-h>=0&&f-_>=0)return Qc.subVectors(r,s),o=(d-h)/(d-h+(f-_)),t.copy(s).addScaledVector(Qc,o);let g=1/(p+S+u);return a=S*g,o=u*g,t.copy(n).addScaledVector(Es,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mr),Da.subVectors(this.max,Mr),Cs.subVectors(e.a,Mr),Is.subVectors(e.b,Mr),Ps.subVectors(e.c,Mr),!dl(Fd,Cs,Is,Ps,Da)))return!1;Pi.subVectors(Is,Cs),Li.subVectors(Ps,Is),Qi.subVectors(Cs,Ps);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return dl(t,Cs,Is,Ps,Da)?(Na.crossVectors(Pi,Li),t=[Na.x,Na.y,Na.z],dl(t,Cs,Is,Ps,Da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new B,new B,new B,new B,new B,new B,new B,new B],qn=new B,La=new ai,Cs=new B,Is=new B,Ps=new B,Pi=new B,Li=new B,Qi=new B,Mr=new B,Da=new B,Na=new B,es=new B,Fd=[1,0,0,0,1,0,0,0,1];function dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Zt=new B,Ua=new fe,Od=0,Kn=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ad(e,this.array)}};var Ur=class extends Kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fr=class extends Kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends Kn{constructor(e,t,n){super(new Float32Array(e),t,n)}},kd=new ai,Sr=new B,fl=new B,Ni=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(fl)),this.expandByPoint(Sr.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bd=0,Nn=new Dt,pl=new hn,Ls=new B,An=new ai,br=new ai,ei=new B,Fa=new B,Oa=new B,nn=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yd(e)?Fr:Ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,An.min),Oa.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Oa)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];br.setFromBufferAttribute(o),this.morphTargetsRelative?(Fa.addVectors(An.min,br.min),Oa.addVectors(An.max,br.max),An.expandByPoint(Fa),An.expandByPoint(Oa)):(An.expandByPoint(br.min),An.expandByPoint(br.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(e,c),ei.add(Ls)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new B,l[N]=new B;let h=new B,d=new B,u=new B,f=new fe,_=new fe,S=new fe,p=new B,g=new B;function v(N,R,k){c[N]=c[R]=c[k]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,k),f.fromBufferAttribute(r,N),_.fromBufferAttribute(r,R),S.fromBufferAttribute(r,k),d.sub(h),u.sub(h),_.sub(f),S.sub(f);let G=1/(_.x*S.y-S.x*_.y);isFinite(G)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(u,-_.y).multiplyScalar(G),g.copy(u).multiplyScalar(_.x).addScaledVector(d,-S.x).multiplyScalar(G),o[N].add(p),o[R].add(p),o[k].add(p),l[N].add(g),l[R].add(g),l[k].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let N=0,R=A.length;N<R;++N){let k=A[N],G=k.start,O=k.count;for(let H=G,Y=Math.min(e.count,G+O);H<Y;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new B,E=new B,T=new B,m=new B;function b(N){T.fromBufferAttribute(s,N),m.copy(T);let R=o[N];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),E.crossVectors(m,R);let G=E.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,G)}for(let N=0,R=n.count;N<R;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,f=e.count;u<f;u+=3){let _=e.getX(u+0),S=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)u[_++]=c[f++]}return new Kn(u,h,d)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new B,zd=new B,Gd=new ct,Yn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ml.subVectors(n,t).cross(zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gd.getNormalMatrix(e),s=this.coplanarPoint(ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vd=0,Ui=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Qs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new B,gl=new B,ka=new B,Ba=new B,Or=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gl.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Ba.copy(this.origin).sub(gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=Ba.dot(this.direction),l=-Ba.dot(ka),c=Ba.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gl).addScaledVector(ka,u),f}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,_=t.x-a.x,S=t.y-a.y,p=t.z-a.z,g=n.x-a.x,v=n.y-a.y,A=n.z-a.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(h),m,b,N,R,k,G,O,H,Y,te,q,re;if(M>=E&&M>=T?(N=l,G=d,Y=_,re=g,l>=0?(m=c,b=h,R=u,k=f,O=S,H=p,te=v,q=A):(m=h,b=c,R=f,k=u,O=p,H=S,te=A,q=v)):E>=T?(N=c,G=u,Y=S,re=v,c>=0?(m=h,b=l,R=f,k=d,O=p,H=_,te=A,q=g):(m=l,b=h,R=d,k=f,O=_,H=p,te=g,q=A)):(N=h,G=f,Y=p,re=A,h>=0?(m=l,b=c,R=d,k=u,O=_,H=S,te=g,q=v):(m=c,b=l,R=u,k=d,O=S,H=_,te=v,q=g)),N===0)return null;let K=m/N,ie=b/N,pe=1/N,De=R-K*G,ot=k-ie*G,ne=O-K*Y,we=H-ie*Y,ke=te-K*re,je=q-ie*re,Re=ke*we-je*ne,Qe=De*je-ot*ke,Nt=ne*ot-we*De;if(s){if(Re<0||Qe<0||Nt<0)return null}else if((Re<0||Qe<0||Nt<0)&&(Re>0||Qe>0||Nt>0))return null;let Xe=Re+Qe+Nt;if(Xe===0)return null;let ft=pe*(Re*G+Qe*Y+Nt*re);return(Xe>0?ft<0:ft>0)?null:this.at(ft/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eh=new Dt,ts=new Or,za=new Ni,th=new B,Ga=new B,Va=new B,Ha=new B,nh=new B,ih=new B,sh=new B,Wa=new fe,Xa=new fe,qa=new fe,_l=new Ot,Ya=new Ot,rh=new B,Ka=new B,gt=class extends hn{constructor(e=new nn,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ya.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(_l.fromBufferAttribute(a[c],t),o?Ya.addScaledVector(_l,d):Ya.addScaledVector(_l.sub(n),d))}n.add(Ya)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(za.containsPoint(ts.origin)===!1&&(ts.intersectSphere(za,th)===null||ts.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(r).invert(),ts.copy(e.ray).applyMatrix4(eh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let p=u[_],g=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=A;M<E;M+=3){let T=o.getX(M),m=o.getX(M+1),b=o.getX(M+2);s=Za(this,g,e,n,c,h,d,T,m,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=_,g=S;p<g;p+=3){let v=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=Za(this,a,e,n,c,h,d,v,A,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let p=u[_],g=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=A;M<E;M+=3){let T=M,m=M+1,b=M+2;s=Za(this,g,e,n,c,h,d,T,m,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=_,g=S;p<g;p+=3){let v=p,A=p+1,M=p+2;s=Za(this,a,e,n,c,h,d,v,A,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Hd(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Vi,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:i}}function Za(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ga),i.getVertexAttribute("position",l,Va),i.getVertexAttribute("position",c,Ha);let h=Hd(i,e,t,n,Ga,Va,Ha,rh);if(h){let d=new B;Nr.getBarycoord(rh,Ga,Va,Ha,d),s&&(i.getVertexAttribute("uv",o,Wa),i.getVertexAttribute("uv",l,Xa),i.getVertexAttribute("uv",c,qa),h.uv=new fe().addScaledVector(Wa,d.x).addScaledVector(Xa,d.y).addScaledVector(qa,d.z)),r&&(i.getVertexAttribute("uv1",o,Wa),i.getVertexAttribute("uv1",l,Xa),i.getVertexAttribute("uv1",c,qa),h.uv1=new fe().addScaledVector(Wa,d.x).addScaledVector(Xa,d.y).addScaledVector(qa,d.z)),a&&(i.getVertexAttribute("normal",o,nh),i.getVertexAttribute("normal",l,ih),i.getVertexAttribute("normal",c,sh),h.normal=new B().addScaledVector(nh,d.x).addScaledVector(ih,d.y).addScaledVector(sh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Nr.getNormal(Ga,Va,Ha,u.normal),h.face=u,h.barycoord=d}return h}var kr=class extends gn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Xt,h=Xt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends Kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ds=new Dt,ah=new Dt,$a=[],oh=new ai,Wd=new Dt,Tr=new gt,Ar=new Ni,Fi=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),oh.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),Ar.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),e.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),ah.multiplyMatrices(n,Ds),Tr.matrixWorld=ah,Tr.raycast(e,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,Ko,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new Ni,Xd=new fe(.5,.5),Ja=new B,Oi=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],S=r[9],p=r[10],g=r[11],v=r[12],A=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-_,E-v).normalize(),s[1].setComponents(c+a,f+h,g+_,E+v).normalize(),s[2].setComponents(c+o,f+d,g+S,E+A).normalize(),s[3].setComponents(c-o,f-d,g-S,E-A).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,g-p,E-M).normalize();else if(s[4].setComponents(c-l,f-u,g-p,E-M).normalize(),t===Un)s[5].setComponents(c+l,f+u,g+p,E+M).normalize();else if(t===Bs)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=Xd.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lh=new Dt,Mo=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(lh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zr=class extends gn{constructor(e=[],t=Ai,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends gn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends gn{constructor(e,t,n=Zn,s,r,a,o=Xt,l=Xt,c,h=si,d=1){if(h!==si&&h!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vr=class extends bi{constructor(e,t=Zn,n=Ai,s,r,a=Xt,o=Xt,l,c=si){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hr=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ki=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(d,2));function _(S,p,g,v,A,M,E,T,m,b,N){let R=M/m,k=E/b,G=M/2,O=E/2,H=T/2,Y=m+1,te=b+1,q=0,re=0,K=new B;for(let ie=0;ie<te;ie++){let pe=ie*k-O;for(let De=0;De<Y;De++){let ot=De*R-G;K[S]=ot*v,K[p]=pe*A,K[g]=H,c.push(K.x,K.y,K.z),K[S]=0,K[p]=0,K[g]=T>0?1:-1,h.push(K.x,K.y,K.z),d.push(De/m),d.push(1-ie/b),q+=1}}for(let ie=0;ie<b;ie++)for(let pe=0;pe<m;pe++){let De=u+pe+Y*ie,ot=u+pe+Y*(ie+1),ne=u+(pe+1)+Y*(ie+1),we=u+(pe+1)+Y*ie;l.push(De,ot,we),l.push(ot,ne,we),re+=6}o.addGroup(f,re,N),f+=re,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xs=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,S=[],p=n/2,g=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Rt(d,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(f,2));function v(){let M=new B,E=new B,T=0,m=(t-e)/n;for(let b=0;b<=r;b++){let N=[],R=b/r,k=R*(t-e)+e;for(let G=0;G<=s;G++){let O=G/s,H=O*l+o,Y=Math.sin(H),te=Math.cos(H);E.x=k*Y,E.y=-R*n+p,E.z=k*te,d.push(E.x,E.y,E.z),M.set(Y,m,te).normalize(),u.push(M.x,M.y,M.z),f.push(O,1-R),N.push(_++)}S.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let R=S[N][b],k=S[N+1][b],G=S[N+1][b+1],O=S[N][b+1];(e>0||N!==0)&&(h.push(R,k,O),T+=3),(t>0||N!==r-1)&&(h.push(k,G,O),T+=3)}c.addGroup(g,T,0),g+=T}function A(M){let E=_,T=new fe,m=new B,b=0,N=M===!0?e:t,R=M===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),_++;let k=_;for(let G=0;G<=s;G++){let H=G/s*l+o,Y=Math.cos(H),te=Math.sin(H);m.x=N*te,m.y=p*R,m.z=N*Y,d.push(m.x,m.y,m.z),u.push(0,R,0),T.x=Y*.5+.5,T.y=te*.5*R+.5,f.push(T.x,T.y),_++}for(let G=0;G<s;G++){let O=E+G,H=k+G;M===!0?h.push(H,H+1,O):h.push(H+1,H,O),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var So=class i extends nn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let A=new B,M=new B,E=new B;for(let T=0;T<t.length;T+=3)f(t[T+0],A),f(t[T+1],M),f(t[T+2],E),l(A,M,E,v)}function l(v,A,M,E){let T=E+1,m=[];for(let b=0;b<=T;b++){m[b]=[];let N=v.clone().lerp(M,b/T),R=A.clone().lerp(M,b/T),k=T-b;for(let G=0;G<=k;G++)G===0&&b===T?m[b][G]=N:m[b][G]=N.clone().lerp(R,G/k)}for(let b=0;b<T;b++)for(let N=0;N<2*(T-b)-1;N++){let R=Math.floor(N/2);N%2===0?(u(m[b][R+1]),u(m[b+1][R]),u(m[b][R])):(u(m[b][R+1]),u(m[b+1][R+1]),u(m[b+1][R]))}}function c(v){let A=new B;for(let M=0;M<r.length;M+=3)A.x=r[M+0],A.y=r[M+1],A.z=r[M+2],A.normalize().multiplyScalar(v),r[M+0]=A.x,r[M+1]=A.y,r[M+2]=A.z}function h(){let v=new B;for(let A=0;A<r.length;A+=3){v.x=r[A+0],v.y=r[A+1],v.z=r[A+2];let M=p(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(M,1-E)}_(),d()}function d(){for(let v=0;v<a.length;v+=6){let A=a[v+0],M=a[v+2],E=a[v+4],T=Math.max(A,M,E),m=Math.min(A,M,E);T>.9&&m<.1&&(A<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,A){let M=v*3;A.x=e[M+0],A.y=e[M+1],A.z=e[M+2]}function _(){let v=new B,A=new B,M=new B,E=new B,T=new fe,m=new fe,b=new fe;for(let N=0,R=0;N<r.length;N+=9,R+=6){v.set(r[N+0],r[N+1],r[N+2]),A.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),T.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),E.copy(v).add(A).add(M).divideScalar(3);let k=p(E);S(T,R+0,v,k),S(m,R+2,A,k),S(b,R+4,M,k)}}function S(v,A,M,E){E<0&&v.x===1&&(a[A]=v.x-1),M.x===0&&M.z===0&&(a[A]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new fe:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new Dt;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qs=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bo=class extends qs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ch=new B,hh=new B,xl=new lc,vl=new lc,yl=new lc,To=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(hh.subVectors(s[0],s[1]).add(s[0]),c=hh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ch.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ch),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),_<1e-4&&(_=S),p<1e-4&&(p=S),xl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,S,p),vl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,S,p),yl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,S,p)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),vl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),yl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(xl.calc(l),vl.calc(l),yl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function qd(i,e){let t=1-i;return t*t*e}function Yd(i,e){return 2*(1-i)*i*e}function Kd(i,e){return i*i*e}function Er(i,e,t,n){return qd(i,e)+Yd(i,t)+Kd(i,n)}function Zd(i,e){let t=1-i;return t*t*t*e}function $d(i,e){let t=1-i;return 3*t*t*i*e}function Jd(i,e){return 3*(1-i)*i*i*e}function jd(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return Zd(i,e)+$d(i,t)+Jd(i,n)+jd(i,s)}var Wr=class extends Rn{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(e,s.x,r.x,a.x,o.x),Rr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ao=class extends Rn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(e,s.x,r.x,a.x,o.x),Rr(e,s.y,r.y,a.y,o.y),Rr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xr=class extends Rn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Rn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends Rn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends Rn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y),Er(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(uh(o,l.x,c.x,h.x,d.x),uh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},wl=Object.freeze({__proto__:null,ArcCurve:bo,CatmullRomCurve3:To,CubicBezierCurve:Wr,CubicBezierCurve3:Ao,EllipseCurve:qs,LineCurve:Xr,LineCurve3:wo,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Eo,SplineCurve:Yr}),Ro=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},is=class extends Ro{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xr(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qr(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Wr(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Yr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new qs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ti=class extends is{constructor(e){super(e),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new is().fromJSON(s))}return this}};function Qd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=rf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],_=i[u+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Kr(r,a,t,o,l,c,0),a}function lu(i,e,t,n,s){let r;if(s===gf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=dh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=dh(a/n|0,i[a],i[a+1],r);return r&&Ys(r,r.next)&&($r(r),r=r.next),r}function ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ys(t,t.next)||Wt(t.prev,t,t.next)===0)){if($r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Kr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&hf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?tf(i,n,s,r):ef(i)){e.push(l.i,i.i,c.i),$r(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=nf(ss(i),e),Kr(i,e,t,n,s,r,2)):a===2&&sf(i,e,t,n,s,r):Kr(ss(i),e,t,n,s,r,1);break}}}function ef(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&wr(s,o,r,l,a,c,_.x,_.y)&&Wt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function tf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),_=Math.min(h,d,u),S=Math.max(o,l,c),p=Math.max(h,d,u),g=El(f,_,e,t,n),v=El(S,p,e,t,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=g&&M&&M.z<=v;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&wr(o,h,l,d,c,u,A.x,A.y)&&Wt(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=S&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&wr(o,h,l,d,c,u,M.x,M.y)&&Wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&wr(o,h,l,d,c,u,A.x,A.y)&&Wt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=S&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&wr(o,h,l,d,c,u,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function nf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ys(n,s)&&hu(n,t,t.next,s)&&Zr(n,s)&&Zr(s,n)&&(e.push(n.i,t.i,s.i),$r(t),$r(t.next),t=i=s),t=t.next}while(t!==i);return ss(t)}function sf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ff(a,o)){let l=uu(a,o);a=ss(a,a.next),l=ss(l,l.next),Kr(a,e,t,n,s,r,0),Kr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=lu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(df(c))}s.sort(af);for(let r=0;r<s.length;r++)t=of(s[r],t);return t}function af(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function of(i,e){let t=lf(i,e);if(!t)return e;let n=uu(t,i);return ss(n,n.next),ss(t,t.next)}function lf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ys(i,t))return t;do{if(Ys(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Zr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&cf(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function cf(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function hf(i,e,t,n){let s=i;do s.z===0&&(s.z=El(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,uf(s)}function uf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function El(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function df(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function wr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&cu(i,e,t,n,s,r,a,o)}function ff(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pf(i,e)&&(Zr(i,e)&&Zr(e,i)&&mf(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Ys(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ys(i,e){return i.x===e.x&&i.y===e.y}function hu(i,e,t,n){let s=Qa(Wt(i,e,t)),r=Qa(Wt(i,e,n)),a=Qa(Wt(t,n,i)),o=Qa(Wt(t,n,e));return!!(s!==r&&a!==o||s===0&&ja(i,t,e)||r===0&&ja(i,n,e)||a===0&&ja(t,i,n)||o===0&&ja(t,e,n))}function ja(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qa(i){return i>0?1:i<0?-1:0}function pf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zr(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function mf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function uu(i,e){let t=Rl(i.i,i.x,i.y),n=Rl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function dh(i,e,t,n){let s=Rl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cl=class{static triangulate(e,t,n=2){return Qd(e,t,n)}},wn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];fh(e),ph(n,e);let a=e.length;t.forEach(fh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ph(n,t[l]);let o=Cl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ph(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ks=class i extends nn{constructor(e=new Ti([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:_f,A,M=!1,E,T,m,b;if(g){A=g.getSpacedPoints(h),M=!0,u=!1;let oe=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,oe),T=new B,m=new B,b=new B}u||(p=0,f=0,_=0,S=0);let N=o.extractPoints(c),R=N.shape,k=N.holes;!wn.isClockWise(R)&&(R=R.reverse());for(let oe=0,ye=k.length;oe<ye;oe++){let ge=k[oe];wn.isClockWise(ge)&&(k[oe]=ge.reverse())}function O(oe){let ge=10000000000000001e-36,Fe=oe[0];for(let Te=1;Te<=oe.length;Te++){let Ue=Te%oe.length,Oe=oe[Ue],pt=Oe.x-Fe.x,bt=Oe.y-Fe.y,Be=pt*pt+bt*bt,D=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Fe.x),Math.abs(Fe.y)),zt=ge*D*D;if(Be<=zt){oe.splice(Ue,1),Te--;continue}Fe=Oe}}O(R),k.forEach(O);let H=k.length,Y=R;for(let oe=0;oe<H;oe++){let ye=k[oe];R=R.concat(ye)}function te(oe,ye,ge){return ye||it("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ye,ge)}let q=R.length;function re(oe,ye,ge){let Fe,Te,Ue,Oe=oe.x-ye.x,pt=oe.y-ye.y,bt=ge.x-oe.x,Be=ge.y-oe.y,D=Oe*Oe+pt*pt,zt=Oe*Be-pt*bt;if(Math.abs(zt)>Number.EPSILON){let mt=Math.sqrt(D),Pt=Math.sqrt(bt*bt+Be*Be),_e=ye.x-pt/mt,Gt=ye.y+Oe/mt,tt=ge.x-Be/Pt,st=ge.y+bt/Pt,w=((tt-_e)*Be-(st-Gt)*bt)/(Oe*Be-pt*bt);Fe=_e+Oe*w-oe.x,Te=Gt+pt*w-oe.y;let x=Fe*Fe+Te*Te;if(x<=2)return new fe(Fe,Te);Ue=Math.sqrt(x/2)}else{let mt=!1;Oe>Number.EPSILON?bt>Number.EPSILON&&(mt=!0):Oe<-Number.EPSILON?bt<-Number.EPSILON&&(mt=!0):Math.sign(pt)===Math.sign(Be)&&(mt=!0),mt?(Fe=-pt,Te=Oe,Ue=Math.sqrt(D)):(Fe=Oe,Te=pt,Ue=Math.sqrt(D/2))}return new fe(Fe/Ue,Te/Ue)}let K=[];for(let oe=0,ye=Y.length,ge=ye-1,Fe=oe+1;oe<ye;oe++,ge++,Fe++)ge===ye&&(ge=0),Fe===ye&&(Fe=0),K[oe]=re(Y[oe],Y[ge],Y[Fe]);let ie=[],pe,De=K.concat();for(let oe=0,ye=H;oe<ye;oe++){let ge=k[oe];pe=[];for(let Fe=0,Te=ge.length,Ue=Te-1,Oe=Fe+1;Fe<Te;Fe++,Ue++,Oe++)Ue===Te&&(Ue=0),Oe===Te&&(Oe=0),pe[Fe]=re(ge[Fe],ge[Ue],ge[Oe]);ie.push(pe),De=De.concat(pe)}let ot;if(p===0)ot=wn.triangulateShape(Y,k);else{let oe=[],ye=[];for(let ge=0;ge<p;ge++){let Fe=ge/p,Te=f*Math.cos(Fe*Math.PI/2),Ue=_*Math.sin(Fe*Math.PI/2)+S;for(let Oe=0,pt=Y.length;Oe<pt;Oe++){let bt=te(Y[Oe],K[Oe],Ue);Qe(bt.x,bt.y,-Te),Fe===0&&oe.push(bt)}for(let Oe=0,pt=H;Oe<pt;Oe++){let bt=k[Oe];pe=ie[Oe];let Be=[];for(let D=0,zt=bt.length;D<zt;D++){let mt=te(bt[D],pe[D],Ue);Qe(mt.x,mt.y,-Te),Fe===0&&Be.push(mt)}Fe===0&&ye.push(Be)}}ot=wn.triangulateShape(oe,ye)}let ne=ot.length,we=_+S;for(let oe=0;oe<q;oe++){let ye=u?te(R[oe],De[oe],we):R[oe];M?(m.copy(E.normals[0]).multiplyScalar(ye.x),T.copy(E.binormals[0]).multiplyScalar(ye.y),b.copy(A[0]).add(m).add(T),Qe(b.x,b.y,b.z)):Qe(ye.x,ye.y,0)}for(let oe=1;oe<=h;oe++)for(let ye=0;ye<q;ye++){let ge=u?te(R[ye],De[ye],we):R[ye];M?(m.copy(E.normals[oe]).multiplyScalar(ge.x),T.copy(E.binormals[oe]).multiplyScalar(ge.y),b.copy(A[oe]).add(m).add(T),Qe(b.x,b.y,b.z)):Qe(ge.x,ge.y,d/h*oe)}for(let oe=p-1;oe>=0;oe--){let ye=oe/p,ge=f*Math.cos(ye*Math.PI/2),Fe=_*Math.sin(ye*Math.PI/2)+S;for(let Te=0,Ue=Y.length;Te<Ue;Te++){let Oe=te(Y[Te],K[Te],Fe);Qe(Oe.x,Oe.y,d+ge)}for(let Te=0,Ue=k.length;Te<Ue;Te++){let Oe=k[Te];pe=ie[Te];for(let pt=0,bt=Oe.length;pt<bt;pt++){let Be=te(Oe[pt],pe[pt],Fe);M?Qe(Be.x,Be.y+A[h-1].y,A[h-1].x+ge):Qe(Be.x,Be.y,d+ge)}}}ke(),je();function ke(){let oe=s.length/3;if(u){let ye=0,ge=q*ye;for(let Fe=0;Fe<ne;Fe++){let Te=ot[Fe];Nt(Te[2]+ge,Te[1]+ge,Te[0]+ge)}ye=h+p*2,ge=q*ye;for(let Fe=0;Fe<ne;Fe++){let Te=ot[Fe];Nt(Te[0]+ge,Te[1]+ge,Te[2]+ge)}}else{for(let ye=0;ye<ne;ye++){let ge=ot[ye];Nt(ge[2],ge[1],ge[0])}for(let ye=0;ye<ne;ye++){let ge=ot[ye];Nt(ge[0]+q*h,ge[1]+q*h,ge[2]+q*h)}}n.addGroup(oe,s.length/3-oe,0)}function je(){let oe=s.length/3,ye=0;Re(Y,ye),ye+=Y.length;for(let ge=0,Fe=k.length;ge<Fe;ge++){let Te=k[ge];Re(Te,ye),ye+=Te.length}n.addGroup(oe,s.length/3-oe,1)}function Re(oe,ye){let ge=oe.length;for(;--ge>=0;){let Fe=ge,Te=ge-1;Te<0&&(Te=oe.length-1);for(let Ue=0,Oe=h+p*2;Ue<Oe;Ue++){let pt=q*Ue,bt=q*(Ue+1),Be=ye+Fe+pt,D=ye+Te+pt,zt=ye+Te+bt,mt=ye+Fe+bt;Xe(Be,D,zt,mt)}}}function Qe(oe,ye,ge){l.push(oe),l.push(ye),l.push(ge)}function Nt(oe,ye,ge){ft(oe),ft(ye),ft(ge);let Fe=s.length/3,Te=v.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);yt(Te[0]),yt(Te[1]),yt(Te[2])}function Xe(oe,ye,ge,Fe){ft(oe),ft(ye),ft(Fe),ft(ye),ft(ge),ft(Fe);let Te=s.length/3,Ue=v.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);yt(Ue[0]),yt(Ue[1]),yt(Ue[3]),yt(Ue[1]),yt(Ue[2]),yt(Ue[3])}function ft(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function yt(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wl[s.type]().fromJSON(s)),new i(n,e.options)}},_f={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],_=e[s*3+2],S=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-d),new fe(u,1-_),new fe(S,1-g)]:[new fe(o,1-l),new fe(h,1-d),new fe(f,1-_),new fe(p,1-g)]}};function xf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var li=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],_=[],S=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let A=0;A<c;A++){let M=A*d-r;_.push(M,-v,0),S.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let A=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),T=v+1+c*g;f.push(A,M,T),f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new Rt(_,3)),this.setAttribute("normal",new Rt(S,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Jr=class i extends nn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new B,_=new fe;for(let S=0;S<=s;S++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,h.push(_.x,_.y)}d+=u}for(let S=0;S<s;S++){let p=S*(n+1);for(let g=0;g<n;g++){let v=g+p,A=v,M=v+n+1,E=v+n+2,T=v+1;o.push(A,M,T),o.push(M,E,T)}}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zs=class i extends nn{constructor(e=new Ti([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,_=u.holes;wn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=_.length;p<g;p++){let v=_[p];wn.isClockWise(v)===!0&&(_[p]=v.reverse())}let S=wn.triangulateShape(f,_);for(let p=0,g=_.length;p<g;p++){let v=_[p];f=f.concat(v)}for(let p=0,g=f.length;p<g;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,g=S.length;p<g;p++){let v=S[p],A=v[0]+d,M=v[1]+d,E=v[2]+d;n.push(A,M,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return vf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function vf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var jr=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,f=[],_=[],S=[],p=[];for(let g=0;g<=n;g++){let v=[],A=g/n,M=a+A*o,E=e*Math.cos(M),T=Math.sqrt(e*e-E*E),m=0;g===0&&a===0?m=.5/t:g===n&&l===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let N=b/t,R=s+N*r;d.x=-T*Math.cos(R),d.y=E,d.z=T*Math.sin(R),_.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),p.push(N+m,1-A),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let A=h[g][v+1],M=h[g][v],E=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&f.push(A,M,T),(g!==n-1||l<Math.PI)&&f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new Rt(_,3)),this.setAttribute("normal",new Rt(S,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Qr=class i extends So{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(mh(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function mh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var du={clone:us,merge:un},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Co=class extends On{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Cn=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=R0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Io=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,o=2*t-n;break;case Al:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:a=e,l=2*n-t;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),S=_*_,p=S*_,g=-u*p+2*u*S-u*_,v=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*_+1,A=(-1-f)*p+(1.5+f)*S+.5*_,M=f*p-f*S;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+A*a[l+E]+M*a[d+E];return r}},Do=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},No=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Uo=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-t)/(s-t),S=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*S+a[l+p]*_;return r}let u=o*2,f=e-1;for(let _=0;_!==o;++_){let S=a[c+_],p=a[l+_],g=f*u+_*2,v=d[g],A=d[g+1],M=e*u+_*2,E=h[M],T=h[M+1],m=Tf(n,t,v,E,s);r[_]=fu(m,S,A,T,p)}return r}};function fu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Tf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=fu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),eo(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth;break;case Sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return so;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;eo(this.settings)&&(gh(this.settings.inTangents,e),gh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;eo(this.settings)&&(_h(this.settings.inTangents,e),_h(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===so,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let S=t[d+_];if(S!==t[u+_]||S!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _h(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=go;var zi=class extends In{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Cr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Fo.prototype.ValueTypeName="color";var Oo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="number";var ko=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ea=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends In{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Cr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="vector";var zo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pu=new zo,Go=class{constructor(e){this.manager=e!==void 0?e:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ta=class extends $s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ml=new Dt,xh=new B,vh=new B,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(xh),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ml,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Bs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},to=new B,no=new Fn,ti=new B,ia=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(to,no,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(to,no,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Di=new B,yh=new fe,Mh=new fe,cn=class extends ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Z0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(Z0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,yh,Mh),t.subVectors(Mh,yh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Z0*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Il=class extends na{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},sa=class extends $s{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ra=class extends ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pl=class extends na{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends $s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Pl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Us=-90,Fs=1,Js=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Us,Fs,e,t);s.layers=this.layers,this.add(s);let r=new cn(Us,Fs,e,t);r.layers=this.layers,this.add(r);let a=new cn(Us,Fs,e,t);a.layers=this.layers,this.add(a);let o=new cn(Us,Fs,e,t);o.layers=this.layers,this.add(o);let l=new cn(Us,Fs,e,t);l.layers=this.layers,this.add(l);let c=new cn(Us,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Vo=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hc="\\[\\]\\.:\\/",Af=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",wf="[^"+hc.replace("\\.","")+"]",Ef=/((?:WC+[\/:])*)/.source.replace("WC",uc),Rf=/(WCOD+)?/.source.replace("WCOD",wf),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),If=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),Pf=new RegExp("^"+Ef+Rf+Cf+If+"$"),Lf=["material","materials","bones","map"],io=["__proto__","constructor","prototype"],Ll=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let t=Pf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(io.includes(n)||io.includes(t.objectIndex)||io.includes(s)||io.includes(r)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Ll;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e2=new Float32Array(1);var Sh=new Dt,aa=class{constructor(e,t,n=0,s=1/0){this.ray=new Or(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sh),this}intersectObject(e,t=!0,n=[]){return Dl(e,this,n,t),n.sort(bh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Dl(e[s],this,n,t);return n.sort(bh),n}};function bh(i,e){return i.distance-e.distance}function Dl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Dl(r[a],e,t,!0)}}var _c=class _c{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};_c.prototype.isMatrix2=!0;var Nl=_c;function dc(i,e,t,n){let s=Df(n);switch(t){case ec:return i*e;case Ko:return i*e/s.components*s.byteLength;case Zo:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case $o:return i*e*2/s.components*s.byteLength;case tc:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case Jo:return i*e*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case t0:return Math.max(i,16)*Math.max(e,8)/4;case jo:case e0:return Math.max(i,8)*Math.max(e,8)/2;case n0:case i0:case r0:case a0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case s0:case pa:case o0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case l0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case c0:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case h0:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case u0:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case d0:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case f0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case p0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case m0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case g0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case x0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case v0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case y0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case M0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case S0:case b0:case T0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case A0:case w0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ma:case E0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Df(i){switch(i){case vn:case $l:return{byteLength:1,components:1};case er:case Jl:case $n:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Zn:case Xo:case Ln:return{byteLength:4,components:1};case jl:case Ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Uf(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let S=u[f],p=u[_];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,u[f]=p)}u.length=f+1;for(let _=0,S=u.length;_<S;_++){let p=u[_];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ANISOTROPY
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`uniform sampler2D dfgLUT;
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
}`,Np=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform float backgroundBlurriness;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,K1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,$1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,om=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:kf,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:Gf,aomap_fragment:Vf,aomap_pars_fragment:Hf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:Kf,iridescence_fragment:Zf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:hp,colorspace_fragment:up,colorspace_pars_fragment:dp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ep,envmap_vertex:_p,fog_vertex:xp,fog_pars_vertex:vp,fog_fragment:yp,fog_pars_fragment:Mp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:bp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ap,lights_pars_begin:wp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Pp,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Np,lights_fragment_maps:Up,lights_fragment_end:Fp,lightprobes_pars_fragment:Op,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:Gp,map_fragment:Vp,map_pars_fragment:Hp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Kp,morphcolor_vertex:Zp,morphnormal_vertex:$p,morphtarget_pars_vertex:Jp,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:d1,dithering_fragment:f1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:x1,shadowmap_vertex:v1,shadowmask_pars_fragment:y1,skinbase_vertex:M1,skinning_pars_vertex:S1,skinning_vertex:b1,skinnormal_vertex:T1,specularmap_fragment:A1,specularmap_pars_fragment:w1,tonemapping_fragment:E1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:I1,uv_pars_fragment:P1,uv_pars_vertex:L1,uv_vertex:D1,worldpos_vertex:N1,background_vert:U1,background_frag:F1,backgroundCube_vert:O1,backgroundCube_frag:k1,cube_vert:B1,cube_frag:z1,depth_vert:G1,depth_frag:V1,distance_vert:H1,distance_frag:W1,equirect_vert:X1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:K1,meshbasic_vert:Z1,meshbasic_frag:$1,meshlambert_vert:J1,meshlambert_frag:j1,meshmatcap_vert:Q1,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:am,meshtoon_vert:om,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:fm,sprite_frag:pm},xa=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:os});r.uniforms.tEquirect.value=t;let a=new gt(s,r),o=t.minFilter;return t.minFilter===cs&&(t.minFilter=mn),new Js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},L0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Js(1,10,null),this._boxMesh=new gt(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ai||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function D0(i,e,t){return new xa(i,{minFilter:cs,generateMipmaps:e,type:$n,colorSpace:Ir,depthBuffer:t})}function sr(i,e,t){return new On({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:sn,blending:os,depthTest:!1,depthWrite:!1})}function mu(i){return sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gu(i){return sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mm=256,_u=256,gm=512,yc=class{constructor(e){this._cubeMapGenerator=new L0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(C0(6/r),16),mm),o=Math.min(2*a,_u),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=D0(a,!1,!1),n.texture.minFilter=mn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_m());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ai||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(C0(s),_u),gm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=D0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _m(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},di={basic:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:un([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:un([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:un([Le.points,Le.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:un([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:un([Le.common,Le.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:un([Le.sprite,Le.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:un([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:un([Le.lights,Le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};di.physical={uniforms:un([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var I0={r:0,b:0,g:0},xm=new Dt,Ou=new ct;Ou.set(-1,0,0,0,1,0,0,0,1);function vm(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function S(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let m=T.mapping;(m===Ai||m===Hi||m===la||m===ca)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(E):T=e.get(T)}return T}function p(E){let T=E.background,m=f.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(E,m));let b=E.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==b){let N=T.image;if(!(N&&(T.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new yc(i)),m.renderTarget=_.fromTexture(T,b,m.renderTarget),m.texture!==T&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),T.addEventListener("dispose",m.onTextureDispose),m.texture=T),m.version=T.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function g(E){let T=!1,m=S(E);m===null?A(a,o):m&&m.isColor&&(A(m,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,T){let m=S(T);m&&m.isCubeTexture?(c===void 0&&(c=new gt(new ki(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:us(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ou),c.material.toneMapped=At.getTransfer(m.colorSpace)!==It,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new gt(new li(2,2),new On({name:"BackgroundMaterial",uniforms:us(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=At.getTransfer(m.colorSpace)!==It,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,T){E.getRGB(I0,cc(i)),t.buffers.color.setClear(I0.r,I0.g,I0.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:g,addToRenderList:v,dispose:M}}function ym(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(k,G,O,H,Y){let te=!1,q=d(k,H,O,G);r!==q&&(r=q,c(r.object)),te=f(k,H,O,Y),te&&_(k,H,O,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,M(k,G,O,H),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function d(k,G,O,H){let Y=H.wireframe===!0,te=n[G.id];te===void 0&&(te={},n[G.id]=te);let q=k.isInstancedMesh===!0?k.id:0,re=te[q];re===void 0&&(re={},te[q]=re);let K=re[O.id];K===void 0&&(K={},re[O.id]=K);let ie=K[Y];return ie===void 0&&(ie=u(l()),K[Y]=ie),ie}function u(k){let G=[],O=[],H=[];for(let Y=0;Y<t;Y++)G[Y]=0,O[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:H,object:k,attributes:{},index:null}}function f(k,G,O,H){let Y=r.attributes,te=G.attributes,q=0,re=O.getAttributes();for(let K in re)if(re[K].location>=0){let pe=Y[K],De=te[K];if(De===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(De=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(De=k.instanceColor)),pe===void 0||pe.attribute!==De||De&&pe.data!==De.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function _(k,G,O,H){let Y={},te=G.attributes,q=0,re=O.getAttributes();for(let K in re)if(re[K].location>=0){let pe=te[K];pe===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(pe=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(pe=k.instanceColor));let De={};De.attribute=pe,pe&&pe.data&&(De.data=pe.data),Y[K]=De,q++}r.attributes=Y,r.attributesNum=q,r.index=H}function S(){let k=r.newAttributes;for(let G=0,O=k.length;G<O;G++)k[G]=0}function p(k){g(k,0)}function g(k,G){let O=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;O[k]=1,H[k]===0&&(i.enableVertexAttribArray(k),H[k]=1),Y[k]!==G&&(i.vertexAttribDivisor(k,G),Y[k]=G)}function v(){let k=r.newAttributes,G=r.enabledAttributes;for(let O=0,H=G.length;O<H;O++)G[O]!==k[O]&&(i.disableVertexAttribArray(O),G[O]=0)}function A(k,G,O,H,Y,te,q){q===!0?i.vertexAttribIPointer(k,G,O,Y,te):i.vertexAttribPointer(k,G,O,H,Y,te)}function M(k,G,O,H){S();let Y=H.attributes,te=O.getAttributes(),q=G.defaultAttributeValues;for(let re in te){let K=te[re];if(K.location>=0){let ie=Y[re];if(ie===void 0&&(re==="instanceMatrix"&&k.instanceMatrix&&(ie=k.instanceMatrix),re==="instanceColor"&&k.instanceColor&&(ie=k.instanceColor)),ie!==void 0){let pe=ie.normalized,De=ie.itemSize,ot=e.get(ie);if(ot===void 0)continue;let ne=ot.buffer,we=ot.type,ke=ot.bytesPerElement,je=we===i.INT||we===i.UNSIGNED_INT||ie.gpuType===Xo;if(ie.isInterleavedBufferAttribute){let Re=ie.data,Qe=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Nt=ie.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Xe=0;Xe<K.locationSize;Xe++)g(K.location+Xe,Re.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Xe=0;Xe<K.locationSize;Xe++)p(K.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Xe=0;Xe<K.locationSize;Xe++)A(K.location+Xe,De/K.locationSize,we,pe,Qe*ke,(Nt+De/K.locationSize*Xe)*ke,je)}else{if(ie.isInstancedBufferAttribute){for(let Re=0;Re<K.locationSize;Re++)g(K.location+Re,ie.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<K.locationSize;Re++)p(K.location+Re);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Re=0;Re<K.locationSize;Re++)A(K.location+Re,De/K.locationSize,we,pe,De*ke,De/K.locationSize*Re*ke,je)}}else if(q!==void 0){let pe=q[re];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(K.location,pe);break;case 3:i.vertexAttrib3fv(K.location,pe);break;case 4:i.vertexAttrib4fv(K.location,pe);break;default:i.vertexAttrib1fv(K.location,pe)}}}}v()}function E(){N();for(let k in n){let G=n[k];for(let O in G){let H=G[O];for(let Y in H){let te=H[Y];for(let q in te)h(te[q].object),delete te[q];delete H[Y]}}delete n[k]}}function T(k){if(n[k.id]===void 0)return;let G=n[k.id];for(let O in G){let H=G[O];for(let Y in H){let te=H[Y];for(let q in te)h(te[q].object),delete te[q];delete H[Y]}}delete n[k.id]}function m(k){for(let G in n){let O=n[G];for(let H in O){let Y=O[H];if(Y[k.id]===void 0)continue;let te=Y[k.id];for(let q in te)h(te[q].object),delete te[q];delete Y[k.id]}}}function b(k){for(let G in n){let O=n[G],H=k.isInstancedMesh===!0?k.id:0,Y=O[H];if(Y!==void 0){for(let te in Y){let q=Y[te];for(let re in q)h(q[re].object),delete q[re];delete Y[te]}delete O[H],Object.keys(O).length===0&&delete n[G]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:p,disableUnusedAttributes:v}}function Mm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Jn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==vn&&m!==Ln&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:E,samples:T}}function bm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,A=v*4,M=g.clippingState||null;l.value=M,M=h(_,u,A,f);for(let E=0;E!==A;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,_){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,_!==!0||p===null){let g=f+S*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,M=f;A!==S;++A,M+=4)a.copy(d[A]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var xu=256,Tm=3,Am=20,ku=256,Bu=16,wm=3,Em=new B,Rm=new Ze,ir=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new L0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Em}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Rm));let p=new Js(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xu,C0(e))}_fromTexture(e,t){e.mapping===Ai||e.mapping===Hi?this._setSize(e.image.length===0?xu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=D0(e,!1,!1),n=Math.log2(e)-Tm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=D0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cm(),this._integrationMaterial=Im());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ku*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Cm(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ku}u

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
	`)}function Im(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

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
	`)}function Pm(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Am}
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
	`)}function Lm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===la||f===ca)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let S=new xa(_.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===la||f===ca,S=f===Ai||f===Hi;if(_||S){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ir(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return _&&v&&v.height>0||S&&v&&l(v)?(n===null&&(n=new ir(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===la?u.mapping=Ai:f===ca&&(u.mapping=Hi),u}function l(u){let f=0,_=6;for(let S=0;S<_;S++)u[S]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Dm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function Nm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(e.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(_){let S=_.attributes;for(let p in S)e.update(S[p],i.ARRAY_BUFFER)}function d(_){let S=_.index,p=_.attributes.position,g=0;if(p===void 0)return;let v=S!==null?S.count:p.count-1,A=p.count>=65535?Fr:Ur,M=new A(Math.ceil(v/3)*6,1),E=M.array;if(S!==null){let m=S.array;g=S.version;for(let b=0,N=0;b<v;b+=3){let R=m[b+0],k=m[b+1],G=m[b+2];E[N++]=R,E[N++]=k,E[N++]=k,E[N++]=G,E[N++]=G,E[N++]=R}}else{g=p.version;for(let m=0,b=0;m<v;m+=3){let N=m+0,R=m+1,k=m+2;E[b++]=N,E[b++]=R,E[b++]=R,E[b++]=k,E[b++]=k,E[b++]=N}}M.version=g;let T=r.get(_);T&&e.remove(T),r.set(_,M)}function u(_){let S=r.get(_);if(S){let p=_.index;p!==null&&S.version<p.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Um(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let p=0;p<f;p++)S+=u[p];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Om(i,e,t){let n=new WeakMap,s=new Ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),S===!0&&(A=3);let M=o.attributes.position.count*A,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*E*4*d),m=new Dr(T,M,E,d);m.type=Ln,m.needsUpdate=!0;let b=A*4;for(let R=0;R<d;R++){let k=p[R],G=g[R],O=v[R],H=M*E*4*R;for(let Y=0;Y<k.count;Y++){let te=Y*b;f===!0&&(s.fromBufferAttribute(k,Y),T[H+te+0]=s.x,T[H+te+1]=s.y,T[H+te+2]=s.z,T[H+te+3]=0),_===!0&&(s.fromBufferAttribute(G,Y),T[H+te+4]=s.x,T[H+te+5]=s.y,T[H+te+6]=s.z,T[H+te+7]=0),S===!0&&(s.fromBufferAttribute(O,Y),T[H+te+8]=s.x,T[H+te+9]=s.y,T[H+te+10]=s.z,T[H+te+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new fe(M,E)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function km(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Bm={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[oa]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function zm(i,e,t,n,s,r){let a=new En(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let d=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new gt(h,d),f=new ra(-1,1,1,-1,0,1),_=null,S=null,p=!1,g,v=null,A=[],M=!1,E=performance.now();this.setSize=function(T,m){a.setSize(T,m),o!==null&&o.setSize(T,m),l!==null&&l.setSize(T,m);for(let b=0;b<A.length;b++){let N=A[b];N.setSize&&N.setSize(T,m)}},this.setEffects=function(T){A=T,M=A.length>0&&A[0].isRenderPass===!0;let m=a.width,b=a.height;A.length>0&&o===null&&(o=new En(m,b,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new En(m,b,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&A.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new bi(m,b),r===!0&&(c.format=hi,c.type=hs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<A.length;R++){let k=A[R];k.setSize&&k.setSize(m,b),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(T,m){if(p||T.toneMapping===ci&&A.length===0)return!1;if(v=m,m!==null){let b=m.width,N=m.height;(a.width!==b||a.height!==N)&&this.setSize(b,N)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=ci,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=g,p=!0;let m=performance.now(),b=(m-E)/1e3;E=m;let N=a,R=o;for(let k=0;k<A.length;k++){let G=A[k];G.enabled!==!1&&(G.render(T,R,N,b),G.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(_!==T.outputColorSpace||S!==T.toneMapping){_=T.outputColorSpace,S=T.toneMapping,d.defines={},At.getTransfer(_)===It&&(d.defines.SRGB_TRANSFER="");let k=Bm[S];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,T.setRenderTarget(v),T.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var zu=new gn,Gu=new bi(1,1),Vu=new Vr(1),Hu=new Dr,Wu=new yo,Xu=new zr,vu=[],yu=[],Mu=new Float32Array(16),Su=new Float32Array(9),bu=new Float32Array(4);function rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function U0(i,e){let t=yu[e];t===void 0&&(t=new Int32Array(e),yu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Xm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Qt(t,n)}}function qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),Qt(t,n)}}function Ym(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),Qt(t,n)}}function Km(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function F0(i){return i.version===0&&(i.compareFunction=sc,i.needsUpdate=!0),i}function ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=F0(Gu):r=zu,t.setTexture2D(e||r,s)}function ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wu,s)}function sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=F0(Vu):r=Xu,t.setTextureCube(e||r,s)}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hu,s)}function ag(i){switch(i){case 5126:return Gm;case 35664:return Vm;case 35665:return Hm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Km;case 35667:case 35671:return Zm;case 35668:case 35672:return $m;case 35669:case 35673:return Jm;case 5125:return jm;case 36294:return Qm;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(i,e){i.uniform1fv(this.addr,e)}function lg(i,e){let t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function cg(i,e){let t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function hg(i,e){let t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function ug(i,e){let t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dg(i,e){let t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fg(i,e){let t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pg(i,e){i.uniform1iv(this.addr,e)}function mg(i,e){i.uniform2iv(this.addr,e)}function gg(i,e){i.uniform3iv(this.addr,e)}function _g(i,e){i.uniform4iv(this.addr,e)}function xg(i,e){i.uniform1uiv(this.addr,e)}function vg(i,e){i.uniform2uiv(this.addr,e)}function yg(i,e){i.uniform3uiv(this.addr,e)}function Mg(i,e){i.uniform4uiv(this.addr,e)}function Sg(i,e,t){let n=this.cache,s=e.length,r=U0(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=F0(Gu):a=zu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function bg(i,e,t){let n=this.cache,s=e.length,r=U0(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wu,r[a])}function Tg(i,e,t){let n=this.cache,s=e.length,r=U0(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=F0(Vu):a=Xu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ag(i,e,t){let n=this.cache,s=e.length,r=U0(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hu,r[a])}function wg(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}},Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}},bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function Tu(i,e){i.seq.push(e),i.map[e.id]=e}function Eg(i,e,t){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),a=xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tu(t,c===void 0?new Mc(o,i,e):new Sc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new bc(o),Tu(t,d)),t=d}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Eg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Au(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rg=37297,Cg=0;function Ig(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var wu=new ct;function Pg(i){At._getMatrix(wu,At.workingColorSpace,i);let e=`mat3( ${wu.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Eu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ig(i.getShaderSource(e),o)}else return r}function Lg(i,e){let t=Pg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dg={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[oa]:"Neutral",[ql]:"Custom"};function Ng(i,e){let t=Dg[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var P0=new B;function Ug(){At.getLuminanceCoefficients(P0);let i=P0.x.toFixed(4),e=P0.y.toFixed(4),t=P0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Og(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _a(i){return i!==""}function Ru(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(Bg,zg)}function zg(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tc(t)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(i){return i.replace(Gg,Vg)}function Vg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Hg={[as]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function Wg(i){return Hg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xg={[Hi]:"ENVMAP_MODE_REFRACTION"};function qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yg={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Xh]:"ENVMAP_BLENDING_MIX",[qh]:"ENVMAP_BLENDING_ADD"};function Kg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yg[i.combine]||"ENVMAP_BLENDING_NONE"}function Zg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Wg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qg(t),d=Kg(t),u=Fg(t),f=Og(r),_=s.createProgram(),S,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_a).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_a).join(`
`),p.length>0&&(p+=`
`)):(S=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),p=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?vt.tonemapping_pars_fragment:"",t.toneMapping!==ci?Ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Lg("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=Tc(a),a=Ru(a,t),a=Cu(a,t),o=Tc(o),o=Ru(o,t),o=Cu(o,t),a=Iu(a),o=Iu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+S+a,A=g+p+o,M=Au(s,s.VERTEX_SHADER,v),E=Au(s,s.FRAGMENT_SHADER,A);s.attachShader(_,M),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(E)||"",H=k.trim(),Y=G.trim(),te=O.trim(),q=!0,re=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,E);else{let K=Eu(s,M,"vertex"),ie=Eu(s,E,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+K+`
`+ie)}else H!==""?rt("WebGLProgram: Program Info Log:",H):(Y===""||te==="")&&(re=!1);re&&(R.diagnostics={runnable:q,programLog:H,vertexShader:{log:Y,prefix:S},fragmentShader:{log:te,prefix:p}})}s.deleteShader(M),s.deleteShader(E),m=new nr(s,_),b=kg(s,_)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,Rg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=E,this}var $g=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wc(e),t.set(e,n)),n}},wc=class{constructor(e){this.id=$g++,this.code=e,this.usedTimes=0}};function Jg(i){return i===Wi||i===pa||i===ma}function jg(i,e,t,n,s,r){let a=new Vs,o=new Ac,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,b,N,R,k,G){let O=R.fog,H=k.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,te=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,q=e.get(m.envMap||Y,te),re=u[m.type],K=n.precision;m.precision!==null&&(K=n.getMaxPrecision(m.precision),K!==m.precision&&rt("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead."));let ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pe=ie!==void 0?ie.length:0,De=0;H.morphAttributes.position!==void 0&&(De=1),H.morphAttributes.normal!==void 0&&(De=2),H.morphAttributes.color!==void 0&&(De=3);let ot,ne,we,ke;if(re){let Ie=di[re];ot=Ie.vertexShader,ne=Ie.fragmentShader}else{ot=m.vertexShader,ne=m.fragmentShader;let Ie=o.getVertexShaderStage(m),lt=o.getFragmentShaderStage(m);o.update(m,Ie,lt),we=Ie.id,ke=lt.id}let je=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Qe=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,Xe=!!m.map,ft=!!m.matcap,yt=!!q,oe=yt&&q.isPMREMTexture===!0,ye=!!m.aoMap,ge=!!m.lightMap,Fe=!!m.bumpMap&&m.wireframe===!1,Te=!!m.normalMap,Ue=!!m.displacementMap,Oe=!!m.emissiveMap,pt=!!m.metalnessMap,bt=!!m.roughnessMap,Be=m.anisotropy>0,D=m.clearcoat>0,zt=m.diffuseRoughness>0,mt=m.dispersion>0,Pt=m.retroreflectivity>0,_e=m.iridescence>0,Gt=m.sheen>0,tt=m.transmission>0,st=Be&&!!m.anisotropyMap,w=D&&!!m.clearcoatMap,x=D&&!!m.clearcoatNormalMap,W=D&&!!m.clearcoatRoughnessMap,he=zt&&!!m.diffuseRoughnessMap,se=_e&&!!m.iridescenceMap,ve=_e&&!!m.iridescenceThicknessMap,Me=Gt&&!!m.sheenColorMap,j=Gt&&!!m.sheenRoughnessMap,ee=!!m.specularMap,me=!!m.specularColorMap,ze=!!m.specularIntensityMap,P=tt&&!!m.transmissionMap,J=tt&&!!m.thicknessMap,le=!!m.gradientMap,de=!!m.alphaMap,Se=m.alphaTest>0,Ce=!!m.alphaHash,nt=!!m.extensions,ce=ci;m.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(ce=i.toneMapping);let ht=oe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,He={shaderID:re,shaderType:m.type,shaderName:m.name,vertexShader:ot,fragmentShader:ne,defines:m.defines,customVertexShaderID:we,customFragmentShaderID:ke,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:Nt,batchingColor:Nt&&k._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&k.instanceColor!==null,instancingMorph:Qe&&k.morphTexture!==null,outputColorSpace:je===null?i.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Xe,matcap:ft,envMap:yt,envMapMode:yt&&q.mapping,envMapPMREM:oe,envMapMaxLod:oe?ht.length-1:null,envMapSize:oe?ht[0].width:null,aoMap:ye,lightMap:ge,bumpMap:Fe,normalMap:Te,displacementMap:Ue,emissiveMap:Oe,normalMapObjectSpace:Te&&m.normalMapType===Zh,normalMapTangentSpace:Te&&m.normalMapType===R0,packedNormalMap:Te&&m.normalMapType===R0&&Jg(m.normalMap.format),metalnessMap:pt,roughnessMap:bt,anisotropy:Be,anisotropyMap:st,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:W,diffuseRoughness:zt,diffuseRoughnessMap:he,dispersion:mt,retroreflection:Pt,iridescence:_e,iridescenceMap:se,iridescenceThicknessMap:ve,sheen:Gt,sheenColorMap:Me,sheenRoughnessMap:j,specularMap:ee,specularColorMap:me,specularIntensityMap:ze,transmission:tt,transmissionMap:P,thicknessMap:J,gradientMap:le,opaque:m.transparent===!1&&m.blending===Qs&&m.alphaToCoverage===!1,alphaMap:de,alphaTest:Se,alphaHash:Ce,combine:m.combine,mapUv:Xe&&f(m.map.channel),aoMapUv:ye&&f(m.aoMap.channel),lightMapUv:ge&&f(m.lightMap.channel),bumpMapUv:Fe&&f(m.bumpMap.channel),normalMapUv:Te&&f(m.normalMap.channel),displacementMapUv:Ue&&f(m.displacementMap.channel),emissiveMapUv:Oe&&f(m.emissiveMap.channel),metalnessMapUv:pt&&f(m.metalnessMap.channel),roughnessMapUv:bt&&f(m.roughnessMap.channel),anisotropyMapUv:st&&f(m.anisotropyMap.channel),clearcoatMapUv:w&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(m.sheenRoughnessMap.channel),specularMapUv:ee&&f(m.specularMap.channel),specularColorMapUv:me&&f(m.specularColorMap.channel),specularIntensityMapUv:ze&&f(m.specularIntensityMap.channel),transmissionMapUv:P&&f(m.transmissionMap.channel),thicknessMapUv:J&&f(m.thicknessMap.channel),alphaMapUv:de&&f(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Te||Be),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Xe||de),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&Te===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Re,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:De,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Xe&&m.map.isVideoTexture===!0&&At.getTransfer(m.map.colorSpace)===It,decodeVideoTextureEmissive:Oe&&m.emissiveMap.isVideoTexture===!0&&At.getTransfer(m.emissiveMap.colorSpace)===It,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Pn,flipSided:m.side===sn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:nt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&m.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function S(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)b.push(N),b.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(p(b,m),g(b,m)),b.push(m.customProgramCacheKey),b.join()}function p(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function g(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){let b=u[m.type],N;if(b){let R=di[b];N=du.clone(R.uniforms)}else N=m.uniforms;return N}function A(m,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new Zg(i,b,m,s),c.push(N),h.set(b,N)),N}function M(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function Qg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function e3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Du(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,S,p,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=_,v.materialVariant=a(u),v.groupOrder=S,v.renderOrder=u.renderOrder,v.z=p,v.group=g),e++,v}function l(u,f,_,S,p,g,v){v.reversedDepth===!0&&(p=-p);let A=o(u,f,_,S,p,g);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(u,f,_,S,p,g){let v=o(u,f,_,S,p,g);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||e3),n.length>1&&n.sort(f||Lu),s.length>1&&s.sort(f||Lu)}function d(){for(let u=e,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function t3(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Du,i.set(n,[a])):s>=r.length?(a=new Du,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function n3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ze};break;case"SpotLight":t={position:new B,direction:new B,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function i3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var s3=0;function r3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function a3(i){let e=new n3,t=i3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Dt,a=new Dt;function o(c){let h=0,d=0,u=0,f=0,_=0,S=0,p=0,g=0,v=0,A=0,M=0,E=0,T=0,m=0,b=0,N=0;c.sort(r3);for(let k=0,G=c.length;k<G;k++){let O=c[k],H=O.color,Y=O.intensity,te=O.distance,q=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Wi?q=O.shadow.map.texture:q=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=H.r*Y,d+=H.g*Y,u+=H.b*Y;else if(O.isSunLight){let re=e.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,ie=t.get(O);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=ie,n.sunShadowMap[_]=q;let pe=K.getViewportCount();for(let De=0;De<pe;De++)n.sunShadowMatrix[S+De]=K.getMatrix(De),n.sunShadowCascade[S+De]=K._cascadeData[De];S+=pe,_++}n.sun[f]=re,f++}else if(O.isDirectionalLight){let re=e.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,ie=t.get(O);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=O.shadow.matrix,E++}n.directional[p]=re,p++}else if(O.isSpotLight){let re=e.get(O);re.position.setFromMatrixPosition(O.matrixWorld),re.color.copy(H).multiplyScalar(Y),re.distance=te,re.coneCos=Math.cos(O.angle),re.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),re.decay=O.decay,n.spot[v]=re;let K=O.shadow;if(O.map&&(n.spotLightMap[b]=O.map,b++,K.updateMatrices(O),O.castShadow&&N++),n.spotLightMatrix[v]=K.matrix,O.castShadow){let ie=t.get(O);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=q,m++}v++}else if(O.isRectAreaLight){let re=e.get(O);re.color.copy(H).multiplyScalar(Y),re.halfWidth.set(O.width*.5,0,0),re.halfHeight.set(0,O.height*.5,0),n.rectArea[A]=re,A++}else if(O.isPointLight){let re=e.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),re.distance=O.distance,re.decay=O.decay,O.castShadow){let K=O.shadow,ie=t.get(O);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=O.shadow.matrix,T++}n.point[g]=re,g++}else if(O.isHemisphereLight){let re=e.get(O);re.skyColor.copy(O.color).multiplyScalar(Y),re.groundColor.copy(O.groundColor).multiplyScalar(Y),n.hemi[M]=re,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==A||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==m||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=A,n.point.length=g,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=A,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=m,R.numSpotMaps=b,n.version=s3++)}function l(c,h){let d=0,u=0,f=0,_=0,S=0,p=0,g=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let M=c[v];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(M.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),_++}else if(M.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Nu(i){let e=new a3(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o3(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Nu(i),e.set(s,[o])):r>=a.length?(o=new Nu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var l3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c3=`uniform sampler2D shadow_pass;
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
}`,h3=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],u3=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Uu=new Dt,ga=new B,vc=new B;function d3(i,e,t){let n=new Oi,s=new fe,r=new fe,a=new Ot,o=new Io,l=new Po,c={},h=t.maxTextureSize,d={[Vi]:sn,[sn]:Vi,[Pn]:Pn},u=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:l3,fragmentShader:c3}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new nn;_.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new gt(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let g=this.type;this.render=function(T,m,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===wh&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),G=i.state;G.setBlending(os),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=g!==this.type;O&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Y=>Y.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Y=T.length;H<Y;H++){let te=T[H],q=te.shadow;if(q===void 0){rt("WebGLShadowMap:",te,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let re=q.getFrameExtents();s.multiply(re),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,q.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=K,q.map===null||O===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===js){if(te.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new En(s.x,s.y,{format:Wi,type:$n,minFilter:mn,magFilter:mn,generateMipmaps:!1}),q.map.texture.name=te.name+".shadowMap",q.map.depthTexture=new bi(s.x,s.y,Ln),q.map.depthTexture.name=te.name+".shadowMapDepth",q.map.depthTexture.format=si,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Xt,q.map.depthTexture.magFilter=Xt}else te.isPointLight?(q.map=new xa(s.x),q.map.depthTexture=new Vr(s.x,Zn)):(q.map=new En(s.x,s.y),q.map.depthTexture=new bi(s.x,s.y,Zn)),q.map.depthTexture.name=te.name+".shadowMap",q.map.depthTexture.format=si,this.type===as?(q.map.depthTexture.compareFunction=K?ic:nc,q.map.depthTexture.minFilter=mn,q.map.depthTexture.magFilter=mn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Xt,q.map.depthTexture.magFilter=Xt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ie=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();te.isPointLight!==!0&&q.updateMatrices(te,b);let pe=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let De=0;De<ie;De++){let ot=q.getCamera(De);if(te.isPointLight){let ne=q.camera,we=q.matrix,ke=te.distance||ne.far;ke!==ne.far&&(ne.far=ke,ne.updateProjectionMatrix()),ga.setFromMatrixPosition(te.matrixWorld),ne.position.copy(ga),vc.copy(ne.position),vc.add(h3[De]),ne.up.copy(u3[De]),ne.lookAt(vc),ne.updateMatrixWorld(),we.makeTranslation(-ga.x,-ga.y,-ga.z),Uu.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Uu,ne.coordinateSystem,ne.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,De),i.clear();else{De===0&&(i.setRenderTarget(q.map),i.clear());let ne=q.getViewport(De);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),G.viewport(a)}n=q.getFrustum(De),M(m,b,ot,te,pe,this.type)}q.isPointLightShadow!==!0&&this.type===js&&v(q,b),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(N,R,k)};function v(T,m){let b=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new En(s.x,s.y,{format:Wi,type:$n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(m,null,b,u,S,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(m,null,b,f,S,null)}function A(T,m,b,N){let R=null,k=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)R=k;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let G=R.uuid,O=m.uuid,H=c[G];H===void 0&&(H={},c[G]=H);let Y=H[O];Y===void 0&&(Y=R.clone(),H[O]=Y,m.addEventListener("dispose",E)),R=Y}if(R.visible=m.visible,R.wireframe=m.wireframe,N===js?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=b}return R}function M(T,m,b,N,R,k){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===js)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let H=e.update(T),Y=T.material;if(Array.isArray(Y)){let te=H.groups;for(let q=0,re=te.length;q<re;q++){let K=te[q],ie=Y[K.materialIndex];if(ie&&ie.visible){let pe=A(T,ie,N,k);T.onBeforeShadow(i,T,m,b,H,pe,K),i.renderBufferDirect(b,null,H,pe,T,K),T.onAfterShadow(i,T,m,b,H,pe,K)}}}else if(Y.visible){let te=A(T,Y,N,k);T.onBeforeShadow(i,T,m,b,H,te,null),i.renderBufferDirect(b,null,H,te,T,null),T.onAfterShadow(i,T,m,b,H,te,null)}}let O=T.children;for(let H=0,Y=O.length;H<Y;H++)M(O[H],m,b,N,R,k)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let N=c[b],R=T.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function f3(i,e){function t(){let P=!1,J=new Ot,le=null,de=new Ot(0,0,0,0);return{setMask:function(Se){le!==Se&&!P&&(i.colorMask(Se,Se,Se,Se),le=Se)},setLocked:function(Se){P=Se},setClear:function(Se,Ce,nt,ce,ht){ht===!0&&(Se*=ce,Ce*=ce,nt*=ce),J.set(Se,Ce,nt,ce),de.equals(J)===!1&&(i.clearColor(Se,Ce,nt,ce),de.copy(J))},reset:function(){P=!1,le=null,de.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,le=null,de=null,Se=null;return{setReversed:function(Ce){if(J!==Ce){let nt=e.get("EXT_clip_control");Ce?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),J=Ce;let ce=Se;Se=null,this.setClear(ce)}},getReversed:function(){return J},setTest:function(Ce){Ce?Re(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(Ce){le!==Ce&&!P&&(i.depthMask(Ce),le=Ce)},setFunc:function(Ce){if(J&&(Ce=au[Ce]),de!==Ce){switch(Ce){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Ce}},setLocked:function(Ce){P=Ce},setClear:function(Ce){Se!==Ce&&(Se=Ce,J&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){P=!1,le=null,de=null,Se=null,J=!1}}}function s(){let P=!1,J=null,le=null,de=null,Se=null,Ce=null,nt=null,ce=null,ht=null;return{setTest:function(He){P||(He?Re(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(He){J!==He&&!P&&(i.stencilMask(He),J=He)},setFunc:function(He,Ie,lt){(le!==He||de!==Ie||Se!==lt)&&(i.stencilFunc(He,Ie,lt),le=He,de=Ie,Se=lt)},setOp:function(He,Ie,lt){(Ce!==He||nt!==Ie||ce!==lt)&&(i.stencilOp(He,Ie,lt),Ce=He,nt=Ie,ce=lt)},setLocked:function(He){P=He},setClear:function(He){ht!==He&&(i.clearStencil(He),ht=He)},reset:function(){P=!1,J=null,le=null,de=null,Se=null,Ce=null,nt=null,ce=null,ht=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],S=null,p=!1,g=null,v=null,A=null,M=null,E=null,T=null,m=null,b=new Ze(0,0,0),N=0,R=!1,k=null,G=null,O=null,H=null,Y=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,re=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=re>=1):K.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=re>=2);let ie=null,pe={},De=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),ne=new Ot().fromArray(De),we=new Ot().fromArray(ot);function ke(P,J,le,de){let Se=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(P,Ce),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<le;nt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(J+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ce}let je={};je[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),je[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),je[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(ks),Te(!1),Ue(Ul),Re(i.CULL_FACE),ge(os);function Re(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Qe(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Nt(P,J){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[P]===J?!1:(i.bindFramebuffer(P,J),u[P]=J,!0)}function Xe(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function ft(P,J){let le=_,de=!1;if(P){le=f.get(J),le===void 0&&(le=[],f.set(J,le));let Se=P.textures;if(le.length!==Se.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,nt=Se.length;Ce<nt;Ce++)le[Ce]=i.COLOR_ATTACHMENT0+Ce;le.length=Se.length,de=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,de=!0);de&&i.drawBuffers(le)}function yt(P){return S!==P?(i.useProgram(P),S=P,!0):!1}let oe={[ls]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};oe[Ih]=i.MIN,oe[Ph]=i.MAX;let ye={[Lh]:i.ZERO,[Dh]:i.ONE,[Nh]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Fh]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Wh]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(P,J,le,de,Se,Ce,nt,ce,ht,He){if(P===os){p===!0&&(Qe(i.BLEND),p=!1);return}if(p===!1&&(Re(i.BLEND),p=!0),P!==Eh){if(P!==g||He!==R){if((v!==ls||E!==ls)&&(i.blendEquation(i.FUNC_ADD),v=ls,E=ls),He)switch(P){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",P);break}else switch(P){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",P);break}A=null,M=null,T=null,m=null,b.set(0,0,0),N=0,g=P,R=He}return}Se=Se||J,Ce=Ce||le,nt=nt||de,(J!==v||Se!==E)&&(i.blendEquationSeparate(oe[J],oe[Se]),v=J,E=Se),(le!==A||de!==M||Ce!==T||nt!==m)&&(i.blendFuncSeparate(ye[le],ye[de],ye[Ce],ye[nt]),A=le,M=de,T=Ce,m=nt),(ce.equals(b)===!1||ht!==N)&&(i.blendColor(ce.r,ce.g,ce.b,ht),b.copy(ce),N=ht),g=P,R=!1}function Fe(P,J){P.side===Pn?Qe(i.CULL_FACE):Re(i.CULL_FACE);let le=P.side===sn;J&&(le=!le),Te(le),P.blending===Qs&&P.transparent===!1?ge(os):ge(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let de=P.stencilWrite;o.setTest(de),de&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(P){k!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),k=P)}function Ue(P){P!==Th?(Re(i.CULL_FACE),P!==G&&(P===Ul?i.cullFace(i.BACK):P===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),G=P}function Oe(P){P!==O&&(q&&i.lineWidth(P),O=P)}function pt(P,J,le){P?(Re(i.POLYGON_OFFSET_FILL),(H!==J||Y!==le)&&(H=J,Y=le,a.getReversed()&&(J=-J,le=-le),i.polygonOffset(J,le))):Qe(i.POLYGON_OFFSET_FILL)}function bt(P){P?Re(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function Be(P){P===void 0&&(P=i.TEXTURE0+te-1),ie!==P&&(i.activeTexture(P),ie=P)}function D(P,J,le){le===void 0&&(ie===null?le=i.TEXTURE0+te-1:le=ie);let de=pe[le];de===void 0&&(de={type:void 0,texture:void 0},pe[le]=de),(de.type!==P||de.texture!==J)&&(ie!==le&&(i.activeTexture(le),ie=le),i.bindTexture(P,J||je[P]),de.type=P,de.texture=J)}function zt(){let P=pe[ie];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(P){it("WebGLState:",P)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(P){it("WebGLState:",P)}}function _e(){try{i.texSubImage2D(...arguments)}catch(P){it("WebGLState:",P)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(P){it("WebGLState:",P)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){it("WebGLState:",P)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(P){it("WebGLState:",P)}}function w(){try{i.texStorage2D(...arguments)}catch(P){it("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){it("WebGLState:",P)}}function W(){try{i.texImage2D(...arguments)}catch(P){it("WebGLState:",P)}}function he(){try{i.texImage3D(...arguments)}catch(P){it("WebGLState:",P)}}function se(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function ve(P,J){d[P]!==J&&(i.pixelStorei(P,J),d[P]=J)}function Me(P){ne.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ne.copy(P))}function j(P){we.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),we.copy(P))}function ee(P,J){let le=c.get(J);le===void 0&&(le=new WeakMap,c.set(J,le));let de=le.get(P);de===void 0&&(de=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,de,de),le.set(P,de))}function me(P,J,le){let Se=c.get(J).get(P);l[Se]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,le),l[Se]=le)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,pe={},u={},l={},f=new WeakMap,_=[],S=null,p=!1,g=null,v=null,A=null,M=null,E=null,T=null,m=null,b=new Ze(0,0,0),N=0,R=!1,k=null,G=null,O=null,H=null,Y=null,ne.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:Qe,bindFramebuffer:Nt,getBoundFramebuffer:Xe,drawBuffers:ft,useProgram:yt,setBlending:ge,setMaterial:Fe,setFlipSided:Te,setCullFace:Ue,setLineWidth:Oe,setPolygonOffset:pt,setScissorTest:bt,activeTexture:Be,bindTexture:D,unbindTexture:zt,compressedTexImage2D:mt,compressedTexImage3D:Pt,texImage2D:W,texImage3D:he,pixelStorei:ve,getParameter:se,updateUBOMapping:ee,uniformBlockBinding:me,texStorage2D:w,texStorage3D:x,texSubImage2D:_e,texSubImage3D:Gt,compressedTexSubImage2D:tt,compressedTexSubImage3D:st,scissor:Me,viewport:j,reset:ze}}function p3(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,S=new FinalizationRegistry(w=>_.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):Lr("canvas")}function v(w,x,W){let he=1,se=st(w);if((se.width>W||se.height>W)&&(he=W/Math.max(se.width,se.height)),he<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ve=Math.floor(he*se.width),Me=Math.floor(he*se.height);u===void 0&&(u=g(ve,Me));let j=x?g(ve,Me):u;return j.width=ve,j.height=Me,j.getContext("2d").drawImage(w,0,0,ve,Me),rt("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ve+"x"+Me+")."),j}else return"data"in w&&rt("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function A(w){return w.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,x,W,he,se,ve=!1){if(w!==null){if(i[w]!==void 0)return i[w];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Me;he&&(Me=e.get("EXT_texture_norm16"),Me||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=x;if(x===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&Me&&(j=Me.R16_EXT),W===i.SHORT&&Me&&(j=Me.R16_SNORM_EXT)),x===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),x===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&Me&&(j=Me.RG16_EXT),W===i.SHORT&&Me&&(j=Me.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),x===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),x===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),x===i.RGB&&(W===i.UNSIGNED_SHORT&&Me&&(j=Me.RGB16_EXT),W===i.SHORT&&Me&&(j=Me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),x===i.RGBA){let ee=ve?Pr:At.getTransfer(se);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=ee===It?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Me&&(j=Me.RGBA16_EXT),W===i.SHORT&&Me&&(j=Me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function m(w,x){let W;return w?x===null||x===Zn||x===hs?W=i.DEPTH24_STENCIL8:x===Ln?W=i.DEPTH32F_STENCIL8:x===er&&(W=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Zn||x===hs?W=i.DEPTH_COMPONENT24:x===Ln?W=i.DEPTH_COMPONENT32F:x===er&&(W=i.DEPTH_COMPONENT16),W}function b(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Xt&&w.minFilter!==mn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function N(w){let x=new WeakRef(w);n.get(w).__ref=x,_.add(x),S.register(w,x,x)}function R(w){let x=n.get(w).__ref;x!==void 0&&(_.delete(x),S.unregister(x))}function k(w){O(w.target)}function G(w){H(w.target)}function O(w){w.removeEventListener("dispose",k),R(w),te(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function H(w){w.removeEventListener("dispose",G),R(w),re(w)}function Y(){for(let w of _){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?H(x):O(x))}_.clear(),d.clear()}function te(w){let x=n.get(w);if(x.__webglInit===void 0)return;let W=w.source,he=f.get(W);if(he){let se=he[x.__cacheKey];se.usedTimes--,se.usedTimes===0&&q(w),Object.keys(he).length===0&&f.delete(W)}n.remove(w)}function q(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let W=w.source,he=f.get(W);delete he[x.__cacheKey],a.memory.textures--}function re(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let W=w.depthTexture;if(W&&W.renderTarget===w&&O(W),w.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(x.__webglFramebuffer[se]))for(let ve=0;ve<x.__webglFramebuffer[se].length;ve++)i.deleteFramebuffer(x.__webglFramebuffer[se][ve]);else i.deleteFramebuffer(x.__webglFramebuffer[se]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[se])}else{if(Array.isArray(x.__webglFramebuffer))for(let se=0;se<x.__webglFramebuffer.length;se++)i.deleteFramebuffer(x.__webglFramebuffer[se]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let se=0;se<x.__webglColorRenderbuffer.length;se++)x.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[se]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let he=w.textures;for(let se=0,ve=he.length;se<ve;se++){let Me=n.get(he[se]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(he[se])}n.remove(w)}let K=0;function ie(){K=0}function pe(){return K}function De(w){K=w}function ot(){let w=K;return w>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,w}function ne(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function we(w,x){let W=n.get(w);if(w.isVideoTexture&&Gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&W.__version!==w.version){let he=w.image;if(he===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(W,w,x);return}}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+x)}function ke(w,x){let W=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){ge(W,w,x);return}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+x)}function je(w,x){let W=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){ge(W,w,x);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+x)}function Re(w,x){let W=n.get(w);if(w.version>0&&W.__version!==w.version){Fe(W,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+x)}let Qe={[po]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},Nt={[Xt]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[Zl]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Yh]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Xe={[Jh]:i.NEVER,[sc]:i.ALWAYS,[jh]:i.LESS,[nc]:i.LEQUAL,[Qh]:i.EQUAL,[ic]:i.GEQUAL,[eu]:i.GREATER,[tu]:i.NOTEQUAL};function ft(w,x){let W=x.magFilter,he=x.minFilter;if(x.type===Ln&&x.format!==si&&x.format!==hi&&e.has("OES_texture_float_linear")===!1&&((W!==Xt||he!==Xt&&he!==Wo)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Xt,he=he!==Xt&&he!==mn&&x.mipmaps.length>0?Wo:Xt),i.texParameteri(w,i.TEXTURE_WRAP_S,Qe[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Qe[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Qe[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Nt[W]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Nt[he]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Xe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Xt||x.minFilter!==Zl&&x.minFilter!==cs||x.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function yt(w,x){let W=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",k),N(x));let he=x.source,se=f.get(he);se===void 0&&(se={},f.set(he,se));let ve=ne(x);if(ve!==w.__cacheKey){se[ve]===void 0&&(se[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),se[ve].usedTimes++;let Me=se[w.__cacheKey];Me!==void 0&&(se[w.__cacheKey].usedTimes--,Me.usedTimes===0&&q(x)),w.__cacheKey=ve,w.__webglTexture=se[ve].texture}return W}function oe(w,x,W){return Math.floor(Math.floor(w/W)/x)}function ye(w,x,W,he){let ve=w.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,W,he,x.data);else{ve.sort((ze,P)=>ze.start-P.start);let Me=0;for(let ze=1;ze<ve.length;ze++){let P=ve[Me],J=ve[ze],le=P.start+P.count,de=oe(J.start,x.width,4),Se=oe(P.start,x.width,4);J.start<=le+1&&de===Se&&oe(J.start+J.count-1,x.width,4)===de?P.count=Math.max(P.count,J.start+J.count-P.start):(++Me,ve[Me]=J)}ve.length=Me+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ze=0,P=ve.length;ze<P;ze++){let J=ve[ze],le=Math.floor(J.start/4),de=Math.ceil(J.count/4),Se=le%x.width,Ce=Math.floor(le/x.width),nt=de,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,Se,Ce,nt,ce,W,he,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ge(w,x,W){let he=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(he=i.TEXTURE_3D);let se=yt(w,x),ve=x.source;t.bindTexture(he,w.__webglTexture,i.TEXTURE0+W);let Me=n.get(ve);if(ve.version!==Me.__version||se===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ce=At.getPrimaries(At.workingColorSpace),ht=x.colorSpace===wi?null:At.getPrimaries(x.colorSpace),He=x.colorSpace===wi||ce===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ee=v(x.image,!1,s.maxTextureSize);ee=tt(x,ee);let me=r.convert(x.format,x.colorSpace),ze=r.convert(x.type),P=T(x.internalFormat,me,ze,x.normalized,x.colorSpace,x.isVideoTexture);ft(he,x);let J,le=x.mipmaps,de=x.isVideoTexture!==!0,Se=Me.__version===void 0||se===!0,Ce=ve.dataReady,nt=b(x,ee);if(x.isDepthTexture)P=m(x.format===hi,x.type),Se&&(de?t.texStorage2D(i.TEXTURE_2D,1,P,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,P,ee.width,ee.height,0,me,ze,null));else if(x.isDataTexture)if(le.length>0){de&&Se&&t.texStorage2D(i.TEXTURE_2D,nt,P,le[0].width,le[0].height);for(let ce=0,ht=le.length;ce<ht;ce++)J=le[ce],de?Ce&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,me,ze,J.data):t.texImage2D(i.TEXTURE_2D,ce,P,J.width,J.height,0,me,ze,J.data);x.generateMipmaps=!1}else de?(Se&&t.texStorage2D(i.TEXTURE_2D,nt,P,ee.width,ee.height),Ce&&ye(x,ee,me,ze)):t.texImage2D(i.TEXTURE_2D,0,P,ee.width,ee.height,0,me,ze,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){de&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,P,le[0].width,le[0].height,ee.depth);for(let ce=0,ht=le.length;ce<ht;ce++)if(J=le[ce],x.format!==Jn)if(me!==null)if(de){if(Ce)if(x.layerUpdates.size>0){let He=dc(J.width,J.height,x.format,x.type);for(let Ie of x.layerUpdates){let lt=J.data.subarray(Ie*He/J.data.BYTES_PER_ELEMENT,(Ie+1)*He/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ie,J.width,J.height,1,me,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,ee.depth,me,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,P,J.width,J.height,ee.depth,0,J.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,ee.depth,me,ze,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,P,J.width,J.height,ee.depth,0,me,ze,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{de&&Se&&t.texStorage2D(i.TEXTURE_2D,nt,P,le[0].width,le[0].height);for(let ce=0,ht=le.length;ce<ht;ce++)J=le[ce],x.format!==Jn?me!==null?de?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,me,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,P,J.width,J.height,0,J.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ce&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,me,ze,J.data):t.texImage2D(i.TEXTURE_2D,ce,P,J.width,J.height,0,me,ze,J.data)}else if(x.isDataArrayTexture)if(de){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,P,ee.width,ee.height,ee.depth),Ce)if(x.layerUpdates.size>0){let ce=dc(ee.width,ee.height,x.format,x.type);for(let ht of x.layerUpdates){let He=ee.data.subarray(ht*ce/ee.data.BYTES_PER_ELEMENT,(ht+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,ee.width,ee.height,1,me,ze,He)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,ze,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,ee.width,ee.height,ee.depth,0,me,ze,ee.data);else if(x.isData3DTexture)de?(Se&&t.texStorage3D(i.TEXTURE_3D,nt,P,ee.width,ee.height,ee.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,ze,ee.data)):t.texImage3D(i.TEXTURE_3D,0,P,ee.width,ee.height,ee.depth,0,me,ze,ee.data);else if(x.isFramebufferTexture){if(Se)if(de)t.texStorage2D(i.TEXTURE_2D,nt,P,ee.width,ee.height);else{let ce=ee.width,ht=ee.height;for(let He=0;He<nt;He++)t.texImage2D(i.TEXTURE_2D,He,P,ce,ht,0,me,ze,null),ce>>=1,ht>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ce){ce.appendChild(ee),d.add(x),ce.onpaint=lt=>{let Vt=lt.changedElements;for(let xn of d)Vt.includes(xn.image)&&(xn.needsUpdate=!0)},ce.requestPaint();return}let ht;try{ht=ce.getElementImageDefaultSize(ee)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ce.requestPaint();return}let He=Math.ceil(ht.width),Ie=Math.ceil(ht.height);if(He===0||Ie===0)return;(Se||w.__width!==He||w.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=He,w.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:He,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(de&&Se){let ce=st(le[0]);t.texStorage2D(i.TEXTURE_2D,nt,P,ce.width,ce.height)}for(let ce=0,ht=le.length;ce<ht;ce++)J=le[ce],de?Ce&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,me,ze,J):t.texImage2D(i.TEXTURE_2D,ce,P,me,ze,J);x.generateMipmaps=!1}else if(de){if(Se){let ce=st(ee);t.texStorage2D(i.TEXTURE_2D,nt,P,ce.width,ce.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,ze,ee)}else t.texImage2D(i.TEXTURE_2D,0,P,me,ze,ee);A(x)&&x.mipmapsAutoUpdate===!0&&M(he),Me.__version=ve.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Fe(w,x,W){if(x.image.length!==6)return;let he=yt(w,x),se=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+W);let ve=n.get(se);if(se.version!==ve.__version||he===!0){t.activeTexture(i.TEXTURE0+W);let Me=At.getPrimaries(At.workingColorSpace),j=x.colorSpace===wi?null:At.getPrimaries(x.colorSpace),ee=x.colorSpace===wi||Me===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let me=x.isCompressedTexture||x.image[0].isCompressedTexture,ze=x.image[0]&&x.image[0].isDataTexture,P=[];for(let Ie=0;Ie<6;Ie++)!me&&!ze?P[Ie]=v(x.image[Ie],!0,s.maxCubemapSize):P[Ie]=ze?x.image[Ie].image:x.image[Ie],P[Ie]=tt(x,P[Ie]);let J=P[0],le=r.convert(x.format,x.colorSpace),de=r.convert(x.type),Se=T(x.internalFormat,le,de,x.normalized,x.colorSpace),Ce=x.isVideoTexture!==!0,nt=ve.__version===void 0||he===!0,ce=se.dataReady,ht=b(x,J);ft(i.TEXTURE_CUBE_MAP,x);let He;if(x.isDepthTexture){if(Se=m(x.format===hi,x.type),nt)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,J.width,J.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Se,J.width,J.height,0,le,de,null)}else if(me){Ce&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Se,J.width,J.height);for(let Ie=0;Ie<6;Ie++){He=P[Ie].mipmaps;for(let lt=0;lt<He.length;lt++){let Vt=He[lt];x.format!==Jn?le!==null?Ce?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,lt,0,0,Vt.width,Vt.height,le,Vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,lt,Se,Vt.width,Vt.height,0,Vt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,lt,0,0,Vt.width,Vt.height,le,de,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,lt,Se,Vt.width,Vt.height,0,le,de,Vt.data)}}}else{if(He=x.mipmaps,Ce&&nt){He.length>0&&ht++;let Ie=st(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Se,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(ze){Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,P[Ie].width,P[Ie].height,le,de,P[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Se,P[Ie].width,P[Ie].height,0,le,de,P[Ie].data);for(let lt=0;lt<He.length;lt++){let xn=He[lt].image[Ie].image;Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,lt+1,0,0,xn.width,xn.height,le,de,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,lt+1,Se,xn.width,xn.height,0,le,de,xn.data)}}else{Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,le,de,P[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Se,le,de,P[Ie]);for(let lt=0;lt<He.length;lt++){let Vt=He[lt];Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,lt+1,0,0,le,de,Vt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,lt+1,Se,le,de,Vt.image[Ie])}}}A(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ve.__version=se.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Te(w,x,W,he,se,ve){let Me=r.convert(W.format,W.colorSpace),j=r.convert(W.type),ee=T(W.internalFormat,Me,j,W.normalized,W.colorSpace),me=n.get(x),ze=n.get(W);if(ze.__renderTarget=x,!me.__hasExternalTextures){let P=Math.max(1,x.width>>ve),J=Math.max(1,x.height>>ve);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ve,ee,P,J,x.depth,0,Me,j,null):t.texImage2D(se,ve,ee,P,J,0,Me,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,se,ze.__webglTexture,0,Pt(x)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,se,ze.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(w,x,W){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let he=x.depthTexture,se=he&&he.isDepthTexture?he.type:null,ve=m(x.stencilBuffer,se),Me=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(x),ve,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(x),ve,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ve,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,w)}else{let he=x.textures;for(let se=0;se<he.length;se++){let ve=he[se],Me=r.convert(ve.format,ve.colorSpace),j=r.convert(ve.type),ee=T(ve.internalFormat,Me,j,ve.normalized,ve.colorSpace);_e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(x),ee,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(x),ee,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ee,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(w,x,W){let he=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(x.depthTexture);se.__renderTarget=x;let ve=he?x.depthTexture.image[0]:x.depthTexture.image;(!se.__webglTexture||ve.width!==x.width||ve.height!==x.height)&&(ve.width=x.width,ve.height=x.height,x.depthTexture.needsUpdate=!0),he?Re(x.depthTexture,0):we(x.depthTexture,0);let Me=se.__webglTexture,j=Pt(x),ee=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,me=x.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===si)_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ee,Me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,me,ee,Me,0);else if(x.depthTexture.format===hi)_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ee,Me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,me,ee,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(w){let x=n.get(w),W=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let he=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),he){let se=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,he.removeEventListener("dispose",se)};he.addEventListener("dispose",se),x.__depthDisposeCallback=se}x.__boundDepthTexture=he}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(W)for(let he=0;he<6;he++)Oe(x.__webglFramebuffer[he],w,he);else w.texture.mipmaps.length>0?Oe(x.__webglFramebuffer[0],w,0):Oe(x.__webglFramebuffer,w,0);else if(W){x.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[he]),x.__webglDepthbuffer[he]===void 0)x.__webglDepthbuffer[he]=i.createRenderbuffer(),Ue(x.__webglDepthbuffer[he],w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=x.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ve)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ue(x.__webglDepthbuffer,w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(w,x,W){let he=n.get(w);x!==void 0&&Te(he.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&pt(w)}function Be(w){let x=w.texture,W=n.get(w),he=n.get(x);w.addEventListener("dispose",G),N(w);let se=w.textures,ve=w.isWebGLCubeRenderTarget===!0,Me=se.length>1;if(Me||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=x.version,a.memory.textures++),ve){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(x.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let ee=0;ee<x.mipmaps.length;ee++)W.__webglFramebuffer[j][ee]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(x.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<x.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Me)for(let j=0,ee=se.length;j<ee;j++){let me=n.get(se[j]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&_e(w)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<se.length;j++){let ee=se[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let me=r.convert(ee.format,ee.colorSpace),ze=r.convert(ee.type),P=T(ee.internalFormat,me,ze,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),J=Pt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,P,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(W.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),ft(i.TEXTURE_CUBE_MAP,x);for(let j=0;j<6;j++)if(x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)Te(W.__webglFramebuffer[j][ee],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else Te(W.__webglFramebuffer[j],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let j=0,ee=se.length;j<ee;j++){let me=se[j],ze=n.get(me),P=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,ze.__webglTexture),ft(P,me),Te(W.__webglFramebuffer,w,me,i.COLOR_ATTACHMENT0+j,P,0),A(me)&&M(P)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,he.__webglTexture),ft(j,x),x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)Te(W.__webglFramebuffer[ee],w,x,i.COLOR_ATTACHMENT0,j,ee);else Te(W.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,j,0);A(x)?M(j):x.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&pt(w)}function D(w){let x=w.textures;for(let W=0,he=x.length;W<he;W++){let se=x[W];if(A(se)&&se.mipmapsAutoUpdate===!0){let ve=E(w),Me=n.get(se).__webglTexture;t.bindTexture(ve,Me),M(ve),t.unbindTexture()}}}let zt=[];function mt(w){if(w.samples>0){if(_e(w)===!1){let x=w.textures,W=w.width,he=w.height,se=i.COLOR_BUFFER_BIT,ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(w),j=x.length>1;if(j)for(let me=0;me<x.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let me=0;me<x.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);let ze=n.get(x[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,W,he,0,0,W,he,se,i.NEAREST),l===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&zt.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let me=0;me<x.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);let ze=n.get(x[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Pt(w){return Math.min(s.maxSamples,w.samples)}function _e(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Gt(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function tt(w,x){let W=w.colorSpace,he=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||W!==Ir&&W!==wi&&(At.getTransfer(W)===It?(he!==Jn||se!==vn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",W)),x}function st(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=ie,this.getTextureUnits=pe,this.setTextureUnits=De,this.setTexture2D=we,this.setTexture2DArray=ke,this.setTexture3D=je,this.setTextureCube=Re,this.rebindTextures=bt,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=_e,this.dispose=Y}function m3(i,e){function t(n,s=wi){let r,a=At.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===Jl)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===tc)return i.RGB;if(n===Jn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Qo||n===e0||n===t0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===e0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===t0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===n0||n===i0||n===s0||n===r0||n===a0||n===pa||n===o0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===n0||n===i0)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===s0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===r0)return r.COMPRESSED_R11_EAC;if(n===a0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===o0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===l0||n===c0||n===h0||n===u0||n===d0||n===f0||n===p0||n===m0||n===g0||n===_0||n===x0||n===v0||n===y0||n===M0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===l0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===c0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===h0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===u0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===d0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===f0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===p0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===m0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===g0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===x0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===v0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===y0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===M0)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===S0||n===b0||n===T0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===S0)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===b0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===T0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===A0||n===w0||n===ma||n===E0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===A0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===w0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===E0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var g3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_3=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new On({vertexShader:g3,fragmentShader:_3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,S=typeof XRWebGLBinding<"u",p=new Ec,g={},v=t.getContextAttributes(),A=null,M=null,E=[],T=[],m=new fe,b=null,N=null,R=new cn;R.viewport=new Ot;let k=new cn;k.viewport=new Ot;let G=[R,k],O=new Vo,H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let we=E[ne];return we===void 0&&(we=new Hs,E[ne]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ne){let we=E[ne];return we===void 0&&(we=new Hs,E[ne]=we),we.getGripSpace()},this.getHand=function(ne){let we=E[ne];return we===void 0&&(we=new Hs,E[ne]=we),we.getHandSpace()};function te(ne){let we=T.indexOf(ne.inputSource);if(we===-1)return;let ke=E[we];ke!==void 0&&(ke.update(ne.inputSource,ne.frame,c||a),ke.dispatchEvent({type:ne.type,data:ne.inputSource}))}function q(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",re);for(let ne=0;ne<E.length;ne++){let we=T[ne];we!==null&&(T[ne]=null,E[ne].disconnect(we))}H=null,Y=null,p.reset();for(let ne in g)delete g[ne];if(e.setRenderTarget(A),f=null,u=null,d=null,s=null,M=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(m.width,m.height,!1),N!==null){let ne=N.camera;ne.fov=N.fov,ne.zoom=N.zoom,ne.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",q),s.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,je=null,Re=null;v.depth&&(Re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=v.stencil?hi:si,je=v.stencil?hs:Zn);let Qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new En(u.textureWidth,u.textureHeight,{format:Jn,type:vn,depthTexture:new bi(u.textureWidth,u.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ke={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new En(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(ne){for(let we=0;we<ne.removed.length;we++){let ke=ne.removed[we],je=T.indexOf(ke);je>=0&&(T[je]=null,E[je].disconnect(ke))}for(let we=0;we<ne.added.length;we++){let ke=ne.added[we],je=T.indexOf(ke);if(je===-1){for(let Qe=0;Qe<E.length;Qe++)if(Qe>=T.length){T.push(ke),je=Qe;break}else if(T[Qe]===null){T[Qe]=ke,je=Qe;break}if(je===-1)break}let Re=E[je];Re&&Re.connect(ke)}}function K(ne,we){we===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(we.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let we=ne.near,ke=ne.far;p.texture!==null&&(p.depthNear>0&&(we=p.depthNear),p.depthFar>0&&(ke=p.depthFar)),O.near=k.near=R.near=we,O.far=k.far=R.far=ke,(H!==O.near||Y!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,Y=O.far),O.layers.mask=ne.layers.mask|6,R.layers.mask=O.layers.mask&-5,k.layers.mask=O.layers.mask&-3;let je=ne.parent,Re=O.cameras;K(O,je);for(let Qe=0;Qe<Re.length;Qe++)K(Re[Qe],je);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&ne.isPerspectiveCamera&&(N={camera:ne,fov:ne.fov,zoom:ne.zoom}),ie(ne,O,je)};function ie(ne,we,ke){ke===null?ne.matrix.copy(we.matrixWorld):(ne.matrix.copy(ke.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(we.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(we.projectionMatrix),ne.projectionMatrixInverse.copy(we.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=_o*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(ne){return g[ne]};let pe=null;function De(ne,we){if(h=we.getViewerPose(c||a),_=we,h!==null){let ke=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let je=!1;ke.length!==O.cameras.length&&(O.cameras.length=0,je=!0);for(let Xe=0;Xe<ke.length;Xe++){let ft=ke[Xe],yt=null;if(f!==null)yt=f.getViewport(ft);else{let ye=d.getViewSubImage(u,ft);yt=ye.viewport,Xe===0&&(e.setRenderTargetTextures(M,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(M))}let oe=G[Xe];oe===void 0&&(oe=new cn,oe.layers.enable(Xe),oe.viewport=new Ot,G[Xe]=oe),oe.matrix.fromArray(ft.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ft.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(yt.x,yt.y,yt.width,yt.height),Xe===0&&(O.matrix.copy(oe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),je===!0&&O.cameras.push(oe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Xe=d.getDepthInformation(ke[0]);Xe&&Xe.isValid&&Xe.texture&&p.init(Xe,s.renderState)}if(Re&&Re.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let Xe=0;Xe<ke.length;Xe++){let ft=ke[Xe].camera;if(ft){let yt=g[ft];yt||(yt=new Hr,g[ft]=yt);let oe=d.getCameraImage(ft);yt.sourceTexture=oe}}}}for(let ke=0;ke<E.length;ke++){let je=T[ke],Re=E[ke];je!==null&&Re!==void 0&&Re.update(je,we,c||a)}pe&&pe(ne,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),_=null}let ot=new Fu;ot.setAnimationLoop(De),this.setAnimationLoop=function(ne){pe=ne},this.dispose=function(){}}},x3=new Dt,qu=new ct;qu.set(-1,0,0,0,1,0,0,0,1);function v3(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,cc(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,A,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),S(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),A=v.envMap,M=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(x3.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=A*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function S(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y3(i,e,t,n){let s={},r={};function a(v,A){let M=A.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,A){let M=s[v.id];M===void 0&&(_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let E=A.program;n.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,m=M.length;T<m;T++){let b=M[T];if(Array.isArray(b))for(let N=0,R=b.length;N<R;N++)h(b[N],T,N,E);else h(b,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,M,E){if(u(v,A,M,E)===!0){let T=v.__offset,m=v.value;if(Array.isArray(m)){let b=0;for(let N=0;N<m.length;N++){let R=m[N],k=S(R,!0);d(R,v.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function u(v,A,M,E){let T=v.value,m=A+"_"+M;if(Array.isArray(T)){E[m]===void 0&&(E[m]=[]);let b=E[m],N=!1;for(let R=0;R<T.length;R++)f(T[R],b,R)===!0&&(N=!0);return N}return f(T,E,m)}function f(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let E=A[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function _(v){let A=v.uniforms,M=0,E=16;for(let m=0,b=A.length;m<b;m++){let N=Array.isArray(A[m])?A[m]:[A[m]];for(let R=0,k=N.length;R<k;R++){let G=N[R],O=Array.isArray(G.value)?G.value:[G.value],H=Array.isArray(A[m])||Array.isArray(G.value),Y=M;for(let q=0,re=O.length;q<re;q++){let K=O[q],ie=S(K,H),pe=M%E,De=pe%ie.boundary,ot=pe+De;M+=De,ot!==0&&E-ot<ie.storage&&(M+=E-ot),q===0&&(Y=M),M+=ie.storage}let te=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new te((M-Y)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Y}}let T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function S(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let A=v.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var M3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function S3(){return ui===null&&(ui=new kr(M3,16,16,Wi,$n),ui.name="DFG_LUT",ui.minFilter=mn,ui.magFilter=mn,ui.wrapS=ni,ui.wrapT=ni,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var N0=class{constructor(e={}){let{canvas:t=iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=f,p=new Set([Jo,$o,Zo]),g=new Set([vn,Zn,er,hs,qo,Yo]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,m=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,G=null,O=null,H=null,Y=null;this._outputColorSpace=pn;let te=0,q=0,re=null,K=-1,ie=null,pe=new Ot,De=new Ot,ot=null,ne=new Ze(0),we=0,ke=t.width,je=t.height,Re=1,Qe=null,Nt=null,Xe=new Ot(0,0,ke,je),ft=new Ot(0,0,ke,je),yt=!1,oe=new Oi,ye=new Mo,ge=!1,Fe=!1,Te=new Dt,Ue=new B,Oe=new Ot,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function Be(){return re===null?Re:1}let D=n;function zt(y,U){return t.getContext(y,U)}let mt,Pt,_e,Gt,tt,st,w,x,W,he,se,ve,Me,j,ee,me,ze,P,J,le,de,Se,Ce;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),D===null){let U="webgl2";if(D=zt(U,y),D===null)throw zt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(y){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),it("WebGLRenderer: "+y.message),y}function nt(){mt=new Dm(D),mt.init(),de=new m3(D,mt),Pt=new Sm(D,mt,e,de),_e=new f3(D,mt),Pt.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),O=D.createFramebuffer(),H=D.createFramebuffer(),Y=D.createFramebuffer(),Gt=new Fm(D),tt=new Qg,st=new p3(D,mt,_e,tt,Pt,de,Gt),w=new Lm(R),x=new Uf(D),Se=new ym(D,x),W=new Nm(D,x,Gt,Se),he=new km(D,W,x,Se,Gt),P=new Om(D,Pt,st),ee=new bm(tt),se=new jg(R,w,mt,Pt,Se,ee),ve=new v3(R,tt),Me=new t3,j=new o3(mt),ze=new vm(R,w,_e,he,_,l),me=new d3(R,he,Pt),Ce=new y3(D,Gt,Pt,_e),J=new Mm(D,mt,Gt),le=new Um(D,mt,Gt),Gt.programs=se.programs,R.capabilities=Pt,R.extensions=mt,R.properties=tt,R.renderLists=Me,R.shadowMap=me,R.state=_e,R.info=Gt}S!==vn&&(N=new zm(S,t.width,t.height,o,s,r));let ce=new Rc(R,D);this.xr=ce,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=mt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=mt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(y){y===void 0||y===Re||(Re=y,this.setSize(ke,je,!1))},this.getSize=function(y){return y.set(ke,je)},this.setSize=function(y,U,Z=!0){if(ce.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=y,je=U,t.width=Math.floor(y*Re),t.height=Math.floor(U*Re),Z===!0&&(t.style.width=y+"px",t.style.height=U+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(ke*Re,je*Re).floor()},this.setDrawingBufferSize=function(y,U,Z){ke=y,je=U,Re=Z,t.width=Math.floor(y*Z),t.height=Math.floor(U*Z),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(S===vn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(pe)},this.getViewport=function(y){return y.copy(Xe)},this.setViewport=function(y,U,Z,V){y.isVector4?Xe.set(y.x,y.y,y.z,y.w):Xe.set(y,U,Z,V),_e.viewport(pe.copy(Xe).multiplyScalar(Be()).round())},this.getScissor=function(y){return y.copy(ft)},this.setScissor=function(y,U,Z,V){y.isVector4?ft.set(y.x,y.y,y.z,y.w):ft.set(y,U,Z,V),_e.scissor(De.copy(ft).multiplyScalar(Be()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(y){_e.setScissorTest(yt=y)},this.setOpaqueSort=function(y){Qe=y},this.setTransparentSort=function(y){Nt=y},this.getClearColor=function(y){return y.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,Z=!0){let V=0;if(y){let X=!1;if(re!==null){let be=re.texture.format;X=p.has(be)}if(X){let be=re.texture.type,Ge=g.has(be),xe=ze.getClearColor(),Ee=ze.getClearAlpha(),$e=xe.r,et=xe.g,_t=xe.b;Ge?(v[0]=$e,v[1]=et,v[2]=_t,v[3]=Ee,D.clearBufferuiv(D.COLOR,0,v)):(A[0]=$e,A[1]=et,A[2]=_t,A[3]=Ee,D.clearBufferiv(D.COLOR,0,A))}else V|=D.COLOR_BUFFER_BIT}U&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),G=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),N!==null&&N.dispose(),ze.dispose(),Me.dispose(),j.dispose(),st.dispose(),tt.dispose(),w.dispose(),he.dispose(),W.dispose(),Se.dispose(),Ce.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ca),ce.removeEventListener("sessionend",Mn),en.stop()};function ht(y){y.preventDefault(),ac("WebGLRenderer: Context Lost."),k=!0}function He(){ac("WebGLRenderer: Context Restored."),k=!1;let y=Gt.autoReset,U=me.enabled,Z=me.autoUpdate,V=me.needsUpdate,X=me.type;nt(),Gt.autoReset=y,me.enabled=U,me.autoUpdate=Z,me.needsUpdate=V,me.type=X}function Ie(y){it("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function lt(y){let U=y.target;U.removeEventListener("dispose",lt),Vt(U)}function Vt(y){xn(y),tt.remove(y)}function xn(y){let U=tt.get(y).programs;U!==void 0&&(U.forEach(function(Z){se.releaseProgram(Z)}),(y.isShaderMaterial||y.isNodeMaterial)&&se.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,Z,V,X,be){U===null&&(U=pt);let Ge=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=$i(y,U,Z,V,X);_e.setMaterial(V,Ge);let Ee=Z.index,$e=1;if(V.wireframe===!0){if(Ee=W.getWireframeAttribute(Z),Ee===void 0)return;$e=2}let et=Z.drawRange,_t=Z.attributes.position,We=et.start*$e,xt=(et.start+et.count)*$e;be!==null&&(We=Math.max(We,be.start*$e),xt=Math.min(xt,(be.start+be.count)*$e)),Ee!==null?(We=Math.max(We,0),xt=Math.min(xt,Ee.count)):_t!=null&&(We=Math.max(We,0),xt=Math.min(xt,_t.count));let Ft=xt-We;if(Ft<0||Ft===1/0)return;Se.setup(X,V,xe,Z,Ee);let Ye,wt=J;if(Ee!==null&&(Ye=x.get(Ee),wt=le,wt.setIndex(Ye)),X.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*Be()),wt.setMode(D.LINES)):wt.setMode(D.TRIANGLES);else if(X.isLine){let $t=V.linewidth;$t===void 0&&($t=1),_e.setLineWidth($t*Be()),X.isLineSegments?wt.setMode(D.LINES):X.isLineLoop?wt.setMode(D.LINE_LOOP):wt.setMode(D.LINE_STRIP)}else X.isPoints?wt.setMode(D.POINTS):X.isSprite&&wt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))wt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let $t=X._multiDrawStarts,Ve=X._multiDrawCounts,Jt=X._multiDrawCount,Et=Ee?x.get(Ee).bytesPerElement:1,Sn=tt.get(V).currentProgram.getUniforms();for(let Yt=0;Yt<Jt;Yt++)Sn.setValue(D,"_gl_DrawID",Yt),wt.render($t[Yt]/Et,Ve[Yt])}else if(X.isInstancedMesh)wt.renderInstances(We,Ft,X.count);else if(Z.isInstancedBufferGeometry){let $t=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ve=Math.min(Z.instanceCount,$t);wt.renderInstances(We,Ft,Ve)}else wt.render(We,Ft)};function mr(y,U,Z,V){G!==null&&y.isNodeMaterial&&G.setObject(V,y),ge===!0&&ee.setState(y,Z,!1),y.transparent===!0&&y.side===Pn&&y.forceSinglePass===!1?(y.side=sn,y.needsUpdate=!0,pi(y,U,V),y.side=Vi,y.needsUpdate=!0,pi(y,U,V),y.side=Pn):pi(y,U,V)}this.compile=function(y,U,Z=null){Z===null&&(Z=y),G!==null&&G.renderStart(y,U,Z),T=j.get(Z),T.init(U),b.push(T),Z.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),y!==Z&&y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),G!==null&&G.updateLights(T.state.lightsArray),Fe=this.localClippingEnabled,ge=ee.init(this.clippingPlanes,Fe),ge===!0&&ee.setGlobalState(this.clippingPlanes,U),G!==null&&me.render(T.state.shadowsArray,Z,U);let V=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let be=X.material;if(be)if(Array.isArray(be))for(let Ge=0;Ge<be.length;Ge++){let xe=be[Ge];mr(xe,Z,U,X),V.add(xe)}else mr(be,Z,U,X),V.add(be)}),T=b.pop(),G!==null&&G.renderEnd(),V},this.compileAsync=function(y,U,Z=null){let V=this.compile(y,U,Z);return new Promise(X=>{function be(){if(V.forEach(function(Ge){let Ee=tt.get(Ge).currentProgram;(Ee===void 0||Ee.isReady())&&V.delete(Ge)}),V.size===0){X(y);return}setTimeout(be,10)}mt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let gr=null;function _r(y){gr&&gr(y)}function Ca(){en.stop()}function Mn(){en.start()}let en=new Fu;en.setAnimationLoop(_r),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(y){gr=y,ce.setAnimationLoop(y),y===null?en.stop():en.start()},ce.addEventListener("sessionstart",Ca),ce.addEventListener("sessionend",Mn),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;G!==null&&G.renderStart(y,U);let Z=ce.enabled===!0&&ce.isPresenting===!0,V=N!==null&&(re===null||Z)&&N.begin(R,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,U,re),T=j.get(y,b.length),T.init(U),T.state.textureUnits=st.getTextureUnits(),b.push(T),Te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ye.setFromArrayCamera(U):oe.setFromProjectionMatrix(Te,Un,U.reversedDepth),Fe=this.localClippingEnabled,ge=ee.init(this.clippingPlanes,Fe),E=Me.get(y,m.length),E.init(),m.push(E),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ge=R.xr.getDepthSensingMesh();Ge!==null&&an(Ge,U,-1/0,R.sortObjects)}an(y,U,0,R.sortObjects),E.finish(),G!==null&&G.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Qe,Nt),bt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,bt&&ze.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ee.beginShadows();let X=T.state.shadowsArray;if(me.render(X,y,U),ge===!0&&ee.endShadows(),(V&&N.hasRenderPass())===!1){let Ge=E.opaque,xe=E.transmissive;if(T.setupLights(),U.isArrayCamera){let Ee=U.cameras;if(xe.length>0)for(let $e=0,et=Ee.length;$e<et;$e++){let _t=Ee[$e];xs(Ge,xe,y,_t)}bt&&ze.render(y);for(let $e=0,et=Ee.length;$e<et;$e++){let _t=Ee[$e];xr(E,y,_t,_t.viewport)}}else xe.length>0&&xs(Ge,xe,y,U),bt&&ze.render(y),xr(E,y,U)}re!==null&&q===0&&(st.updateMultisampleRenderTarget(re),st.updateRenderTargetMipmap(re)),V&&N.end(R),y.isScene===!0&&y.onAfterRender(R,y,U),Se.resetDefaultState(),K=-1,ie=null,b.pop(),b.length>0?(T=b[b.length-1],st.setTextureUnits(T.state.textureUnits),ge===!0&&ee.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,G!==null&&G.renderEnd()};function an(y,U,Z,V){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Ge=U.isArrayCamera?ye:oe;if(!y.frustumCulled||y.intersectsFrustum(Ge)){V&&Oe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Te);let xe=he.update(y),Ee=y.material;Ee.visible&&E.push(y,xe,Ee,Z,Oe.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Ge=U.isArrayCamera?ye:oe;if(!y.frustumCulled||y.intersectsFrustum(Ge)){let xe=he.update(y),Ee=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Oe.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Oe.copy(xe.boundingSphere.center)),Oe.applyMatrix4(y.matrixWorld).applyMatrix4(Te)),Array.isArray(Ee)){let $e=xe.groups;for(let et=0,_t=$e.length;et<_t;et++){let We=$e[et],xt=Ee[We.materialIndex];xt&&xt.visible&&E.push(y,xe,xt,Z,Oe.z,We,U)}}else Ee.visible&&E.push(y,xe,Ee,Z,Oe.z,null,U)}}}let be=y.children;for(let Ge=0,xe=be.length;Ge<xe;Ge++)an(be[Ge],U,Z,V)}function xr(y,U,Z,V){let{opaque:X,transmissive:be,transparent:Ge}=y;T.setupLightsView(Z),ge===!0&&ee.setGlobalState(R.clippingPlanes,Z),V&&_e.viewport(pe.copy(V)),X.length>0&&Ct(X,U,Z),be.length>0&&Ct(be,U,Z),Ge.length>0&&Ct(Ge,U,Z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function xs(y,U,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let We=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new En(1,1,{generateMipmaps:!0,type:We?$n:vn,minFilter:cs,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let be=T.state.transmissionRenderTarget[V.id],Ge=V.viewport||pe;be.setSize(Ge.z*R.transmissionResolutionScale,Ge.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),Ee=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(ne),we=R.getClearAlpha(),we<1&&R.setClearColor(16777215,.5),R.clear(),bt&&ze.render(Z);let et=R.toneMapping;R.toneMapping=ci;let _t=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),ge===!0&&ee.setGlobalState(R.clippingPlanes,V),Ct(y,Z,V),st.updateMultisampleRenderTarget(be),st.updateRenderTargetMipmap(be),mt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let xt=0,Ft=U.length;xt<Ft;xt++){let Ye=U[xt],{object:wt,geometry:$t,material:Ve,group:Jt}=Ye;if(Ve.side===Pn&&wt.layers.test(V.layers)){let Et=Ve.side;Ve.side=sn,Ve.needsUpdate=!0,K0(wt,Z,V,$t,Ve,Jt),Ve.side=Et,Ve.needsUpdate=!0,We=!0}}We===!0&&(st.updateMultisampleRenderTarget(be),st.updateRenderTargetMipmap(be))}R.setRenderTarget(xe,Ee,$e),R.setClearColor(ne,we),_t!==void 0&&(V.viewport=_t),R.toneMapping=et}function Ct(y,U,Z){let V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,be=y.length;X<be;X++){let Ge=y[X],{object:xe,geometry:Ee,group:$e}=Ge,et=Ge.material;et.allowOverride===!0&&V!==null&&(et=V),xe.layers.test(Z.layers)&&K0(xe,U,Z,Ee,et,$e)}}function K0(y,U,Z,V,X,be){G!==null&&X.isNodeMaterial&&G.setObject(y,X),y.onBeforeRender(R,U,Z,V,X,be),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(R,U,Z,V,y,be),X.transparent===!0&&X.side===Pn&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,R.renderBufferDirect(Z,U,V,X,y,be),X.side=Vi,X.needsUpdate=!0,R.renderBufferDirect(Z,U,V,X,y,be),X.side=Pn):R.renderBufferDirect(Z,U,V,X,y,be),y.onAfterRender(R,U,Z,V,X,be)}function kn(y){let U=0;for(let Z of y)Z.texture!==null&&U++;return U}function pi(y,U,Z){U.isScene!==!0&&(U=pt);let V=tt.get(y),X=T.state.lights,be=T.state.shadowsArray,Ge=X.state.version,xe=se.getParameters(y,X.state,be,U,Z,T.state.lightProbeGridArray),Ee=se.getProgramCacheKey(xe),$e=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let et=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=w.get(y.envMap||V.environment,et),V.envMapRotation=V.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,$e===void 0&&(y.addEventListener("dispose",lt),$e=new Map,V.programs=$e,V.programVariants=new Map);let _t=$e.get(Ee);if(_t!==void 0){if(V.currentProgram===_t&&V.lightsStateVersion===Ge)return Bn(y,xe),_t}else xe.uniforms=se.getUniforms(y),G!==null&&y.isNodeMaterial&&G.build(y,Z,xe),y.onBeforeCompile(xe,R),_t=se.acquireProgram(xe,Ee),$e.set(Ee,_t),V.uniforms=xe.uniforms;let We=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(We.clippingPlanes=ee.uniform),Bn(y,xe),V.needsLights=Ji(y),V.lightsStateVersion=Ge,V.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.sunLights.value=X.state.sun,We.sunLightShadows.value=X.state.sunShadow,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.sunShadowMatrix.value=X.state.sunShadowMatrix,We.sunShadowCascade.value=X.state.sunShadowCascade,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=kn(T.state.lightProbeGridArray),V.currentProgram=_t,V.uniformsList=null,_t}function vr(y,U,Z,V,X){let be=tt.get(y),Ge=be.currentProgram.id+","+V+","+X,xe=be.programVariants.get(Ge);return xe===void 0?(xe=pi(y,U,Z),be.programVariants.set(Ge,xe)):(be.currentProgram=xe,be.uniformsList=null,be.outputColorSpace=V,be.toneMapping=X),xe}function Dn(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=nr.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Bn(y,U){let Z=tt.get(y);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function $i(y,U,Z,V,X){U.isScene!==!0&&(U=pt),st.resetTextureUnits();let be=U.fog,Ge=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,xe=re===null?R.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:At.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,$e=w.get(V.envMap||Ge,Ee),et=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,_t=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),We=!!Z.morphAttributes.position,xt=!!Z.morphAttributes.normal,Ft=!!Z.morphAttributes.color,Ye=ci;V.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ye=R.toneMapping);let wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,$t=wt!==void 0?wt.length:0,Ve=tt.get(V),Jt=T.state.lights;if(ge===!0&&(Fe===!0||y!==ie)){let Lt=y===ie&&V.id===K;ee.setState(V,y,Lt)}let Et=!1,Sn=!1;V.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Jt.state.version||X.isBatchedMesh&&Ve.batching===!1||!X.isBatchedMesh&&Ve.batching===!0||X.isBatchedMesh&&Ve.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ve.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ve.instancing===!1||!X.isInstancedMesh&&Ve.instancing===!0||X.isSkinnedMesh&&Ve.skinning===!1||!X.isSkinnedMesh&&Ve.skinning===!0||X.isInstancedMesh&&Ve.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ve.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ve.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ve.instancingMorph===!1&&X.morphTexture!==null||Ve.envMap!==$e||V.fog===!0&&Ve.fog!==be||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ee.numPlanes||Ve.numIntersection!==ee.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==_t||Ve.morphTargets!==We||Ve.morphNormals!==xt||Ve.morphColors!==Ft||Ve.morphTargetsCount!==$t||Ve.numLightProbeGrids!==kn(T.state.lightProbeGridArray)?Et=!0:(Ve.outputColorSpace!==xe||Ve.toneMapping!==Ye)&&(Sn=!0):(Et=!0,Ve.__version=V.version);let Yt=Ve.currentProgram;(Et===!0||Sn===!0)&&(Yt=Sn===!0?vr(V,U,X,xe,Ye):pi(V,U,X),G&&V.isNodeMaterial&&G.onUpdateProgram(V,Yt,Ve));let Ci=!1,zn=!1,Gn=!1,Tt=Yt.getUniforms(),Kt=Ve.uniforms;if(_e.useProgram(Yt.program)&&(Ci=!0,zn=!0,Gn=!0),V.id!==K&&(K=V.id,zn=!0),Ci||ie!==y){_e.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Tt.setValue(D,"projectionMatrix",y.projectionMatrix),Tt.setValue(D,"viewMatrix",y.matrixWorldInverse);let Ht=Tt.map.cameraPosition;Ht!==void 0&&Ht.setValue(D,Ue.setFromMatrixPosition(y.matrixWorld)),Pt.logarithmicDepthBuffer&&Tt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Tt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),ie!==y&&(ie=y,zn=!0,Gn=!0)}if(Ve.needsLights&&(Jt.state.sunShadowMap.length>0&&Tt.setValue(D,"sunShadowMap",Jt.state.sunShadowMap,st),Jt.state.directionalShadowMap.length>0&&Tt.setValue(D,"directionalShadowMap",Jt.state.directionalShadowMap,st),Jt.state.spotShadowMap.length>0&&Tt.setValue(D,"spotShadowMap",Jt.state.spotShadowMap,st),Jt.state.pointShadowMap.length>0&&Tt.setValue(D,"pointShadowMap",Jt.state.pointShadowMap,st)),X.isSkinnedMesh){Tt.setOptional(D,X,"bindMatrix"),Tt.setOptional(D,X,"bindMatrixInverse");let Lt=X.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Tt.setValue(D,"boneTexture",Lt.boneTexture,st))}X.isBatchedMesh&&(Tt.setOptional(D,X,"batchingTexture"),Tt.setValue(D,"batchingTexture",X._matricesTexture,st),Tt.setOptional(D,X,"batchingIdTexture"),Tt.setValue(D,"batchingIdTexture",X._indirectTexture,st),Tt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Tt.setValue(D,"batchingColorTexture",X._colorsTexture,st));let bn=Z.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&P.update(X,Z,Yt),(zn||Ve.receiveShadow!==X.receiveShadow)&&(Ve.receiveShadow=X.receiveShadow,Tt.setValue(D,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Kt.envMapIntensity.value=U.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=S3()),zn){if(Tt.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ve.needsLights&&vs(Kt,Gn),be&&V.fog===!0&&ve.refreshFogUniforms(Kt,be),ve.refreshMaterialUniforms(Kt,V,Re,je,T.state.transmissionRenderTarget[y.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Lt=M,Ht=0;for(let C of T.state.lightProbeGridArray)C.texture!==null&&(Lt.textures[Ht]=C.texture,Lt.min[Ht]=C.boundingBox.min,Lt.max[Ht]=C.boundingBox.max,Lt.resolution[Ht]=C.resolution,Lt.intensity[Ht]=C.intensity,Ht++);for(let C in Lt)Lt[C].length=Ht;Kt.probesSH.value=Lt.textures,Kt.probesMin.value=Lt.min,Kt.probesMax.value=Lt.max,Kt.probesResolution.value=Lt.resolution,Kt.probesIntensity.value=Lt.intensity}nr.upload(D,Dn(Ve),Kt,st)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(nr.upload(D,Dn(Ve),Kt,st),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Tt.setValue(D,"center",X.center),Tt.setValue(D,"modelViewMatrix",X.modelViewMatrix),Tt.setValue(D,"normalMatrix",X.normalMatrix),Tt.setValue(D,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Lt=V.uniformsGroups;for(let Ht=0,C=Lt.length;Ht<C;Ht++){let z=Lt[Ht];Ce.update(z,Yt),Ce.bind(z,Yt)}}return Yt}function vs(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Ji(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,U,Z){let V=tt.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),tt.get(y.texture).__webglTexture=U,tt.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let Z=tt.get(y);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,Z=0){re=y,te=U,q=Z;let V=null,X=!1,be=!1;if(y){let xe=tt.get(y);if(xe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(D.FRAMEBUFFER,xe.__webglFramebuffer),pe.copy(y.viewport),De.copy(y.scissor),ot=y.scissorTest,_e.viewport(pe),_e.scissor(De),_e.setScissorTest(ot),K=-1;return}else if(xe.__webglFramebuffer===void 0)st.setupRenderTarget(y);else if(xe.__hasExternalTextures)st.rebindTextures(y,tt.get(y.texture).__webglTexture,tt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let et=y.depthTexture;if(xe.__boundDepthTexture!==et){if(et!==null&&tt.has(et)&&(y.width!==et.image.width||y.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(y)}}let Ee=y.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(be=!0);let $e=tt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray($e[U])?V=$e[U][Z]:V=$e[U],X=!0):y.samples>0&&st.useMultisampledRTT(y)===!1?V=tt.get(y).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[Z]:V=$e,pe.copy(y.viewport),De.copy(y.scissor),ot=y.scissorTest}else pe.copy(Xe).multiplyScalar(Re).round(),De.copy(ft).multiplyScalar(Re).round(),ot=yt;if(Z!==0&&(V=O),_e.bindFramebuffer(D.FRAMEBUFFER,V)&&_e.drawBuffers(y,V),_e.viewport(pe),_e.scissor(De),_e.setScissorTest(ot),X){let xe=tt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,Z)}else if(be){let xe=U;for(let Ee=0;Ee<y.textures.length;Ee++){let $e=tt.get(y.textures[Ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ee,$e.__webglTexture,Z,xe)}}else if(y!==null&&Z!==0){let xe=tt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xe.__webglTexture,Z)}K=-1};function mi(y){let U=tt.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=Pt.textureFormatReadable(y.format),U.__typeReadable=Pt.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,Z,V,X,be,Ge,xe=0){if(!(y&&y.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ee=Ee[Ge]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let $e=_e.getBoundFramebuffer(D.READ_FRAMEBUFFER);_e.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);try{let et=y.textures[xe],_t=et.format,We=et.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+xe);let xt=mi(et);if(xt.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-V&&Z>=0&&Z<=y.height-X&&D.readPixels(U,Z,V,X,de.convert(_t),de.convert(We),be)}finally{_e.bindFramebuffer(D.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(y,U,Z,V,X,be,Ge,xe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ee=Ee[Ge]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(U>=0&&U<=y.width-V&&Z>=0&&Z<=y.height-X){let $e=_e.getBoundFramebuffer(D.READ_FRAMEBUFFER);_e.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);let et=y.textures[xe],_t=et.format,We=et.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+xe);let xt=mi(et);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,be.byteLength,D.STREAM_READ),D.readPixels(U,Z,V,X,de.convert(_t),de.convert(We),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(D.READ_FRAMEBUFFER,$e);let Ye=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ru(D,Ye,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,be),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ft),D.deleteSync(Ye),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,Z=0){let V=Math.pow(2,-Z),X=Math.floor(y.image.width*V),be=Math.floor(y.image.height*V),Ge=U!==null?U.x:0,xe=U!==null?U.y:0;st.setTexture2D(y,0),_e.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Ge,xe,X,be),_e.unbindTexture()},this.copyTextureToTexture=function(y,U,Z=null,V=null,X=0,be=0){let Ge,xe,Ee,$e,et,_t,We,xt,Ft,Ye=y.isCompressedTexture?y.mipmaps[be]:y.image;if(Z!==null)Ge=Z.max.x-Z.min.x,xe=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,$e=Z.min.x,et=Z.min.y,_t=Z.isBox3?Z.min.z:0;else{let Tt=Math.pow(2,-X);Ge=Math.floor(y.width*Tt),xe=Math.floor(y.height*Tt),y.isDataArrayTexture?Ee=Ye.depth:y.isData3DTexture?Ee=Math.floor(Ye.depth*Tt):Ee=1,$e=0,et=0,_t=0}V!==null?(We=V.x,xt=V.y,Ft=V.z):(We=0,xt=0,Ft=0);let wt=de.convert(U.format),$t=de.convert(U.type),Ve;U.isData3DTexture?(st.setTexture3D(U,0),Ve=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(st.setTexture2DArray(U,0),Ve=D.TEXTURE_2D_ARRAY):(st.setTexture2D(U,0),Ve=D.TEXTURE_2D),_e.activeTexture(D.TEXTURE0),_e.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),_e.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_e.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let Jt=_e.getParameter(D.UNPACK_ROW_LENGTH),Et=_e.getParameter(D.UNPACK_IMAGE_HEIGHT),Sn=_e.getParameter(D.UNPACK_SKIP_PIXELS),Yt=_e.getParameter(D.UNPACK_SKIP_ROWS),Ci=_e.getParameter(D.UNPACK_SKIP_IMAGES);_e.pixelStorei(D.UNPACK_ROW_LENGTH,Ye.width),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ye.height),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,$e),_e.pixelStorei(D.UNPACK_SKIP_ROWS,et),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,_t);let zn=y.isDataArrayTexture||y.isData3DTexture,Gn=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let Tt=tt.get(y),Kt=tt.get(U),bn=tt.get(Tt.__renderTarget),Lt=tt.get(Kt.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,bn.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ht=0;Ht<Ee;Ht++)zn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tt.get(y).__webglTexture,X,_t+Ht),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tt.get(U).__webglTexture,be,Ft+Ht)),D.blitFramebuffer($e,et,$e+Ge,et+xe,We,xt,We+Ge,xt+xe,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||tt.has(y)){let Tt=tt.get(y),Kt=tt.get(U);_e.bindFramebuffer(D.READ_FRAMEBUFFER,H),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Y);for(let bn=0;bn<Ee;bn++)zn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.__webglTexture,X,_t+bn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,X),Gn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Kt.__webglTexture,be,Ft+bn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Kt.__webglTexture,be),X!==0?D.blitFramebuffer($e,et,$e+Ge,et+xe,We,xt,We+Ge,xt+xe,D.COLOR_BUFFER_BIT,D.NEAREST):Gn?D.copyTexSubImage3D(Ve,be,We,xt,Ft+bn,$e,et,Ge,xe):D.copyTexSubImage2D(Ve,be,We,xt,$e,et,Ge,xe);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Gn?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Ve,be,We,xt,Ft,Ge,xe,Ee,wt,$t,Ye.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ve,be,We,xt,Ft,Ye.width,Ye.height,Ee,wt,Ye.data):D.texSubImage3D(Ve,be,We,xt,Ft,Ge,xe,Ee,wt,$t,Ye):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,be,We,xt,Ge,xe,wt,$t,Ye.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,be,We,xt,Ye.width,Ye.height,wt,Ye.data):D.texSubImage2D(D.TEXTURE_2D,be,We,xt,Ge,xe,wt,$t,Ye);_e.pixelStorei(D.UNPACK_ROW_LENGTH,Jt),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,Sn),_e.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,Ci),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&D.generateMipmap(Ve),_e.unbindTexture()},this.initRenderTarget=function(y){tt.get(y).__webglFramebuffer===void 0&&st.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?st.setTextureCube(y,0):y.isData3DTexture?st.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?st.setTexture2DArray(y,0):st.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){te=0,q=0,re=null,_e.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Xi={A:{en:.969,k:[[[[.64,-.055],[.596,-.033],[.564,.116],[.38,.114],[.351,-.032],[.306,-.055],[.003,-.055],[-.022,-.049],[-.051,-.009],[.253,1.016],[.273,1.044],[.306,1.055],[.68,1.055],[.713,1.044],[.733,1.015],[1.008,-.011],[.978,-.049],[.954,-.055]]]],b:[[[[.64,0],[.611,.17],[.459,.173],[.332,.167],[.306,0],[.003,0],[.306,1],[.68,1],[.954,0]],[[.496,.723],[.478,.723],[.391,.396],[.564,.396]]]],p:[{h:[[[.042,.13],[.236,.77],[.275,.696],[.32,.573],[.36,.437],[.286,.364],[.138,.216]]],d:[[1,0,0,0,0,0,0]],m:[.215,.449],a:.075},{h:[[[.003,0],[.003,0],[.042,.13],[.042,.13],[.042,.13],[.138,.216],[.138,.216],[.286,.364],[.36,.437],[.36,.437],[.36,.437],[.372,.396],[.372,.396],[.421,.27],[.421,.27],[.421,.27],[.459,.215],[.489,.172],[.489,.172],[.489,.172],[.459,.173],[.459,.173],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.306,0],[.306,0],[.306,0],[.003,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.242,.171],a:.099},{h:[[[.64,0],[.611,.17],[.489,.172],[.459,.215],[.477,.221],[.688,.323],[.837,.427],[.954,0]]],d:[[1,1,0,0,0,0,1,1]],m:[.748,.176],a:.113},{h:[[[.715,.874],[.837,.427],[.688,.323],[.477,.221],[.459,.215],[.421,.27],[.372,.396],[.36,.437],[.414,.49],[.418,.498],[.391,.396],[.564,.396],[.51,.657],[.511,.659],[.66,.798]]],d:[[1,0,0,0,0,0,0,0,1,1,1,1,1,0,0]],m:[.629,.505],a:.142},{h:[[[.236,.77],[.306,1],[.68,1],[.715,.874],[.66,.798],[.511,.659],[.51,.657],[.496,.723],[.478,.723],[.418,.498],[.414,.49],[.36,.437],[.32,.573],[.275,.696]]],d:[[1,1,1,0,0,1,1,1,1,1,0,0,0,0]],m:[.451,.804],a:.15}]},B:{en:.972,k:[[[[.861,.526],[.913,.487],[.957,.429],[.981,.36],[.988,.284],[.966,.162],[.936,.105],[.838,.016],[.7,-.038],[.523,-.063],[.091,-.055],[.044,-.025],[.053,.295],[.038,.999],[.065,1.047],[.612,1.053],[.73,1.031],[.833,.984],[.916,.898],[.939,.85],[.956,.749],[.928,.614]],[[.563,.312],[.519,.34],[.438,.339],[.439,.252],[.543,.261],[.561,.282]],[[.446,.737],[.443,.645],[.492,.643],[.516,.656],[.53,.7],[.522,.726]]]],b:[[[[.913,.178],[.888,.132],[.852,.093],[.806,.061],[.75,.035],[.684,.015],[.608,.001],[.521,-.008],[.425,-.011],[.093,0],[.108,.294],[.093,1],[.604,.999],[.664,.991],[.717,.978],[.764,.96],[.805,.936],[.84,.907],[.867,.874],[.886,.836],[.897,.793],[.901,.745],[.895,.686],[.876,.633],[.845,.585],[.802,.546],[.748,.515],[.785,.502],[.846,.472],[.87,.453],[.905,.409],[.926,.354],[.934,.289],[.928,.23]],[[.616,.328],[.606,.349],[.59,.367],[.532,.396],[.382,.393],[.385,.199],[.508,.194],[.568,.211],[.597,.233],[.614,.263],[.62,.301]],[[.393,.796],[.386,.592],[.502,.587],[.533,.6],[.557,.617],[.579,.652],[.586,.7],[.58,.738],[.562,.765],[.548,.775],[.507,.788]]]],p:[{h:[[[.093,0],[.093,0],[.098,.102],[.102,.17],[.102,.17],[.102,.17],[.168,.174],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.377,.312],[.377,.312],[.377,.312],[.383,.313],[.383,.313],[.383,.313],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.508,.194],[.508,.194],[.508,.194],[.508,.194],[.557,.208],[.557,.208],[.557,.208],[.61,.114],[.61,.114],[.61,.114],[.624,.004],[.624,.004],[.624,.004],[.608,.001],[.608,.001],[.521,-.008],[.521,-.008],[.425,-.011],[.425,-.011],[.093,-0]]],d:[[1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1]],m:[.356,.103],a:.109},{h:[[[.913,.178],[.888,.132],[.852,.093],[.806,.061],[.75,.035],[.684,.015],[.624,.004],[.61,.114],[.557,.208],[.568,.211],[.597,.233],[.614,.263],[.62,.301],[.616,.328],[.606,.349],[.59,.367],[.577,.373],[.632,.399],[.808,.432],[.876,.445],[.905,.409],[.926,.354],[.934,.289],[.928,.23]]],d:[[1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1]],m:[.754,.236],a:.116},{h:[[[.577,.373],[.532,.396],[.4,.393],[.396,.397],[.366,.477],[.509,.55],[.625,.655],[.727,.803],[.847,.899],[.867,.874],[.886,.836],[.897,.793],[.901,.745],[.895,.686],[.876,.633],[.845,.585],[.802,.546],[.748,.515],[.785,.502],[.846,.472],[.87,.453],[.876,.445],[.808,.432],[.632,.399]]],d:[[1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.685,.587],a:.131},{h:[[[.093,1],[.093,1],[.139,1],[.139,1],[.139,1],[.188,.894],[.188,.894],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.374,.624],[.374,.624],[.374,.624],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.366,.477],[.396,.397],[.396,.397],[.396,.397],[.396,.397],[.396,.397],[.4,.393],[.4,.393],[.4,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.392],[.382,.392],[.383,.313],[.383,.313],[.383,.313],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.208,.176],[.208,.176],[.208,.176],[.168,.174],[.102,.17],[.102,.17],[.102,.17],[.108,.294],[.108,.294],[.093,1]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1]],m:[.214,.525],a:.159},{h:[[[.139,1],[.604,.999],[.664,.991],[.717,.978],[.764,.96],[.805,.936],[.84,.907],[.847,.899],[.727,.803],[.625,.655],[.509,.55],[.366,.477],[.36,.493],[.374,.624],[.269,.695],[.188,.894]],[[.393,.796],[.386,.592],[.502,.587],[.533,.6],[.557,.617],[.579,.652],[.586,.7],[.58,.738],[.562,.765],[.548,.775],[.507,.788]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1]],m:[.474,.837],a:.169}]},C:{en:.794,k:[[[[.598,1.07],[.833,1.015],[.848,.964],[.787,.698],[.726,.662],[.563,.708],[.483,.704],[.43,.661],[.411,.571],[.425,.39],[.447,.34],[.477,.312],[.568,.295],[.749,.327],[.816,.281],[.797,.007],[.783,-.025],[.753,-.042],[.623,-.067],[.429,-.067],[.33,-.048],[.181,.018],[.117,.071],[.058,.144],[.019,.218],[-.023,.387],[-.029,.495],[-.006,.684],[.065,.846],[.185,.971],[.26,1.015],[.354,1.049],[.446,1.066]]]],b:[[[[.794,.975],[.742,.73],[.722,.717],[.65,.746],[.569,.763],[.496,.763],[.465,.756],[.414,.73],[.396,.71],[.381,.685],[.369,.655],[.356,.575],[.356,.47],[.371,.376],[.385,.339],[.402,.308],[.423,.284],[.449,.264],[.479,.251],[.513,.242],[.569,.24],[.627,.245],[.689,.256],[.742,.272],[.767,.257],[.742,.012],[.62,-.012],[.527,-.017],[.432,-.012],[.348,.004],[.273,.03],[.208,.066],[.152,.113],[.107,.17],[.072,.236],[.046,.311],[.031,.397],[.026,.491],[.032,.587],[.048,.674],[.075,.751],[.113,.82],[.162,.879],[.22,.929],[.288,.967],[.364,.995],[.45,1.011],[.544,1.017],[.597,1.015],[.698,1.002]]]],p:[{h:[[[.529,-.017],[.527,-.017],[.432,-.012],[.348,.004],[.273,.03],[.208,.066],[.152,.113],[.141,.127],[.24,.204],[.355,.267],[.388,.27],[.385,.187],[.462,.097],[.526,-.014]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.334,.11],a:.056},{h:[[[.435,.275],[.449,.264],[.479,.251],[.513,.242],[.569,.24],[.627,.245],[.689,.256],[.742,.272],[.767,.257],[.742,.012],[.62,-.012],[.529,-.017],[.526,-.014],[.462,.097],[.385,.187],[.388,.27]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.592,.137],a:.081},{h:[[[.078,.757],[.113,.82],[.162,.879],[.22,.929],[.288,.967],[.364,.995],[.45,1.011],[.544,1.017],[.597,1.015],[.698,1.002],[.706,1],[.556,.933],[.375,.795],[.306,.709],[.234,.613],[.216,.59],[.15,.672]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0]],m:[.323,.848],a:.101},{h:[[[.794,.975],[.742,.73],[.722,.717],[.65,.746],[.569,.763],[.496,.763],[.465,.756],[.414,.73],[.396,.71],[.381,.685],[.369,.655],[.356,.575],[.356,.47],[.371,.376],[.385,.339],[.402,.308],[.423,.284],[.435,.275],[.388,.27],[.39,.322],[.298,.486],[.216,.59],[.234,.613],[.306,.709],[.375,.795],[.556,.933],[.706,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1]],m:[.522,.765],a:.102},{h:[[[.078,.757],[.078,.757],[.15,.672],[.15,.672],[.216,.59],[.298,.486],[.298,.486],[.298,.486],[.39,.322],[.39,.322],[.39,.322],[.388,.27],[.388,.27],[.388,.27],[.355,.267],[.355,.267],[.355,.267],[.355,.267],[.355,.267],[.24,.204],[.24,.204],[.24,.204],[.141,.127],[.141,.127],[.141,.127],[.107,.17],[.107,.17],[.107,.17],[.072,.236],[.072,.236],[.072,.236],[.046,.311],[.046,.311],[.031,.397],[.031,.397],[.029,.432],[.026,.491],[.026,.492],[.032,.587],[.032,.587],[.048,.674],[.048,.674],[.048,.674],[.075,.751],[.075,.751],[.075,.751],[.078,.757]]],d:[[1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.174,.413],a:.13}]},Ç:{en:.794,k:[[[[.349,-.117],[.359,-.054],[.255,-.022],[.172,.024],[.064,.135],[.019,.218],[-.023,.387],[-.029,.495],[-.006,.684],[.023,.769],[.07,.855],[.126,.921],[.193,.977],[.346,1.047],[.548,1.072],[.659,1.064],[.811,1.028],[.847,.991],[.848,.964],[.787,.698],[.726,.662],[.547,.709],[.461,.695],[.43,.661],[.41,.57],[.416,.43],[.436,.36],[.477,.312],[.568,.295],[.749,.327],[.816,.281],[.797,.007],[.783,-.024],[.755,-.041],[.648,-.063],[.688,-.101],[.711,-.146],[.716,-.216],[.698,-.272],[.648,-.331],[.554,-.371],[.452,-.374],[.329,-.335],[.303,-.311],[.296,-.276],[.313,-.16]]]],b:[[[[.742,.73],[.722,.717],[.669,.74],[.608,.757],[.55,.765],[.496,.763],[.437,.745],[.414,.73],[.396,.71],[.381,.685],[.369,.655],[.356,.575],[.354,.527],[.362,.42],[.385,.339],[.402,.308],[.423,.284],[.449,.264],[.479,.251],[.513,.242],[.569,.24],[.627,.245],[.689,.256],[.742,.272],[.767,.257],[.742,.012],[.663,-.006],[.551,-.016],[.543,-.065],[.621,-.111],[.641,-.129],[.657,-.158],[.662,-.18],[.661,-.214],[.647,-.253],[.617,-.285],[.598,-.298],[.551,-.316],[.463,-.32],[.406,-.308],[.351,-.284],[.368,-.168],[.38,-.164],[.419,-.191],[.466,-.207],[.489,-.204],[.497,-.193],[.497,-.18],[.486,-.166],[.402,-.121],[.424,-.01],[.348,.004],[.273,.03],[.208,.066],[.152,.113],[.107,.17],[.072,.236],[.046,.311],[.031,.397],[.026,.491],[.032,.587],[.048,.674],[.075,.751],[.113,.82],[.162,.879],[.22,.929],[.288,.967],[.364,.995],[.45,1.011],[.544,1.017],[.648,1.01],[.747,.99],[.794,.975]]]],p:[{h:[[[.463,.258],[.479,.251],[.513,.242],[.569,.24],[.627,.245],[.689,.256],[.742,.272],[.767,.257],[.742,.012],[.663,-.006],[.551,-.016],[.543,-.065],[.621,-.111],[.641,-.129],[.657,-.158],[.662,-.18],[.661,-.214],[.647,-.253],[.617,-.285],[.605,-.294],[.6,-.269],[.544,-.101],[.507,.041],[.477,.237]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.621,.072],a:.082},{h:[[[.032,.395],[.031,.397],[.026,.491],[.032,.587],[.048,.674],[.075,.751],[.113,.82],[.162,.879],[.193,.906],[.287,.755],[.328,.64],[.221,.531],[.093,.451]]],d:[[1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.161,.655],a:.085},{h:[[[.032,.395],[.032,.395],[.093,.451],[.093,.451],[.093,.451],[.221,.531],[.221,.531],[.221,.531],[.328,.64],[.378,.691],[.378,.691],[.378,.691],[.385,.693],[.385,.693],[.385,.693],[.381,.685],[.381,.685],[.381,.685],[.369,.655],[.369,.655],[.369,.655],[.356,.575],[.356,.575],[.355,.565],[.354,.527],[.354,.527],[.362,.42],[.362,.42],[.362,.42],[.385,.339],[.385,.339],[.385,.339],[.385,.338],[.385,.338],[.385,.338],[.375,.321],[.375,.321],[.375,.321],[.227,.214],[.227,.214],[.136,.134],[.136,.134],[.136,.134],[.107,.17],[.107,.17],[.107,.17],[.072,.236],[.072,.236],[.072,.236],[.046,.311],[.046,.311],[.032,.395]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.217,.381],a:.1},{h:[[[.385,.338],[.402,.308],[.423,.284],[.449,.264],[.463,.258],[.477,.237],[.507,.041],[.544,-.101],[.6,-.269],[.605,-.294],[.598,-.298],[.551,-.316],[.463,-.32],[.406,-.308],[.351,-.284],[.368,-.168],[.38,-.164],[.419,-.191],[.466,-.207],[.489,-.204],[.497,-.193],[.497,-.18],[.486,-.166],[.402,-.121],[.424,-.01],[.348,.004],[.273,.03],[.208,.066],[.152,.113],[.136,.134],[.227,.214],[.375,.321]]],d:[[1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.401,.014],a:.128},{h:[[[.193,.906],[.193,.906],[.22,.929],[.22,.929],[.22,.929],[.288,.967],[.288,.967],[.288,.967],[.364,.995],[.364,.995],[.364,.995],[.45,1.011],[.45,1.011],[.544,1.017],[.544,1.017],[.648,1.01],[.648,1.01],[.747,.99],[.747,.99],[.794,.975],[.794,.975],[.794,.975],[.78,.907],[.742,.73],[.742,.73],[.742,.73],[.722,.717],[.722,.717],[.722,.717],[.669,.74],[.669,.74],[.608,.757],[.608,.757],[.593,.759],[.55,.765],[.55,.765],[.55,.765],[.496,.763],[.496,.763],[.496,.763],[.496,.763],[.437,.745],[.437,.745],[.437,.745],[.437,.745],[.414,.73],[.414,.73],[.414,.73],[.396,.71],[.396,.71],[.396,.71],[.385,.693],[.385,.693],[.385,.693],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.328,.64],[.328,.64],[.328,.64],[.287,.755],[.287,.755],[.287,.755],[.193,.906]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.503,.868],a:.141}]},D:{en:1.028,k:[[[[1.051,.436],[1.032,.329],[.962,.166],[.9,.088],[.763,-.01],[.667,-.045],[.569,-.063],[.401,-.068],[.063,-.046],[.038,.003],[.053,.295],[.045,1.027],[.092,1.055],[.631,1.056],[.723,1.039],[.859,.977],[.926,.921],[1.011,.791],[1.052,.63]],[[.621,.507],[.608,.628],[.588,.679],[.536,.709],[.456,.706],[.448,.279],[.548,.273],[.582,.293],[.61,.345]]]],b:[[[[.996,.439],[.98,.347],[.952,.265],[.914,.192],[.864,.13],[.804,.078],[.735,.038],[.656,.009],[.568,-.008],[.403,-.013],[.093,0],[.108,.294],[.093,1],[.544,1.006],[.628,1.001],[.704,.987],[.772,.963],[.832,.93],[.883,.886],[.926,.834],[.959,.774],[.983,.705],[.997,.627],[1.002,.541]],[[.676,.508],[.671,.583],[.662,.643],[.636,.708],[.612,.736],[.581,.755],[.541,.764],[.402,.759],[.391,.325],[.394,.229],[.51,.217],[.556,.219],[.581,.226],[.623,.253],[.653,.301],[.663,.333],[.675,.415]]]],p:[{h:[[[.655,.308],[.663,.333],[.675,.415],[.676,.508],[.671,.583],[.662,.643],[.639,.701],[.786,.803],[.871,.897],[.883,.886],[.926,.834],[.959,.774],[.983,.705],[.992,.654],[.874,.542],[.73,.397]]],d:[[1,1,1,1,1,1,0,0,1,1,1,1,1,0,0,0]],m:[.806,.642],a:.1},{h:[[[.238,1.002],[.544,1.006],[.628,1.001],[.704,.987],[.772,.963],[.832,.93],[.871,.897],[.786,.803],[.639,.701],[.636,.708],[.612,.736],[.581,.755],[.541,.764],[.402,.759],[.398,.615],[.297,.818]]],d:[[1,1,1,1,1,1,0,0,1,1,1,1,1,1,0,0]],m:[.536,.873],a:.136},{h:[[[.093,0],[.093,0],[.107,.273],[.107,.273],[.107,.273],[.223,.35],[.223,.35],[.223,.35],[.336,.457],[.336,.457],[.396,.505],[.396,.505],[.396,.505],[.391,.325],[.391,.325],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.491,.219],[.491,.219],[.491,.219],[.503,.152],[.523,.039],[.523,.039],[.523,.039],[.523,.039],[.549,-.009],[.549,-.009],[.549,-.009],[.403,-.013],[.403,-.013],[.345,-.011],[.093,-0]]],d:[[1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1]],m:[.301,.173],a:.141},{h:[[[.107,.273],[.108,.294],[.093,1],[.238,1.002],[.297,.818],[.398,.615],[.396,.505],[.336,.457],[.223,.35]]],d:[[1,1,1,0,0,1,0,0,0]],m:[.216,.651],a:.15},{h:[[[.491,.219],[.491,.219],[.51,.217],[.51,.217],[.556,.219],[.556,.219],[.556,.219],[.581,.226],[.581,.226],[.581,.226],[.581,.226],[.583,.227],[.623,.253],[.623,.253],[.623,.253],[.623,.253],[.623,.253],[.653,.301],[.653,.301],[.653,.301],[.653,.301],[.655,.308],[.655,.308],[.655,.308],[.73,.397],[.73,.397],[.874,.542],[.874,.542],[.992,.654],[.992,.654],[.992,.654],[.997,.627],[.997,.627],[1.002,.541],[1.002,.541],[.996,.439],[.996,.439],[.98,.347],[.98,.347],[.952,.265],[.952,.265],[.952,.265],[.914,.192],[.914,.192],[.914,.192],[.864,.13],[.864,.13],[.864,.13],[.804,.078],[.804,.078],[.804,.078],[.735,.038],[.735,.038],[.735,.038],[.656,.009],[.656,.009],[.656,.009],[.568,-.008],[.568,-.008],[.568,-.008],[.549,-.009],[.549,-.009],[.549,-.009],[.523,.039],[.523,.039],[.523,.039],[.503,.152],[.491,.219]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.774,.269],a:.158}]},E:{en:.836,k:[[[[.797,.302],[.842,.281],[.871,.221],[.852,-.005],[.824,-.048],[.064,-.047],[.038,.003],[.053,.295],[.038,.999],[.065,1.047],[.81,1.055],[.853,1.034],[.882,.973],[.862,.748],[.832,.704],[.456,.707],[.455,.677],[.736,.676],[.773,.638],[.784,.6],[.757,.348],[.71,.324],[.446,.328],[.447,.293]]]],b:[[[[.799,.247],[.816,.226],[.798,0],[.093,0],[.108,.294],[.093,1],[.81,1],[.827,.978],[.807,.753],[.561,.762],[.402,.762],[.399,.621],[.713,.626],[.73,.604],[.711,.379],[.393,.383],[.391,.325],[.394,.238],[.543,.238]]]],p:[{h:[[[.441,.622],[.441,.622],[.713,.626],[.713,.626],[.713,.626],[.73,.604],[.73,.604],[.73,.604],[.728,.584],[.711,.379],[.711,.379],[.711,.379],[.571,.381],[.571,.381],[.571,.381],[.561,.417],[.561,.417],[.561,.417],[.561,.417],[.526,.472],[.465,.569],[.465,.569],[.441,.622]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.611,.517],a:.052},{h:[[[.1,.131],[.1,.131],[.108,.294],[.108,.294],[.108,.323],[.108,.323],[.108,.323],[.215,.384],[.215,.384],[.215,.384],[.29,.454],[.29,.454],[.29,.454],[.29,.454],[.29,.454],[.363,.607],[.363,.607],[.363,.607],[.399,.632],[.399,.632],[.399,.632],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.441,.622],[.441,.622],[.441,.622],[.465,.569],[.465,.569],[.526,.472],[.561,.417],[.561,.417],[.561,.417],[.571,.381],[.571,.381],[.571,.381],[.426,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.391,.329],[.391,.329],[.391,.329],[.336,.244],[.336,.244],[.336,.244],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.118,.181],[.118,.181],[.118,.181],[.118,.181],[.1,.131]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.327,.39],a:.09},{h:[[[.169,1],[.169,1],[.81,1],[.81,1],[.81,1],[.827,.978],[.827,.978],[.827,.978],[.818,.875],[.807,.753],[.807,.753],[.807,.753],[.6,.761],[.561,.762],[.561,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.401,.712],[.401,.712],[.401,.712],[.374,.772],[.374,.772],[.374,.772],[.374,.772],[.276,.886],[.276,.886],[.169,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.545,.888],a:.13},{h:[[[.108,.323],[.093,1],[.169,1],[.276,.886],[.374,.772],[.401,.712],[.399,.632],[.363,.607],[.29,.454],[.215,.384]]],d:[[1,1,0,0,0,1,0,0,0,0]],m:[.216,.675],a:.137},{h:[[[.093,0],[.093,0],[.1,.131],[.1,.131],[.1,.131],[.118,.181],[.119,.181],[.119,.181],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.391,.329],[.391,.329],[.391,.329],[.391,.325],[.391,.325],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.543,.238],[.543,.238],[.659,.242],[.799,.247],[.799,.247],[.799,.247],[.816,.226],[.816,.226],[.816,.226],[.803,.069],[.798,0],[.798,0],[.798,0],[.093,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.465,.119],a:.166}]},F:{en:.743,k:[[[[.455,.706],[.454,.639],[.681,.642],[.705,.637],[.742,.6],[.753,.561],[.726,.31],[.679,.285],[.448,.289],[.458,.002],[.431,-.047],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.76,1.055],[.804,1.034],[.832,.973],[.803,.722],[.756,.698]]]],b:[[[[.402,.762],[.397,.583],[.682,.587],[.699,.566],[.68,.34],[.391,.345],[.403,0],[.093,0],[.108,.294],[.093,1],[.76,1],[.777,.978],[.757,.753]]]],p:[{h:[[[.434,.583],[.434,.583],[.682,.587],[.682,.587],[.682,.587],[.699,.566],[.699,.566],[.699,.566],[.698,.557],[.68,.34],[.68,.34],[.68,.34],[.512,.343],[.512,.343],[.512,.343],[.497,.376],[.497,.376],[.49,.402],[.448,.537],[.434,.583]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.58,.472],a:.053},{h:[[[.393,.295],[.403,0],[.093,0],[.098,.108],[.209,.233]]],d:[[1,1,1,0,0]],m:[.266,.12],a:.069},{h:[[[.098,.108],[.098,.108],[.108,.294],[.108,.294],[.107,.355],[.107,.355],[.107,.355],[.141,.396],[.141,.396],[.141,.396],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.361,.575],[.361,.575],[.361,.575],[.397,.593],[.397,.593],[.397,.593],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.434,.583],[.434,.583],[.434,.583],[.448,.537],[.448,.537],[.49,.402],[.497,.376],[.497,.376],[.512,.343],[.512,.343],[.512,.343],[.444,.344],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.393,.295],[.393,.295],[.393,.295],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.098,.108]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.295,.371],a:.084},{h:[[[.368,1],[.368,1],[.76,1],[.76,1],[.76,1],[.777,.978],[.777,.978],[.777,.978],[.76,.787],[.757,.753],[.757,.753],[.757,.753],[.711,.754],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.4,.695],[.4,.695],[.4,.695],[.387,.738],[.387,.738],[.387,.738],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.368,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.588,.88],a:.087},{h:[[[.4,.695],[.397,.593],[.361,.575],[.263,.435],[.141,.396],[.107,.355],[.093,1],[.368,1],[.437,.901],[.387,.738]]],d:[[1,0,0,0,0,1,1,0,0,0]],m:[.241,.73],a:.164}]},G:{en:.921,k:[[[[.544,.27],[.54,.438],[.565,.485],[.874,.514],[.904,.508],[.926,.487],[.933,.457],[.928,.049],[.917,.017],[.889,-.003],[.738,-.048],[.518,-.074],[.323,-.05],[.168,.022],[.057,.141],[-.008,.295],[-.029,.476],[-.023,.582],[.027,.768],[.078,.856],[.138,.923],[.21,.978],[.376,1.047],[.484,1.066],[.657,1.07],[.781,1.055],[.894,1.024],[.918,1.009],[.933,.958],[.856,.662],[.837,.647],[.788,.642],[.599,.709],[.509,.713],[.444,.693],[.42,.647],[.406,.494],[.416,.361],[.435,.306],[.455,.287]]]],b:[[[[.879,.971],[.813,.697],[.788,.697],[.678,.745],[.608,.764],[.505,.769],[.439,.755],[.408,.736],[.396,.722],[.368,.665],[.357,.609],[.351,.495],[.354,.413],[.362,.348],[.385,.28],[.397,.264],[.426,.239],[.464,.223],[.515,.216],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.73,.006],[.587,-.016],[.516,-.019],[.424,-.013],[.341,.002],[.268,.028],[.204,.064],[.15,.111],[.105,.167],[.071,.231],[.046,.305],[.031,.388],[.026,.479],[.032,.579],[.05,.669],[.079,.749],[.12,.819],[.172,.879],[.236,.929],[.309,.967],[.393,.995],[.487,1.011],[.59,1.017],[.655,1.015],[.775,1]]]],p:[{h:[[[.351,.479],[.354,.413],[.362,.348],[.385,.28],[.397,.264],[.426,.239],[.464,.223],[.494,.219],[.43,.174],[.278,.137],[.197,.071],[.15,.111],[.105,.167],[.071,.231],[.047,.301],[.057,.323],[.267,.399]]],d:[[1,1,1,1,1,1,1,0,0,0,1,1,1,1,0,0,0]],m:[.247,.256],a:.085},{h:[[[.595,.439],[.595,.439],[.868,.458],[.878,.459],[.878,.459],[.878,.459],[.873,.323],[.873,.323],[.873,.049],[.873,.049],[.873,.049],[.804,.028],[.804,.028],[.804,.028],[.771,.071],[.771,.071],[.771,.071],[.617,.215],[.617,.215],[.617,.215],[.599,.271],[.599,.271],[.599,.271],[.598,.283],[.595,.439]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.753,.275],a:.093},{h:[[[.494,.219],[.515,.216],[.553,.215],[.6,.221],[.599,.271],[.617,.215],[.771,.071],[.804,.028],[.73,.006],[.587,-.016],[.516,-.019],[.424,-.013],[.341,.002],[.268,.028],[.204,.064],[.197,.071],[.278,.137],[.43,.174]]],d:[[1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,0,0,0]],m:[.509,.087],a:.094},{h:[[[.376,.681],[.368,.665],[.357,.609],[.351,.495],[.351,.479],[.267,.399],[.057,.323],[.047,.301],[.046,.305],[.031,.388],[.026,.479],[.032,.579],[.05,.669],[.079,.749],[.12,.819],[.172,.879],[.205,.905],[.31,.785],[.369,.693]]],d:[[1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.189,.597],a:.139},{h:[[[.205,.905],[.205,.905],[.236,.929],[.236,.929],[.236,.929],[.309,.967],[.309,.967],[.309,.967],[.393,.995],[.393,.995],[.487,1.011],[.487,1.011],[.59,1.017],[.59,1.017],[.655,1.015],[.655,1.015],[.775,1],[.775,1],[.775,1],[.856,.977],[.879,.971],[.879,.971],[.879,.971],[.813,.697],[.813,.697],[.813,.697],[.788,.697],[.788,.697],[.788,.697],[.678,.745],[.678,.745],[.678,.745],[.622,.76],[.608,.764],[.608,.764],[.608,.764],[.505,.769],[.505,.769],[.505,.769],[.505,.769],[.439,.755],[.439,.755],[.439,.755],[.439,.755],[.439,.755],[.408,.736],[.408,.736],[.408,.736],[.408,.736],[.396,.722],[.396,.722],[.396,.722],[.396,.722],[.376,.681],[.376,.681],[.376,.681],[.369,.693],[.369,.693],[.31,.784],[.31,.785],[.205,.905]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.567,.874],a:.152}]},Ğ:{en:.921,k:[[[[.437,1.059],[.31,1.107],[.216,1.207],[.179,1.302],[.249,1.422],[.269,1.44],[.337,1.446],[.446,1.379],[.514,1.369],[.574,1.378],[.658,1.442],[.748,1.44],[.829,1.329],[.834,1.276],[.765,1.162],[.704,1.109],[.622,1.071],[.79,1.053],[.918,1.009],[.933,.958],[.866,.684],[.837,.647],[.788,.642],[.599,.709],[.509,.713],[.46,.703],[.42,.647],[.412,.602],[.408,.417],[.438,.301],[.479,.277],[.544,.27],[.54,.438],[.565,.485],[.874,.514],[.904,.508],[.926,.487],[.933,.457],[.928,.049],[.917,.017],[.889,-.003],[.738,-.048],[.589,-.071],[.421,-.068],[.331,-.052],[.241,-.02],[.168,.022],[.062,.132],[.019,.214],[-.023,.378],[-.029,.482],[-.004,.68],[.031,.777],[.078,.856],[.202,.972],[.292,1.02]]]],b:[[[[.879,.971],[.813,.697],[.788,.697],[.678,.745],[.608,.764],[.505,.769],[.439,.755],[.408,.736],[.396,.722],[.368,.665],[.357,.609],[.351,.495],[.354,.413],[.362,.348],[.385,.28],[.397,.264],[.426,.239],[.464,.223],[.515,.216],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.73,.006],[.587,-.016],[.516,-.019],[.424,-.013],[.341,.002],[.268,.028],[.204,.064],[.15,.111],[.105,.167],[.071,.231],[.046,.305],[.031,.388],[.026,.479],[.032,.579],[.05,.669],[.079,.749],[.12,.819],[.172,.879],[.236,.929],[.309,.967],[.393,.995],[.487,1.011],[.59,1.017],[.655,1.015],[.775,1]]],[[[.784,1.298],[.768,1.263],[.728,1.203],[.676,1.156],[.646,1.138],[.58,1.115],[.504,1.107],[.465,1.109],[.396,1.124],[.335,1.156],[.286,1.203],[.265,1.231],[.233,1.298],[.295,1.391],[.337,1.391],[.375,1.353],[.428,1.327],[.469,1.317],[.515,1.314],[.556,1.317],[.594,1.327],[.644,1.353],[.68,1.391],[.722,1.391]]]],p:[{h:[[[.366,.653],[.359,.62],[.347,.619],[.202,.565],[.03,.411],[.026,.479],[.032,.579],[.05,.669],[.079,.749],[.12,.819],[.172,.879],[.206,.906],[.299,.756],[.359,.667]]],d:[[1,0,0,0,1,1,1,1,1,1,1,0,0,1]],m:[.173,.668],a:.083},{h:[[[.374,.312],[.385,.28],[.397,.264],[.426,.239],[.464,.223],[.515,.216],[.551,.215],[.574,.142],[.658,.032],[.654,-.006],[.587,-.016],[.516,-.019],[.424,-.013],[.341,.002],[.268,.028],[.204,.064],[.15,.111],[.133,.132],[.254,.219]]],d:[[1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,0,0]],m:[.403,.115],a:.099},{h:[[[.359,.62],[.357,.609],[.351,.495],[.354,.413],[.362,.348],[.374,.312],[.254,.219],[.133,.132],[.105,.167],[.071,.231],[.046,.305],[.031,.388],[.03,.411],[.202,.565],[.347,.619]]],d:[[1,1,1,1,1,0,0,1,1,1,1,1,0,0,0]],m:[.208,.378],a:.105},{h:[[[.551,.215],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.73,.006],[.654,-.006],[.658,.032],[.574,.142]]],d:[[1,1,1,1,1,1,1,1,0,0,0]],m:[.734,.238],a:.119},{h:[[[.206,.906],[.206,.906],[.236,.929],[.236,.929],[.236,.929],[.309,.967],[.309,.967],[.309,.967],[.393,.995],[.393,.995],[.487,1.011],[.487,1.011],[.59,1.017],[.59,1.017],[.655,1.015],[.655,1.015],[.775,1],[.775,1],[.775,1],[.879,.971],[.879,.971],[.879,.971],[.844,.823],[.813,.697],[.813,.697],[.813,.697],[.788,.697],[.788,.697],[.788,.697],[.73,.722],[.678,.745],[.678,.745],[.678,.745],[.608,.764],[.608,.764],[.608,.764],[.505,.769],[.505,.769],[.505,.769],[.505,.769],[.439,.755],[.439,.755],[.439,.755],[.439,.755],[.439,.755],[.408,.736],[.408,.736],[.408,.736],[.408,.736],[.396,.722],[.396,.722],[.396,.722],[.396,.722],[.368,.665],[.368,.665],[.368,.665],[.368,.665],[.366,.653],[.366,.653],[.366,.653],[.359,.667],[.359,.667],[.299,.756],[.299,.756],[.206,.906]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[.559,.87],a:.157},{h:[[[.784,1.298],[.768,1.263],[.728,1.203],[.676,1.156],[.646,1.138],[.58,1.115],[.504,1.107],[.465,1.109],[.396,1.124],[.335,1.156],[.286,1.203],[.265,1.231],[.233,1.298],[.295,1.391],[.337,1.391],[.375,1.353],[.428,1.327],[.469,1.317],[.515,1.314],[.556,1.317],[.594,1.327],[.644,1.353],[.68,1.391],[.722,1.391]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.507,1.247],a:.104}]},H:{en:1.099,k:[[[[1.057,.325],[1.069,.002],[1.042,-.047],[.675,-.047],[.648,.003],[.663,.317],[.551,.319],[.463,.316],[.472,.002],[.445,-.047],[.078,-.047],[.052,.003],[.067,.295],[.059,1.027],[.107,1.055],[.45,1.047],[.477,.999],[.469,.675],[.569,.673],[.655,.675],[.648,.999],[.675,1.047],[1.046,1.047],[1.074,.999]]]],b:[[[[1.002,.325],[1.014,0],[.703,0],[.719,.294],[.717,.371],[.55,.374],[.406,.369],[.417,0],[.107,0],[.122,.294],[.107,1],[.422,1],[.413,.621],[.569,.618],[.711,.621],[.703,1],[1.019,1]]]],p:[{h:[[[.703,0],[.703,0],[.703,0],[.703,0],[.717,.262],[.719,.294],[.719,.294],[.719,.294],[.719,.294],[.718,.345],[.718,.345],[.718,.345],[.718,.345],[.718,.345],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.893,.395],[.893,.395],[.893,.395],[1.004,.41],[1.004,.41],[1.004,.41],[1.002,.325],[1.002,.325],[1.008,.159],[1.008,.159],[1.008,.159],[1.008,.159],[1.014,0],[1.014,0],[1.014,0],[1.014,0],[1.014,0],[.703,0]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.867,.182],a:.108},{h:[[[.121,.276],[.122,.294],[.11,.836],[.251,.72],[.382,.585],[.504,.551],[.441,.435],[.263,.353]]],d:[[1,1,0,0,0,0,0,0]],m:[.25,.533],a:.112},{h:[[[.107,0],[.107,0],[.121,.276],[.121,.276],[.121,.276],[.263,.353],[.263,.353],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.504,.551],[.504,.551],[.504,.551],[.603,.524],[.603,.524],[.603,.524],[.699,.371],[.699,.371],[.699,.371],[.55,.374],[.55,.374],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.406,.369],[.406,.369],[.406,.369],[.406,.369],[.414,.115],[.417,0],[.417,0],[.417,0],[.107,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.339,.239],a:.137},{h:[[[.773,.306],[.718,.345],[.717,.371],[.699,.371],[.603,.524],[.504,.551],[.517,.576],[.709,.618],[.793,.735],[.913,.772],[1.013,.864],[1.015,.864],[1.004,.41],[.893,.395]]],d:[[0,1,1,0,0,0,0,0,0,0,1,1,0,0]],m:[.83,.558],a:.138},{h:[[[.11,.836],[.107,1],[.422,1],[.413,.621],[.569,.618],[.711,.621],[.703,1],[1.019,1],[1.015,.864],[1.013,.864],[.913,.772],[.793,.735],[.709,.618],[.517,.576],[.504,.551],[.382,.585],[.251,.72]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0]],m:[.537,.84],a:.178}]},I:{en:.505,k:[[[[.446,.325],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047],[.408,1.055],[.456,1.027]]]],b:[[[[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1]]]],p:[{h:[[[.103,.524],[.093,1],[.182,1],[.152,.897],[.212,.723],[.274,.644],[.109,.526]]],d:[[1,1,0,0,0,0,1]],m:[.152,.748],a:.044},{h:[[[.391,.325],[.396,.181],[.303,.334],[.308,.502],[.285,.63],[.274,.644],[.277,.646],[.351,.751],[.402,.777]]],d:[[1,0,0,0,0,0,0,0,1]],m:[.352,.509],a:.046},{h:[[[.182,1],[.408,1],[.402,.777],[.351,.751],[.277,.646],[.274,.644],[.212,.723],[.152,.897]]],d:[[1,1,0,0,0,0,0,0]],m:[.286,.858],a:.066},{h:[[[.396,.181],[.403,0],[.093,0],[.108,.294],[.103,.524],[.109,.526],[.274,.644],[.285,.63],[.308,.502],[.303,.334]]],d:[[1,1,1,1,1,0,0,0,0,0]],m:[.23,.264],a:.142}]},İ:{en:.505,k:[[[[.146,1.055],[.09,1.095],[.047,1.194],[.047,1.274],[.076,1.357],[.132,1.415],[.214,1.447],[.297,1.447],[.374,1.419],[.435,1.348],[.455,1.242],[.424,1.127],[.345,1.055],[.436,1.047],[.463,.999],[.446,.325],[.458,.002],[.432,-.047],[.403,-.055],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047]]]],b:[[[[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1]]],[[[.4,1.249],[.394,1.194],[.374,1.15],[.341,1.116],[.32,1.104],[.272,1.09],[.244,1.088],[.193,1.094],[.152,1.112],[.136,1.126],[.112,1.162],[.1,1.208],[.101,1.263],[.106,1.289],[.126,1.334],[.16,1.368],[.18,1.38],[.229,1.394],[.283,1.394],[.327,1.382],[.346,1.371],[.376,1.34],[.387,1.321],[.399,1.275]]]],p:[{h:[[[.104,.497],[.093,1],[.123,1],[.178,.834],[.241,.706],[.237,.553],[.239,.544],[.231,.539]]],d:[[1,1,0,0,0,0,0,0]],m:[.156,.712],a:.049},{h:[[[.391,.325],[.403,0],[.38,0],[.335,.212],[.279,.364],[.239,.544],[.377,.634],[.399,.641]]],d:[[1,1,0,0,0,0,0,1]],m:[.342,.383],a:.054},{h:[[[.123,1],[.408,1],[.399,.641],[.377,.634],[.239,.544],[.237,.553],[.241,.706],[.178,.834]]],d:[[1,1,0,0,0,0,0,0]],m:[.292,.82],a:.085},{h:[[[.38,0],[.093,0],[.108,.294],[.104,.497],[.231,.539],[.239,.544],[.279,.364],[.335,.212]]],d:[[1,1,1,0,0,0,0,0]],m:[.213,.228],a:.11},{h:[[[.4,1.249],[.394,1.194],[.374,1.15],[.341,1.116],[.32,1.104],[.272,1.09],[.244,1.088],[.193,1.094],[.152,1.112],[.136,1.126],[.112,1.162],[.1,1.208],[.101,1.263],[.106,1.289],[.126,1.334],[.16,1.368],[.18,1.38],[.229,1.394],[.283,1.394],[.327,1.382],[.346,1.371],[.376,1.34],[.387,1.321],[.399,1.275]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.25,1.242],a:.075}]},J:{en:.56,k:[[[[.518,1.027],[.506,.115],[.485,.031],[.451,-.033],[.403,-.089],[.273,-.172],[.127,-.225],[.076,-.218],[-.027,-.014],[-.02,.039],[.101,.136],[.115,.204],[.105,.725],[.006,.727],[-.031,.762],[-.044,.801],[-.032,1.003],[-.003,1.048],[.47,1.055]]]],b:[[[[.453,.329],[.456,.192],[.451,.119],[.435,.056],[.409,.002],[.369,-.045],[.316,-.087],[.247,-.123],[.108,-.173],[.028,-.014],[.028,.011],[.083,.042],[.124,.075],[.15,.109],[.165,.151],[.17,.201],[.17,.298],[.159,.782],[.028,.777],[.011,.798],[.023,1],[.47,1]]]],p:[{h:[[[.453,.329],[.456,.192],[.451,.119],[.449,.11],[.438,.215],[.383,.324],[.36,.513],[.321,.568],[.328,.575],[.418,.68],[.463,.729]]],d:[[1,1,1,0,0,0,0,0,0,0,1]],m:[.414,.476],a:.039},{h:[[[.167,.418],[.159,.782],[.028,.777],[.011,.798],[.023,1],[.155,1],[.17,.976],[.256,.763],[.285,.62],[.321,.568],[.168,.419]]],d:[[1,1,1,1,1,0,0,0,0,0,1]],m:[.163,.757],a:.077},{h:[[[.155,1],[.47,1],[.463,.729],[.418,.68],[.328,.575],[.321,.568],[.285,.62],[.256,.763],[.17,.976]]],d:[[1,1,0,0,0,0,0,0,0]],m:[.34,.834],a:.086},{h:[[[.449,.11],[.435,.056],[.409,.002],[.369,-.045],[.316,-.087],[.247,-.123],[.108,-.173],[.028,-.014],[.028,.011],[.083,.042],[.124,.075],[.15,.109],[.165,.151],[.17,.201],[.17,.298],[.167,.418],[.168,.419],[.321,.568],[.36,.513],[.383,.324],[.438,.215]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.262,.157],a:.169}]},K:{en:.971,k:[[[[.449,.249],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.045,1.027],[.093,1.055],[.436,1.047],[.463,.999],[.457,.784],[.612,1.047],[.641,1.055],[.997,1.047],[1.017,1.027],[1.016,.971],[.741,.528],[1.044,.098],[1.054,.057],[1.036,-.007],[1.007,-.023],[.816,-.058],[.693,-.073],[.66,-.067],[.604,-.027]]]],b:[[[[1,.065],[.995,.031],[.931,.018],[.806,-.004],[.686,-.019],[.652,0],[.394,.459],[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1],[.397,.583],[.589,.892],[.641,1],[.969,1],[.675,.527],[.861,.254]]]],p:[{h:[[[.104,.491],[.104,.491],[.198,.614],[.198,.614],[.302,.735],[.302,.735],[.302,.735],[.365,.767],[.402,.786],[.402,.786],[.402,.786],[.397,.586],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.399,.585],[.399,.585],[.399,.585],[.507,.47],[.507,.47],[.507,.47],[.444,.424],[.444,.424],[.444,.424],[.417,.419],[.417,.419],[.417,.419],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.393,.414],[.393,.414],[.393,.414],[.206,.374],[.206,.374],[.206,.374],[.206,.374],[.11,.322],[.11,.322],[.11,.322],[.108,.321],[.108,.321],[.108,.321],[.104,.491]]],d:[[1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1]],m:[.288,.53],a:.094},{h:[[[.093,1],[.093,1],[.408,1],[.408,1],[.408,1],[.402,.786],[.402,.786],[.402,.786],[.365,.767],[.302,.735],[.302,.735],[.302,.735],[.302,.735],[.302,.735],[.198,.614],[.198,.614],[.104,.491],[.104,.491],[.104,.491],[.093,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1]],m:[.228,.821],a:.103},{h:[[[.393,.414],[.391,.325],[.403,0],[.093,0],[.108,.294],[.108,.321],[.11,.322],[.206,.374]]],d:[[1,1,1,1,1,1,0,0]],m:[.254,.187],a:.111},{h:[[[.399,.585],[.399,.585],[.589,.892],[.589,.892],[.631,.978],[.641,1],[.641,1],[.641,1],[.969,1],[.969,1],[.969,1],[.714,.589],[.714,.589],[.714,.589],[.631,.561],[.631,.561],[.631,.561],[.631,.561],[.507,.47],[.507,.47],[.507,.47],[.399,.585]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.667,.767],a:.146},{h:[[[.417,.419],[.417,.419],[.444,.424],[.444,.424],[.444,.424],[.444,.424],[.444,.424],[.507,.47],[.631,.561],[.631,.561],[.631,.561],[.714,.589],[.714,.589],[.714,.589],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.861,.254],[.861,.254],[1,.065],[1,.065],[1,.065],[.995,.031],[.995,.031],[.995,.031],[.931,.018],[.931,.018],[.806,-.004],[.806,-.004],[.705,-.016],[.686,-.019],[.686,-.019],[.686,-.019],[.652,-0],[.652,0],[.652,0],[.417,.419]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.698,.245],a:.174}]},L:{en:.699,k:[[[[.742,.266],[.753,.227],[.735,-.004],[.706,-.048],[.085,-.055],[.036,-.026],[.045,.295],[.03,.999],[.057,1.047],[.4,1.055],[.448,1.027],[.439,.308],[.682,.308],[.706,.303]]]],b:[[[[.699,.232],[.68,0],[.085,0],[.1,.294],[.085,1],[.4,1],[.383,.325],[.386,.253],[.682,.253]]]],p:[{h:[[[.699,.232],[.68,0],[.449,0],[.458,.103],[.426,.248],[.423,.253],[.682,.253]]],d:[[1,1,0,0,1,1,1]],m:[.568,.13],a:.062},{h:[[[.171,1],[.4,1],[.39,.577],[.314,.555],[.299,.542],[.29,.689],[.225,.824],[.175,.972]]],d:[[1,1,0,0,0,0,0,0]],m:[.312,.82],a:.066},{h:[[[.085,0],[.085,0],[.089,.085],[.089,.085],[.089,.085],[.126,.122],[.126,.122],[.126,.122],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.316,.269],[.316,.269],[.316,.269],[.371,.321],[.384,.333],[.384,.333],[.384,.333],[.383,.325],[.383,.325],[.384,.304],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.423,.253],[.423,.253],[.423,.253],[.426,.248],[.426,.248],[.426,.248],[.458,.103],[.458,.103],[.458,.103],[.449,0],[.449,0],[.449,0],[.085,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.303,.108],a:.069},{h:[[[.089,.085],[.089,.085],[.1,.294],[.1,.294],[.098,.384],[.098,.384],[.098,.384],[.137,.397],[.137,.397],[.137,.397],[.137,.397],[.137,.397],[.299,.542],[.314,.555],[.314,.555],[.314,.555],[.39,.577],[.39,.577],[.39,.577],[.384,.333],[.384,.333],[.384,.333],[.371,.321],[.316,.269],[.316,.269],[.316,.269],[.316,.269],[.316,.269],[.254,.128],[.254,.128],[.254,.128],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.089,.085]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.24,.331],a:.088},{h:[[[.098,.384],[.085,1],[.171,1],[.175,.972],[.225,.824],[.29,.689],[.299,.542],[.137,.397]]],d:[[1,1,0,0,0,0,0,0]],m:[.172,.686],a:.089}]},M:{en:1.246,k:[[[[.368,.309],[.345,-.029],[.298,-.055],[.011,-.047],[-.009,-.024],[-.015,.005],[.092,1.031],[.138,1.055],[.519,1.049],[.548,1.011],[.624,.678],[.71,1.012],[.74,1.05],[1.116,1.055],[1.162,1.03],[1.251,.004],[1.245,-.025],[1.225,-.047],[.924,-.055],[.877,-.028],[.86,.327],[.772,.076],[.752,.049],[.72,.039],[.487,.039],[.454,.05],[.434,.079]]]],b:[[[[1.196,0],[.924,0],[.917,.303],[.9,.555],[.881,.555],[.72,.094],[.487,.094],[.354,.555],[.335,.555],[.314,.332],[.298,0],[.04,0],[.138,1],[.495,1],[.524,.858],[.612,.495],[.631,.495],[.728,.847],[.764,1],[1.116,1]]]],p:[{h:[[[.831,.413],[.72,.094],[.487,.094],[.463,.177],[.492,.197],[.573,.31],[.724,.479],[.75,.489],[.783,.478]]],d:[[1,1,1,0,0,0,0,0,0]],m:[.662,.261],a:.082},{h:[[[.085,.465],[.085,.465],[.138,1],[.138,1],[.138,1],[.495,1],[.495,1],[.495,1],[.524,.858],[.524,.858],[.535,.812],[.535,.812],[.535,.812],[.504,.783],[.433,.716],[.433,.716],[.433,.716],[.297,.639],[.297,.639],[.297,.639],[.134,.498],[.134,.498],[.086,.465]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1]],m:[.286,.8],a:.146},{h:[[[.9,.553],[.9,.553],[1.089,.667],[1.089,.667],[1.14,.7],[1.14,.7],[1.14,.7],[1.196,0],[1.196,0],[1.196,0],[.924,0],[.924,0],[.924,0],[.917,.299],[.917,.303],[.917,.303],[.9,.553]]],d:[[1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[1.047,.31],a:.162},{h:[[[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.728,.847],[.728,.847],[.728,.847],[.728,.847],[.756,.966],[.764,1],[.764,1],[.764,1],[.764,1],[.764,1],[1.116,1],[1.116,1],[1.116,1],[1.116,1],[1.116,1],[1.14,.7],[1.14,.7],[1.14,.7],[1.14,.7],[1.14,.7],[1.089,.667],[1.089,.667],[1.089,.667],[1.089,.667],[.9,.553],[.9,.553],[.9,.553],[.9,.553],[.9,.553],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.876,.54],[.876,.54],[.876,.54],[.876,.54],[.831,.413],[.831,.413],[.831,.413],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.639,.526]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.894,.758],a:.188},{h:[[[.04,0],[.04,0],[.085,.465],[.085,.465],[.085,.465],[.085,.465],[.086,.465],[.134,.498],[.134,.498],[.134,.498],[.134,.498],[.297,.639],[.297,.639],[.297,.639],[.297,.639],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.504,.783],[.535,.812],[.535,.812],[.535,.812],[.535,.812],[.535,.812],[.588,.592],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.573,.31],[.573,.31],[.573,.31],[.573,.31],[.492,.197],[.492,.197],[.492,.197],[.492,.197],[.492,.197],[.463,.177],[.463,.177],[.463,.177],[.463,.177],[.463,.177],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.314,.332],[.314,.332],[.314,.332],[.314,.332],[.302,.07],[.302,.07],[.302,.07],[.302,.07],[.298,0],[.298,0],[.298,0],[.158,0],[.158,-0],[.158,0],[.158,0],[.04,0],[.04,0],[.04,0]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.336,.382],a:.256}]},N:{en:1.097,k:[[[[.417,.349],[.422,-.026],[.374,-.055],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.458,1.047],[.671,.659],[.672,1.015],[.717,1.044],[1.031,1.055],[1.052,1.034],[1.06,1.005],[1.043,.326],[1.048,-.026],[1,-.055],[.635,-.047]]]],b:[[[[.988,.326],[1,0],[.663,0],[.382,.535],[.363,.535],[.362,.362],[.374,0],[.093,0],[.108,.294],[.093,1],[.43,1],[.711,.465],[.73,.465],[.72,.989],[1.005,1.006]]]],p:[{h:[[[.547,.22],[.504,.301],[.533,.318],[.693,.45],[.717,.465],[.73,.465],[.729,.473],[.847,.547],[.937,.637],[.996,.677],[.991,.447],[.967,.431],[.866,.394],[.666,.296]]],d:[[1,0,0,0,1,1,0,0,0,1,0,0,0,0]],m:[.79,.435],a:.073},{h:[[[.729,.473],[.72,.989],[1.005,1.006],[.996,.677],[.937,.637],[.847,.547]]],d:[[1,1,1,0,0,0]],m:[.852,.782],a:.118},{h:[[[.988,.326],[1,0],[.663,0],[.547,.22],[.666,.296],[.866,.394],[.967,.431],[.991,.447]]],d:[[1,1,1,0,0,0,0,1]],m:[.813,.185],a:.14},{h:[[[.504,.301],[.382,.535],[.38,.535],[.33,.639],[.242,.74],[.156,.924],[.121,1],[.43,1],[.711,.465],[.717,.465],[.693,.45],[.533,.318]]],d:[[1,1,0,0,0,0,1,1,1,0,0,0]],m:[.431,.694],a:.189},{h:[[[.093,1],[.093,1],[.093,1],[.093,1],[.121,1],[.121,1],[.121,1],[.121,1],[.121,1],[.156,.924],[.156,.924],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.33,.639],[.33,.639],[.33,.639],[.33,.639],[.33,.639],[.38,.535],[.38,.535],[.38,.535],[.38,.535],[.38,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.362,.362],[.362,.362],[.362,.362],[.362,.362],[.366,.224],[.37,.123],[.37,.123],[.37,.123],[.37,.123],[.374,0],[.374,0],[.374,0],[.093,0],[.093,0],[.093,0],[.094,.018],[.094,.018],[.094,.018],[.094,.018],[.097,.079],[.108,.294],[.108,.294],[.108,.294],[.108,.294],[.093,1]]],d:[[1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.221,.404],a:.208}]},O:{en:1.009,k:[[[[1.038,.528],[1.014,.32],[.948,.16],[.889,.083],[.824,.025],[.75,-.019],[.585,-.067],[.479,-.073],[.313,-.051],[.228,-.018],[.16,.024],[.059,.135],[.02,.209],[-.024,.388],[-.023,.583],[-.007,.678],[.025,.774],[.066,.852],[.177,.97],[.251,1.015],[.432,1.068],[.53,1.073],[.697,1.052],[.782,1.019],[.849,.977],[.956,.859],[1.018,.706]],[[.414,.645],[.411,.397],[.437,.292],[.477,.268],[.554,.271],[.588,.306],[.603,.423],[.595,.616],[.574,.688],[.548,.709],[.499,.716],[.436,.7]]]],b:[[[[.978,.426],[.962,.337],[.936,.256],[.899,.185],[.852,.124],[.796,.072],[.73,.033],[.656,.004],[.574,-.013],[.482,-.019],[.399,-.013],[.324,.002],[.256,.028],[.197,.065],[.145,.112],[.102,.169],[.069,.234],[.045,.308],[.031,.391],[.026,.482],[.031,.58],[.047,.669],[.073,.748],[.11,.818],[.157,.879],[.213,.929],[.279,.968],[.353,.996],[.436,1.013],[.527,1.019],[.61,1.013],[.686,.998],[.753,.972],[.812,.936],[.864,.889],[.907,.834],[.94,.769],[.964,.697],[.978,.615],[.983,.526]],[[.351,.562],[.356,.392],[.365,.329],[.388,.264],[.412,.236],[.463,.214],[.51,.21],[.572,.218],[.613,.241],[.639,.285],[.65,.328],[.658,.421],[.658,.507],[.65,.623],[.638,.677],[.621,.718],[.597,.745],[.566,.762],[.499,.771],[.437,.764],[.396,.741],[.37,.697],[.359,.654]]]],p:[{h:[[[.978,.426],[.962,.337],[.936,.256],[.899,.185],[.852,.124],[.796,.072],[.73,.033],[.656,.004],[.63,-.001],[.548,.078],[.521,.109],[.561,.157],[.761,.248],[.787,.404],[.891,.456],[.981,.566],[.983,.526]]],d:[[1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1]],m:[.787,.23],a:.098},{h:[[[.094,.185],[.069,.234],[.045,.308],[.031,.391],[.026,.482],[.031,.58],[.047,.669],[.073,.748],[.093,.786],[.095,.771],[.22,.636],[.339,.505],[.332,.501],[.244,.409],[.171,.266]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0]],m:[.143,.486],a:.099},{h:[[[.094,.185],[.094,.185],[.094,.185],[.094,.185],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.244,.409],[.244,.409],[.244,.409],[.244,.409],[.244,.409],[.332,.501],[.332,.501],[.332,.501],[.332,.501],[.332,.501],[.339,.505],[.353,.511],[.353,.511],[.353,.511],[.353,.511],[.353,.511],[.353,.489],[.356,.392],[.356,.392],[.356,.392],[.356,.392],[.365,.329],[.365,.329],[.365,.329],[.365,.329],[.365,.329],[.365,.329],[.388,.264],[.388,.264],[.388,.264],[.388,.264],[.388,.264],[.388,.264],[.388,.264],[.388,.264],[.412,.236],[.412,.236],[.412,.236],[.412,.236],[.412,.236],[.412,.236],[.412,.236],[.412,.236],[.412,.236],[.422,.232],[.422,.232],[.422,.232],[.422,.232],[.422,.232],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.521,.109],[.521,.109],[.521,.109],[.548,.078],[.548,.078],[.63,-.001],[.63,-.001],[.63,-.001],[.574,-.013],[.574,-.013],[.482,-.019],[.482,-.019],[.429,-.015],[.429,-.015],[.429,-.015],[.429,-.015],[.399,-.013],[.399,-.013],[.399,-.013],[.399,-.013],[.324,.002],[.324,.002],[.324,.002],[.324,.002],[.256,.028],[.256,.028],[.256,.028],[.256,.028],[.197,.065],[.197,.065],[.197,.065],[.197,.065],[.145,.112],[.145,.112],[.145,.112],[.145,.112],[.102,.169],[.102,.169],[.102,.169],[.102,.169],[.094,.185]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.33,.177],a:.122},{h:[[[.521,.109],[.425,.219],[.422,.232],[.463,.214],[.51,.21],[.572,.218],[.613,.241],[.639,.285],[.65,.328],[.658,.421],[.658,.507],[.65,.623],[.638,.677],[.621,.718],[.613,.727],[.71,.769],[.764,.926],[.789,.95],[.812,.936],[.864,.889],[.907,.834],[.94,.769],[.964,.697],[.978,.615],[.981,.566],[.891,.456],[.787,.404],[.761,.248],[.561,.157]]],d:[[0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.768,.563],a:.167},{h:[[[.093,.786],[.11,.818],[.157,.879],[.213,.929],[.279,.968],[.353,.996],[.436,1.013],[.527,1.019],[.61,1.013],[.686,.998],[.753,.972],[.789,.95],[.764,.926],[.71,.769],[.613,.727],[.597,.745],[.566,.762],[.499,.771],[.437,.764],[.396,.741],[.37,.697],[.359,.654],[.351,.562],[.353,.511],[.339,.505],[.22,.636],[.095,.771]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,1]],m:[.422,.834],a:.176}]},Ö:{en:1.009,k:[[[[.385,1.059],[.313,1.059],[.26,1.075],[.194,1.137],[.174,1.192],[.173,1.279],[.2,1.353],[.238,1.394],[.312,1.428],[.399,1.43],[.454,1.412],[.508,1.366],[.552,1.405],[.61,1.428],[.697,1.43],[.753,1.412],[.821,1.341],[.839,1.275],[.837,1.213],[.81,1.139],[.773,1.097],[.719,1.068],[.667,1.058],[.782,1.019],[.901,.93],[.956,.859],[1.016,.714],[1.033,.618],[1.033,.423],[.985,.231],[.943,.152],[.833,.032],[.759,-.014],[.668,-.05],[.577,-.068],[.396,-.068],[.228,-.018],[.101,.079],[.053,.144],[-.007,.291],[-.024,.388],[-.023,.583],[.025,.774],[.066,.852],[.177,.97],[.259,1.02]],[[.569,1.071],[.501,1.125],[.459,1.086],[.409,1.064]],[[.41,.621],[.414,.365],[.436,.293],[.476,.269],[.563,.274],[.587,.303],[.603,.46],[.595,.615],[.564,.7],[.481,.715],[.431,.695]]]],b:[[[[.962,.337],[.936,.256],[.899,.185],[.852,.124],[.796,.072],[.73,.033],[.656,.004],[.574,-.013],[.482,-.019],[.399,-.013],[.324,.002],[.256,.028],[.197,.065],[.145,.112],[.102,.169],[.069,.234],[.045,.308],[.031,.391],[.026,.482],[.031,.58],[.047,.669],[.073,.748],[.11,.818],[.157,.879],[.213,.929],[.279,.968],[.353,.996],[.436,1.013],[.527,1.019],[.61,1.013],[.686,.998],[.753,.972],[.812,.936],[.864,.889],[.907,.834],[.94,.769],[.964,.697],[.978,.615],[.983,.526],[.978,.426]],[[.351,.524],[.36,.358],[.371,.304],[.388,.264],[.412,.236],[.463,.214],[.533,.211],[.588,.224],[.623,.253],[.639,.285],[.654,.355],[.658,.459],[.656,.551],[.65,.623],[.638,.677],[.621,.718],[.597,.745],[.546,.767],[.476,.77],[.422,.758],[.386,.729],[.364,.677],[.356,.627]]],[[[.485,1.227],[.474,1.184],[.464,1.165],[.435,1.136],[.397,1.117],[.375,1.113],[.327,1.113],[.287,1.123],[.271,1.133],[.245,1.159],[.229,1.195],[.226,1.264],[.237,1.307],[.248,1.326],[.277,1.355],[.315,1.373],[.384,1.377],[.423,1.367],[.454,1.345],[.466,1.331],[.475,1.315],[.486,1.275]]],[[[.784,1.227],[.772,1.184],[.762,1.165],[.733,1.136],[.696,1.117],[.673,1.113],[.626,1.113],[.586,1.123],[.569,1.133],[.543,1.159],[.528,1.195],[.524,1.264],[.536,1.307],[.546,1.326],[.575,1.355],[.613,1.373],[.682,1.377],[.721,1.367],[.752,1.345],[.764,1.331],[.773,1.315],[.784,1.275]]]],p:[{h:[[[.107,.163],[.102,.169],[.069,.234],[.045,.308],[.037,.355],[.103,.381],[.161,.513],[.316,.677],[.372,.697],[.364,.677],[.356,.627],[.351,.524],[.359,.37],[.231,.191],[.107,.163]]],d:[[1,1,1,1,0,0,0,0,1,1,1,1,0,0,1]],m:[.222,.397],a:.096},{h:[[[.962,.337],[.936,.256],[.899,.185],[.852,.124],[.808,.083],[.806,.132],[.761,.251],[.652,.346],[.654,.355],[.658,.459],[.656,.551],[.655,.56],[.78,.603],[.969,.67],[.978,.615],[.983,.526],[.978,.426]]],d:[[1,1,1,1,0,0,0,1,1,1,1,0,0,1,1,1,1]],m:[.829,.415],a:.125},{h:[[[.456,1.014],[.456,1.014],[.527,1.019],[.527,1.019],[.61,1.013],[.61,1.013],[.686,.998],[.686,.998],[.686,.998],[.75,.973],[.753,.972],[.753,.972],[.753,.972],[.812,.936],[.812,.936],[.812,.936],[.864,.889],[.864,.889],[.864,.889],[.907,.834],[.907,.834],[.907,.834],[.94,.769],[.94,.769],[.94,.769],[.964,.697],[.964,.697],[.969,.67],[.969,.67],[.969,.67],[.78,.603],[.655,.56],[.655,.56],[.655,.56],[.65,.623],[.65,.623],[.638,.677],[.638,.677],[.638,.677],[.621,.718],[.621,.718],[.621,.718],[.621,.718],[.597,.745],[.597,.745],[.597,.745],[.597,.745],[.597,.745],[.597,.745],[.546,.767],[.546,.767],[.546,.767],[.546,.767],[.546,.767],[.501,.769],[.499,.769],[.499,.769],[.499,.769],[.505,.893],[.505,.893],[.505,.893],[.505,.893],[.505,.893],[.456,1.014]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.712,.807],a:.138},{h:[[[.037,.355],[.031,.391],[.026,.482],[.031,.58],[.047,.669],[.073,.748],[.11,.818],[.157,.879],[.213,.929],[.279,.968],[.353,.996],[.436,1.013],[.456,1.014],[.505,.893],[.499,.769],[.476,.77],[.422,.758],[.386,.729],[.372,.697],[.316,.677],[.161,.513],[.103,.381]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,0,0,0,0]],m:[.244,.74],a:.15},{h:[[[.808,.083],[.796,.072],[.73,.033],[.656,.004],[.574,-.013],[.482,-.019],[.399,-.013],[.324,.002],[.256,.028],[.197,.065],[.145,.112],[.107,.163],[.107,.163],[.231,.191],[.359,.37],[.36,.358],[.371,.304],[.388,.264],[.412,.236],[.463,.214],[.533,.211],[.588,.224],[.623,.253],[.639,.285],[.652,.346],[.761,.251],[.806,.132]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.487,.134],a:.153},{h:[[[.485,1.227],[.474,1.184],[.464,1.165],[.435,1.136],[.397,1.117],[.375,1.113],[.327,1.113],[.287,1.123],[.271,1.133],[.245,1.159],[.229,1.195],[.226,1.264],[.237,1.307],[.248,1.326],[.277,1.355],[.315,1.373],[.384,1.377],[.423,1.367],[.454,1.345],[.466,1.331],[.475,1.315],[.486,1.275]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.356,1.245],a:.056},{h:[[[.784,1.227],[.772,1.184],[.762,1.165],[.733,1.136],[.696,1.117],[.673,1.113],[.626,1.113],[.586,1.123],[.569,1.133],[.543,1.159],[.528,1.195],[.524,1.264],[.536,1.307],[.546,1.326],[.575,1.355],[.613,1.373],[.682,1.377],[.721,1.367],[.752,1.345],[.764,1.331],[.773,1.315],[.784,1.275]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.654,1.245],a:.056}]},P:{en:.917,k:[[[[.969,.637],[.95,.539],[.911,.451],[.852,.374],[.776,.312],[.685,.266],[.584,.238],[.45,.229],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047],[.57,1.056],[.699,1.043],[.766,1.021],[.859,.963],[.931,.87],[.967,.753]],[[.536,.633],[.525,.706],[.507,.721],[.456,.731],[.452,.557],[.504,.561],[.524,.586]]]],b:[[[[.914,.637],[.897,.551],[.861,.474],[.809,.408],[.742,.355],[.661,.315],[.57,.291],[.52,.285],[.393,.283],[.403,0],[.093,0],[.108,.294],[.093,1],[.567,1.002],[.631,.998],[.69,.988],[.741,.972],[.787,.949],[.826,.919],[.859,.883],[.884,.841],[.902,.794],[.913,.742]],[[.591,.63],[.587,.701],[.571,.738],[.545,.763],[.528,.773],[.484,.784],[.457,.787],[.402,.782],[.396,.505],[.512,.499],[.541,.52],[.573,.559],[.585,.591]]]],p:[{h:[[[.588,.613],[.588,.613],[.591,.63],[.591,.63],[.591,.63],[.59,.65],[.59,.65],[.59,.65],[.677,.702],[.677,.702],[.677,.702],[.677,.702],[.783,.807],[.783,.807],[.867,.87],[.867,.87],[.867,.87],[.884,.841],[.884,.841],[.884,.841],[.902,.794],[.902,.794],[.902,.794],[.913,.742],[.913,.742],[.913,.742],[.914,.637],[.914,.637],[.914,.637],[.897,.551],[.897,.551],[.897,.551],[.867,.488],[.861,.474],[.861,.474],[.861,.474],[.85,.46],[.85,.46],[.85,.46],[.849,.461],[.815,.491],[.815,.491],[.815,.491],[.814,.491],[.62,.57],[.62,.57],[.62,.57],[.588,.613]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.785,.654],a:.076},{h:[[[.831,.435],[.809,.408],[.742,.355],[.661,.315],[.57,.291],[.52,.285],[.393,.283],[.403,0],[.093,0],[.1,.134],[.194,.208],[.311,.253],[.507,.374],[.635,.409]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.373,.191],a:.099},{h:[[[.1,.134],[.1,.134],[.108,.294],[.108,.294],[.107,.343],[.107,.343],[.107,.343],[.121,.361],[.121,.361],[.121,.361],[.316,.451],[.316,.451],[.316,.451],[.316,.451],[.396,.524],[.396,.524],[.396,.524],[.396,.506],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.396,.505],[.512,.499],[.512,.499],[.512,.499],[.512,.499],[.512,.499],[.512,.499],[.512,.499],[.512,.499],[.541,.52],[.541,.52],[.541,.52],[.541,.52],[.573,.559],[.573,.559],[.573,.559],[.573,.559],[.585,.591],[.585,.591],[.585,.591],[.588,.613],[.588,.613],[.588,.613],[.62,.57],[.62,.57],[.62,.57],[.62,.57],[.62,.57],[.62,.57],[.62,.57],[.815,.491],[.815,.491],[.815,.491],[.849,.461],[.85,.46],[.85,.46],[.85,.46],[.836,.442],[.831,.435],[.831,.435],[.831,.435],[.635,.409],[.635,.409],[.507,.374],[.507,.374],[.507,.374],[.507,.374],[.311,.253],[.311,.253],[.311,.253],[.194,.208],[.194,.208],[.194,.208],[.194,.208],[.1,.134]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.42,.393],a:.117},{h:[[[.107,.343],[.093,.979],[.206,.895],[.354,.79],[.401,.765],[.396,.524],[.316,.451],[.121,.361]]],d:[[1,0,0,0,1,0,0,0]],m:[.228,.65],a:.132},{h:[[[.59,.65],[.587,.701],[.571,.738],[.545,.763],[.528,.773],[.484,.784],[.457,.787],[.402,.782],[.401,.765],[.354,.79],[.206,.895],[.093,.979],[.093,1],[.567,1.002],[.631,.998],[.69,.988],[.741,.972],[.787,.949],[.826,.919],[.859,.883],[.867,.87],[.783,.807],[.677,.702]]],d:[[1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.516,.881],a:.142}]},R:{en:.975,k:[[[[1.024,.031],[1.01,.002],[.982,-.015],[.788,-.06],[.642,-.071],[.579,-.017],[.461,.243],[.45,.243],[.458,.002],[.431,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047],[.64,1.053],[.758,1.025],[.811,1],[.9,.925],[.957,.813],[.973,.696],[.966,.618],[.942,.541],[.903,.47],[.824,.384],[1.018,.105]],[[.456,.731],[.452,.576],[.493,.574],[.513,.587],[.534,.63],[.529,.703],[.494,.726]]]],b:[[[[.969,.039],[.782,-.005],[.658,-.019],[.629,.006],[.496,.298],[.393,.298],[.403,0],[.093,0],[.108,.294],[.093,1],[.632,.998],[.69,.989],[.742,.973],[.787,.951],[.827,.922],[.86,.887],[.885,.847],[.903,.801],[.914,.75],[.918,.692],[.911,.624],[.89,.558],[.855,.497],[.809,.442],[.751,.394],[.885,.195],[.974,.073]],[[.402,.782],[.396,.524],[.509,.518],[.552,.547],[.579,.586],[.589,.62],[.592,.662],[.581,.724],[.56,.753],[.546,.764],[.508,.78],[.457,.787]]]],p:[{h:[[[.108,.32],[.099,.694],[.192,.672],[.26,.699],[.347,.544],[.437,.464],[.426,.46],[.25,.347]]],d:[[1,0,0,0,0,0,0,0]],m:[.225,.507],a:.082},{h:[[[.093,1],[.093,1],[.107,1],[.632,.998],[.632,.998],[.632,.998],[.69,.989],[.69,.989],[.742,.973],[.742,.973],[.742,.973],[.766,.961],[.766,.961],[.766,.961],[.726,.958],[.726,.958],[.726,.958],[.726,.958],[.576,.899],[.576,.899],[.576,.899],[.576,.899],[.576,.899],[.482,.804],[.482,.804],[.482,.804],[.445,.786],[.445,.786],[.445,.786],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.401,.765],[.401,.765],[.401,.765],[.292,.711],[.292,.711],[.26,.699],[.192,.672],[.192,.672],[.192,.672],[.099,.694],[.099,.694],[.099,.694],[.093,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1]],m:[.328,.873],a:.131},{h:[[[.751,-.008],[.658,-.019],[.629,.006],[.496,.298],[.393,.298],[.403,0],[.093,0],[.108,.294],[.108,.32],[.25,.347],[.426,.46],[.437,.464],[.451,.452],[.506,.314],[.57,.192],[.7,.062]]],d:[[1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0]],m:[.324,.187],a:.139},{h:[[[.766,.961],[.787,.951],[.827,.922],[.86,.887],[.885,.847],[.903,.801],[.914,.75],[.918,.692],[.915,.66],[.807,.615],[.618,.572],[.536,.503],[.437,.464],[.347,.544],[.26,.699],[.292,.711],[.401,.765],[.396,.524],[.509,.518],[.552,.547],[.579,.586],[.589,.62],[.592,.662],[.581,.724],[.56,.753],[.546,.764],[.508,.78],[.457,.787],[.445,.786],[.482,.804],[.576,.899],[.726,.958]]],d:[[1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.654,.737],a:.14},{h:[[[.969,.039],[.782,-.005],[.751,-.008],[.7,.062],[.57,.192],[.506,.314],[.451,.452],[.437,.464],[.536,.503],[.618,.572],[.807,.615],[.915,.66],[.911,.624],[.89,.558],[.855,.497],[.809,.442],[.751,.394],[.885,.195],[.974,.073]]],d:[[1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1]],m:[.714,.317],a:.18}]},S:{en:.816,k:[[[[.409,.268],[.143,.408],[.076,.471],[.037,.526],[.009,.603],[.004,.714],[.04,.841],[.095,.921],[.16,.98],[.274,1.041],[.365,1.065],[.475,1.073],[.592,1.065],[.78,1.017],[.815,.98],[.816,.954],[.755,.678],[.667,.639],[.523,.705],[.428,.724],[.691,.586],[.759,.524],[.804,.459],[.833,.363],[.832,.269],[.811,.186],[.75,.085],[.688,.027],[.609,-.021],[.459,-.066],[.355,-.073],[.219,-.063],[.012,-.012],[-.024,.023],[.018,.318],[.027,.34],[.075,.375],[.105,.383],[.134,.373],[.304,.283]]]],b:[[[[.762,.964],[.713,.713],[.669,.694],[.592,.736],[.541,.757],[.474,.777],[.439,.781],[.402,.776],[.383,.767],[.369,.754],[.362,.73],[.367,.707],[.393,.679],[.592,.58],[.663,.538],[.722,.484],[.754,.437],[.766,.411],[.779,.351],[.778,.281],[.762,.212],[.729,.148],[.706,.118],[.651,.067],[.581,.026],[.542,.01],[.455,-.011],[.359,-.019],[.23,-.009],[.096,.019],[.028,.04],[.073,.309],[.104,.328],[.162,.288],[.224,.255],[.287,.23],[.343,.215],[.391,.21],[.434,.215],[.461,.231],[.472,.253],[.468,.286],[.44,.316],[.385,.347],[.241,.414],[.171,.456],[.114,.51],[.083,.557],[.064,.612],[.059,.643],[.059,.714],[.076,.785],[.091,.819],[.132,.881],[.188,.933],[.257,.974],[.295,.99],[.379,1.011],[.471,1.019],[.588,1.01],[.704,.984]]]],p:[{h:[[[.626,.56],[.663,.538],[.722,.484],[.754,.437],[.766,.411],[.779,.351],[.778,.281],[.762,.212],[.729,.148],[.706,.118],[.651,.067],[.625,.052],[.617,.182],[.563,.34],[.555,.503],[.586,.546]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.665,.33],a:.075},{h:[[[.351,1.004],[.351,1.004],[.379,1.011],[.379,1.011],[.379,1.011],[.471,1.019],[.471,1.019],[.471,1.019],[.561,1.012],[.588,1.01],[.588,1.01],[.704,.984],[.704,.984],[.762,.964],[.762,.964],[.762,.964],[.713,.713],[.713,.713],[.713,.713],[.669,.694],[.669,.694],[.669,.694],[.592,.736],[.592,.736],[.541,.757],[.541,.757],[.474,.777],[.474,.777],[.474,.777],[.439,.781],[.439,.781],[.439,.781],[.402,.776],[.402,.776],[.402,.776],[.402,.776],[.399,.774],[.399,.774],[.399,.774],[.4,.785],[.416,.942],[.416,.942],[.416,.942],[.416,.942],[.416,.942],[.416,.942],[.416,.942],[.416,.942],[.416,.942],[.416,.942],[.351,1.004]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.575,.877],a:.089},{h:[[[.137,.488],[.137,.488],[.194,.53],[.194,.53],[.194,.53],[.194,.53],[.194,.53],[.254,.636],[.254,.636],[.254,.636],[.369,.753],[.369,.753],[.369,.753],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.362,.729],[.367,.707],[.367,.707],[.367,.707],[.367,.707],[.367,.707],[.367,.707],[.393,.679],[.393,.679],[.393,.679],[.393,.679],[.393,.679],[.422,.665],[.592,.58],[.592,.58],[.626,.56],[.626,.56],[.626,.56],[.586,.546],[.586,.546],[.586,.546],[.586,.546],[.586,.546],[.586,.546],[.586,.546],[.555,.503],[.49,.41],[.49,.41],[.49,.41],[.392,.343],[.392,.343],[.392,.343],[.385,.347],[.385,.347],[.241,.414],[.241,.414],[.171,.456],[.171,.456],[.171,.456],[.137,.488]]],d:[[1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.373,.526],a:.096},{h:[[[.137,.488],[.137,.488],[.114,.51],[.114,.51],[.114,.51],[.083,.557],[.083,.557],[.083,.557],[.064,.612],[.064,.612],[.064,.612],[.059,.643],[.059,.643],[.059,.643],[.059,.714],[.059,.714],[.059,.714],[.076,.785],[.076,.785],[.076,.785],[.091,.819],[.091,.819],[.091,.819],[.132,.881],[.132,.881],[.132,.881],[.188,.933],[.188,.933],[.188,.933],[.257,.974],[.257,.974],[.295,.99],[.295,.99],[.351,1.004],[.351,1.004],[.351,1.004],[.416,.942],[.416,.942],[.416,.942],[.4,.785],[.399,.774],[.399,.774],[.399,.774],[.383,.767],[.383,.767],[.383,.767],[.383,.767],[.379,.763],[.369,.754],[.369,.754],[.369,.754],[.369,.754],[.369,.754],[.369,.754],[.369,.753],[.369,.753],[.369,.753],[.254,.636],[.254,.636],[.254,.636],[.254,.636],[.194,.53],[.194,.53],[.194,.53],[.137,.488]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.226,.769],a:.109},{h:[[[.028,.04],[.028,.04],[.039,.107],[.073,.309],[.073,.309],[.073,.309],[.104,.328],[.104,.328],[.104,.328],[.162,.288],[.162,.288],[.224,.255],[.224,.255],[.241,.249],[.287,.23],[.287,.23],[.343,.215],[.343,.215],[.343,.215],[.391,.21],[.391,.21],[.391,.21],[.434,.215],[.434,.215],[.434,.215],[.434,.215],[.434,.215],[.461,.231],[.461,.231],[.461,.231],[.461,.231],[.461,.231],[.461,.231],[.461,.231],[.472,.253],[.472,.253],[.472,.253],[.472,.253],[.472,.253],[.472,.253],[.472,.253],[.468,.286],[.468,.286],[.468,.286],[.468,.286],[.468,.286],[.468,.286],[.468,.286],[.44,.316],[.44,.316],[.44,.316],[.44,.316],[.392,.343],[.392,.343],[.392,.343],[.49,.41],[.49,.41],[.49,.41],[.49,.41],[.49,.41],[.555,.503],[.555,.503],[.555,.503],[.563,.34],[.563,.34],[.563,.34],[.563,.34],[.617,.182],[.617,.182],[.617,.182],[.625,.052],[.625,.052],[.625,.052],[.581,.026],[.581,.026],[.542,.01],[.542,.01],[.455,-.011],[.455,-.011],[.455,-.011],[.359,-.019],[.359,-.019],[.23,-.009],[.23,-.009],[.096,.019],[.096,.019],[.028,.04]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.346,.157],a:.166}]},Ş:{en:.816,k:[[[[.25,-.117],[.257,-.067],[.013,-.013],[-.024,.023],[.027,.34],[.105,.383],[.304,.283],[.411,.268],[.16,.397],[.068,.48],[.021,.562],[.005,.631],[.006,.726],[.027,.81],[.068,.887],[.125,.952],[.231,1.022],[.318,1.054],[.424,1.072],[.536,1.071],[.78,1.017],[.815,.98],[.816,.954],[.755,.678],[.667,.639],[.501,.713],[.43,.722],[.716,.567],[.799,.468],[.829,.388],[.833,.278],[.815,.199],[.752,.087],[.679,.02],[.528,-.051],[.579,-.089],[.612,-.146],[.617,-.216],[.599,-.272],[.533,-.341],[.436,-.374],[.332,-.37],[.254,-.347],[.203,-.31],[.198,-.276],[.215,-.16]]]],b:[[[[.713,.713],[.669,.694],[.566,.747],[.517,.766],[.455,.78],[.402,.776],[.375,.761],[.365,.747],[.362,.73],[.367,.707],[.393,.679],[.641,.553],[.684,.522],[.722,.484],[.754,.437],[.774,.382],[.781,.318],[.778,.281],[.762,.212],[.747,.179],[.706,.118],[.68,.091],[.651,.067],[.581,.026],[.5,-.002],[.453,-.012],[.444,-.065],[.522,-.111],[.542,-.129],[.559,-.158],[.564,-.18],[.562,-.214],[.548,-.253],[.535,-.27],[.499,-.298],[.477,-.308],[.424,-.32],[.335,-.316],[.279,-.298],[.252,-.284],[.269,-.168],[.281,-.164],[.32,-.191],[.367,-.207],[.39,-.204],[.398,-.193],[.398,-.18],[.387,-.166],[.303,-.121],[.323,-.017],[.23,-.009],[.164,.003],[.028,.04],[.073,.309],[.104,.328],[.162,.288],[.224,.255],[.287,.23],[.368,.211],[.407,.211],[.445,.22],[.461,.231],[.47,.245],[.472,.274],[.461,.297],[.44,.316],[.192,.441],[.151,.472],[.114,.51],[.083,.557],[.072,.583],[.059,.643],[.059,.714],[.076,.785],[.11,.851],[.158,.908],[.221,.954],[.257,.974],[.336,1.002],[.424,1.017],[.53,1.016],[.588,1.01],[.704,.984],[.762,.964]]]],p:[{h:[[[.028,.04],[.028,.04],[.049,.17],[.073,.309],[.073,.309],[.073,.309],[.104,.328],[.104,.328],[.104,.328],[.162,.288],[.162,.288],[.224,.255],[.224,.255],[.229,.253],[.285,.231],[.285,.231],[.285,.231],[.194,.056],[.194,.056],[.194,.056],[.144,.008],[.144,.008],[.144,.008],[.028,.04]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1]],m:[.14,.163],a:.05},{h:[[[.232,.961],[.232,.961],[.254,.934],[.254,.934],[.254,.934],[.276,.693],[.276,.693],[.276,.693],[.276,.692],[.348,.52],[.348,.52],[.391,.416],[.391,.416],[.394,.408],[.412,.364],[.412,.364],[.412,.364],[.393,.34],[.393,.34],[.393,.34],[.36,.357],[.192,.441],[.192,.441],[.192,.441],[.151,.472],[.151,.472],[.151,.472],[.114,.51],[.114,.51],[.114,.51],[.083,.557],[.083,.557],[.083,.557],[.072,.583],[.072,.583],[.072,.583],[.059,.643],[.059,.643],[.059,.643],[.059,.714],[.059,.714],[.059,.714],[.076,.785],[.076,.785],[.076,.785],[.11,.851],[.11,.851],[.11,.851],[.158,.908],[.158,.908],[.158,.908],[.221,.954],[.221,.954],[.221,.954],[.232,.961]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.211,.637],a:.11},{h:[[[.539,.011],[.5,-.002],[.453,-.012],[.444,-.065],[.522,-.111],[.542,-.129],[.559,-.158],[.564,-.18],[.562,-.214],[.548,-.253],[.535,-.27],[.499,-.298],[.477,-.308],[.424,-.32],[.335,-.316],[.279,-.298],[.252,-.284],[.269,-.168],[.281,-.164],[.32,-.191],[.367,-.207],[.39,-.204],[.398,-.193],[.398,-.18],[.387,-.166],[.303,-.121],[.323,-.017],[.23,-.009],[.164,.003],[.144,.008],[.194,.056],[.285,.231],[.287,.23],[.368,.211],[.407,.211],[.445,.22],[.461,.231],[.463,.235],[.477,.2]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,0,0]],m:[.384,-.043],a:.131},{h:[[[.393,.34],[.393,.34],[.393,.34],[.393,.34],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.394,.408],[.394,.408],[.394,.408],[.491,.567],[.491,.567],[.491,.567],[.533,.608],[.533,.608],[.533,.608],[.629,.559],[.629,.559],[.629,.559],[.629,.559],[.641,.553],[.641,.553],[.641,.553],[.641,.553],[.684,.522],[.684,.522],[.684,.522],[.684,.522],[.722,.484],[.722,.484],[.722,.484],[.722,.484],[.754,.437],[.754,.437],[.754,.437],[.754,.437],[.754,.437],[.774,.382],[.774,.382],[.774,.382],[.774,.382],[.781,.318],[.781,.318],[.781,.318],[.781,.318],[.778,.281],[.778,.281],[.778,.281],[.778,.281],[.762,.212],[.762,.212],[.762,.212],[.762,.212],[.747,.179],[.747,.179],[.747,.179],[.747,.179],[.706,.118],[.706,.118],[.706,.118],[.706,.118],[.68,.091],[.68,.091],[.68,.091],[.68,.091],[.651,.067],[.651,.067],[.651,.067],[.651,.067],[.581,.026],[.581,.026],[.581,.026],[.581,.026],[.539,.011],[.539,.011],[.539,.011],[.539,.011],[.539,.011],[.477,.2],[.477,.2],[.477,.2],[.477,.2],[.463,.235],[.463,.235],[.463,.235],[.463,.235],[.463,.235],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.461,.297],[.461,.297],[.461,.297],[.461,.297],[.461,.297],[.461,.297],[.461,.297],[.461,.297],[.44,.316],[.44,.316],[.44,.316],[.44,.316],[.44,.316],[.44,.316],[.44,.316],[.429,.321],[.393,.34]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.596,.322],a:.147},{h:[[[.232,.961],[.232,.961],[.257,.974],[.257,.974],[.336,1.002],[.336,1.002],[.336,1.002],[.424,1.017],[.424,1.017],[.424,1.017],[.53,1.016],[.53,1.016],[.588,1.01],[.588,1.01],[.704,.984],[.704,.984],[.762,.964],[.762,.964],[.762,.964],[.719,.745],[.719,.745],[.719,.745],[.719,.745],[.718,.741],[.713,.713],[.713,.713],[.713,.713],[.713,.713],[.713,.713],[.692,.704],[.669,.694],[.669,.694],[.669,.694],[.669,.694],[.669,.694],[.639,.71],[.639,.71],[.639,.71],[.639,.71],[.566,.747],[.566,.747],[.517,.766],[.517,.766],[.455,.78],[.455,.78],[.455,.78],[.455,.78],[.402,.776],[.402,.776],[.402,.776],[.402,.776],[.402,.776],[.375,.761],[.375,.761],[.375,.761],[.375,.761],[.375,.761],[.375,.761],[.365,.747],[.365,.747],[.365,.747],[.365,.747],[.365,.747],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.367,.707],[.367,.707],[.367,.707],[.367,.707],[.367,.707],[.367,.707],[.393,.679],[.393,.679],[.393,.679],[.393,.679],[.533,.608],[.533,.608],[.533,.608],[.491,.567],[.491,.567],[.491,.567],[.491,.567],[.394,.408],[.394,.408],[.394,.408],[.391,.416],[.391,.416],[.348,.52],[.276,.693],[.276,.693],[.276,.693],[.254,.934],[.254,.934],[.254,.934],[.254,.934],[.254,.934],[.254,.934],[.254,.934],[.232,.961]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.478,.81],a:.163}]},T:{en:.802,k:[[[[.836,1.012],[.848,.974],[.822,.722],[.774,.698],[.607,.705],[.606,-.026],[.558,-.055],[.221,-.047],[.194,.003],[.209,.295],[.203,.705],[.033,.698],[.009,.702],[-.029,.739],[-.042,.778],[-.017,1.03],[.029,1.055],[.776,1.055],[.8,1.049]]]],b:[[[[.793,.978],[.776,.753],[.553,.762],[.546,.325],[.558,0],[.249,0],[.264,.294],[.257,.762],[.031,.753],[.012,.774],[.029,1],[.776,1]]]],p:[{h:[[[.237,.761],[.031,.753],[.012,.774],[.029,1],[.194,1],[.196,.988],[.223,.867],[.234,.764]]],d:[[1,1,1,1,0,0,0,1]],m:[.119,.872],a:.048},{h:[[[.249,0],[.249,0],[.255,.124],[.255,.124],[.255,.124],[.442,.19],[.442,.19],[.442,.19],[.442,.19],[.442,.19],[.515,.255],[.531,.27],[.531,.27],[.531,.27],[.547,.281],[.547,.281],[.547,.281],[.558,0],[.558,0],[.558,0],[.249,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1]],m:[.423,.098],a:.056},{h:[[[.255,.124],[.264,.294],[.257,.736],[.257,.736],[.344,.631],[.344,.506],[.468,.363],[.515,.255],[.442,.19]]],d:[[1,1,1,0,0,0,0,0,0]],m:[.347,.366],a:.08},{h:[[[.194,1],[.194,1],[.776,1],[.776,1],[.776,1],[.793,.978],[.793,.978],[.793,.978],[.791,.953],[.791,.953],[.791,.953],[.718,.91],[.718,.91],[.718,.91],[.595,.808],[.595,.808],[.595,.808],[.415,.785],[.415,.785],[.415,.785],[.257,.736],[.257,.736],[.257,.736],[.257,.736],[.257,.737],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.256,.762],[.256,.762],[.256,.762],[.256,.762],[.237,.761],[.237,.761],[.237,.761],[.234,.764],[.234,.764],[.234,.764],[.223,.867],[.223,.867],[.196,.988],[.196,.988],[.194,1]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.454,.9],a:.106},{h:[[[.791,.953],[.776,.753],[.553,.762],[.546,.325],[.547,.281],[.531,.27],[.515,.255],[.468,.363],[.344,.506],[.344,.631],[.257,.736],[.415,.785],[.595,.808],[.718,.91]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0]],m:[.506,.639],a:.116}]},U:{en:1.009,k:[[[[.623,1.055],[.966,1.047],[.993,.999],[.981,.333],[.96,.198],[.897,.081],[.785,-.01],[.656,-.057],[.571,-.07],[.409,-.07],[.326,-.057],[.202,-.01],[.147,.028],[.064,.128],[.024,.258],[.023,1.027],[.071,1.055],[.382,1.055],[.43,1.027],[.424,.35],[.433,.307],[.479,.282],[.561,.295],[.581,.352],[.575,1.027]]]],b:[[[[.938,1],[.926,.334],[.921,.269],[.907,.21],[.884,.158],[.852,.112],[.811,.073],[.762,.04],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.225,.04],[.179,.073],[.14,.112],[.111,.158],[.09,.21],[.078,.269],[.076,.334],[.08,.493],[.071,1],[.382,1],[.369,.346],[.378,.297],[.387,.277],[.412,.248],[.43,.238],[.474,.227],[.552,.231],[.591,.248],[.606,.261],[.626,.297],[.636,.346],[.637,.376],[.623,1]]]],p:[{h:[[[.071,1],[.071,1],[.382,1],[.382,1],[.382,1],[.377,.749],[.377,.749],[.377,.749],[.333,.721],[.333,.721],[.327,.718],[.242,.669],[.242,.669],[.079,.586],[.079,.586],[.079,.586],[.071,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.215,.83],a:.102},{h:[[[.931,.597],[.926,.334],[.921,.269],[.907,.21],[.884,.158],[.852,.112],[.811,.073],[.787,.056],[.751,.107],[.68,.271],[.635,.338],[.636,.346],[.637,.376],[.635,.473],[.707,.496],[.897,.58]]],d:[[1,1,1,1,1,1,1,0,0,0,1,1,1,0,0,0]],m:[.798,.342],a:.106},{h:[[[.079,.586],[.079,.586],[.242,.669],[.242,.669],[.327,.718],[.333,.721],[.333,.721],[.377,.749],[.377,.749],[.377,.749],[.374,.629],[.369,.364],[.369,.364],[.369,.364],[.35,.354],[.35,.354],[.35,.354],[.35,.354],[.35,.354],[.256,.247],[.256,.247],[.256,.247],[.101,.184],[.101,.184],[.101,.184],[.09,.21],[.09,.21],[.09,.21],[.078,.269],[.078,.269],[.078,.269],[.076,.334],[.076,.334],[.08,.493],[.08,.493],[.079,.586]]],d:[[1,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.225,.458],a:.12},{h:[[[.623,1],[.623,1],[.938,1],[.938,1],[.938,1],[.931,.597],[.931,.597],[.931,.597],[.897,.58],[.897,.58],[.707,.496],[.707,.496],[.635,.473],[.635,.473],[.635,.473],[.625,.893],[.623,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1]],m:[.775,.766],a:.144},{h:[[[.787,.056],[.762,.04],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.225,.04],[.179,.073],[.14,.112],[.111,.158],[.101,.184],[.256,.247],[.35,.354],[.369,.364],[.369,.346],[.378,.297],[.387,.277],[.412,.248],[.43,.238],[.474,.227],[.552,.231],[.591,.248],[.606,.261],[.626,.297],[.635,.338],[.68,.271],[.751,.107]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.451,.133],a:.152}]},Ü:{en:1.009,k:[[[[.981,.333],[.96,.198],[.929,.127],[.842,.027],[.728,-.036],[.577,-.069],[.403,-.069],[.264,-.038],[.147,.028],[.064,.128],[.024,.258],[.023,1.027],[.071,1.055],[.382,1.055],[.43,1.027],[.426,.331],[.446,.294],[.501,.281],[.558,.294],[.578,.331],[.575,1.027],[.623,1.055],[.966,1.047],[.993,.999]]],[[[.501,1.125],[.459,1.086],[.386,1.059],[.313,1.059],[.231,1.094],[.194,1.137],[.174,1.192],[.173,1.279],[.209,1.364],[.292,1.423],[.38,1.432],[.454,1.412],[.508,1.366],[.59,1.423],[.697,1.43],[.753,1.412],[.806,1.366],[.837,1.289],[.839,1.227],[.82,1.157],[.773,1.097],[.707,1.063],[.626,1.058],[.559,1.075]]]],b:[[[[.926,.334],[.921,.269],[.907,.21],[.884,.158],[.852,.112],[.811,.073],[.762,.04],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.225,.04],[.179,.073],[.14,.112],[.111,.158],[.09,.21],[.078,.269],[.076,.334],[.08,.493],[.071,1],[.382,1],[.368,.376],[.372,.319],[.387,.277],[.412,.248],[.45,.231],[.501,.226],[.552,.231],[.591,.248],[.617,.277],[.633,.319],[.637,.376],[.623,1],[.938,1]]],[[[.485,1.227],[.474,1.184],[.464,1.165],[.435,1.136],[.397,1.117],[.375,1.113],[.327,1.113],[.287,1.123],[.271,1.133],[.245,1.159],[.229,1.195],[.226,1.264],[.237,1.307],[.248,1.326],[.277,1.355],[.315,1.373],[.384,1.377],[.423,1.367],[.454,1.345],[.466,1.331],[.475,1.315],[.486,1.275]]],[[[.784,1.227],[.772,1.184],[.762,1.165],[.733,1.136],[.696,1.117],[.673,1.113],[.626,1.113],[.586,1.123],[.569,1.133],[.543,1.159],[.528,1.195],[.524,1.264],[.536,1.307],[.546,1.326],[.575,1.355],[.613,1.373],[.682,1.377],[.721,1.367],[.752,1.345],[.764,1.331],[.773,1.315],[.784,1.275]]]],p:[{h:[[[.761,.039],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.258,.024],[.378,.188],[.538,.219],[.572,.24],[.575,.241],[.705,.142]]],d:[[1,1,1,1,1,1,1,1,0,0,1,1,0,0]],m:[.515,.091],a:.085},{h:[[[.926,.334],[.921,.269],[.907,.21],[.884,.158],[.852,.112],[.811,.073],[.762,.04],[.761,.039],[.705,.142],[.575,.241],[.591,.248],[.599,.257],[.67,.301],[.818,.458],[.93,.563]]],d:[[1,1,1,1,1,1,1,0,0,1,1,0,0,0,1]],m:[.798,.278],a:.087},{h:[[[.071,1],[.071,1],[.382,1],[.382,1],[.382,1],[.377,.777],[.377,.777],[.377,.777],[.345,.74],[.345,.74],[.345,.74],[.217,.689],[.141,.659],[.141,.659],[.078,.639],[.078,.639],[.078,.639],[.075,.803],[.071,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.216,.846],a:.093},{h:[[[.599,.257],[.599,.257],[.617,.277],[.617,.277],[.617,.277],[.617,.277],[.618,.277],[.633,.319],[.633,.319],[.633,.319],[.633,.319],[.637,.376],[.637,.376],[.626,.876],[.623,1],[.623,1],[.623,1],[.938,1],[.938,1],[.938,1],[.93,.563],[.93,.563],[.93,.563],[.818,.458],[.818,.458],[.67,.301],[.67,.301],[.67,.301],[.599,.257]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.769,.706],a:.177},{h:[[[.078,.639],[.078,.639],[.141,.659],[.141,.659],[.217,.689],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.377,.777],[.377,.777],[.377,.777],[.37,.46],[.368,.376],[.368,.376],[.372,.319],[.372,.319],[.372,.319],[.372,.319],[.387,.277],[.387,.277],[.387,.277],[.387,.277],[.387,.277],[.412,.248],[.412,.248],[.412,.248],[.412,.248],[.412,.248],[.45,.231],[.45,.231],[.45,.231],[.45,.231],[.501,.226],[.501,.226],[.501,.226],[.552,.231],[.552,.231],[.552,.231],[.552,.231],[.572,.24],[.572,.24],[.572,.24],[.538,.219],[.538,.219],[.538,.219],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.258,.024],[.258,.024],[.258,.024],[.225,.04],[.225,.04],[.225,.04],[.179,.073],[.179,.073],[.179,.073],[.14,.112],[.14,.112],[.14,.112],[.111,.158],[.111,.158],[.111,.158],[.09,.21],[.09,.21],[.09,.21],[.078,.269],[.078,.269],[.078,.269],[.076,.334],[.076,.334],[.08,.493],[.08,.493],[.078,.639]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.239,.39],a:.181},{h:[[[.485,1.227],[.474,1.184],[.464,1.165],[.435,1.136],[.397,1.117],[.375,1.113],[.327,1.113],[.287,1.123],[.271,1.133],[.245,1.159],[.229,1.195],[.226,1.264],[.237,1.307],[.248,1.326],[.277,1.355],[.315,1.373],[.384,1.377],[.423,1.367],[.454,1.345],[.466,1.331],[.475,1.315],[.486,1.275]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.356,1.245],a:.056},{h:[[[.784,1.227],[.772,1.184],[.762,1.165],[.733,1.136],[.696,1.117],[.673,1.113],[.626,1.113],[.586,1.123],[.569,1.133],[.543,1.159],[.528,1.195],[.524,1.264],[.536,1.307],[.546,1.326],[.575,1.355],[.613,1.373],[.682,1.377],[.721,1.367],[.752,1.345],[.764,1.331],[.773,1.315],[.784,1.275]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.654,1.245],a:.056}]},V:{en:.951,k:[[[[.478,.477],[.571,.827],[.609,1.032],[.654,1.055],[.957,1.055],[1.001,1.033],[1.009,.984],[.706,-.016],[.687,-.044],[.654,-.055],[.28,-.055],[.246,-.044],[.227,-.015],[-.047,.985],[-.038,1.033],[.006,1.055],[.32,1.055],[.364,1.033]]]],b:[[[[.654,0],[.28,0],[.006,1],[.32,1],[.348,.835],[.464,.277],[.482,.277],[.624,.816],[.654,1],[.957,1]]]],p:[{h:[[[.36,.14],[.358,.223],[.414,.301],[.448,.354],[.464,.277],[.482,.277],[.533,.468],[.623,.552],[.795,.698],[.877,.736],[.791,.454],[.74,.423],[.627,.317],[.47,.221],[.376,.158]]],d:[[0,0,0,1,1,1,0,0,0,1,0,0,0,0,0]],m:[.636,.445],a:.089},{h:[[[.269,.04],[.269,.04],[.283,.051],[.283,.051],[.283,.051],[.36,.14],[.376,.158],[.376,.158],[.376,.158],[.47,.221],[.47,.221],[.627,.317],[.627,.317],[.627,.317],[.74,.423],[.74,.423],[.74,.423],[.791,.454],[.791,.454],[.791,.454],[.654,0],[.654,0],[.654,0],[.448,0],[.28,0],[.28,0],[.28,0],[.269,.04]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.552,.155],a:.103},{h:[[[.006,1],[.006,1],[.078,1],[.078,1],[.078,1],[.078,1],[.078,1],[.12,.866],[.12,.866],[.12,.866],[.12,.866],[.185,.762],[.185,.762],[.185,.762],[.24,.588],[.24,.588],[.295,.397],[.295,.397],[.295,.397],[.295,.397],[.356,.303],[.356,.303],[.356,.303],[.358,.223],[.36,.14],[.36,.14],[.36,.14],[.283,.051],[.283,.051],[.283,.051],[.269,.04],[.269,.04],[.269,.04],[.244,.131],[.006,1]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.202,.501],a:.106},{h:[[[.533,.468],[.624,.816],[.654,1],[.957,1],[.877,.736],[.795,.698],[.623,.552]]],d:[[1,1,1,1,0,0,0]],m:[.741,.805],a:.107},{h:[[[.078,1],[.32,1],[.348,.835],[.448,.354],[.414,.301],[.358,.223],[.356,.303],[.295,.397],[.24,.588],[.185,.762],[.12,.866],[.078,1]]],d:[[1,1,1,0,0,0,0,0,0,0,0,1]],m:[.288,.687],a:.123}]},Y:{en:.918,k:[[[[.463,.737],[.602,1.045],[.634,1.055],[.949,1.055],[.996,1.028],[.998,.974],[.648,.307],[.651,-.026],[.603,-.055],[.294,-.055],[.265,-.047],[.239,.003],[.253,.298],[-.062,.977],[-.059,1.03],[-.012,1.055],[.312,1.055],[.345,1.044],[.365,1.016]]]],b:[[[[.59,.263],[.603,0],[.294,0],[.309,.263],[.308,.311],[-.012,1],[.312,1],[.337,.917],[.45,.615],[.468,.615],[.598,.906],[.634,1],[.949,1],[.594,.321]]]],p:[{h:[[[.308,.306],[.308,.311],[.197,.549],[.261,.568],[.424,.611],[.447,.622],[.45,.615],[.454,.615],[.485,.492],[.509,.457],[.434,.392]]],d:[[1,1,0,0,0,1,1,0,0,0,0]],m:[.357,.479],a:.055},{h:[[[.454,.615],[.454,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.478,.638],[.478,.638],[.478,.638],[.533,.664],[.533,.664],[.654,.713],[.654,.713],[.796,.755],[.809,.758],[.809,.758],[.825,.764],[.825,.764],[.825,.764],[.598,.33],[.598,.33],[.598,.33],[.509,.457],[.485,.492],[.485,.492],[.485,.492],[.454,.615]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,1]],m:[.618,.571],a:.073},{h:[[[.478,.638],[.478,.638],[.598,.906],[.598,.906],[.634,1],[.634,1],[.634,1],[.949,1],[.949,1],[.949,1],[.832,.776],[.825,.764],[.825,.764],[.825,.764],[.809,.758],[.809,.758],[.796,.755],[.654,.713],[.654,.713],[.533,.664],[.533,.664],[.478,.638]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.714,.854],a:.087},{h:[[[.59,.263],[.603,0],[.294,0],[.309,.263],[.308,.306],[.434,.392],[.509,.457],[.598,.33],[.594,.321]]],d:[[1,1,1,1,0,0,0,1,1]],m:[.455,.191],a:.112},{h:[[[-.012,1],[-.012,1],[.312,1],[.312,1],[.312,1],[.337,.917],[.337,.917],[.347,.889],[.383,.795],[.447,.622],[.447,.622],[.447,.622],[.424,.611],[.424,.611],[.424,.611],[.261,.568],[.261,.568],[.197,.549],[.197,.549],[.197,.549],[-.012,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.229,.796],a:.125}]},Z:{en:.881,k:[[[[.887,.779],[.875,.745],[.518,.284],[.841,.298],[.891,.273],[.909,.223],[.875,-.039],[.828,-.063],[.201,-.055],[.047,-.064],[-.004,-.038],[-.012,.212],[-0,.245],[.364,.716],[.052,.701],[.007,.72],[-.018,.773],[.013,1.035],[.06,1.06],[.859,1.049],[.887,1.002]]]],b:[[[[.832,.779],[.406,.229],[.655,.229],[.845,.243],[.855,.229],[.83,-.008],[.555,0],[.199,0],[.043,-.009],[.043,.212],[.476,.771],[.233,.771],[.048,.756],[.037,.768],[.059,1.005],[.291,1],[.832,1.002]]]],p:[{h:[[[.7,.608],[.433,.263],[.396,.316],[.305,.424],[.473,.57]]],d:[[1,0,0,0,0]],m:[.483,.456],a:.056},{h:[[[.458,.229],[.655,.229],[.845,.243],[.855,.229],[.83,-.008],[.555,0],[.486,0],[.494,.179]]],d:[[1,1,1,1,1,1,0,0]],m:[.668,.117],a:.084},{h:[[[.037,.768],[.037,.768],[.055,.96],[.059,1.005],[.059,1.005],[.059,1.005],[.291,1],[.291,1],[.704,1.001],[.704,1.001],[.704,1.001],[.569,.895],[.569,.895],[.446,.814],[.446,.814],[.393,.771],[.393,.771],[.393,.771],[.233,.771],[.233,.771],[.15,.764],[.048,.756],[.048,.756],[.048,.756],[.037,.768]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1]],m:[.304,.896],a:.117},{h:[[[.832,.779],[.7,.608],[.473,.57],[.305,.424],[.277,.457],[.271,.506],[.476,.771],[.393,.771],[.446,.814],[.569,.895],[.704,1.001],[.832,1.002]]],d:[[1,0,0,0,0,1,1,0,0,0,1,1]],m:[.595,.743],a:.146},{h:[[[.043,.212],[.043,.212],[.083,.263],[.271,.506],[.271,.506],[.271,.506],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.305,.424],[.396,.316],[.396,.316],[.433,.263],[.433,.263],[.433,.263],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.458,.229],[.458,.229],[.458,.229],[.494,.179],[.494,.179],[.494,.179],[.486,0],[.486,0],[.486,0],[.199,0],[.199,-0],[.043,-.009],[.043,-.009],[.043,-.009],[.043,.212]]],d:[[1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1]],m:[.261,.182],a:.154}]},Q:{en:1.022,k:[[[[.876,.073],[1.153,-.042],[1.196,-.098],[1.193,-.147],[1.108,-.28],[1.035,-.357],[1,-.377],[.948,-.376],[.746,-.262],[.487,-.073],[.388,-.067],[.236,-.023],[.16,.024],[.101,.079],[.053,.144],[-.007,.291],[-.024,.388],[-.023,.583],[.025,.774],[.066,.852],[.177,.97],[.251,1.015],[.342,1.05],[.432,1.068],[.614,1.068],[.782,1.019],[.908,.923],[.956,.859],[1.016,.714],[1.033,.618],[1.036,.461],[1.019,.339],[.983,.228],[.928,.131]],[[.528,.266],[.578,.286],[.596,.338],[.599,.583],[.585,.66],[.565,.7],[.481,.715],[.431,.696],[.414,.644],[.411,.398],[.424,.322],[.444,.282]]]],b:[[[[1.12,-.166],[1.063,-.248],[1.031,-.284],[.997,-.317],[.975,-.328],[.773,-.214],[.679,-.152],[.507,-.019],[.399,-.013],[.324,.002],[.256,.028],[.197,.065],[.145,.112],[.102,.169],[.069,.234],[.045,.308],[.031,.391],[.026,.482],[.031,.58],[.047,.669],[.073,.748],[.11,.818],[.157,.879],[.213,.929],[.279,.968],[.353,.996],[.436,1.013],[.527,1.019],[.61,1.013],[.686,.998],[.753,.972],[.812,.936],[.864,.889],[.907,.834],[.94,.769],[.964,.697],[.978,.615],[.983,.526],[.981,.462],[.964,.347],[.93,.245],[.881,.159],[.816,.089],[.777,.06],[.921,-.009],[1.133,-.093],[1.145,-.121]],[[.533,.211],[.572,.218],[.601,.231],[.623,.253],[.639,.285],[.65,.328],[.656,.386],[.658,.507],[.653,.589],[.638,.677],[.61,.733],[.597,.745],[.566,.762],[.524,.77],[.476,.77],[.437,.764],[.408,.75],[.386,.729],[.37,.697],[.359,.654],[.353,.597],[.351,.475],[.356,.392],[.371,.304],[.399,.249],[.412,.236],[.444,.22],[.485,.211]]]],p:[{h:[[[.641,.661],[.641,.661],[.711,.695],[.711,.695],[.711,.695],[.711,.695],[.838,.825],[.838,.825],[.838,.825],[.902,.84],[.902,.84],[.902,.84],[.907,.834],[.907,.834],[.907,.834],[.94,.769],[.94,.769],[.94,.769],[.964,.697],[.964,.697],[.978,.615],[.978,.615],[.983,.526],[.983,.526],[.981,.462],[.981,.462],[.981,.462],[.964,.347],[.964,.347],[.964,.347],[.939,.272],[.939,.272],[.939,.272],[.92,.292],[.92,.292],[.872,.332],[.745,.437],[.745,.437],[.658,.5],[.658,.5],[.658,.5],[.658,.507],[.658,.507],[.653,.589],[.653,.589],[.641,.661]]],d:[[1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1]],m:[.839,.572],a:.122},{h:[[[.069,.233],[.069,.234],[.045,.308],[.031,.391],[.026,.482],[.031,.58],[.047,.669],[.073,.748],[.11,.818],[.145,.863],[.253,.791],[.367,.683],[.359,.654],[.353,.597],[.351,.475],[.354,.422],[.315,.373],[.184,.316]]],d:[[1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,0,0,0]],m:[.184,.551],a:.148},{h:[[[.145,.863],[.157,.879],[.213,.929],[.279,.968],[.353,.996],[.436,1.013],[.527,1.019],[.61,1.013],[.686,.998],[.753,.972],[.812,.936],[.864,.889],[.902,.84],[.838,.825],[.711,.695],[.641,.661],[.638,.677],[.61,.733],[.597,.745],[.566,.762],[.524,.77],[.476,.77],[.437,.764],[.408,.75],[.386,.729],[.37,.697],[.367,.683],[.253,.791]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0]],m:[.527,.865],a:.16},{h:[[[1.12,-.166],[1.063,-.248],[1.031,-.284],[.997,-.317],[.975,-.328],[.773,-.214],[.679,-.152],[.507,-.019],[.495,-.018],[.526,.039],[.706,.13],[.85,.295],[.872,.332],[.92,.292],[.939,.272],[.93,.245],[.881,.159],[.816,.089],[.777,.06],[.921,-.009],[1.133,-.093],[1.145,-.121]]],d:[[1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1]],m:[.831,-.049],a:.17},{h:[[[.495,-.018],[.399,-.013],[.324,.002],[.256,.028],[.197,.065],[.145,.112],[.102,.169],[.069,.233],[.184,.316],[.315,.373],[.354,.422],[.356,.392],[.371,.304],[.399,.249],[.412,.236],[.444,.22],[.485,.211],[.533,.211],[.572,.218],[.601,.231],[.623,.253],[.639,.285],[.65,.328],[.656,.386],[.658,.5],[.745,.437],[.872,.332],[.85,.295],[.706,.13],[.526,.039]]],d:[[1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0]],m:[.457,.201],a:.184}]},W:{en:1.413,k:[[[[.456,.526],[.517,.767],[.467,.988],[.47,1.02],[.49,1.045],[.521,1.055],[.833,1.055],[.878,1.031],[.972,.522],[1.084,1.032],[1.128,1.055],[1.413,1.055],[1.457,1.033],[1.465,.984],[1.17,-.016],[1.15,-.044],[1.117,-.055],[.766,-.05],[.737,-.014],[.688,.172],[.644,-.013],[.614,-.05],[.261,-.055],[.218,-.034],[-.027,.987],[-.025,1.02],[-.005,1.045],[.026,1.055],[.326,1.055],[.372,1.031]]]],b:[[[[1.117,0],[.79,0],[.696,.362],[.677,.362],[.59,0],[.261,0],[.026,1],[.326,1],[.342,.845],[.439,.311],[.457,.311],[.573,.767],[.521,1],[.833,1],[.855,.815],[.96,.311],[.978,.311],[1.1,.827],[1.128,1],[1.413,1]]]],p:[{h:[[[.026,1],[.026,1],[.326,1],[.326,1],[.326,1],[.332,.939],[.342,.845],[.342,.845],[.375,.663],[.375,.663],[.375,.663],[.322,.578],[.322,.578],[.322,.578],[.159,.461],[.159,.461],[.159,.461],[.153,.459],[.153,.459],[.153,.459],[.026,1]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1]],m:[.209,.773],a:.126},{h:[[[.521,1],[.521,1],[.833,1],[.833,1],[.833,1],[.855,.815],[.855,.815],[.903,.584],[.903,.584],[.903,.584],[.807,.518],[.807,.518],[.807,.518],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.637,.563],[.637,.563],[.637,.563],[.553,.687],[.553,.687],[.553,.687],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.566,.799],[.521,1]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.715,.777],a:.135},{h:[[[.26,.007],[.153,.459],[.159,.461],[.322,.578],[.375,.663],[.439,.311],[.457,.311],[.553,.687],[.637,.563],[.783,.544],[.807,.518],[.753,.48],[.624,.347],[.518,.228],[.381,.07]]],d:[[1,1,0,0,1,1,1,0,0,0,0,0,0,0,0]],m:[.418,.36],a:.19},{h:[[[.979,.313],[.979,.313],[1.096,.808],[1.1,.827],[1.1,.827],[1.128,1],[1.128,1],[1.128,1],[1.413,1],[1.413,1],[1.413,1],[1.155,.126],[1.155,.126],[1.155,.126],[1.016,.255],[1.016,.255],[1.016,.255],[.979,.313]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[1.179,.618],a:.197},{h:[[[.26,.007],[.26,.007],[.381,.07],[.381,.07],[.381,.07],[.381,.07],[.381,.07],[.518,.228],[.518,.228],[.624,.347],[.624,.347],[.753,.48],[.753,.48],[.753,.48],[.807,.518],[.903,.584],[.903,.584],[.903,.584],[.95,.359],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.979,.313],[.979,.313],[.979,.313],[1.016,.255],[1.016,.255],[1.016,.255],[1.016,.255],[1.155,.126],[1.155,.126],[1.155,.126],[1.117,0],[1.117,0],[1.117,0],[.79,0],[.79,0],[.79,0],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.59,0],[.59,0],[.59,0],[.261,0],[.261,0],[.261,0],[.26,.007]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.791,.206],a:.215}]},X:{en:1.019,k:[[[[.772,.528],[1.057,.027],[1.057,-.028],[1.037,-.048],[.64,-.055],[.61,-.046],[.494,.177],[.363,-.046],[.02,-.055],[-.028,-.027],[-.027,.029],[.253,.481],[-.037,.972],[-.037,1.027],[-.017,1.048],[.382,1.055],[.412,1.046],[.525,.829],[.641,1.046],[.671,1.055],[1.022,1.047],[1.049,.999],[1.041,.971]]]],b:[[[[.708,.529],[1.009,0],[.64,0],[.587,.122],[.498,.284],[.383,.107],[.334,0],[.02,0],[.317,.481],[.011,1],[.382,1],[.436,.875],[.524,.717],[.624,.892],[.671,1],[.994,1]]]],p:[{h:[[[.14,.194],[.317,.481],[.213,.657],[.329,.716],[.398,.791],[.41,.775],[.487,.605],[.532,.451],[.505,.435],[.328,.362],[.175,.211]]],d:[[1,1,0,0,0,0,0,0,0,0,0]],m:[.363,.531],a:.085},{h:[[[.011,1],[.011,1],[.382,1],[.382,1],[.382,1],[.436,.875],[.436,.875],[.455,.84],[.455,.84],[.455,.84],[.409,.804],[.409,.804],[.409,.804],[.398,.791],[.329,.716],[.329,.716],[.329,.716],[.213,.657],[.213,.657],[.213,.657],[.011,1]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1]],m:[.247,.866],a:.092},{h:[[[.645,0],[.64,0],[.587,.122],[.498,.284],[.383,.107],[.334,0],[.02,0],[.14,.194],[.175,.211],[.328,.362],[.505,.435],[.532,.451],[.551,.386],[.578,.196],[.612,.078]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.323,.194],a:.12},{h:[[[.708,.529],[1.009,0],[.645,0],[.612,.078],[.578,.196],[.551,.386],[.532,.451],[.641,.515],[.784,.654]]],d:[[1,1,1,0,0,0,0,0,1]],m:[.732,.233],a:.149},{h:[[[.398,.791],[.398,.791],[.409,.804],[.409,.804],[.409,.804],[.455,.84],[.455,.84],[.455,.84],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.624,.892],[.624,.892],[.662,.979],[.671,1],[.671,1],[.671,1],[.994,1],[.994,1],[.994,1],[.784,.654],[.784,.654],[.784,.654],[.641,.515],[.641,.515],[.641,.515],[.532,.451],[.532,.451],[.532,.451],[.487,.605],[.487,.605],[.41,.775],[.41,.775],[.41,.775],[.398,.791]]],d:[[0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0]],m:[.685,.766],a:.152}]}};var Zu=[{x:0,t:"KeyQ Q ls|KeyW W ly|KeyE E lo|KeyR R li|KeyT T li|KeyY Y ri|KeyU U ri|KeyI I ro|KeyO O ry|KeyP P rs|BracketLeft Ğ rs|BracketRight Ü rs"},{x:.3,t:"KeyA A ls|KeyS S ly|KeyD D lo|KeyF F li|KeyG G li|KeyH H ri|KeyJ J ri|KeyK K ro|KeyL L ry|Semicolon Ş rs|Quote İ rs"},{x:.8,t:"KeyZ Z ls|KeyX X ly|KeyC C lo|KeyV V li|KeyB B li|KeyN N ri|KeyM M ri|Comma Ö ro|Period Ç ry"}],A3={s:"serçe",y:"yüzük",o:"orta",i:"işaret",b:"başparmak"},qi={},Yi={};Zu.forEach(i=>i.t.split("|").forEach(e=>{let[t,n,s]=e.split(" ");qi[n]={kod:t,k:s,parmak:(s[0]==="l"?"sol ":"sağ ")+A3[s[1]]},Yi[t]=n}));qi[" "]={kod:"Space",k:"rb",parmak:"başparmak"};Yi.Space=" ";var lr={bordo:{ad:"Bordo",ic:"#78183a",dis:"#12030a",zemin:"#54112a",vurgu:"#16e0cc",oz:"#f0fffc",kir:"#ff9db0"},lacivert:{ad:"Lâcivert",ic:"#1c3f9c",dis:"#040818",zemin:"#122a6c",vurgu:"#ff8a2b",oz:"#fff6e8",kir:"#9db8ff"},zumrut:{ad:"Zümrüt",ic:"#0f6a54",dis:"#02100c",zemin:"#0a4638",vurgu:"#ff5d79",oz:"#fff0f2",kir:"#a8ffe2"},erguvan:{ad:"Erguvan",ic:"#6a2092",dis:"#0e0316",zemin:"#471464",vurgu:"#5cf2ff",oz:"#f0feff",kir:"#e0a8ff"},siyah:{ad:"Kara",ic:"#3a3532",dis:"#060505",zemin:"#26221f",vurgu:"#ff4a2e",oz:"#fff3ec",kir:"#ffd9c0"}},at=(i,e)=>i+Math.random()*(e-i),ds=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),rn=(i,e,t)=>i+(e-i)*t,w3={kup:i=>1-(1-i)**3,dort:i=>1-(1-i)**4,ust:i=>i>=1?1:1-2**(-10*i),geri:(i,e=1.4)=>1+(e+1)*(i-1)**3+e*(i-1)**2},{kup:ar,dort:E3,ust:Yu,geri:Ku}=w3,or="#f1e6cf",va="#12060a";function $u(i,e){let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new N0({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.kayit});n.toneMapping=oa,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=as;let s=Math.min(devicePixelRatio||1,2);n.setPixelRatio(s);let r=new Ws,a=new cn(38,1,.1,120),o={ic:{value:new Ze},dis:{value:new Ze},vurgu:{value:new Ze},duz:{value:0},duzZ:{value:new Ze},duzH:{value:new Ze(or)},duzK:{value:new Ze(va)},ekran:{value:new fe(1,1)},guc:{value:0},nefes:{value:0},sis:{value:0}},l=`uniform vec3 ic,dis,vurgu,duzZ; uniform float duz,guc,nefes; uniform vec2 ekran;
    vec3 fon(vec2 f){ vec2 u=f/ekran; vec2 q=(u-vec2(.5,.60))*vec2(ekran.x/ekran.y>1.?1.05:.8,1.35); float d=length(q);
      vec3 c=mix(ic*(1.+.30*guc+.05*nefes),dis,smoothstep(.02,.80,d)); c+=vurgu*.055*guc*smoothstep(.5,.0,d);
      float g=fract(sin(dot(floor(f*.75),vec2(12.9898,78.233)))*43758.5453); c*=.965+.07*g; return c; }`,c=new On({uniforms:o,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:l+`void main(){ gl_FragColor=vec4(mix(fon(gl_FragCoord.xy),duzZ,duz),1.);
#include <colorspace_fragment>
}`}),h=new gt(new li(2,2),c);h.frustumCulled=!1,h.renderOrder=-10,r.add(h);function d(C,z,$){return C.onBeforeCompile=Q=>{Q.uniforms.duz=o.duz,Q.uniforms.duzR=z==="K"?o.duzK:o.duzH,Q.uniforms.duzK=o.duzK,Q.uniforms.vurguR=o.vurgu,$?.u&&Object.assign(Q.uniforms,$.u),Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
`+($?.ic?"attribute float ic; varying float vIc;":"")+"varying vec3 vK;").replace("#include <begin_vertex>",`#include <begin_vertex>
vK=position;`+($?.ic?"vIc=ic;":"")),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
uniform float duz; uniform vec3 duzR,duzK,vurguR; varying vec3 vK;`+($?.ic?"varying float vIc;":"")+($?.bas||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+($?.renk||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+($?.metal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+($?.isik||"")).replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+($?.son||"")+"if(duz>.5) gl_FragColor=vec4("+($?.ic?"mix(duzR,duzK,step(.5,vIc))":"duzR")+",1.);")},C.customProgramCacheKey=()=>z+($?.ad||""),C}let u=new Cn({roughness:.95,metalness:0});u.onBeforeCompile=C=>{Object.assign(C.uniforms,o),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;`+l).replace("#include <opaque_fragment>",`#include <opaque_fragment>
      float uz=smoothstep(1.5,9.,length(vec2(vD.x*.62,vD.z+2.))); gl_FragColor.rgb=mix(gl_FragColor.rgb,fon(gl_FragCoord.xy),uz); if(duz>.5) gl_FragColor.rgb=duzZ;`)},u.toneMapped=!1;let f=new gt(new li(90,60),u);f.rotation.x=-Math.PI/2,f.position.z=-8,f.receiveShadow=!0,r.add(f);let _=-2,S=new rs("#fffaf2",3.5);S.position.set(-7.5,10,8),S.target.position.set(0,0,_+2),S.castShadow=!0,S.shadow.mapSize.set(1024,1024),Object.assign(S.shadow.camera,{left:-10,right:10,top:8,bottom:-7,near:2,far:30}),S.shadow.bias=-8e-4,S.shadow.normalBias=.035,S.shadow.radius=3,r.add(S,S.target);let p=new rs("#fff",3.4);p.position.set(7,2.6,-9),r.add(p);let g=new rs("#fff",1.6);g.position.set(-9,2,-7),r.add(g);let v=new ta("#fff","#000",.42);r.add(v);let A=new sa("#fff",0,13,1.5);r.add(A);let M=(()=>{let C=new Ws;C.background=new Ze("#0b0608");let z=(ue,Pe,F,L,ae,Ne,Ke="#fff")=>{let Je=new gt(new li(L,ae),new oi({color:new Ze(Ke).multiplyScalar(Ne),side:Pn}));Je.position.set(ue,Pe,F),Je.lookAt(0,0,0),C.add(Je)};z(-5,6,4,7,2,9,"#fff2dd"),z(7,2.5,1,1,8,7),z(-8,1,-3,1,8,5),z(0,3,9,12,1,3.5),z(0,-5,4,12,3,.6);let $=new ir(n),Q=$.fromScene(C,.02).texture;return $.dispose(),Q})(),E=d(new Cn({color:"#fdf6e8",roughness:.55,envMap:M,envMapIntensity:.32}),"H",{ad:"tas",u:{sis:o.sis,icS:o.ic},bas:"uniform float sis; uniform vec3 icS;",renk:"diffuseColor.rgb*=mix(vec3(.80,.74,.72),vec3(1.05),smoothstep(-.05,.95,vK.y));",son:"gl_FragColor.rgb=mix(gl_FragColor.rgb,icS*.5,sis*.93);"}),T=new oi({toneMapped:!1}),m=d(new Cn({color:"#fdf6e8",roughness:.6,envMap:M,envMapIntensity:.28}),"H",{ad:"kirik",ic:1,u:{kor:{value:1}},bas:"uniform float kor;",renk:"diffuseColor.rgb=mix(diffuseColor.rgb,vurguR*.28,vIc);",isik:"totalEmissiveRadiance+=vIc*vurguR*kor*(.55+.45*smoothstep(-.3,.3,vK.z));"}),b=Array.from({length:14},()=>{let C={value:0},z={value:-3},$=d(new Cn({color:"#fdf6e8",roughness:.3,envMap:M,envMapIntensity:1.25,transparent:!0}),"H",{ad:"altin",u:{sil:C,parla:z},bas:"uniform float sil,parla; float vA,vC;",renk:"vC=(vK.x*.82+vK.y*.57)+.45; vA=1.-smoothstep(sil*2.-.06,sil*2.,vC); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.60,.12),vA);",metal:"metalnessFactor=vA*.62; roughnessFactor=mix(.6,.24,vA);",isik:"totalEmissiveRadiance+=vA*vec3(.50,.24,.018)+vec3(1.,.95,.8)*1.6*(smoothstep(.10,.0,abs(vC-sil*2.)) * step(.01,sil)*step(sil,.98) + .8*smoothstep(.16,.0,abs(vC-parla)));"});return $.userData={sil:C,parla:z,bos:!0},$}),N=C=>{let[z,...$]=C,Q=new Ti(z.map(ue=>new fe(...ue)));return Q.holes=$.map(ue=>new is(ue.map(Pe=>new fe(...Pe)))),Q},R=.5,k={},G=(C,z)=>k[C]??=z(),O=C=>G("b"+C,()=>{let z=new Ks(Xi[C].b.map(N),{depth:R-.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05,bevelSegments:3,curveSegments:1});return z.translate(-Xi[C].en/2,0,-(R-.1)/2),z}),H=(C,z)=>G((z?"d":"y")+C,()=>{let $=new Zs(Xi[C][z?"k":"b"].map(N),1);return $.translate(-Xi[C].en/2,-.5,0),$}),Y=C=>G("p"+C,()=>Xi[C].p.map(z=>{let $=[],Q=[],[ue,Pe]=z.m,F=R/2,L=.035,ae=(ut,Ut,Vn,Qn)=>{$.push(ut-ue,Ut-Pe,Vn),Q.push(Qn)},Ne=z.h.map(ut=>ut.map(Ut=>new fe(...Ut))),Ke=Ne.flat();for(let ut of wn.triangulateShape(Ne[0],Ne.slice(1))){for(let Ut of ut)ae(Ke[Ut].x,Ke[Ut].y,F,0);for(let Ut of[...ut].reverse())ae(Ke[Ut].x,Ke[Ut].y,-F,0)}Ne.forEach((ut,Ut)=>{let Vn=wn.isClockWise(ut)!==Ut>0;ut.forEach((Qn,zc)=>{let Gc=ut[(zc+1)%ut.length],ys=z.d[Ut][zc]?0:1,[Ms,Ss]=Vn?[Gc,Qn]:[Qn,Gc];ae(Ms.x,Ms.y,-F,ys),ae(Ss.x,Ss.y,-F,ys),ae(Ss.x,Ss.y,F,ys),ae(Ms.x,Ms.y,-F,ys),ae(Ss.x,Ss.y,F,ys),ae(Ms.x,Ms.y,F,ys)})});let Je=new nn;return Je.setAttribute("position",new Rt($,3)),Je.setAttribute("ic",new Rt(Q,1)),Je.computeVertexNormals(),{g:Je,x:ue-Xi[C].en/2,y:Pe,a:z.a}})),te=(C,z)=>{let $=new Ti;for(let Q=0;Q<C;Q++){let[ue,Pe]=z(Q);Q?$.lineTo(ue,Pe):$.moveTo(ue,Pe)}return new Zs($)},q=(C,z)=>te(16,$=>{let Q=$*Math.PI/8+Math.PI/8,ue=$%2?C*z:C;return[Math.cos(Q)*ue,Math.sin(Q)*ue]}),re=te(4,C=>[[0,.5],[.5,0],[0,-.5],[-.5,0]][C].map(z=>z*1)),K=(C,z)=>new oi({color:C,toneMapped:!1,side:Pn,...z}),ie=.96,pe=new tn;pe.position.set(0,1,3.15),pe.rotation.x=.26,r.add(pe);function De(C,z,$,Q,ue=.12,Pe=.05){let F=new Ti,L=-C/2,ae=-z/2;F.moveTo(L+Q,ae),F.lineTo(L+C-Q,ae),F.quadraticCurveTo(L+C,ae,L+C,ae+Q),F.lineTo(L+C,ae+z-Q),F.quadraticCurveTo(L+C,ae+z,L+C-Q,ae+z),F.lineTo(L+Q,ae+z),F.quadraticCurveTo(L,ae+z,L,ae+z-Q),F.lineTo(L,ae+Q),F.quadraticCurveTo(L,ae,L+Q,ae);let Ne=new Ks(F,{depth:$,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:4,curveSegments:5});Ne.rotateX(-Math.PI/2);let Ke=Ne.attributes.position;for(let Je=0;Je<Ke.count;Je++){let ut=ds(Ke.getY(Je)/$),Ut=1-ue*ut;Ke.setX(Je,Ke.getX(Je)*Ut),Ke.setZ(Je,Ke.getZ(Je)*Ut-.03*ut)}if(Ne.computeVertexNormals(),Pe){let Je=Ne.attributes.normal;for(let ut=0;ut<Ke.count;ut++)if(Je.getY(ut)>.95){let Ut=new B(-Ke.getX(ut)/C*2*Pe*4,1,-Ke.getZ(ut)/z*2*Pe*2).normalize();Je.setXYZ(ut,Ut.x,Ut.y,Ut.z)}}return Ne}let ot=d(new Cn({color:"#1a0d12",roughness:.36,metalness:.1,envMap:M,envMapIntensity:.75}),"K"),ne=d(new Cn({color:"#0f070a",roughness:.72,metalness:0,envMap:M,envMapIntensity:.35}),"K"),we=new gt(De(12.15,4.5,.1,.22,0,0),ne);we.position.set(0,-.12,1.62),we.castShadow=we.receiveShadow=!0,pe.add(we);let ke=De(ie*.84,ie*.84,.3,.1),je=De(5.3,ie*.78,.26,.1,.03),Re=new li(.68,.68);Re.rotateX(-Math.PI/2);let Qe=()=>d(new Cn({color:"#1a0d12",roughness:.36,metalness:.1,envMap:M,envMapIntensity:.75,emissive:"#000"}),"K");function Nt(C){let z=document.createElement("canvas");z.width=z.height=128;let $=z.getContext("2d");$.font='900 92px "Alegreya Sans", sans-serif',$.textAlign="center",$.fillStyle="#fff",$.fillText(C,64,92),(C==="F"||C==="J")&&($.beginPath(),$.roundRect(44,108,40,8,4),$.fill());let Q=new Gr(z);return Q.colorSpace=pn,Q.anisotropy=8,Q}let Xe={};function ft(C,z,$,Q){let ue=new tn,Pe=Qe(),F=new gt(Q,Pe);F.castShadow=F.receiveShadow=!0,F.userData.harf=C,ue.add(F);let L=null;C!==" "&&(L=new gt(Re,new oi({map:Nt(C),color:or,transparent:!0,depthWrite:!1,toneMapped:!1})),L.position.set(0,.375,-.02),ue.add(L)),ue.position.set(z,0,$),pe.add(ue),Xe[C]={k:ue,m:Pe,kap:F,y:L,x:z,z:$,bas:9,isi:0,yan:0,kilavuz:0}}Zu.forEach((C,z)=>C.t.split("|").forEach(($,Q)=>ft($.split(" ")[1],(C.x+Q-5.5)*ie,z*ie,ke))),ft(" ",(.8+4-5.5)*ie,3*ie-.02,je);{let C=(z,$,Q)=>{let ue=new gt(De(($-z)*ie-.16,ie*.84,.26,.1,.08),ne);ue.position.set(((z+$)/2-6)*ie,0,Q*ie),ue.receiveShadow=!0,pe.add(ue)};C(11.3,12,1),C(0,.8,2),C(9.8,12,2),C(0,2.5,3),C(8.1,12,3)}let yt={},oe={ls:"A",ly:"S",lo:"D",li:"F",lb:" ",rb:" ",ri:"J",ro:"K",ry:"L",rs:"Ş"},ye=d(new Cn({color:"#8d5526",roughness:.42,envMap:M,envMapIntensity:.5}),"H"),ge=K("#fff"),Fe=new Xs(.075,.12,2.6,14);Fe.translate(0,2.08,0),Fe.rotateX(Math.PI/2);let Te=new Xs(.078,.012,.8,14);Te.translate(0,.4,0),Te.rotateX(Math.PI/2);for(let C in oe){let z=new tn,$=new gt(Fe,ye),Q=new gt(Te,ge);$.castShadow=!0,z.add($,Q);let ue=Xe[oe[C]],Pe=C[1]==="b"?C[0]==="l"?-.85:.85:0;z.userData={x:ue.x+Pe,z:3.7},z.position.set(ue.x+Pe,.1,3.7),z.rotation.x=-.06,pe.add(z),yt[C]=z}let Ue=new hn,Oe=new B,pt=new B,bt=new Fn,Be={vurgu:new Ze,oz:new Ze,altin:new Ze("#ffc23a"),fil:new Ze(or),kara:new Ze(va)},D=K("#fff"),zt=K("#fff"),mt=K(va),Pt=K("#ffc23a"),_e=(C,z,$)=>te(4,Q=>[[-C,0],[C,0],[C*$*.2,-z],[-C*$,-z*.9]][Q]),Gt=_e(.36,1.5,.5),tt=_e(.3,1.4,.45),st=_e(.13,1.02,.5),w=Array.from({length:9},(C,z)=>{let $=new tn,Q=new tn,ue=new gt(Gt,mt),Pe=new gt(tt,D),F=new gt(st,zt),L=new gt(re,mt),ae=new gt(re,D);return ue.position.z=-.03,F.position.z=.01,L.position.z=.04,ae.position.z=.06,Q.add(ue,Pe,F),$.add(Q,L,ae),$.visible=!1,$.renderOrder=6,r.add($),{g:$,kg:Q,hd:L,hy:ae,t:9}}),x=q(1.1,.56),W=q(1,.52),he=q(.62,.5),se=Array.from({length:9},()=>{let C=new tn,z=new gt(x,mt),$=new gt(W,K("#fff")),Q=new gt(he,zt);return $.position.z=.02,Q.position.z=.04,C.add(z,$,Q),C.visible=!1,r.add(C),{g:C,b:$,c:Q,t:9}}),ve=new Jr(.945,1,64),Me=Array.from({length:12},()=>{let C=new gt(ve,K("#fff",{transparent:!0,depthWrite:!1}));return C.visible=!1,r.add(C),{m:C,t:9}});function j(C,z,$,Q,ue,Pe,F,L,ae){let Ne=Me.find(Ke=>Ke.t>=1)||Me[0];(ae?pe:r).add(Ne.m),Ne.m.rotation.x=-Math.PI/2,Ne.m.position.set(z,$,Q),Ne.R0=ue,Ne.R1=Pe,Ne.sure=F,Ne.t=0,Ne.m.material.color.copy(L),Ne.m.visible=!0}let ee=240,me=new Fi(re,K("#fff"),ee),ze=Array.from({length:ee},()=>({o:0})),P=0;me.frustumCulled=!1;for(let C=0;C<ee;C++)me.setColorAt(C,Be.fil);r.add(me);function J(C,z,$,Q,ue,Pe,F){t&&(Q=Math.ceil(Q/3));for(let L=0;L<Q;L++){let ae=ze[P=(P+1)%ee],Ne=Pe==="kivilcim"?Math.PI*2*(L+Math.random()*.7)/Q:at(.15,2.99),Ke=(Pe==="kivilcim"?at(5.5,9):at(2.5,6.5))*F;Object.assign(ae,{tur:Pe,x:C,y:z,z:$+at(-.05,.3),vx:Math.cos(Ne)*Ke,vy:Math.sin(Ne)*Ke,vz:Pe==="nokta"?at(-1,4):at(0,2),o:1,h:Pe==="kivilcim"?at(4.2,6):Pe==="yaprak"?at(1.1,1.6):at(1.3,2),b:(Pe==="kivilcim"?at(.2,.34):at(.05,.11))*F,a:at(0,6),b2:at(0,6),w:at(-9,9),g:Pe==="kivilcim"?4:Pe==="yaprak"?2.2:15}),Pe==="yaprak"&&(ae.vx*=.35,ae.vy*=.5),me.setColorAt(P,ue)}me.instanceColor.needsUpdate=!0}let le=54,de=new jr(1,14,10),Se=new Fi(de,K(or),le),Ce=new Fi(de,K(va,{side:sn}),le),nt=Array.from({length:le},()=>({t:9})),ce=0;Se.frustumCulled=Ce.frustumCulled=!1,r.add(Ce,Se);function ht(C,z,$,Q,ue=.5){for(let Pe=0;Pe<6;Pe++){let F=Pe*1.05+at(-.3,.3),L=nt[ce=(ce+1)%le];Object.assign(L,{x:C+Math.cos(F)*Q*.62*(Pe?1:0),y:z+Math.abs(Math.sin(F))*Q*.55,z:$+at(0,.1),R:Q*at(.42,.72),t:0,sure:ue*at(.8,1.15),vx:Math.cos(F)*Q*.8})}}let He=90,Ie=(()=>{let C=new Qr(1),z=C.attributes.position.count;return C.setAttribute("ic",new Rt(Array.from({length:z},($,Q)=>Q<6?1:0),1)),C.computeVertexNormals(),C})(),lt=new Fi(Ie,m,He),Vt=Array.from({length:He},()=>({o:0})),xn=0;lt.frustumCulled=!1,lt.castShadow=!0,r.add(lt);function mr(C,z,$,Q,ue,Pe=1){for(let F=0;F<Q;F++)Object.assign(Vt[xn=(xn+1)%He],{x:C+at(-.25,.25)*ue,y:z+at(-.3,.3)*ue,z:$+.2,vx:at(-3.4,3.4)*ue*Pe,vy:at(1.5,6)*ue*Pe,vz:at(-3,2.5)*ue,b:at(.03,.07)*ue,a:at(0,6),c:at(0,6),wa:at(-12,12),wc:at(-12,12),o:at(.5,.8)})}let gr=new ki(ie*.8,.06,ie*.8),_r=Array.from({length:10},()=>{let C=new tn,z=new gt(ke,d(new Cn({color:"#1a0d12",roughness:.36,envMap:M,envMapIntensity:.9,emissive:"#000"}),"K")),$=new gt(Re,new oi({color:"#fff",transparent:!0,depthWrite:!1,toneMapped:!1})),Q=new gt(gr,D);return $.position.y=.377,Q.position.y=-.04,C.add(z,$,Q),C.visible=!1,pe.add(C),{g:C,k:z,y:$,t:9}}),Ca=(()=>{let C=[];for(let $=0;$<46;$++){let Q=$/46*Math.PI*2+at(-.05,.05),ue=at(3.2,4.6),Pe=at(.006,.035),F=at(9,15);C.push(Math.cos(Q)*ue,Math.sin(Q)*ue*.72,0,Math.cos(Q-Pe)*F,Math.sin(Q-Pe)*F,0,Math.cos(Q+Pe)*F,Math.sin(Q+Pe)*F,0)}let z=new nn;return z.setAttribute("position",new Rt(C,3)),z})(),Mn=new gt(Ca,K(or,{depthTest:!1})),en=new gt(q(3.3,.74),K(or));Mn.visible=en.visible=!1,Mn.renderOrder=-2,en.renderOrder=-3,en.material.depthTest=!1,r.add(Mn,en);let an=new tn,xr=new gt(re,K(va)),xs=new gt(re,D);xr.scale.setScalar(.4),xs.scale.setScalar(.27),xs.position.z=.02,an.add(xr,xs),an.visible=!1,r.add(an);let Ct=null,K0=[],kn=[],pi=10,vr=2.4,Dn=!1,Bn=0,$i=0,vs=0,Ji=1,mi=0,y=9,U=0,Z=0,V=0,X=-9,be=0,Ge=0,xe=[],Ee=0;function $e(C,z){let Q=[...C].map(Ne=>Xi[Ne].en),ue=Q.reduce((Ne,Ke)=>Ne+Ke,0)+.07*(C.length-1),Pe=Math.min(vr,pi/ue),F=new tn,L=-ue/2,ae=[...C].map((Ne,Ke)=>{let Je=E;z&&(Je=b.find(Ut=>Ut.userData.bos)||b[Ke],Je.userData.bos=!1,Je.userData.sil.value=0,Je.userData.parla.value=-3,Je.opacity=1);let ut=new gt(O(Ne),Je);return ut.castShadow=ut.receiveShadow=!0,ut.position.x=L+Q[Ke]/2,L+=Q[Ke]+.07,F.add(ut),{c:Ne,m:ut,x:ut.position.x,durum:0,at:0,par:null}});return F.scale.setScalar(.001),F.visible=!1,r.add(F),Ct={g:F,hr:ae,al:z,o:Pe,t:-(et?.14:0),en:ue*Pe,z:_,yuk:.26*Pe+.02,vuran:0},et=!1,Ct}let et=!1;function _t(C,z,$){let Q=C.hr[z],ue=Q.x*C.o,Pe=C.yuk+.5*C.o,F=C.z+R/2*C.o,L=C.o;if(Q.durum=1,Q.at=0,C.vuran++,Ye.vakur){A.color.copy(Be.altin),A.position.set(ue,Pe+.2,F+1.5),A.intensity=16;return}let ae=se.find(Ne=>Ne.t>=1)||se[0];if(ae.t=0,ae.g.visible=!0,ae.g.position.set(ue,Pe,C.z-.34*L),ae.g.rotation.z=at(-.2,.2),ae.R=L*(C.al?1.05:1.25+Ee*.1),ae.b.material.color.copy(C.al?Be.altin:Be.vurgu),A.color.copy(C.al?Be.altin:Be.vurgu),A.position.set(ue,Pe+.2,F+1.3),A.intensity=34,mi=1,C.al){J(ue,Pe,F,7,Be.altin,"yaprak",L);return}J(ue,Pe,F+.1,9+Ee*2,Math.random()<.5?Be.oz:Be.vurgu,"kivilcim",L),mr(ue,Pe,F,3,L),Q.m.visible=!1,Q.par=Y(Q.c).map(Ne=>{let Ke=new gt(Ne.g,m);Ke.castShadow=Ke.receiveShadow=!0;let Je=Q.x+Ne.x,ut=Ne.y;Ke.position.set(Je,ut,0),C.g.add(Ke);let Ut=Ne.x,Vn=Ne.y-.5,Qn=Math.hypot(Ut,Vn)||1;return{m:Ke,bx:Je,by:ut,hx:Ut/Qn*at(.035,.065),hy:Math.max(-.01,Vn/Qn*at(.03,.055)),hz:-at(.02,.12),hr:[at(-.1,.05),at(-.1,.1),at(-.09,.09)],s:0,v:14}}),xt(Q,C,ue)}let We=Array.from({length:6},()=>{let C=new gt(re,K("#fff"));return C.visible=!1,r.add(C),{m:C,t:9}});function xt(C,z,$){let Q=We.find(ue=>ue.t>=1)||We[0];Q.t=0,Q.m.geometry=H(C.c),Q.m.material.color.copy(Be.oz),Q.m.position.set($,z.yuk+.5*z.o,z.z+(R/2+.03)*z.o),Q.o=z.o,Q.m.visible=!0}function Ft(C,z){C.al||C.hr.forEach((Q,ue)=>{Q.durum||_t(C,ue,!0)}),C.bitti=0,kn.push(C),Ct===C&&(Ct=null);let $=C.o;if(!Ye.vakur)if(!t&&Ye.parlama!==!1&&Bn-X>.65&&(V=C.al?.066:.05,X=Bn,$i=V,o.duzZ.value.copy(C.al?o.ic.value:Be.fil),Mn.material.color.copy(Be.vurgu),en.material.color.copy(C.al?Be.fil:Be.vurgu),o.duzH.value.copy(C.al?Be.altin:Be.fil),Mn.visible=!C.al,en.visible=!0,Mn.position.set(0,C.yuk+.5*$,C.z-1),en.position.set(0,C.yuk+.5*$,C.z-1.2),Mn.scale.setScalar($*.62+.3),en.scale.set(Math.max($,C.en*.2),$*.8,1),Mn.rotation.z=at(0,6)),C.al)Z=.7,J(0,C.yuk+.6*$,C.z+.5,26,Be.altin,"yaprak",$*1.4),j(0,0,.03,C.z,.5*$,5.5*$,.7,Be.altin);else{y=0,U=1+Ee*.12,Z=1,Ge=(Math.random()<.5?1:-1)*.014,vs=.08,j(0,0,.03,C.z+.2,.5*$,7*$,.55,Be.vurgu),j(0,0,.035,C.z+.2,.3*$,4.6*$,.7,Be.fil);let Q=C.en/2;for(let ue=0;ue<4;ue++)ht(rn(-Q,Q,(ue+.5)/4)+at(-.3,.3),.12*$,C.z+.5*$,at(.2,.34)*$,.5);J(0,C.yuk+.5*$,C.z+.6,16+Ee*8,Be.vurgu,"nokta",$*1.25),J(0,C.yuk+.5*$,C.z+.6,10,Be.fil,"nokta",$*1.25);for(let ue of C.hr)mr(ue.x*$,C.yuk+.4*$,C.z,3,$,1.3);for(let ue of C.hr)for(let Pe of ue.par||[]){let F=Pe.m.position.x*$/(C.en/2+.1);Object.assign(Pe,{uc:1,vx:F*4+at(-1.4,1.4),vy:at(1,4.6),vz:at(-7,-2.5),wx:at(-7,7),wy:at(-5,5),wz:at(-7,7)})}}}let Ye={tuslar:Xe,kelimeKoy:$e,get kelime(){return Ct},hedef:null,kalemGoster:!0,kor:!1,sis:0,yavasT:0,vakur:!1,kapakta:!0,kam:a,sahne:r,cizici:n,kendiKir(C){let z=Ct;z&&!z.hr[C].durum&&_t(z,C,!1)},yuru(C){Ct&&(Ct.z=C,Ct.t>.24&&(Ct.g.position.z=C))},yerlestir(){Ct&&Ct.t<.2&&(Ct.t=Math.max(Ct.t,.2))},yavaslat(C){t||(Ye.yavasT=C)},at(C,z,$){let Q=Xe[C],ue=Ct;if(!ue)return;vs=0,Q.bas=0,Q.isi=1;let Pe=_r.find(ae=>ae.t>=1)||_r.reduce((ae,Ne)=>ae.t>Ne.t?ae:Ne);Pe.t=0,Pe.g.visible=!0,Pe.y.material.map=Q.y?.material.map||null,Pe.y.visible=!!Q.y,Pe.x=Q.x,Pe.z=Q.z,Pe.yon=Q.x>0?1:-1,Pe.k.material.emissive.copy(Be.vurgu),(t||Ye.vakur)&&(Pe.t=9,Pe.g.visible=!1),j(0,Q.x,.5,Q.z,.2,1.15,.24,Be.vurgu,!0),Q.k.getWorldPosition(Oe),Oe.y+=.5,Ye.vakur||J(Oe.x,Oe.y,Oe.z,5,Be.vurgu,"nokta",.8);let F=w.find(ae=>ae.t>=1)||w[0],L=ue.hr[z];L.yolda=!0,F.t=0,F.a=Oe.clone(),F.b=new B(L.x*ue.o,ue.yuk+.5*ue.o,ue.z+.6*ue.o),F.hd.geometry=H(C,!0),F.hy.geometry=H(C),F.H=Math.min(ue.o,2.2)*.56,F.hy.material=ue.al?Pt:D,F.kg.children[1].material=F.hy.material,F.g.visible=!Ye.vakur,xe.push({t:.083,f:()=>{_t(ue,z,$),e.carpti?.(z,ue.al,$),$&&(Ft(ue),e.yikildi?.(ue.al,ue))}}),$&&(Ct=null,et=!0,wt=ue)},patlat(){let C=Ct;C&&(Ct=null,et=!0,Ft(C))},bosluk(C){let z=Xe[" "];z.bas=0,z.isi=1,j(0,z.x,.45,z.z,.4,2.6,.28,Be.vurgu,!0),xe.push({t:.05,f:()=>{Ft(C),e.yikildi?.(C.al,C)}}),Ct=null,et=!0},yanlis(C){let z=Xe[C];z&&(z.yan=1,z.bas=.02)},sonraki(C){Ye.hedef=C},temizle(){xe=[];for(let C of[Ct,wt,...kn])C&&Jt(C);Ct=wt=null,kn=[],et=!1,Mn.visible=en.visible=!1,o.duz.value=0,V=$i=0},kademe(C){C>Ee&&!t&&(Z=1.6,j(0,0,.5,1.4,1,8,.6,Be.vurgu,!0)),Ee=C},cilt(C,z){let $=lr[C]||lr.bordo;$t={ic:new Ze($.ic),dis:new Ze($.dis),zemin:new Ze($.zemin),vurgu:new Ze($.vurgu),oz:new Ze($.oz),kir:new Ze($.kir)},z&&Et(1)},sakinlik(C){t=C||matchMedia("(prefers-reduced-motion: reduce)").matches},ekranKonum(C,z,$){return Oe.set(C,z,$).project(a),[(Oe.x+1)/2,(1-Oe.y)/2]},HZ:_,tusBul(C,z){let $=i.getBoundingClientRect();return Ve.setFromCamera({x:(C-$.left)/$.width*2-1,y:-(z-$.top)/$.height*2+1},a),Ve.intersectObjects(Object.values(Xe).map(Q=>Q.kap),!1)[0]?.object.userData.harf},boyut:Kt,adim:bn},wt=null,$t=null,Ve=new aa;function Jt(C){r.remove(C.g);for(let z of C.hr)C.al&&(z.m.material.userData.bos=!0)}function Et(C){let z=$t;z&&(o.ic.value.lerp(z.ic,C),o.dis.value.lerp(z.dis,C),o.vurgu.value.lerp(z.vurgu,C),u.color.lerp(z.zemin,C),Be.vurgu.copy(o.vurgu.value),Be.oz.lerp(z.oz,C),D.color.copy(Be.vurgu),ge.color.copy(Be.vurgu),zt.color.copy(Be.oz),p.color.lerp(z.kir,C),g.color.copy(p.color),v.color.copy(z.kir))}let Sn=12,Yt=5,Ci=1.5,zn=1,Gn=1,Tt=38;function Kt(C,z){n.setSize(C,z,!1),n.getDrawingBufferSize(o.ekran.value),a.aspect=C/z,Dn=C/z<.95,Tt=a.fov=Dn?48:38;let $=Math.tan(a.fov*Math.PI/360),Q=12.7,ue=Q/2/($*a.aspect),Pe=Math.max(Dn?0:9.4,ue);Sn=6.3+Pe,Yt=Dn?6+Pe*.2:5.1,!Dn&&a.aspect<1.5&&(Yt+=(1.5-a.aspect)*4);let F=Math.atan((Yt-.1)/(Sn-7.35)),L=Je=>Yt-Math.tan(F-Math.atan(Je*$))*Sn,ae=a.aspect<.62;Ci=L(ae?.56:Dn?.8:.95),zn=L(ae?.3:Dn?.55:1.34)-Ci;let Ne=Sn-_,Ke=2*Ne*$;pi=Ke*a.aspect*(Dn?.9:.8),vr=Ke*(Dn?.17:.275),a.updateProjectionMatrix()}function bn(C){C=Math.min(C,.05);let z=C;if($i>0){let F=Math.min($i,C);$i-=F,z=C-F}Ye.yavasT>0?(Ye.yavasT-=C,z*=.22):vs>0&&(vs-=C,z*=.45),Bn+=C,o.sis.value+=(Ye.sis-o.sis.value)*Math.min(1,C*(Ye.sis?3:14)),Ji+=((Ye.kor?0:1)-Ji)*Math.min(1,C*6),V>0?(o.duz.value=1,V-=C):o.duz.value&&(o.duz.value=0,Mn.visible=en.visible=!1);for(let F of xe.filter(L=>(L.t-=z)<=0))xe.splice(xe.indexOf(F),1),F.f();Et(Math.min(1,C*3)),o.guc.value+=(Ee/4-o.guc.value)*Math.min(1,C*2.5),o.nefes.value=Math.sin(Bn*1.7),A.intensity*=Math.exp(-C*16),m.userData.kor=1;for(let F in Xe){let L=Xe[F];L.bas+=z,L.isi=Math.max(0,L.isi-z*2.4),L.yan=Math.max(0,L.yan-z*4.5);let ae=L.bas,Ne=Ye.hedef===F&&Ye.kalemGoster&&!Ye.kor&&!Ye.sis?1:0;L.kilavuz+=(Ne-L.kilavuz)*Math.min(1,z*18);let Ke=ae<.016?-.14*ae/.016:ae<.09?-.34:ae<.2?rn(-.34,0,Ku((ae-.09)/.11,2)):0;(F===" "||t||Ye.vakur)&&(Ke=ae<.05?-.13:ae<.16?rn(-.13,0,ar((ae-.05)/.11)):0),L.k.position.y=Ke,L.k.position.x=L.x+(L.yan?Math.sin(L.yan*24)*.045*L.yan:0);let Je=L.isi*L.isi*1.5+L.kilavuz*(.42+.1*Math.sin(Bn*7));L.m.emissive.copy(Be.vurgu).multiplyScalar(Je),L.y&&(L.y.material.opacity=Ji,L.y.visible=Ji>.02),L.y&&L.y.material.color.copy(Be.fil).multiplyScalar(rn(.8,1.15,Math.min(1,Je)))}for(let F of _r)if(F.t<1){F.t+=z/.52;let L=F.t;if(L>=1){F.g.visible=!1;continue}F.g.position.set(F.x+F.yon*L*1.1,.1+3.1*L-5.6*L*L*.72,F.z+L*L*2.7),F.g.rotation.set(L*2.5,F.yon*L*.5,-F.yon*L*1.5),F.g.scale.setScalar(1+L*.35),F.k.material.emissiveIntensity=.95*(1-L*.6)}let $=Ye.hedef&&qi[Ye.hedef].k;for(let F in yt){let L=yt[F],ae=L.userData,Ne=F===$&&Ye.kalemGoster&&!Ye.kor&&!Ye.sis,Ke=ae.x,Je=-.2,ut=ae.z+2.4,Ut=-.06;if(Ne){let Qn=Xe[Ye.hedef];Ke=Qn.x+(Ye.hedef===" "?.85:0),Je=.62+.05*Math.sin(Bn*7),ut=Qn.z+.44,Ut=-.34}let Vn=Math.min(1,z*20);L.position.x+=(Ke-L.position.x)*Vn,L.position.y+=(Je-L.position.y)*Vn,L.position.z+=(ut-L.position.z)*Vn,L.rotation.x+=(Ut-L.rotation.x)*Vn,L.visible=Ye.kalemGoster&&Ji>.5&&L.position.z<ae.z+2.2}for(let F of w)if(F.t<1){F.t+=z/.083;let L=Math.min(1,F.t)**1.45;F.g.position.lerpVectors(F.a,F.b,L),F.g.position.y+=Math.sin(L*Math.PI)*.35,F.g.quaternion.copy(a.quaternion),Oe.copy(F.a).project(a),pt.copy(F.b).project(a);let ae=Math.atan2(pt.y-Oe.y,(pt.x-Oe.x)*a.aspect)-Math.PI/2;F.kg.rotation.z=ae;let Ne=F.H*rn(.75,1.15,L);F.g.scale.setScalar(Ne),F.kg.scale.set(1.25,rn(.5,1.5,Math.min(1,L*2)),1),F.hd.rotation.z=F.hy.rotation.z=ae*.35,F.t>=1&&(F.g.visible=!1)}for(let F of se)if(F.t<1){F.t+=z/.2;let L=F.t;if(L>=1){F.g.visible=!1;continue}let ae=L<.6?Yu(L/.6):1-((L-.6)/.4)**2;F.g.scale.setScalar(F.R*Math.max(.01,L<.6?rn(.45,1,ae):ae)),F.c.visible=L<.5,F.g.quaternion.copy(a.quaternion),F.g.rotateZ(L*.25)}for(let F of We)F.t<1&&(F.t+=z/.05,F.m.scale.setScalar(F.o*1.07),F.t>=1&&(F.m.visible=!1));for(let F of Me)if(F.t<1){F.t+=z/F.sure;let L=E3(Math.min(1,F.t));F.m.scale.setScalar(rn(F.R0,F.R1,L)),F.m.material.opacity=1-F.t**2,F.t>=1&&(F.m.visible=!1)}if(Ct){let F=Ct;F.t+=z;let L=F.t/(t?.05:.24);if(L>0){F.g.visible=!0;let ae=Math.min(1,L),Ne=Ku(ae,1.3);F.g.scale.setScalar(F.o*rn(.3,1,Ne)),F.g.position.set(0,rn(F.yuk+2.3*vr,F.yuk,ar(ae)),rn(F.z-2.5,F.z,ar(ae)))}F.t>.24&&!F.indi&&(F.indi=1,t||(ht(-F.en*.36,.05,F.z+.4,.13*F.o,.32),ht(F.en*.36,.05,F.z+.4,.13*F.o,.32),mi=Math.max(mi,.5)))}{let F=Ct,L=F?F.hr.findIndex(Ne=>!Ne.durum&&!Ne.yolda):-1,ae=F&&L>=0&&F.t>.2&&!Ye.sis;if(an.visible=!!ae,ae){let Ne=F.hr[L],Ke=Ne.x*F.o,Je=/[ĞİÖÜ]/.test(Ne.c)?1.38:1.1;an.userData.k!==F&&(an.userData.k=F,an.position.x=Ke),an.position.x+=(Ke-an.position.x)*Math.min(1,z*26),an.position.y=F.yuk+F.o*Je+.2+.05*Math.sin(Bn*7),an.position.z=F.z+.3,an.quaternion.copy(a.quaternion)}}for(let F of[Ct,wt,...kn])if(F){for(let L of F.hr)if(L.durum){if(L.at+=z,F.al){L.m.material.userData.sil.value=ds(L.at/.15);let ae=Math.sin(ds(L.at/.2)*Math.PI);L.m.scale.setScalar(1+.09*ae)}if(L.par)for(let ae of L.par){let Ne=ae.m;if(!ae.uc){let Ke=(1-ae.s)*420-ae.v*22;ae.v+=Ke*z,ae.s+=ae.v*z,Ne.position.set(ae.bx+ae.hx*ae.s,ae.by+ae.hy*ae.s,ae.hz*ae.s),Ne.rotation.set(ae.hr[0]*ae.s,ae.hr[1]*ae.s,ae.hr[2]*ae.s)}}}}for(let F=kn.length-1;F>=0;F--){let L=kn[F];wt===L&&(wt=null),L.bitti+=z;let ae=L.bitti;if(L.al){let Ne=ar(ds((ae-.02)/.26)),Ke=ds((ae-.62)/.3);L.g.position.set(rn(0,-pi*.46,Ke*Ke),rn(L.yuk,L.yuk+1.15*L.o,Ne)+Ke*Ke*1.6,L.z-2.6*Ne),L.g.scale.setScalar(L.o*rn(rn(1,.62,Ne),.1,Ke*Ke));for(let Je of L.hr)Je.m.material.userData.parla.value=rn(-.4,1.6,ds((ae-.2-Je.x*.02)/.32)),Je.m.material.opacity=1-ds((Ke-.8)/.2);ae>.92&&(Jt(L),kn.splice(F,1),e.altinVardi?.())}else{let Ne=.13-L.g.position.y/L.o;for(let Ke of L.hr)for(let Je of Ke.par||[]){let ut=Je.m;Je.vy-=22*z,ut.position.x+=Je.vx*z,ut.position.y+=Je.vy*z,ut.position.z+=Je.vz*z,ut.position.y<Ne&&Je.vy<0&&(ut.position.y=Ne,Je.vy*=-.28,Je.vx*=.7,Je.vz*=.7),ut.rotation.x+=Je.wx*z,ut.rotation.y+=Je.wy*z,ut.rotation.z+=Je.wz*z,ae>.36&&(ut.position.y-=z*1.2,ut.scale.setScalar(Math.max(.001,1-(ae-.36)/.24)))}ae>.58&&(Jt(L),kn.splice(F,1))}}for(let F=0;F<ee;F++){let L=ze[F];if(L.o>0){if(L.o-=z*L.h,L.vy-=L.g*z,L.tur==="kivilcim"){let ae=Math.exp(-z*5);L.vx*=ae,L.vy*=ae}L.x+=L.vx*z,L.y+=L.vy*z,L.z+=L.vz*z,L.tur==="nokta"&&L.y<.04&&L.z<1.5&&(L.y=.04,L.vy*=-.35),Ue.position.set(L.x,L.y,L.z),L.tur==="kivilcim"?(Ue.quaternion.copy(a.quaternion),Ue.rotateZ(Math.atan2(L.vy,L.vx)-Math.PI/2),Ue.scale.set(L.b*.2,L.b*(.5+L.o),1)):(L.a+=L.w*z,Ue.rotation.set(L.a,L.b2,L.a*.6),Ue.scale.setScalar(L.b*2*Math.min(1,L.o*4)))}else Ue.scale.setScalar(0),Ue.position.set(0,-9,0);Ue.updateMatrix(),me.setMatrixAt(F,Ue.matrix)}me.instanceMatrix.needsUpdate=!0,Ue.rotation.set(0,0,0);for(let F=0;F<le;F++){let L=nt[F];if(L.t<1){L.t+=z/L.sure;let ae=Math.min(1,L.t),Ne=L.R*(ae<.35?rn(.3,1,Yu(ae/.35)):1-ar((ae-.35)/.65));Ue.position.set(L.x+L.vx*ar(ae),L.y+ae*.25,L.z),Ue.scale.setScalar(Math.max(1e-4,Ne)),Ue.updateMatrix(),Se.setMatrixAt(F,Ue.matrix),Ue.scale.setScalar(Ne>.01?Ne+.045:0)}else Ue.scale.setScalar(0);Ue.updateMatrix(),L.t>=1&&Se.setMatrixAt(F,Ue.matrix),Ce.setMatrixAt(F,Ue.matrix)}Se.instanceMatrix.needsUpdate=Ce.instanceMatrix.needsUpdate=!0;for(let F=0;F<He;F++){let L=Vt[F];L.o>0?(L.o-=z,L.vy-=26*z,L.x+=L.vx*z,L.y+=L.vy*z,L.z+=L.vz*z,L.y<.06&&L.vy<0&&(L.y=.06,L.vy*=-.32,L.vx*=.6,L.vz*=.6),L.a+=L.wa*z,L.c+=L.wc*z,Ue.position.set(L.x,L.y,L.z),Ue.rotation.set(L.a,L.c,0),Ue.scale.setScalar(L.b*Math.min(1,L.o*6))):(Ue.scale.setScalar(0),Ue.position.set(0,-9,0)),Ue.updateMatrix(),lt.setMatrixAt(F,Ue.matrix)}lt.instanceMatrix.needsUpdate=!0,mi=Math.max(0,mi-C/.09),y+=C,Z*=Math.exp(-C*9),Ge*=Math.exp(-C*9),be+=(Ge-be)*Math.min(1,C*26),Gn+=((Ye.kapakta?1:0)-Gn)*Math.min(1,C*4);let Q=t?0:1,ue=Math.exp(-y/.15)*U*.0046*Q;a.position.set(Math.sin(Bn*.25)*.14*Q,Yt,Sn),a.lookAt(0,Ci+Gn*zn,0),a.rotateX(-mi*.0036*(1+Ee*.15)*Q+ue*Math.sin(y*50)),a.rotateY(ue*Math.cos(y*50)),a.rotateZ(be*Q);let Pe=Tt*(1-.03*Z*Q);Math.abs(Pe-a.fov)>.001&&(a.fov=Pe,a.updateProjectionMatrix()),Ye.cizme||n.render(r,a)}let Lt=0,Ht=0;return Ye.hizOlc=(C,z,$)=>{if(Lt+=C,++Ht<45)return;let Q=Ht/Lt;Lt=Ht=0,!(Q>=44)&&(s>1?(s=Math.max(1,s*.78),n.setPixelRatio(s),Kt(z,$)):S.castShadow&&Q<36?S.castShadow=!1:s>.7&&Q<30&&(s=.7,n.setPixelRatio(s),Kt(z,$)))},Ye.cilt("bordo",!0),Ye}var Ju=i=>i.trim().split(/\s+/),R3=Ju(`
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
`),ju=Ju(`
anne baba dede nine kardeş aile evlat komşu dost arkadaş misafir öğretmen talebe
ekmek kitap kalem defter okul vatan bayrak toprak yuva emek
dua şükür sabır iyilik merhamet sevgi saygı selam niyet edep vefa tevazu bereket ilim gönül huzur yardım
teşekkür güven umut adalet doğruluk dürüstlük çalışkanlık cömertlik hürmet kanaat gayret samimiyet
tebessüm nezaket hoşgörü paylaşmak affetmek öğrenmek güzellik fazilet hikmet marifet hayır
ezan cami oruç bayram ramazan seher rahmet nur
`),fs=[{h:"FJ",ad:"İşaret parmakları",not:"Çıkıntılı iki tuş. Parmakların yeri burası."},{h:"DK",ad:"Orta parmaklar",not:"Ellerin yerinden kalkmadan."},{h:"SL",ad:"Yüzük parmakları",not:"Bu parmaklar zor alışır, yavaş yaz."},{h:"AŞİ",ad:"Serçe parmaklar",not:"Temel sıra tamam. İlk kelimeler geliyor."},{h:"GH",ad:"İçe uzanış",not:"İşaret parmakları bir tuş içeri."},{h:"EI",ad:"Üst sıraya çıkış",not:"I noktasız, sağ orta parmakta."},{h:"RU",ad:"Üst sıra, işaret",not:"Uzan, bas, yerine dön."},{h:"TY",ad:"Üst sıra, orta",not:"Kelimeler çoğalıyor."},{h:"OP",ad:"Üst sıra, sağ",not:"Sağ yüzük ve serçe."},{h:"ĞÜ",ad:"Serçenin uzağı",not:"Türkçenin en sağdaki harfleri."},{h:"NM",ad:"Alt sıra, sağ",not:"Sağ işaret parmağı aşağı iner."},{h:"BV",ad:"Alt sıra, sol",not:"İkisi de sol işaret parmağının."},{h:"CÖ",ad:"Alt sıra, orta",not:"Orta parmaklar aşağıda."},{h:"ZÇ",ad:"Alt sıra, dış",not:"Alfabe tamam."},{h:"QWX",ad:"Misafir harfler",not:"Türkçede yok ama klavyede var."}],ya=[{grup:"Âyet-i kerîmeler",alt:"meâlen",liste:[{m:"Oku! Rabbin, en büyük kerem sahibidir. O, kalemle öğretti. İnsana bilmediğini öğretti.",k:"Alak sûresi, 3-5"},{m:"Nûn. Kaleme ve yazdıklarına andolsun.",k:"Kalem sûresi, 1"},{m:"Kim zerre kadar hayır yapmışsa onu görür.",k:"Zilzâl sûresi, 7"},{m:"Elbette zorlukla beraber bir kolaylık vardır.",k:"İnşirâh sûresi, 6"},{m:"İnsan için ancak çalıştığı vardır.",k:"Necm sûresi, 39"},{m:"Rabbim, ilmimi artır.",k:"Tâhâ sûresi, 114"}]},{grup:"Hadîs-i şerîfler",alt:"meâlen",liste:[{m:"Ameller niyetlere göredir.",k:"Buhârî, Bed’ü’l-vahy, 1"},{m:"Amellerin Allahü teâlâya en sevimli olanı, az da olsa devamlı yapılanıdır.",k:"Buhârî, Rikâk, 18; Müslim, Müsâfirîn, 218"},{m:"Kim ilim öğrenmek için bir yola girerse, Allahü teâlâ ona Cennetin yolunu kolaylaştırır.",k:"Müslim, Zikir, 39"},{m:"İki nimet vardır ki, insanların çoğu bunlarda aldanmıştır: Sağlık ve boş vakit.",k:"Buhârî, Rikâk, 1"},{m:"İnsan ölünce, üç ameli dışında bütün amellerinin sevabı kesilir: Sadaka-i câriye, kendisinden istifade edilen ilim, arkasından dua eden hayırlı evlât.",k:"Müslim, Vasıyyet, 14"}]},{grup:"Yunus Emre hazretleri",alt:"şiir",liste:[{m:"İlim ilim bilmektir, ilim kendin bilmektir. Sen kendini bilmezsin, ya nice okumaktır.",k:"Yunus Emre hazretleri"},{m:"Gelin tanış olalım, işi kolay kılalım, sevelim sevilelim, dünya kimseye kalmaz.",k:"Yunus Emre hazretleri"}]},{grup:"Atasözleri",alt:"dilimizin hazinesi",liste:[{m:"Damlaya damlaya göl olur.",k:"Atasözü"},{m:"Emek olmadan yemek olmaz.",k:"Atasözü"},{m:"İşleyen demir ışıldar.",k:"Atasözü"},{m:"Bir elin nesi var, iki elin sesi var.",k:"Atasözü"},{m:"Bugünün işini yarına bırakma.",k:"Atasözü"},{m:"Söz gümüşse sükût altındır.",k:"Atasözü"},{m:"Tatlı dil yılanı deliğinden çıkarır.",k:"Atasözü"},{m:"Ağaç yaşken eğilir.",k:"Atasözü"},{m:"Sabrın sonu selamettir.",k:"Atasözü"}]}],Cc=["İlim öğrenmek ve öğretmek için","Ailemin ve işimin yükünü hafifletmek için","Ardımdan okunacak faydalı bir söz bırakmak için","Vaktimi boşa harcamamak için"],C3={Â:"A",Î:"İ",Û:"U"},ps=i=>i.toLocaleUpperCase("tr").replace(/[ÂÎÛ]/g,e=>C3[e]),I3=/[^ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWX]/g,P3=i=>ps(i).replace(I3,"");function Ic(i){return i.replace(/[-–—/]/g," ").split(/\s+/).map(e=>({y:e,h:P3(e)})).filter(e=>e.h)}var L3=new Set(ju.map(ps)),Ma=[...new Set([...R3,...ju])].map(i=>{let e=ps(i);return{h:e,altin:L3.has(e)}});function Qu(i){let e=fs[i].h,t=new Set(fs.slice(0,i+1).map(r=>r.h).join("")),n=Ma.filter(r=>!r.altin),s=r=>{let a=[...r.h].filter(l=>t.has(l)).length,o=[...r.h].filter(l=>e.includes(l)).length;return a/r.h.length*2+o*.6};return{bilinen:t,sec(r,a){let o=e[r%e.length],l=n.filter(c=>c.h.includes(o)&&!a.includes(c.h));return i===14||!l.length?{h:D3(e)}:(l=l.map(c=>[c,s(c)+Math.random()*.8]).sort((c,h)=>h[1]-c[1]).slice(0,14),l[Math.random()*l.length|0][0])}}}function D3(i){let e="";for(;e.length<4;){let t=i[Math.random()*i.length|0];e.endsWith(t)||(e+=t)}return e}var dt,cr,k0,B0,Pc,O0,td=!0,nd=!0,z0=[1,11/10,32/27,4/3,3/2,33/20,16/9,2],dn=146.83,id=i=>10**(i/20),Ki=(i,e)=>i+Math.random()*(e-i);function N3(){if(dt)return dt.state==="suspended"&&dt.resume(),!0;let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;dt=new i({latencyHint:"interactive"});let e=dt.createDynamicsCompressor();e.threshold.value=-6,e.ratio.value=12,e.attack.value=.002,e.release.value=.08;let t=dt.createBiquadFilter();t.type="highshelf",t.frequency.value=5e3,t.gain.value=-1.5,cr=dt.createGain(),cr.gain.value=1,cr.connect(t).connect(e).connect(dt.destination),k0=dt.createGain(),k0.connect(cr),B0=dt.createGain(),B0.connect(cr),Pc=dt.createBuffer(1,dt.sampleRate,dt.sampleRate);let n=Pc.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=Math.random()*2-1;let s=dt.sampleRate*1.4|0,r=dt.createBuffer(2,s,dt.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*(1-c/s)**3.2}O0=dt.createConvolver(),O0.buffer=r;let a=dt.createGain();return a.gain.value=.16,O0.connect(a).connect(cr),!0}function sd(i,e,t){let n=dt.createStereoPanner?dt.createStereoPanner():dt.createGain();if(n.pan&&(n.pan.value=e||0),n.connect(i),t){let s=dt.createGain();s.gain.value=t,n.connect(s).connect(O0)}return n}function yn(i,e,t,{q:n=1,tip:s="bandpass",dbv:r=-20,son:a,pan:o,yankı:l,hedef:c=k0}={}){let h=dt.createBufferSource(),d=dt.createBiquadFilter(),u=dt.createGain();h.buffer=Pc,d.type=s,d.Q.value=n,d.frequency.setValueAtTime(t,i),a&&d.frequency.exponentialRampToValueAtTime(a,i+e),u.gain.setValueAtTime(id(r+Ki(-1.5,1.5)),i),u.gain.exponentialRampToValueAtTime(5e-4,i+e),h.connect(d).connect(u).connect(sd(c,o,l)),h.start(i,Math.random()*.8,e+.03)}function _n(i,e,t,{tip:n="sine",dbv:s=-20,son:r,lp:a,pan:o,yankı:l,hedef:c=k0,gir:h=.003}={}){let d=dt.createOscillator(),u=dt.createGain();d.type=n,d.frequency.setValueAtTime(t,i),r&&d.frequency.exponentialRampToValueAtTime(r,i+e*.8),u.gain.setValueAtTime(0,i),u.gain.linearRampToValueAtTime(id(s),i+h),u.gain.exponentialRampToValueAtTime(5e-4,i+e);let f=d;if(a){let _=dt.createBiquadFilter();_.type="lowpass",_.frequency.value=a,d.connect(_),f=_}f.connect(u).connect(sd(c,o,l)),d.start(i),d.stop(i+e+.05)}var jn=(i,e,t,n=.5,s={})=>{_n(i,n,e,{tip:"triangle",dbv:t,lp:e*6,yankı:.5,...s}),_n(i,n*.35,e*2.01,{dbv:t-9,...s})},Ei=i=>(...e)=>{if(!(!td||!N3()))try{i(...e)}catch{}},ed=(i,e,t=2)=>{let n=i>=e-1?0:[4,3,5,4,2,3,1,2][(i*3+e)%8];return dn*t*z0[n]},qt={ayarla(i,e){td=i,nd=e,(!i||!e)&&hr.dur()},hazirla:Ei(()=>{}),vurus:Ei(({i,n:e,pan:t,altin:n,son:s,ara:r,kademe:a})=>{let o=dt.currentTime+.002,l=o+.083,c=r<110;if(hr.dokun(r),yn(o,.014,1400*Ki(.95,1.05),{q:1.2,dbv:-16,pan:t}),_n(o,.04,170,{tip:"triangle",son:130,dbv:-19,pan:t}),c||yn(o+.01,.07,600,{q:2,son:2600,dbv:-25,pan:t*.5}),n){jn(l,ed(i,e,4),-17,.7,{pan:t*.5}),yn(l,.05,5200,{q:3,dbv:-30,pan:t});return}if(_n(l,.1,132*Ki(.97,1.03),{son:66,dbv:-12}),yn(l,.09,6200,{tip:"lowpass",q:.5,son:1400,dbv:-11,pan:t}),yn(l,.03,3400,{tip:"highpass",q:.5,dbv:-19,pan:t}),!c)for(let h=0,d=l;h<3;h++)yn(d,.007,Ki(1200,3e3),{q:1.5,dbv:-16,pan:t}),d+=Ki(.008,.025);jn(l,ed(i,e),-20+a*.8,.24,{pan:t*.4})}),yikim:Ei((i,e)=>{let t=dt.currentTime+.085;if(i){[1,3/2,2,3].forEach((n,s)=>{jn(t+s*.05,dn*2*n,-13-s,1.1,{pan:(s-1.5)*.2}),_n(t+s*.05,.5,dn*2*n*2.76,{dbv:-27})}),_n(t,.3,80,{son:45,dbv:-14});return}_n(t,.42,92,{son:41,dbv:-5}),_n(t,.2,184,{tip:"triangle",son:70,dbv:-12}),yn(t,.5,7500,{tip:"lowpass",son:260,q:.6,dbv:-3,yankı:.7}),yn(t,.16,2600,{tip:"highpass",q:.5,dbv:-11});for(let n=0;n<6;n++)yn(t+.06+n*.045+Ki(0,.03),.02,Ki(1400,4200),{q:2,dbv:-13-n,pan:Ki(-.5,.5)});jn(t,dn*2,-15,.6),e>2&&jn(t+.02,dn*4,-19,.6),hr.kis()}),kademe:Ei(()=>{let i=dt.currentTime;yn(i,.3,400,{son:4200,q:1.4,dbv:-20}),_n(i+.28,.8,dn/2,{tip:"triangle",dbv:-9}),jn(i+.28,dn*1.5,-12,.8),jn(i+.28,dn*3,-16,.8)}),yanlis:Ei(()=>_n(dt.currentTime,.12,196,{son:165,dbv:-21,lp:600})),bitis:Ei(()=>{let i=dt.currentTime;[0,2,4,7].forEach((e,t)=>jn(i+t*.085,dn*2*z0[e],-13,1.2)),_n(i+.26,1.2,dn/2,{tip:"triangle",dbv:-12})}),say:Ei(()=>yn(dt.currentTime,.008,3200,{q:3,dbv:-28})),sec:Ei(()=>{yn(dt.currentTime,.012,1800,{q:1.5,dbv:-18}),jn(dt.currentTime,dn*3,-22,.2)}),basla:Ei(()=>hr.ac()),dur(){hr.dur()},kademeYaz(i){hr.k=i}},hr={k:0,bpm:92,hedef:92,adim:0,t:0,son:0,aralar:[],kim:0,desen:0,ac(){nd&&(this.kim||(this.g=dt.createGain(),this.g.gain.value=0,this.g.connect(B0),this.t=dt.currentTime+.1,this.adim=0,this.kim=setInterval(()=>this.it(),40)))},dur(){if(this.kim){clearInterval(this.kim),this.kim=0;let i=this.g;i.gain.setTargetAtTime(0,dt.currentTime,.2),setTimeout(()=>i.disconnect(),1500)}},dokun(i){if(this.son=dt.currentTime,i>50&&i<1500){this.aralar.push(i),this.aralar.length>16&&this.aralar.shift();let t=6e4/[...this.aralar].sort((n,s)=>n-s)[this.aralar.length>>1];for(;t>132;)t/=2;for(;t<66;)t*=2;this.hedef=t}},kis(){if(this.kim){let i=B0.gain,e=dt.currentTime;i.cancelScheduledValues(e),i.setValueAtTime(.55,e+.08),i.linearRampToValueAtTime(1,e+.4)}},it(){let i=dt.currentTime-this.son>2.2;for(this.g.gain.setTargetAtTime(i?0:1,dt.currentTime,i?.7:.25);this.t<dt.currentTime+.12;){this.bpm+=Math.max(-.35,Math.min(.35,this.hedef-this.bpm));let e=30/this.bpm,t=this.adim%8,n=this.adim>>3,s=this.t,r=this.g,a=n%48>40;if(t===0&&(_n(s,e*8.4,dn/2,{tip:"triangle",lp:300,dbv:-27,hedef:r,gir:.2}),_n(s,e*8.4,dn*.75,{tip:"triangle",lp:420,dbv:-33,hedef:r,gir:.3})),this.k>=1&&!a&&((t===0||t===4)&&_n(s,.16,96,{son:58,dbv:-22,hedef:r}),(t===1||t===3||t===6)&&yn(s,.035,1800,{q:2.2,dbv:t===6?-27:-30,hedef:r,pan:.15}),this.k>=3&&t%2&&yn(s,.015,6200,{q:1,dbv:-34,hedef:r,pan:-.2})),this.k>=2&&[0,3,4,6].includes(t)&&_n(s,e*1.3,dn/2*[1,1,32/27,4/3][n%4]*(t===6?1.5:1),{tip:"triangle",lp:420,dbv:-24,hedef:r}),this.k>=3&&!a){let o=[[0,,2,,4,,3,2],[4,,3,,2,1,0,,],[7,,5,4,,3,4,,],[3,2,1,,0,,4,,]][(n+this.desen)%4][t];o!==void 0&&jn(s,dn*2*z0[o],-25,.5,{hedef:r,pan:-.25})}this.k>=4&&t%2===0&&jn(s+e/2,dn*4*z0[[4,7,5,4][(t/2+n)%4]],-30,.4,{hedef:r,pan:.3}),this.adim%384===383&&this.desen++,this.adim++,this.t+=e}}};var qe=(i,e=document)=>e.querySelector(i),Ra=(i,e=document)=>[...e.querySelectorAll(i)],od=(...i)=>window.sayac?.olay?.(...i),dr=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Ta=(i,e,t)=>Math.min(t,Math.max(e,i)),Aa=i=>i[Math.random()*i.length|0],fr=i=>i.toLocaleString("tr-TR"),wa=Ma.filter(i=>i.altin).map(i=>i.h),ba=Ma.filter(i=>!i.altin),U3=ba.filter(i=>i.h.length>=8),ld="onkalem-v2",Fc=()=>({harf:{},altin:{},enIyi:{},tur:0,gordu:{},wpm:0,cilt:"bordo",ciltler:["bordo"],ders:{},niyet:"",gecmis:[]}),St={kim:"Misafir",kisiler:{Misafir:Fc()},ses:!0,muzik:!0,kalem:"oto",parlama:!0};try{let i=JSON.parse(localStorage.getItem(ld));if(i?.kisiler?.[i.kim]){St={...St,...i};for(let e in St.kisiler)St.kisiler[e]={...Fc(),...St.kisiler[e]}}}catch{}var fi=()=>{try{localStorage.setItem(ld,JSON.stringify(St))}catch{}},kt=()=>St.kisiler[St.kim],Zi={sade:{ad:"Sade",not:"Yalnız sen ve taşlar."},yuru:{ad:"Yürüyen Taş",not:"Kelime üstüne geliyor. Varmadan kır."},domino:{ad:"Domino",not:"Her kelime, öncekinin son harfiyle başlar."},sis:{ad:"Sis",not:"Kelime sise gömülür. Aklında tut."},kor:{ad:"Kör Klavye",not:"Tuşların yazısı silinir. Parmağına güven."}},V0=[0,12,30,60,100],F3=["","Kalem ısındı","Mürekkep aktı","Söz taştı","Usta eli"],O3=["ÇAT!","GÜM!","ŞAK!","PAT!","TAK!","KÜT!"],k3={lacivert:"İlk turunu bitir",zumrut:"Üç ayrı oyun çeşidi dene",erguvan:"Kendi puanını geç",siyah:"35 altın söz topla"},W0=qe("#tuval"),Ae=null,I=null,Lc=0,Ri=0,H0=0,ms=null,gs=null;async function B3(){try{await Promise.race([document.fonts.load('900 92px "Alegreya Sans"',"ĞŞİABC"),new Promise(i=>setTimeout(i,3e3))])}catch{}try{Ae=$u(W0,{kayit:/kayit/.test(location.hash),yikildi:$3})}catch{document.body.classList.add("sahnesiz");return}Ae.cilt(kt().cilt,!0),_s(),rd(),addEventListener("resize",rd),document.addEventListener("visibilitychange",ad),pr(),document.body.classList.add("hazir"),ad(),/kayit/.test(location.hash)&&(window.__ok={S:Ae,K:St,adim:i=>{hd(i),Ae.adim(i)},dur(){cancelAnimationFrame(Ri),Ri=-1},get M(){return I},basla:fn,bas:X0,evde:pr,bitir:q0,HEPSI:Ma})}var rd=()=>Ae.boyut(innerWidth,innerHeight);function ad(){Ri!==-1&&(!document.hidden&&!Ri?(Lc=performance.now(),Ri=requestAnimationFrame(cd)):document.hidden&&Ri&&(cancelAnimationFrame(Ri),Ri=0,qt.dur()))}function cd(i){Ri=requestAnimationFrame(cd);let e=Math.min(.1,(i-Lc)/1e3);Lc=i,hd(e),Ae.adim(e),Ae.hizOlc(e,innerWidth,innerHeight)}function pr(){I=null,ms=null,H0=0,Ae.temizle(),Ae.kapakta=!0,Ae.vakur=!1,Ae.kor=!1,Ae.sis=0,Ae.kademe(0),Ae.cilt(kt().cilt),Ae.kelimeKoy("KALEM",!0),Ae.sonraki("K"),document.body.className="hazir ev",qt.dur(),qe("#ilk").hidden=!1}var ur=["METEOR","EMEK","KRİSTAL","GÖKKUŞAĞI","KİTAP","YANARDAĞ","DAVUL","GÖNÜL","ŞİMŞEK"];function z3(i){let e=ms;if(e.s-=i,e.s>0)return;let t=ur[e.n%ur.length],n=e.i===t.length-1;if(Ae.at(t[e.i],e.i,n),e.v++,Ae.kademe(Math.min(3,e.v/22|0)),n){e.n++,e.i=0,e.s=.74;let s=ur[e.n%ur.length];Ae.kelimeKoy(s,wa.includes(s)),Ae.sonraki(s[0])}else e.i++,e.s=.14+Math.random()*.06,Ae.sonraki(t[e.i])}function hd(i){if(!I){if(gs||document.body.classList.contains("panelli"))return;H0+=i,ms?z3(i):H0>6&&(qe("#ilk").hidden=!0,ms={n:0,i:0,s:.1,v:0},Ae.temizle(),Ae.kelimeKoy(ur[0],!1),Ae.sonraki(ur[0][0]));return}if(!(I.bitti||I.durdu)&&(I.kelT+=i,I.cesit==="sis"&&I.dalga>0&&(Ae.sis=I.kelT>I.sisT?1:0),I.cesit==="yuru"&&I.dalga>0&&!I.dev&&Ae.kelime)){let e=I.sira[I.no],t=1.6+e.h.length*12/Ta(I.wpm,12,110)*1.75,n=I.kelT/t;Ae.yuru(-7.5+7.9*n**1.25),n>=1&&(Ae.patlat(),qt.yikim(!1,0),I.kacan++,I.temiz=!1,Dc(!0))}}var G3=i=>{let e=kt().harf[i];return!e||e.n<4?1:1+5*e.y/e.n+Math.max(0,e.t-380)/300};function Sa(i,e,t){let n=0,s=[];for(let a=0;a<16;a++){let o=Aa(i);if(e.includes(o.h))continue;let l=1;if(t){l=0;for(let c of o.h)l+=G3(c);l=(l/o.h.length)**2.4}s.push([o,l]),n+=l}let r=Math.random()*n;for(let[a,o]of s)if((r-=o)<=0)return a;return s[0]?.[0]||Aa(i)}function V3(){let i=Ta(Math.round(I.wpm*.26),4,12),e=[],t=kt().gecmis.slice(-40),n=I.wpm<22;if(I.tur==="ders"){let a=Qu(I.ders);for(let o=0;o<12;o++){let l=a.sec(o,e.map(c=>c.h));e.push({h:l.h,altin:!1,oto:[...l.h].map(c=>!a.bilinen.has(c)),dalga:o/4|0})}return e}let s=wa.filter(a=>!kt().altin[a]&&(!n||a.length<8)),r=new Set;for(;r.size<3;)r.add(2+Math.random()*(i*3-3)|0);for(let a=0;a<3;a++)for(let o=0;o<i;o++){let l=e.length,c=d=>a===0?d.h.length<=6:n?d.h.length<=7:d.h.length>=4,h;if(I.cesit==="domino"&&l){let d=e[l-1].h.at(-1),u=ba.filter(f=>f.h[0]===d&&!e.some(_=>_.h===f.h));h=u.length?Sa(u,[],a===2):Sa(ba.filter(c),e.map(f=>f.h))}else r.has(l)?h={h:Aa(s.length?s:wa),altin:!0}:h=Sa(ba.filter(c),[...t,...e.map(d=>d.h)],a===2);e.some(d=>d.h===h.h)&&(h=Sa(ba.filter(c),e.map(d=>d.h))),e.push({h:h.h,altin:!!h.altin,dalga:a})}return e.push({h:Sa(U3,t).h,altin:!1,dalga:3,dev:!0}),e}function fn(i,e={}){if(!Ae)return;qt.hazirla(),qt.basla(),Bc();let t=e.devralKalem;if(t||Ae.temizle(),ms=null,Ae.kapakta=!1,Ae.kor=!1,Ae.sis=0,Ae.vakur=i==="metin",Ae.kademe(0),qt.kademeYaz(0),I={tur:i,cesit:"sade",...e,wpm:kt().wpm||16,no:0,i:0,puan:0,seri:0,kademe:0,enSeri:0,dogru:0,yanlis:0,ms:0,sonT:0,kelT:0,kelMs:0,temiz:!0,sonHata:-99,izler:[],altin:[],once:{},hizlar:{},kacan:0,dalga:0,sisT:1.3,aralar:[],g0:0},i==="metin"){if(I.sira=Ic(I.metin).map(n=>({h:n.h,y:n.y,altin:!0,dalga:0})),!I.sira.length){pr();return}qe("#metin").innerHTML=I.sira.map(n=>`<span>${dr(n.y)}</span>`).join(" ")}else I.sira=V3(),t&&I.sira.unshift({h:"KALEM",altin:!0,dalga:0}),kt().gecmis=[...kt().gecmis,...I.sira.map(n=>n.h)].slice(-60);document.body.className=`hazir oyunda tur-${i}`,qe("#sonuc").hidden=!0,qe("#ilk").hidden=!0,qe("#puan").textContent="0",Oc(),md(),ud(t),W0.focus({preventScroll:!0}),od("basladi",i==="tur"?I.cesit:i),I.cesit!=="sade"&&I.cesit&&(kt().gordu[I.cesit]=(kt().gordu[I.cesit]||0)+1)}function ud(i){let e=I.sira[I.no];I.i=0,I.kelT=0,I.kelMs=0,I.temiz=!0,I.bosluk=!1,I.dev=!!e.dev,I.vurus=0,i||Ae.kelimeKoy(e.h,e.altin),I.cesit==="yuru"&&I.dalga>0&&!e.dev&&Ae.yuru(-7.5),(e.dalga!==I.dalga||!I.acildi)&&(I.acildi=!0,I.dalga=e.dalga,md(),e.dalga===1&&I.cesit!=="sade"&&I.tur==="tur"?G0(Zi[I.cesit].ad,1):e.dalga===2&&I.tur==="tur"?G0("Son dalga",0):e.dev&&G0("Büyük taş",1),Ae.kor=I.cesit==="kor"&&e.dalga>0),Ae.sis=0,e.oto?(I.i=-1,dd(.34)):Ae.sonraki(e.h[0]),Nc(),gd()}function dd(i=.11){let e=I.sira[I.no],t=Ae.kelime,n=I.i+1,s=[];for(;e.oto?.[n];)s.push(n++);I.i=n,s.forEach((r,a)=>setTimeout(()=>{Ae.kelime===t&&t&&Ae.kendiKir(r)},(i+a*.05)*1e3)),Ae.sonraki(e.h[n]||null)}var H3=i=>i.oto?i.oto.slice(I.i+1).some(e=>!e):I.i<i.h.length-1;function X0(i,e){if(!I||I.bitti||I.durdu)return;let t=I.sira[I.no];if(!t)return;let n=I.bosluk?" ":t.h[I.i],s=i===" "?" ":ps(i||""),r=s===n||e&&Yi[e]===n,a=performance.now();if(!r&&(!qi[s]&&!Yi[e]||s===" "))return;let o=I.sonT?a-I.sonT:0;if(I.sonT=a,o&&(I.ms+=Math.min(o,2e3),I.kelMs+=Math.min(o,2e3)),I.durgun=0,!r)return X3(n,qi[s]?s:Yi[e]);let l=(Ae.tuslar[n].x||0)/9;if(I.dogru++,I.hataUst=0,n!==" "&&fd(n,0,o&&o<2e3?o:0),I.dogru<16&&o>0&&o<3e3&&I.aralar.push(o),W3(),Ae.sis&&(Ae.sis=0,I.sisT=I.kelT+.35),n===" ")return Ae.bosluk(Ae.kelime),qt.vurus({i:0,n:2,pan:0,altin:!0,son:!0,ara:o,kademe:0}),qt.yikim(!0,0),Dc();let c=!H3(t),h=I.tur==="metin"&&I.no<I.sira.length-1;pd(10*(I.kademe+1)*(t.altin?2:1)),I.vurus++,Ae.at(n,I.i,c&&!h),qt.vurus({i:I.i,n:t.h.length,pan:l,altin:t.altin,son:c,ara:o,kademe:I.kademe}),c?h?(I.bosluk=!0,Ae.sonraki(" "),Nc()):(qt.yikim(t.altin,I.kademe),q3(t),Dc()):(dd(),t.dev&&I.i===t.h.length-1&&Ae.yavaslat(.34),Nc()),Oc()}function W3(){I.seri++,I.enSeri=Math.max(I.enSeri,I.seri);let i=V0.findLastIndex(e=>I.seri>=e);i>I.kademe&&(I.kademe=i,I.tur==="tur"&&(Ae.kademe(i),qt.kademe(),qt.kademeYaz(i),G0(F3[i],2)))}function X3(i,e){I.yanlis++,I.temiz=!1,!I.hataUst++&&i!==" "&&fd(i,1);let t=I.dogru-I.sonHata<5&&I.hataUst===1;I.sonHata=I.dogru;let n=Math.max(0,I.kademe-(t?1:0));I.seri=Math.min(I.seri,V0[n]),n<I.kademe&&(I.kademe=n,Ae.kademe(n),qt.kademeYaz(n)),Ae.yanlis(e),qt.yanlis(),(I.cesit==="sis"||I.cesit==="kor")&&(Ae.sis=0,I.sisT=I.kelT+1.1),I.cesit==="kor"&&I.hataUst>1&&(Ae.kor=!1,clearTimeout(I.korT),I.korT=setTimeout(()=>{I?.cesit==="kor"&&I.dalga>0&&(Ae.kor=!0)},1400)),Oc()}function fd(i,e,t){let n=kt().harf[i]??={n:0,y:0,t:380};I.once[i]??=n.t,e?n.y++:n.n++,t&&(n.t+=(t-n.t)*.1,(I.hizlar[i]??=[]).push(t)),n.n>80&&(n.n*=.6,n.y*=.6)}function q3(i){let e=I.kademe+1,t=i.h.length,n=I.kelMs?t/5/(I.kelMs/6e4):I.wpm,s=e*(I.temiz?10*t:0)+e*Math.round(Math.min(n,120)*t/5);if(i.altin&&(s*=2),i.dev&&(s*=2),I.tur!=="tur"&&(s=Math.round(s/2)),pd(s),Z3(s,i.altin,I.temiz),i.altin&&I.tur==="tur"&&I.temiz){let r=!kt().altin[i.h];kt().altin[i.h]=(kt().altin[i.h]||0)+1,r&&I.altin.push(i.h)}}function pd(i){if(I.tur==="metin")return;I.puan+=i;let e=qe("#puan");e.textContent=fr(I.puan),e.classList.remove("zip"),e.offsetWidth,e.classList.add("zip")}function Dc(){if(I.izler.push(I.puan),I.no++,I.no>=I.sira.length){I.bitti=!0,Ae.sonraki(null),Ae.sis=0,gd(),setTimeout(()=>I?.bitti&&q0(),I.tur==="metin"?1e3:820);return}ud(),I.no===3&&!kt().wpm&&I.tur==="tur"&&Y3()}function Y3(){let i=[...I.aralar].sort((t,n)=>t-n),e=i[i.length>>1]||500;if(I.olculen=e,St.kalem==="oto"&&(Ae.kalemGoster=e>240),e>430){let t=qe("#oneri");t.hidden=!1,setTimeout(()=>t.hidden=!0,7e3)}}function Oc(){let i=qe("#kat");i.textContent="×"+(I.kademe+1),i.dataset.k=I.kademe;let e=V0[I.kademe],t=V0[I.kademe+1];qe("#dolu").style.transform=`scaleX(${t?(I.seri-e)/(t-e):1})`}function md(){let i=I.tur==="metin"?0:I.tur==="ders"?3:4;qe("#dalgalar").innerHTML=Array.from({length:i},(e,t)=>`<i class="${t<I.dalga?"gecti":t===I.dalga?"simdi":""}${i===4&&t===3?" dev":""}"></i>`).join("")}function gd(){if(I.tur==="metin"){Ra("#metin span").forEach((n,s)=>{n.className=s<I.no?"bitti":s===I.no?"simdi":""});let e=qe("#metin .simdi"),t=qe("#metin");e&&(t.scrollTop=e.offsetTop-t.clientHeight/2);return}let i=I.sira.slice(I.no+1,I.no+3);qe("#kuyruk").innerHTML=i.map(e=>`<span${e.altin?' class="altin"':""}>${e.h}</span>`).join("")}function Nc(){let i=I.sira[I.no],e=I.bosluk?" ":i.h[I.i],t=qe("#parmak");t.hidden=!(Ae.kalemGoster&&(I.wpm<24||I.tur==="ders"))||Ae.kor,e&&!t.hidden&&(t.textContent=qi[e].parmak)}var K3=qe("#yazilar");function kc(i,e,t,n,s){let r=document.createElement("div");r.className=e,r.textContent=i,r.style.left=t*100+"%",r.style.top=n*100+"%",K3.append(r),setTimeout(()=>r.remove(),s)}function G0(i,e){kc(i,"afis t"+e,.5,.5,1300)}function Z3(i,e,t){let n=Ae.ekranKonum(0,2.8,Ae.HZ)[1];setTimeout(()=>kc("+"+fr(i),"arti"+(e?" altin":"")+(t?" temiz":""),.5+(Math.random()-.5)*.34,Ta(n,.17,.6),900),90)}function $3(i,e){if(!I||i)return;let[t,n]=Ae.ekranKonum((Math.random()<.5?-1:1)*(e.en/2+.5),e.yuk+e.o*.7,e.z);kc(Aa(O3),"cat",Ta(t,.1,.9),Ta(n,.12,.8),620)}function q0(){if(!I)return;if(I.dogru<4)return pr();I.bitti=!0,I.durdu=!0;let i=kt(),e=I.ms/6e4,t=Math.round(I.dogru/5/e)||0,n=I.no>=I.sira.length,s=I.dogru/(I.dogru+I.yanlis),r=I.tur==="tur"?I.cesit:I.tur+(I.ders??""),a=i.enIyi[r];Ae.sonraki(null),Ae.sis=0,Ae.kor=!1,I.dogru>12&&t<260&&(i.wpm=i.wpm?i.wpm*.65+t*.35:t);let o=null,l=v=>{i.ciltler.includes(v)||(i.ciltler.push(v),i.cilt=v,o=v)},c=n&&I.tur!=="metin"&&(!a||I.puan>a.p);n&&I.tur==="tur"&&(i.tur++,i.tur>=1&&l("lacivert"),Object.keys(i.gordu).length>=3&&l("zumrut"),c&&a&&l("erguvan"),Object.keys(i.altin).length>=35&&l("siyah")),n&&I.tur==="ders"&&(i.ders[I.ders]=1),c&&(i.enIyi[r]={p:I.puan,iz:I.izler,w:t}),fi(),Ae.kademe(0),qt.dur(),qt.bitis();let h="",d=Object.entries(I.hizlar).filter(([,v])=>v.length>=3).map(([v,A])=>[v,A.reduce((M,E)=>M+E)/A.length/I.once[v]]).sort((v,A)=>v[1]-A[1])[0];d&&d[1]<.9&&i.tur>1?h=`${d[0]} bugün hızlandı.`:I.altin.length?h=`${I.altin.length} yeni söz defterine geçti.`:I.yanlis===0&&(h="Tek harf bile sürçmedi.");let u=qe("#sonuc");u.className="tur-"+I.tur,qe("#s-ad").textContent=I.tur==="tur"?Zi[I.cesit].ad:I.tur==="ders"?fs[I.ders].ad:I.kaynak||"Kendi metnin",qe("#s-rutbe").textContent=n?s>=.96?"Levha":s>=.9?"Meşk":"Karalama":"Yarım kaldı, olsun",qe("#s-rutbe").dataset.r=s>=.96?3:s>=.9?2:1,qe("#s-alt").innerHTML=[`<b>${t}</b> kelime/dk`,s>=.9?`<b>%${Math.round(s*100)}</b> doğru`:`<b>${I.dogru}</b> temiz harf`,I.enSeri>11?`<b>${I.enSeri}</b> harflik seri`:""].filter(Boolean).map(v=>`<span>${v}</span>`).join(""),qe("#s-cumle").textContent=[c&&a?`Kendi puanını ${fr(I.puan-a.p)} geçtin.`:"",h].filter(Boolean).join(" "),qe("#s-altin").innerHTML=I.altin.map(v=>`<span>${v}</span>`).join(""),j3(a?.iz,I.izler);let f=qe("#s-cilt");f.hidden=!o,o&&(f.innerHTML=`Yeni cilt: <b>${lr[o].ad}</b>`,Ae.cilt(o),Y0());let _=qe("#s-soz"),S=I.tur==="tur"&&i.tur%4===0;if(_.hidden=!S,S){let v=Aa([...ya[0].liste,...ya[1].liste].filter(A=>A.m.length<110));_.innerHTML=`${dr(v.m)}<cite>${dr(v.k)}</cite><small>${i.niyet?"Niyetin: "+dr(i.niyet)+". ":""}İyi bir mola yeri.</small>`}let p=Object.keys(Zi).filter(v=>v!=="sade").sort((v,A)=>(i.gordu[v]||0)-(i.gordu[A]||0)||Math.random()-.5),g=i.wpm<14?["sade",p[0],p[1]]:[p[0],p[1],"sade"];I.kartlar=I.tur==="tur"?g.map(v=>({ad:Zi[v].ad,not:Zi[v].not,yeni:v!=="sade"&&!i.gordu[v],f:()=>fn("tur",{cesit:v})})):I.tur==="ders"?[I.ders<fs.length-1&&{ad:"Sıradaki harfler",not:[...fs[I.ders+1].h].join(" "),f:()=>fn("ders",{ders:I.ders+1})},{ad:"Bir daha",not:"Aynı harfler, başka taşlar.",f:()=>fn("ders",{ders:I.ders})},{ad:"Oyuna geç",not:"Bütün harflerle.",f:()=>fn("tur")}].filter(Boolean):[I.sonraki&&{ad:"Sıradaki söz",not:"",f:()=>_d(...I.sonraki)},{ad:"Bir daha",not:"",f:()=>fn("metin",{metin:I.metin,kaynak:I.kaynak,sonraki:I.sonraki})},{ad:"Oyuna geç",not:"",f:()=>fn("tur")}].filter(Boolean),qe("#s-kartlar").innerHTML=I.kartlar.map((v,A)=>`<button data-kart="${A}"><kbd>${A?A+1:"↵"}</kbd><b>${v.ad}</b><small>${v.not}</small>${v.yeni?"<em>Denemedin</em>":""}</button>`).join(""),u.hidden=!1,I.acT=performance.now(),document.body.classList.add("sonlu"),J3(qe("#s-puan"),I.puan),od("bitti",r)}function J3(i,e){let t=performance.now(),n=0;(function s(){let r=Math.min(1,(performance.now()-t)/800),a=Math.round(e*(1-(1-r)**3));i.textContent=fr(a),a-n>e/14&&(n=a,qt.say()),r<1&&!qe("#sonuc").hidden?requestAnimationFrame(s):i.textContent=fr(e)})()}function j3(i,e){let t=qe("#s-iz");t.toggleAttribute("hidden",e.length<3||I.tur==="metin");let n=Math.max(...e,...i||[0],1),s=r=>r.map((a,o)=>`${(o/(r.length-1)*300).toFixed(1)},${(60-a/n*54).toFixed(1)}`).join(" ");t.innerHTML=(i?.length>2?`<polyline class="eski" points="${s(i)}"/>`:"")+`<polyline points="${s(e)}"/>`,t.nextElementSibling.hidden=!(i?.length>2)||I.tur==="metin"}function Uc(i){!I?.kartlar?.[i]||performance.now()-I.acT<260||(qt.sec(),I.kartlar[i].f())}function _d(i,e){let t=ya[i].liste,n=t[e];fn("metin",{metin:n.m,kaynak:n.k,sonraki:t.length>1?[i,(e+1)%t.length]:null})}addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey&&!i.getModifierState("AltGraph"))return;let e=/^(INPUT|TEXTAREA)$/.test(i.target.tagName),t=i.key.length===1?i.key:"";if(i.key==="Escape"){if(gs)return Bc();if(I)if(i.preventDefault(),qe("#sonuc").hidden){if(I.no>=I.sira.length)return;q0()}else pr();return}if(e||!Ae||gs)return;if(I&&!qe("#sonuc").hidden){i.key==="Enter"?(i.preventDefault(),Uc(0)):"123".includes(t)&&t&&Uc(+t-1);return}if(I){if(i.key==="Enter"&&!qe("#oneri").hidden)return qe("#oneri").hidden=!0,fn("ders",{ders:0});(t||Yi[i.code])&&(i.preventDefault(),i.repeat||X0(t,i.code));return}if(i.key==="Enter"&&i.target.tagName!=="BUTTON")return fn("tur",{cesit:"sade"});let n=qi[ps(t)]?ps(t):Yi[i.code];t&&t!==" "&&n&&!i.repeat&&(i.preventDefault(),xd(t,i.code))});function xd(i,e){ms&&(Ae.temizle(),ms=null,Ae.kelimeKoy("KALEM",!0),Ae.yerlestir()),fn("tur",{cesit:"sade",devralKalem:!0}),X0(i,e)}W0.addEventListener("pointerdown",i=>{if(!Ae)return;qt.hazirla();let e=Ae.tusBul(i.clientX,i.clientY);e&&(i.preventDefault(),I?X0(e):gs||xd(e))});function Q3(i){i==="defter"&&vd(),i==="ayar"&&Ea(),gs=i,Ra(".pano").forEach(t=>t.hidden=t.id!=="p-"+i),document.body.classList.add("panelli"),I&&(I.durdu=!0);let e=qe("#p-"+i);e.scrollTop=0,qe(".kapat",e).focus({preventScroll:!0}),qt.sec()}function Bc(){gs&&(gs=null,Ra(".pano").forEach(i=>i.hidden=!0),document.body.classList.remove("panelli"),I&&qe("#sonuc").hidden&&(I.durdu=!1,I.sonT=0),H0=0,W0.focus({preventScroll:!0}))}function Y0(){let i=lr[kt().cilt];document.documentElement.style.cssText=`--v:${i.vurgu};--ic:${i.ic};--dis:${i.dis};--ze:${i.zemin}`}function vd(){let i=kt(),e=Object.keys(i.altin).length;qe("#d-say").textContent=`${e} / ${wa.length}`,qe("#d-altin").innerHTML=[...wa].sort((n,s)=>n.localeCompare(s,"tr")).map(n=>i.altin[n]?`<span class="var${i.altin[n]>=3?" uc":""}">${n}</span>`:`<span>${"·".repeat(n.length)}</span>`).join(""),qe("#d-cilt").innerHTML=Object.entries(lr).map(([n,s])=>{let r=i.ciltler.includes(n);return`<button data-cilt="${n}" ${r?"":"disabled"} aria-pressed="${i.cilt===n}" style="--c:${s.ic};--cz:${s.dis};--cv:${s.vurgu}"><i></i><b>${s.ad}</b><small>${r?i.cilt===n?"Açık duran":"":k3[n]}</small></button>`}).join("");let t=Object.entries(i.enIyi).filter(([n])=>Zi[n]);qe("#d-puan").innerHTML=t.length?t.map(([n,s])=>`<li>${Zi[n].ad}<b>${fr(s.p)}</b></li>`).join(""):"<li>İlk turunu bitirince burada görünecek.</li>"}function Ea(){qe("#a-ses").checked=St.ses,qe("#a-muzik").checked=St.muzik,qe("#a-parlama").checked=St.parlama,Ra("[name=kalem]").forEach(e=>e.checked=e.value===St.kalem),qe("#kisiler").innerHTML=Object.keys(St.kisiler).map(e=>`<button data-kisi="${dr(e)}" aria-pressed="${e===St.kim}">${dr(e)}</button>`).join("");let i=kt().niyet;qe("#niyetler").innerHTML=Cc.map(e=>`<button data-niyet aria-pressed="${e===i}">${e}</button>`).join(""),qe("#niyet-yaz").value=Cc.includes(i)?"":i}function _s(){qt.ayarla(St.ses,St.muzik),Ae&&(Ae.kalemGoster=St.kalem==="ac"||St.kalem==="oto"&&(kt().wpm||0)<45,Ae.parlama=St.parlama),qe("#sessiz").textContent=St.ses?"Ses":"Sessiz",qe("#sessiz").setAttribute("aria-pressed",St.ses),qe("#kim").textContent=St.kim==="Misafir"?"Ayarlar":St.kim,Y0()}qe("#dersler").innerHTML=fs.map((i,e)=>`<button data-ders="${e}"><b>${[...i.h].map(t=>`<i>${t}</i>`).join("")}</b><small>${i.ad}</small></button>`).join("");qe("#cesitler").innerHTML=Object.entries(Zi).map(([i,e])=>`<button data-cesit="${i}"><b>${e.ad}</b><small>${e.not}</small></button>`).join("");qe("#metinler").innerHTML=ya.map((i,e)=>`<section><h3>${i.grup}</h3>${i.liste.map((t,n)=>`<button data-g="${e}" data-i="${n}"><q>${t.m}</q>${e<2?`<cite>${t.k}, meâlen</cite>`:""}</button>`).join("")}</section>`).join("");document.addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset;t.pano?Q3(t.pano):e.classList.contains("kapat")?Bc():t.ders?fn("ders",{ders:+t.ders}):t.cesit?fn("tur",{cesit:t.cesit}):t.g?_d(+t.g,+t.i):t.kart?Uc(+t.kart):t.cilt?(kt().cilt=t.cilt,fi(),Ae.cilt(t.cilt),Y0(),vd()):t.kisi?(St.kim=t.kisi,fi(),_s(),Ea(),Ae.cilt(kt().cilt)):"niyet"in t?(kt().niyet=kt().niyet===e.textContent?"":e.textContent,fi(),Ea()):e.id==="oyna"?fn("tur",{cesit:"sade"}):e.id==="bitir"?q0():e.id==="s-ev"?pr():e.id==="oneri"?(e.hidden=!0,fn("ders",{ders:0})):e.id==="sessiz"&&(St.ses=!St.ses,fi(),_s(),St.ses&&I&&qt.basla(),e.blur())});qe("#kisi-form").addEventListener("submit",i=>{i.preventDefault();let e=qe("#kisi-ad").value.trim().slice(0,18);e&&(St.kisiler[e]||(St.kim==="Misafir"?(St.kisiler[e]=St.kisiler.Misafir,delete St.kisiler.Misafir):St.kisiler[e]=Fc()),St.kim=e,qe("#kisi-ad").value="",fi(),_s(),Ea(),Ae?.cilt(kt().cilt))});qe("#kendi").addEventListener("submit",i=>{i.preventDefault();let e=qe("#kendi-metin").value.trim(),t=Ic(e),n=qe("#kendi-uyari");n.hidden=t.length&&!t.some(s=>s.h.length>16),n.textContent=t.length?"İçinde 16 harften uzun bir kelime var; onu böl.":"Önce bir şeyler yaz.",n.hidden&&fn("metin",{metin:e,kaynak:"Kendi metnin"})});qe("#niyet-yaz").addEventListener("change",i=>{kt().niyet=i.target.value.trim().slice(0,90),fi(),Ea()});for(let[i,e]of[["a-ses","ses"],["a-muzik","muzik"],["a-parlama","parlama"]])qe("#"+i).addEventListener("change",t=>{St[e]=t.target.checked,fi(),_s()});Ra("[name=kalem]").forEach(i=>i.addEventListener("change",()=>{St.kalem=i.value,fi(),_s()}));addEventListener("pagehide",fi);Y0();_s();B3();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
