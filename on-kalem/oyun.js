var sh=0,uc=1,rh=2;var ws=1,ah=2,Sr=3,as=0,rn=1,An=2,Es=0,br=1,hc=2,dc=3,fc=4,oh=5;var Rs=100,lh=101,ch=102,uh=103,hh=104,dh=200,fh=201,ph=202,mh=203,pc=204,mc=205,gh=206,_h=207,xh=208,vh=209,yh=210,Mh=211,Sh=212,bh=213,Th=214,N0=0,k0=1,U0=2,lr=3,F0=4,O0=5,z0=6,B0=7,gc=0,Ah=1,wh=2,bi=0,_c=1,xc=2,vc=3,yc=4,Mc=5,Sc=6,Da=7;var bc=300,zi=301,os=302,Na=303,ka=304,G0=1e3,xi=1001,V0=1002,$t=1003,xo=1004;var Tc=1005;var bn=1006,Eh=1007;var Cs=1008;var Ln=1009,Ac=1010,wc=1011,Tr=1012,vo=1013,li=1014,Bn=1015,ci=1016,yo=1017,Mo=1018,Is=1020,Ec=35902,Rc=35899,Cc=1021,Ic=1022,ui=1023,yi=1026,Ti=1027,So=1028,bo=1029,ls=1030,To=1031;var Ao=1033,Ua=33776,Fa=33777,Oa=33778,za=33779,wo=35840,Eo=35841,Ro=35842,Co=35843,Io=36196,Po=37492,Lo=37496,Do=37488,No=37489,Ba=37490,ko=37491,Uo=37808,Fo=37809,Oo=37810,zo=37811,Bo=37812,Go=37813,Vo=37814,Ho=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,Ko=37820,Zo=37821,$o=36492,Jo=36494,jo=36495,Qo=36283,el=36284,Ga=36285,tl=36286;var jr=2300,H0=2301,P0=2302,Jl=2303,jl=2400,Ql=2401,ec=2402;var Rh=3200;var nl=0,Ch=1,Bi="",dn="srgb",Qr="srgb-linear",ea="linear",Ut="srgb";var L0=7680;var Ih=519,Ph=512,Lh=513,Dh=514,Pc=515,Nh=516,kh=517,Lc=518,Dc=519,Uh=35044;var Nc="300 es",Xn=2e3,cr=2001;function of(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var lf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lf.Float16Array=Float16Array);function cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){let i=ur("canvas");return i.style.display="block",i}var Mu={},hr=null;function kc(...i){let e="THREE."+i.shift();hr?hr("log",e,...i):console.log(e,...i)}function Oh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=Oh(i);let e="THREE."+i.shift();if(hr)hr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Oh(i);let e="THREE."+i.shift();if(hr)hr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vi(...i){let e=i.join(" ");e in Mu||(Mu[e]=!0,ut(...i))}function zh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bh={[N0]:N0,[U0]:z0,[F0]:F0,[lr]:O0,[k0]:k0,[z0]:U0,[B0]:B0,[O0]:lr},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,W0=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function uf(i,e){return(i%e+e)%e}function Al(i,e,t){return(1-t)*i+t*e}function il(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function df(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Vc=class Vc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vc.prototype.isVector2=!0;var _e=Vc,Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],x=r[a+2],T=r[a+3];if(d!==T||l!==h||c!==f||u!==x){let p=l*h+c*f+u*x+d*T;p<0&&(h=-h,f=-f,x=-x,T=-T,p=-p);let m=1-o;if(p<.9995){let S=Math.acos(p),E=Math.sin(S);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E,l=l*m+h*o,c=c*m+f*o,u=u*m+x*o,d=d*m+T*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+x*o,d=d*m+T*o;let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+u*d+l*f-c*h,e[t+1]=l*x+u*h+c*d-o*f,e[t+2]=c*x+u*f+o*h-l*d,e[t+3]=u*x-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d-h*f*x;break;case"YXZ":this._x=h*u*d+c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d+h*f*x;break;case"ZXY":this._x=h*u*d-c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d-h*f*x;break;case"ZYX":this._x=h*u*d-c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d+h*f*x;break;case"YZX":this._x=h*u*d+c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d-h*f*x;break;case"XZY":this._x=h*u*d-c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d+h*f*x;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hc=class Hc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hc.prototype.isVector3=!0;var V=Hc,wl=new V,Su=new Pn,Wc=class Wc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],x=n[8],T=s[0],p=s[3],m=s[6],S=s[1],E=s[4],v=s[7],C=s[2],w=s[5],g=s[8];return r[0]=a*T+o*S+l*C,r[3]=a*p+o*E+l*w,r[6]=a*m+o*v+l*g,r[1]=c*T+u*S+d*C,r[4]=c*p+u*E+d*w,r[7]=c*m+u*v+d*g,r[2]=h*T+f*S+x*C,r[5]=h*p+f*E+x*w,r[8]=h*m+f*v+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,x=t*d+n*h+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return e[0]=d*T,e[1]=(s*c-u*n)*T,e[2]=(o*n-s*a)*T,e[3]=h*T,e[4]=(u*t-s*l)*T,e[5]=(s*r-o*t)*T,e[6]=f*T,e[7]=(n*l-c*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wc.prototype.isMatrix3=!0;var mt=Wc,El=new mt,bu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ff(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:bu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:bu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var Rt=ff();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,X0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=ur("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pf=0,dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rl(s[a].image)):r.push(Rl(s[a]))}else r=Rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?X0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var mf=0,Cl=new V,xn=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xi,s=xi,r=bn,a=Cs,o=ui,l=Ln,c=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ar(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case G0:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case V0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case G0:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case V0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=bc;xn.DEFAULT_ANISOTROPY=1;var Xc=class Xc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=bt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],x=l[9],T=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-T)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+T)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(f+1)/2,C=(m+1)/2,w=(u+h)/4,g=(d+T)/4,A=(x+p)/4;return E>v&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=g/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=A/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-x)*(p-x)+(d-T)*(d-T)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(d-T)/S,this.z=(h-u)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xc.prototype.isVector4=!0;var Wt=Xc,q0=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends q0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Y0=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _o=class _o{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,x,T,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,x,T,p)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,x,T,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=x,m[11]=T,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,x=o*u,T=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+x*c,t[5]=h-T*c,t[9]=-o*l,t[2]=T-h*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,x=c*u,T=c*d;t[0]=h+T*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-x,t[6]=T+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,x=c*u,T=c*d;t[0]=h-T*o,t[4]=-a*d,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*u,t[9]=T-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,x=o*u,T=o*d;t[0]=l*u,t[4]=x*c-f,t[8]=h*c+T,t[1]=l*d,t[5]=T*c+h,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,x=o*l,T=o*c;t[0]=l*u,t[4]=T-h*d,t[8]=x*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+x,t[10]=h-T*d}else if(e.order==="XZY"){let h=a*l,f=a*c,x=o*l,T=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+T,t[5]=a*u,t[9]=f*d-x,t[2]=x*d-f,t[6]=o*u,t[10]=T*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gf,e,_f)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ki.crossVectors(n,Nn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ki.crossVectors(n,Nn)),Ki.normalize(),i0.crossVectors(Nn,Ki),s[0]=Ki.x,s[4]=i0.x,s[8]=Nn.x,s[1]=Ki.y,s[5]=i0.y,s[9]=Nn.y,s[2]=Ki.z,s[6]=i0.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],x=n[2],T=n[6],p=n[10],m=n[14],S=n[3],E=n[7],v=n[11],C=n[15],w=s[0],g=s[4],A=s[8],F=s[12],I=s[1],H=s[5],q=s[9],D=s[13],X=s[2],J=s[6],re=s[10],$=s[14],ue=s[3],te=s[7],oe=s[11],ve=s[15];return r[0]=a*w+o*I+l*X+c*ue,r[4]=a*g+o*H+l*J+c*te,r[8]=a*A+o*q+l*re+c*oe,r[12]=a*F+o*D+l*$+c*ve,r[1]=u*w+d*I+h*X+f*ue,r[5]=u*g+d*H+h*J+f*te,r[9]=u*A+d*q+h*re+f*oe,r[13]=u*F+d*D+h*$+f*ve,r[2]=x*w+T*I+p*X+m*ue,r[6]=x*g+T*H+p*J+m*te,r[10]=x*A+T*q+p*re+m*oe,r[14]=x*F+T*D+p*$+m*ve,r[3]=S*w+E*I+v*X+C*ue,r[7]=S*g+E*H+v*J+C*te,r[11]=S*A+E*q+v*re+C*oe,r[15]=S*F+E*D+v*$+C*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],x=e[3],T=e[7],p=e[11],m=e[15],S=l*f-c*h,E=o*f-c*d,v=o*h-l*d,C=a*f-c*u,w=a*h-l*u,g=a*d-o*u;return t*(T*S-p*E+m*v)-n*(x*S-p*C+m*w)+s*(x*E-T*C+m*g)-r*(x*v-T*w+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],x=e[12],T=e[13],p=e[14],m=e[15],S=t*o-n*a,E=t*l-s*a,v=t*c-r*a,C=n*l-s*o,w=n*c-r*o,g=s*c-r*l,A=u*T-d*x,F=u*p-h*x,I=u*m-f*x,H=d*p-h*T,q=d*m-f*T,D=h*m-f*p,X=S*D-E*q+v*H+C*I-w*F+g*A;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/X;return e[0]=(o*D-l*q+c*H)*J,e[1]=(s*q-n*D-r*H)*J,e[2]=(T*g-p*w+m*C)*J,e[3]=(h*w-d*g-f*C)*J,e[4]=(l*I-a*D-c*F)*J,e[5]=(t*D-s*I+r*F)*J,e[6]=(p*v-x*g-m*E)*J,e[7]=(u*g-h*v+f*E)*J,e[8]=(a*q-o*I+c*A)*J,e[9]=(n*I-t*q-r*A)*J,e[10]=(x*w-T*v+m*S)*J,e[11]=(d*v-u*w-f*S)*J,e[12]=(o*F-a*H-l*A)*J,e[13]=(t*H-n*F+s*A)*J,e[14]=(T*E-x*C-p*S)*J,e[15]=(u*C-d*E+h*S)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,x=r*d,T=a*u,p=a*d,m=o*d,S=l*c,E=l*u,v=l*d,C=n.x,w=n.y,g=n.z;return s[0]=(1-(T+m))*C,s[1]=(f+v)*C,s[2]=(x-E)*C,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(h+m))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(x+E)*g,s[9]=(p-S)*g,s[10]=(1-(h+T))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let c=1/a,u=1/o,d=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),x,T;if(l)x=r/(a-r),T=a*r/(a-r);else if(o===Xn)x=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===cr)x=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),x,T;if(l)x=1/(a-r),T=a/(a-r);else if(o===Xn)x=-2/(a-r),T=-(a+r)/(a-r);else if(o===cr)x=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_o.prototype.isMatrix4=!0;var Ot=_o,Ys=new V,ei=new Ot,gf=new V(0,0,0),_f=new V(1,1,1),Ki=new V,i0=new V,Nn=new V,Au=new Ot,wu=new Pn,Ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xf=0,Eu=new V,Ks=new Pn,Ii=new Ot,s0=new V,Hr=new V,vf=new V,yf=new Pn,Ru=new V(1,0,0),Cu=new V(0,1,0),Iu=new V(0,0,1),Pu={type:"added"},Mf={type:"removed"},Zs={type:"childadded",child:null},Il={type:"childremoved",child:null},Pl=!0,Ll=!0,vn=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Ui,n=new Pn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new mt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Pl,this.matrixWorldAutoUpdate=Ll,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Ru,e)}rotateY(e){return this.rotateOnAxis(Cu,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Eu.copy(e).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ru,e)}translateY(e){return this.translateOnAxis(Cu,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?s0.copy(e):s0.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Hr,s0,this.up):Ii.lookAt(s0,Hr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ii),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mf),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,yf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll=e}};vn.DEFAULT_UP=new V(0,1,0);var Ht=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sf={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let T of e.hand.values()){let p=t.getJointPose(T,n),m=this._getHandJoint(c,T);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&h>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=uf(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dl(a,r,e+1/3),this.g=Dl(a,r,e),this.b=Dl(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Rt.workingToColorSpace(mn.copy(this),e),Math.round(bt(mn.r*255,0,255))*65536+Math.round(bt(mn.g*255,0,255))*256+Math.round(bt(mn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=dn){Rt.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(_s),ti.s===0&&(ti.h=_s.h),_s.s===0&&(_s.h=ti.h);let n=Al(ti.h,_s.h,t),s=Al(ti.s,_s.s,t),r=Al(ti.l,_s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new et;et.NAMES=Gh;var mr=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new V,Pi=new V,Nl=new V,Li=new V,$s=new V,Js=new V,Lu=new V,kl=new V,Ul=new V,Fl=new V,Ol=new Wt,zl=new Wt,Bl=new Wt,na=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Pi.subVectors(n,t),Nl.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Pi),l=ni.dot(Nl),c=Pi.dot(Pi),u=Pi.dot(Nl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ol.setScalar(0),zl.setScalar(0),Bl.setScalar(0),Ol.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Pi.subVectors(e,t),ni.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ni.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),Js.subVectors(r,n),kl.subVectors(e,n);let l=$s.dot(kl),c=Js.dot(kl);if(l<=0&&c<=0)return t.copy(n);Ul.subVectors(e,s);let u=$s.dot(Ul),d=Js.dot(Ul);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector($s,a);Fl.subVectors(e,r);let f=$s.dot(Fl),x=Js.dot(Fl);if(x>=0&&f<=x)return t.copy(r);let T=f*c-l*x;if(T<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Js,o);let p=u*x-f*d;if(p<=0&&d-u>=0&&f-x>=0)return Lu.subVectors(r,s),o=(d-u)/(d-u+(f-x)),t.copy(s).addScaledVector(Lu,o);let m=1/(p+T+h);return a=T*m,o=h*m,t.copy(n).addScaledVector($s,a).addScaledVector(Js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),r0.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),r0.copy(n.boundingBox)),r0.applyMatrix4(e.matrixWorld),this.union(r0)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Wr),a0.subVectors(this.max,Wr),js.subVectors(e.a,Wr),Qs.subVectors(e.b,Wr),er.subVectors(e.c,Wr),!Gl(bf,js,Qs,er,a0)))return!1;Zi.subVectors(Qs,js),$i.subVectors(er,Qs),xs.subVectors(js,er);let t=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-xs.z,xs.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,xs.z,0,-xs.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-xs.y,xs.x,0];return Gl(t,js,Qs,er,a0)?(o0.crossVectors(Zi,$i),t=[o0.x,o0.y,o0.z],Gl(t,js,Qs,er,a0)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new V,new V,new V,new V,new V,new V,new V,new V],ii=new V,r0=new Si,js=new V,Qs=new V,er=new V,Zi=new V,$i=new V,xs=new V,Wr=new V,a0=new V,o0=new V,vs=new V,bf=[1,0,0,0,1,0,0,0,1];function Gl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vs.fromArray(i,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),u=n.dot(vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var sn=new V,l0=new _e,Tf=0,ri=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)l0.fromBufferAttribute(this,t),l0.applyMatrix3(e),this.setXY(t,l0.x,l0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):df(e,this.array)}};var ia=class extends ri{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sa=class extends ri{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends ri{constructor(e,t,n){super(new Float32Array(e),t,n)}},Af=new Si,Xr=new V,Vl=new V,ji=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Af.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(Vl)),this.expandByPoint(Xr.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wf=0,Wn=new Ot,Hl=new vn,tr=new V,kn=new Si,qr=new Si,gi=new V,c0=new V,u0=new V,Qt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?sa:ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(c0.addVectors(this.boundingBox.min,kn.min),u0.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(c0),this.boundingBox.expandByPoint(u0)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(c0.addVectors(kn.min,qr.min),u0.addVectors(kn.max,qr.max),kn.expandByPoint(c0),kn.expandByPoint(u0)):(kn.expandByPoint(qr.min),kn.expandByPoint(qr.max))}kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)gi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)gi.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(e,c),gi.add(tr)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ri(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new V,l[F]=new V;let u=new V,d=new V,h=new V,f=new _e,x=new _e,T=new _e,p=new V,m=new V;function S(F,I,H){c[F]=c[I]=c[H]=1,u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,H),f.fromBufferAttribute(r,F),x.fromBufferAttribute(r,I),T.fromBufferAttribute(r,H),d.sub(u),h.sub(u),x.sub(f),T.sub(f);let q=1/(x.x*T.y-T.x*x.y);isFinite(q)&&(p.copy(d).multiplyScalar(T.y).addScaledVector(h,-x.y).multiplyScalar(q),m.copy(h).multiplyScalar(x.x).addScaledVector(d,-T.x).multiplyScalar(q),o[F].add(p),o[I].add(p),o[H].add(p),l[F].add(m),l[I].add(m),l[H].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let F=0,I=E.length;F<I;++F){let H=E[F],q=H.start,D=H.count;for(let X=q,J=Math.min(e.count,q+D);X<J;X+=3)S(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let v=new V,C=new V,w=new V,g=new V;function A(F){w.fromBufferAttribute(s,F),g.copy(w);let I=o[F];v.copy(I),v.sub(w.multiplyScalar(w.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),C.crossVectors(g,I);let q=C.dot(l[F])<0?-1:1;a.setXYZW(F,v.x,v.y,v.z,q)}for(let F=0,I=n.count;F<I;++F)c[F]&&A(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ri(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let h=0,f=e.count;h<f;h+=3){let x=e.getX(h+0),T=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gi.fromBufferAttribute(e,t),gi.normalize(),e.setXYZ(t,gi.x,gi.y,gi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,x=0;for(let T=0,p=l.length;T<p;T++){o.isInterleavedBufferAttribute?f=l[T]*o.data.stride+o.offset:f=l[T]*u;for(let m=0;m<u;m++)h[x++]=c[f++]}return new ri(h,u,d)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wl=new V,Ef=new V,Rf=new mt,si=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(Ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rf.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cf=0,Qi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=br,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=L0,this.stencilZFail=L0,this.stencilZPass=L0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ni=new V,Xl=new V,h0=new V,d0=new V,ra=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xl.copy(e).add(t).multiplyScalar(.5),h0.copy(t).sub(e).normalize(),d0.copy(this.origin).sub(Xl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(h0),o=d0.dot(this.direction),l=-d0.dot(h0),c=d0.lengthSq(),u=Math.abs(1-a*a),d,h,f,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let T=1/u;d*=T,h*=T,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xl).addScaledVector(h0,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,x=t.x-a.x,T=t.y-a.y,p=t.z-a.z,m=n.x-a.x,S=n.y-a.y,E=n.z-a.z,v=Math.abs(l),C=Math.abs(c),w=Math.abs(u),g,A,F,I,H,q,D,X,J,re,$,ue;if(v>=C&&v>=w?(F=l,q=d,J=x,ue=m,l>=0?(g=c,A=u,I=h,H=f,D=T,X=p,re=S,$=E):(g=u,A=c,I=f,H=h,D=p,X=T,re=E,$=S)):C>=w?(F=c,q=h,J=T,ue=S,c>=0?(g=u,A=l,I=f,H=d,D=p,X=x,re=E,$=m):(g=l,A=u,I=d,H=f,D=x,X=p,re=m,$=E)):(F=u,q=f,J=p,ue=E,u>=0?(g=l,A=c,I=d,H=h,D=x,X=T,re=m,$=S):(g=c,A=l,I=h,H=d,D=T,X=x,re=S,$=m)),F===0)return null;let te=g/F,oe=A/F,ve=1/F,Le=I-te*q,nt=H-oe*q,ae=D-te*J,Pe=X-oe*J,Oe=re-te*ue,Je=$-oe*ue,De=Oe*Pe-Je*ae,$e=Le*Je-nt*Oe,Ft=ae*nt-Pe*Le;if(s){if(De<0||$e<0||Ft<0)return null}else if((De<0||$e<0||Ft<0)&&(De>0||$e>0||Ft>0))return null;let it=De+$e+Ft;if(it===0)return null;let rt=ve*(De*q+$e*J+Ft*ue);return(it>0?rt<0:rt>0)?null:this.at(rt/it,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Du=new Ot,ys=new ra,f0=new ji,Nu=new V,p0=new V,m0=new V,g0=new V,ku=new V,Uu=new V,Fu=new V,_0=new _e,x0=new _e,v0=new _e,ql=new Wt,y0=new Wt,Ou=new V,M0=new V,Ze=class extends vn{constructor(e=new Qt,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){y0.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(ql.fromBufferAttribute(a[c],t),o?y0.addScaledVector(ql,d):y0.addScaledVector(ql.sub(n),d))}n.add(y0)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),f0.copy(n.boundingSphere),f0.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(f0.containsPoint(ys.origin)===!1&&(ys.intersectSphere(f0,Nu)===null||ys.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Du.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Du),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,T=h.length;x<T;x++){let p=h[x],m=a[p.materialIndex],S=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,C=E;v<C;v+=3){let w=o.getX(v),g=o.getX(v+1),A=o.getX(v+2);s=S0(this,m,e,n,c,u,d,w,g,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),T=Math.min(o.count,f.start+f.count);for(let p=x,m=T;p<m;p+=3){let S=o.getX(p),E=o.getX(p+1),v=o.getX(p+2);s=S0(this,a,e,n,c,u,d,S,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,T=h.length;x<T;x++){let p=h[x],m=a[p.materialIndex],S=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,C=E;v<C;v+=3){let w=v,g=v+1,A=v+2;s=S0(this,m,e,n,c,u,d,w,g,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),T=Math.min(l.count,f.start+f.count);for(let p=x,m=T;p<m;p+=3){let S=p,E=p+1,v=p+2;s=S0(this,a,e,n,c,u,d,S,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function If(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===as,o),l===null)return null;M0.copy(o),M0.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(M0);return c<t.near||c>t.far?null:{distance:c,point:M0.clone(),object:i}}function S0(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,p0),i.getVertexAttribute("position",l,m0),i.getVertexAttribute("position",c,g0);let u=If(i,e,t,n,p0,m0,g0,Ou);if(u){let d=new V;na.getBarycoord(Ou,p0,m0,g0,d),s&&(i.getVertexAttribute("uv",o,_0),i.getVertexAttribute("uv",l,x0),i.getVertexAttribute("uv",c,v0),u.uv=new _e().addScaledVector(_0,d.x).addScaledVector(x0,d.y).addScaledVector(v0,d.z)),r&&(i.getVertexAttribute("uv1",o,_0),i.getVertexAttribute("uv1",l,x0),i.getVertexAttribute("uv1",c,v0),u.uv1=new _e().addScaledVector(_0,d.x).addScaledVector(x0,d.y).addScaledVector(v0,d.z)),a&&(i.getVertexAttribute("normal",o,ku),i.getVertexAttribute("normal",l,Uu),i.getVertexAttribute("normal",c,Fu),u.normal=new V().addScaledVector(ku,d.x).addScaledVector(Uu,d.y).addScaledVector(Fu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};na.getNormal(p0,m0,g0,h.normal),u.face=h,u.barycoord=d}return u}var aa=class extends xn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=$t,u=$t,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oa=class extends ri{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new Ot,zu=new Ot,b0=[],Bu=new Si,Pf=new Ot,Yr=new Ze,Kr=new ji,es=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Bu.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Kr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),zu.multiplyMatrices(n,nr),Yr.matrixWorld=zu,Yr.raycast(e,b0);for(let a=0,o=b0.length;a<o;a++){let l=b0[a];l.instanceId=r,l.object=this,t.push(l)}b0.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(s*this.count),s,this.count,So,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new ji,Lf=new _e(.5,.5),T0=new V,ts=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],x=r[8],T=r[9],p=r[10],m=r[11],S=r[12],E=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-a,f-u,m-x,C-S).normalize(),s[1].setComponents(c+a,f+u,m+x,C+S).normalize(),s[2].setComponents(c+o,f+d,m+T,C+E).normalize(),s[3].setComponents(c-o,f-d,m-T,C-E).normalize(),n)s[4].setComponents(l,h,p,v).normalize(),s[5].setComponents(c-l,f-h,m-p,C-v).normalize();else if(s[4].setComponents(c-l,f-h,m-p,C-v).normalize(),t===Xn)s[5].setComponents(c+l,f+h,m+p,C+v).normalize();else if(t===cr)s[5].setComponents(l,h,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=Lf.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(T0.x=s.normal.x>0?e.max.x:e.min.x,T0.y=s.normal.y>0?e.max.y:e.min.y,T0.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(T0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new Ot,K0=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(Gu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ts),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var la=class extends xn{constructor(e=[],t=zi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends xn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends xn{constructor(e,t,n=li,s,r,a,o=$t,l=$t,c,u=yi,d=1){if(u!==yi&&u!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends Fi{constructor(e,t=li,n=zi,s,r,a=$t,o=$t,l,c=yi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function x(T,p,m,S,E,v,C,w,g,A,F){let I=v/g,H=C/A,q=v/2,D=C/2,X=w/2,J=g+1,re=A+1,$=0,ue=0,te=new V;for(let oe=0;oe<re;oe++){let ve=oe*H-D;for(let Le=0;Le<J;Le++){let nt=Le*I-q;te[T]=nt*S,te[p]=ve*E,te[m]=X,c.push(te.x,te.y,te.z),te[T]=0,te[p]=0,te[m]=w>0?1:-1,u.push(te.x,te.y,te.z),d.push(Le/g),d.push(1-oe/A),$+=1}}for(let oe=0;oe<A;oe++)for(let ve=0;ve<g;ve++){let Le=h+ve+J*oe,nt=h+ve+J*(oe+1),ae=h+(ve+1)+J*(oe+1),Pe=h+(ve+1)+J*oe;l.push(Le,nt,Pe),l.push(nt,ae,Pe),ue+=6}o.addGroup(f,ue,F),f+=ue,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var da=class i extends Qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,u=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Oi=class i extends Qt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],x=0,T=[],p=n/2,m=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function S(){let v=new V,C=new V,w=0,g=(t-e)/n;for(let A=0;A<=r;A++){let F=[],I=A/r,H=I*(t-e)+e;for(let q=0;q<=s;q++){let D=q/s,X=D*l+o,J=Math.sin(X),re=Math.cos(X);C.x=H*J,C.y=-I*n+p,C.z=H*re,d.push(C.x,C.y,C.z),v.set(J,g,re).normalize(),h.push(v.x,v.y,v.z),f.push(D,1-I),F.push(x++)}T.push(F)}for(let A=0;A<s;A++)for(let F=0;F<r;F++){let I=T[F][A],H=T[F+1][A],q=T[F+1][A+1],D=T[F][A+1];(e>0||F!==0)&&(u.push(I,H,D),w+=3),(t>0||F!==r-1)&&(u.push(H,q,D),w+=3)}c.addGroup(m,w,0),m+=w}function E(v){let C=x,w=new _e,g=new V,A=0,F=v===!0?e:t,I=v===!0?1:-1;for(let q=1;q<=s;q++)d.push(0,p*I,0),h.push(0,I,0),f.push(.5,.5),x++;let H=x;for(let q=0;q<=s;q++){let X=q/s*l+o,J=Math.cos(X),re=Math.sin(X);g.x=F*re,g.y=p*I,g.z=F*J,d.push(g.x,g.y,g.z),h.push(0,I,0),w.x=J*.5+.5,w.y=re*.5*I+.5,f.push(w.x,w.y),x++}for(let q=0;q<s;q++){let D=C+q,X=H+q;v===!0?u.push(X,X+1,D):u.push(X+1,X,D),A+=3}c.addGroup(m,A,v===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fa=class i extends Oi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Z0=class i extends Qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let E=new V,v=new V,C=new V;for(let w=0;w<t.length;w+=3)f(t[w+0],E),f(t[w+1],v),f(t[w+2],C),l(E,v,C,S)}function l(S,E,v,C){let w=C+1,g=[];for(let A=0;A<=w;A++){g[A]=[];let F=S.clone().lerp(v,A/w),I=E.clone().lerp(v,A/w),H=w-A;for(let q=0;q<=H;q++)q===0&&A===w?g[A][q]=F:g[A][q]=F.clone().lerp(I,q/H)}for(let A=0;A<w;A++)for(let F=0;F<2*(w-A)-1;F++){let I=Math.floor(F/2);F%2===0?(h(g[A][I+1]),h(g[A+1][I]),h(g[A][I])):(h(g[A][I+1]),h(g[A+1][I+1]),h(g[A+1][I]))}}function c(S){let E=new V;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(S),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function u(){let S=new V;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];let v=p(S)/2/Math.PI+.5,C=m(S)/Math.PI+.5;a.push(v,1-C)}x(),d()}function d(){for(let S=0;S<a.length;S+=6){let E=a[S+0],v=a[S+2],C=a[S+4],w=Math.max(E,v,C),g=Math.min(E,v,C);w>.9&&g<.1&&(E<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),C<.2&&(a[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function f(S,E){let v=S*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function x(){let S=new V,E=new V,v=new V,C=new V,w=new _e,g=new _e,A=new _e;for(let F=0,I=0;F<r.length;F+=9,I+=6){S.set(r[F+0],r[F+1],r[F+2]),E.set(r[F+3],r[F+4],r[F+5]),v.set(r[F+6],r[F+7],r[F+8]),w.set(a[I+0],a[I+1]),g.set(a[I+2],a[I+3]),A.set(a[I+4],a[I+5]),C.copy(S).add(E).add(v).divideScalar(3);let H=p(C);T(w,I+0,S,H),T(g,I+2,E,H),T(A,I+4,v,H)}}function T(S,E,v,C){C<0&&S.x===1&&(a[E]=S.x-1),v.x===0&&v.z===0&&(a[E]=C/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new Ot;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(bt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(bt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$0=class extends gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Vu=new V,Hu=new V,Yl=new Fc,Kl=new Fc,Zl=new Fc,J0=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Hu.subVectors(s[0],s[1]).add(s[0]),c=Hu);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),T=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);T<1e-4&&(T=1),x<1e-4&&(x=T),p<1e-4&&(p=T),Yl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,x,T,p),Kl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,x,T,p),Zl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,x,T,p)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Kl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Zl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Yl.calc(l),Kl.calc(l),Zl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Df(i,e){let t=1-i;return t*t*e}function Nf(i,e){return 2*(1-i)*i*e}function kf(i,e){return i*i*e}function $r(i,e,t,n){return Df(i,e)+Nf(i,t)+kf(i,n)}function Uf(i,e){let t=1-i;return t*t*t*e}function Ff(i,e){let t=1-i;return 3*t*t*i*e}function Of(i,e){return 3*(1-i)*i*i*e}function zf(i,e){return i*i*i*e}function Jr(i,e,t,n,s){return Uf(i,e)+Ff(i,t)+Of(i,n)+zf(i,s)}var pa=class extends Fn{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},j0=class extends Fn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y),Jr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends Fn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Q0=class extends Fn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Fn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Fn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Wu(o,l.x,c.x,u.x,d.x),Wu(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:$0,CatmullRomCurve3:J0,CubicBezierCurve:pa,CubicBezierCurve3:j0,EllipseCurve:gr,LineCurve:ma,LineCurve3:Q0,QuadraticBezierCurve:ga,QuadraticBezierCurve3:eo,SplineCurve:_a}),to=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ss=class extends to{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ma(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ga(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new pa(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oi=class extends Ss{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ss().fromJSON(s))}return this}};function Bf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Xf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=i[h],x=i[h+1];f<o&&(o=f),x<l&&(l=x),f>u&&(u=f),x>d&&(d=x)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return xa(r,a,t,o,l,c,0),a}function Vh(i,e,t,n,s){let r;if(s===n1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Xu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Xu(a/n|0,i[a],i[a+1],r);return r&&_r(r,r.next)&&(ya(r),r=r.next),r}function bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_r(t,t.next)||Zt(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&$f(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vf(i,n,s,r):Gf(i)){e.push(l.i,i.i,c.i),ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Hf(bs(i),e),xa(i,e,t,n,s,r,2)):a===2&&Wf(i,e,t,n,s,r):xa(bs(i),e,t,n,s,r,1);break}}}function Gf(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=d&&x.y<=f&&Zr(s,o,r,l,a,c,x.x,x.y)&&Zt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Vf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),x=Math.min(u,d,h),T=Math.max(o,l,c),p=Math.max(u,d,h),m=nc(f,x,e,t,n),S=nc(T,p,e,t,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=m&&v&&v.z<=S;){if(E.x>=f&&E.x<=T&&E.y>=x&&E.y<=p&&E!==s&&E!==a&&Zr(o,u,l,d,c,h,E.x,E.y)&&Zt(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=f&&v.x<=T&&v.y>=x&&v.y<=p&&v!==s&&v!==a&&Zr(o,u,l,d,c,h,v.x,v.y)&&Zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=T&&E.y>=x&&E.y<=p&&E!==s&&E!==a&&Zr(o,u,l,d,c,h,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=T&&v.y>=x&&v.y<=p&&v!==s&&v!==a&&Zr(o,u,l,d,c,h,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!_r(n,s)&&Wh(n,t,t.next,s)&&va(n,s)&&va(s,n)&&(e.push(n.i,t.i,s.i),ya(t),ya(t.next),t=i=s),t=t.next}while(t!==i);return bs(t)}function Wf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qf(a,o)){let l=Xh(a,o);a=bs(a,a.next),l=bs(l,l.next),xa(a,e,t,n,s,r,0),xa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Vh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jf(c))}s.sort(qf);for(let r=0;r<s.length;r++)t=Yf(s[r],t);return t}function qf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yf(i,e){let t=Kf(i,e);if(!t)return e;let n=Xh(t,i);return bs(n,n.next),bs(t,t.next)}function Kf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(_r(i,t))return t;do{if(_r(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);va(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Zf(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Zf(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function $f(i,e,t,n){let s=i;do s.z===0&&(s.z=nc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jf(s)}function Jf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function nc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Zr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Hh(i,e,t,n,s,r,a,o)}function Qf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!e1(i,e)&&(va(i,e)&&va(e,i)&&t1(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||_r(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _r(i,e){return i.x===e.x&&i.y===e.y}function Wh(i,e,t,n){let s=w0(Zt(i,e,t)),r=w0(Zt(i,e,n)),a=w0(Zt(t,n,i)),o=w0(Zt(t,n,e));return!!(s!==r&&a!==o||s===0&&A0(i,t,e)||r===0&&A0(i,n,e)||a===0&&A0(t,i,n)||o===0&&A0(t,e,n))}function A0(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function w0(i){return i>0?1:i<0?-1:0}function e1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function t1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xh(i,e){let t=ic(i.i,i.x,i.y),n=ic(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xu(i,e,t,n){let s=ic(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ic(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var sc=class{static triangulate(e,t,n=2){return Bf(e,t,n)}},_n=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qu(e),Yu(n,e);let a=e.length;t.forEach(qu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Yu(n,t[l]);let o=sc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ns=class i extends Qt{constructor(e=new oi([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:i1,E,v=!1,C,w,g,A;if(m){E=m.getSpacedPoints(u),v=!0,h=!1;let fe=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(u,fe),w=new V,g=new V,A=new V}h||(p=0,f=0,x=0,T=0);let F=o.extractPoints(c),I=F.shape,H=F.holes;!_n.isClockWise(I)&&(I=I.reverse());for(let fe=0,we=H.length;fe<we;fe++){let Me=H[fe];_n.isClockWise(Me)&&(H[fe]=Me.reverse())}function D(fe){let Me=10000000000000001e-36,Be=fe[0];for(let Ee=1;Ee<=fe.length;Ee++){let lt=Ee%fe.length,Re=fe[lt],je=Re.x-Be.x,_t=Re.y-Be.y,wt=je*je+_t*_t,N=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(Be.x),Math.abs(Be.y)),Dt=Me*N*N;if(wt<=Dt){fe.splice(lt,1),Ee--;continue}Be=Re}}D(I),H.forEach(D);let X=H.length,J=I;for(let fe=0;fe<X;fe++){let we=H[fe];I=I.concat(we)}function re(fe,we,Me){return we||ot("ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(we,Me)}let $=I.length;function ue(fe,we,Me){let Be,Ee,lt,Re=fe.x-we.x,je=fe.y-we.y,_t=Me.x-fe.x,wt=Me.y-fe.y,N=Re*Re+je*je,Dt=Re*wt-je*_t;if(Math.abs(Dt)>Number.EPSILON){let dt=Math.sqrt(N),Ct=Math.sqrt(_t*_t+wt*wt),be=we.x-je/dt,Pt=we.y+Re/dt,st=Me.x-wt/Ct,ke=Me.y+_t/Ct,R=((st-be)*wt-(ke-Pt)*_t)/(Re*wt-je*_t);Be=be+Re*R-fe.x,Ee=Pt+je*R-fe.y;let y=Be*Be+Ee*Ee;if(y<=2)return new _e(Be,Ee);lt=Math.sqrt(y/2)}else{let dt=!1;Re>Number.EPSILON?_t>Number.EPSILON&&(dt=!0):Re<-Number.EPSILON?_t<-Number.EPSILON&&(dt=!0):Math.sign(je)===Math.sign(wt)&&(dt=!0),dt?(Be=-je,Ee=Re,lt=Math.sqrt(N)):(Be=Re,Ee=je,lt=Math.sqrt(N/2))}return new _e(Be/lt,Ee/lt)}let te=[];for(let fe=0,we=J.length,Me=we-1,Be=fe+1;fe<we;fe++,Me++,Be++)Me===we&&(Me=0),Be===we&&(Be=0),te[fe]=ue(J[fe],J[Me],J[Be]);let oe=[],ve,Le=te.concat();for(let fe=0,we=X;fe<we;fe++){let Me=H[fe];ve=[];for(let Be=0,Ee=Me.length,lt=Ee-1,Re=Be+1;Be<Ee;Be++,lt++,Re++)lt===Ee&&(lt=0),Re===Ee&&(Re=0),ve[Be]=ue(Me[Be],Me[lt],Me[Re]);oe.push(ve),Le=Le.concat(ve)}let nt;if(p===0)nt=_n.triangulateShape(J,H);else{let fe=[],we=[];for(let Me=0;Me<p;Me++){let Be=Me/p,Ee=f*Math.cos(Be*Math.PI/2),lt=x*Math.sin(Be*Math.PI/2)+T;for(let Re=0,je=J.length;Re<je;Re++){let _t=re(J[Re],te[Re],lt);$e(_t.x,_t.y,-Ee),Be===0&&fe.push(_t)}for(let Re=0,je=X;Re<je;Re++){let _t=H[Re];ve=oe[Re];let wt=[];for(let N=0,Dt=_t.length;N<Dt;N++){let dt=re(_t[N],ve[N],lt);$e(dt.x,dt.y,-Ee),Be===0&&wt.push(dt)}Be===0&&we.push(wt)}}nt=_n.triangulateShape(fe,we)}let ae=nt.length,Pe=x+T;for(let fe=0;fe<$;fe++){let we=h?re(I[fe],Le[fe],Pe):I[fe];v?(g.copy(C.normals[0]).multiplyScalar(we.x),w.copy(C.binormals[0]).multiplyScalar(we.y),A.copy(E[0]).add(g).add(w),$e(A.x,A.y,A.z)):$e(we.x,we.y,0)}for(let fe=1;fe<=u;fe++)for(let we=0;we<$;we++){let Me=h?re(I[we],Le[we],Pe):I[we];v?(g.copy(C.normals[fe]).multiplyScalar(Me.x),w.copy(C.binormals[fe]).multiplyScalar(Me.y),A.copy(E[fe]).add(g).add(w),$e(A.x,A.y,A.z)):$e(Me.x,Me.y,d/u*fe)}for(let fe=p-1;fe>=0;fe--){let we=fe/p,Me=f*Math.cos(we*Math.PI/2),Be=x*Math.sin(we*Math.PI/2)+T;for(let Ee=0,lt=J.length;Ee<lt;Ee++){let Re=re(J[Ee],te[Ee],Be);$e(Re.x,Re.y,d+Me)}for(let Ee=0,lt=H.length;Ee<lt;Ee++){let Re=H[Ee];ve=oe[Ee];for(let je=0,_t=Re.length;je<_t;je++){let wt=re(Re[je],ve[je],Be);v?$e(wt.x,wt.y+E[u-1].y,E[u-1].x+Me):$e(wt.x,wt.y,d+Me)}}}Oe(),Je();function Oe(){let fe=s.length/3;if(h){let we=0,Me=$*we;for(let Be=0;Be<ae;Be++){let Ee=nt[Be];Ft(Ee[2]+Me,Ee[1]+Me,Ee[0]+Me)}we=u+p*2,Me=$*we;for(let Be=0;Be<ae;Be++){let Ee=nt[Be];Ft(Ee[0]+Me,Ee[1]+Me,Ee[2]+Me)}}else{for(let we=0;we<ae;we++){let Me=nt[we];Ft(Me[2],Me[1],Me[0])}for(let we=0;we<ae;we++){let Me=nt[we];Ft(Me[0]+$*u,Me[1]+$*u,Me[2]+$*u)}}n.addGroup(fe,s.length/3-fe,0)}function Je(){let fe=s.length/3,we=0;De(J,we),we+=J.length;for(let Me=0,Be=H.length;Me<Be;Me++){let Ee=H[Me];De(Ee,we),we+=Ee.length}n.addGroup(fe,s.length/3-fe,1)}function De(fe,we){let Me=fe.length;for(;--Me>=0;){let Be=Me,Ee=Me-1;Ee<0&&(Ee=fe.length-1);for(let lt=0,Re=u+p*2;lt<Re;lt++){let je=$*lt,_t=$*(lt+1),wt=we+Be+je,N=we+Ee+je,Dt=we+Ee+_t,dt=we+Be+_t;it(wt,N,Dt,dt)}}}function $e(fe,we,Me){l.push(fe),l.push(we),l.push(Me)}function Ft(fe,we,Me){rt(fe),rt(we),rt(Me);let Be=s.length/3,Ee=S.generateTopUV(n,s,Be-3,Be-2,Be-1);Mt(Ee[0]),Mt(Ee[1]),Mt(Ee[2])}function it(fe,we,Me,Be){rt(fe),rt(we),rt(Be),rt(we),rt(Me),rt(Be);let Ee=s.length/3,lt=S.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);Mt(lt[0]),Mt(lt[1]),Mt(lt[3]),Mt(lt[1]),Mt(lt[2]),Mt(lt[3])}function rt(fe){s.push(l[fe*3+0]),s.push(l[fe*3+1]),s.push(l[fe*3+2])}function Mt(fe){r.push(fe.x),r.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new tc[s.type]().fromJSON(s)),new i(n,e.options)}},i1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],x=e[s*3+2],T=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-d),new _e(h,1-x),new _e(T,1-m)]:[new _e(o,1-l),new _e(u,1-d),new _e(f,1-x),new _e(p,1-m)]}};function s1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ma=class i extends Qt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=bt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new V,h=new _e,f=new V,x=new V,T=new V,p=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-p,f.z=m*0,T.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=T.x,f.y+=T.y,f.z+=T.z,f.normalize(),l.push(f.x,f.y,f.z),T.copy(x)}for(let S=0;S<=t;S++){let E=n+S*u*s,v=Math.sin(E),C=Math.cos(E);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*v,d.y=e[w].y,d.z=e[w].x*C,a.push(d.x,d.y,d.z),h.x=S/t,h.y=w/(e.length-1),o.push(h.x,h.y);let g=l[3*w+0]*v,A=l[3*w+1],F=l[3*w+0]*C;c.push(g,A,F)}}for(let S=0;S<t;S++)for(let E=0;E<e.length-1;E++){let v=E+S*e.length,C=v,w=v+e.length,g=v+e.length+1,A=v+1;r.push(C,w,A),r.push(g,A,w)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var On=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],x=[],T=[],p=[];for(let m=0;m<u;m++){let S=m*h-a;for(let E=0;E<c;E++){let v=E*d-r;x.push(v,-S,0),T.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let E=S+c*m,v=S+c*(m+1),C=S+1+c*(m+1),w=S+1+c*m;f.push(E,v,w),f.push(v,C,w)}this.setIndex(f),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(T,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sa=class i extends Qt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new V,x=new _e;for(let T=0;T<=s;T++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}d+=h}for(let T=0;T<s;T++){let p=T*(n+1);for(let m=0;m<n;m++){let S=m+p,E=S,v=S+n+1,C=S+n+2,w=S+1;o.push(E,v,w),o.push(v,C,w)}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xr=class i extends Qt{constructor(e=new oi([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,x=h.holes;_n.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=x.length;p<m;p++){let S=x[p];_n.isClockWise(S)===!0&&(x[p]=S.reverse())}let T=_n.triangulateShape(f,x);for(let p=0,m=x.length;p<m;p++){let S=x[p];f=f.concat(S)}for(let p=0,m=f.length;p<m;p++){let S=f[p];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let p=0,m=T.length;p<m;p++){let S=T[p],E=S[0]+d,v=S[1]+d,C=S[2]+d;n.push(E,v,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function r1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ts=class i extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new V,h=new V,f=[],x=[],T=[],p=[];for(let m=0;m<=n;m++){let S=[],E=m/n,v=a+E*o,C=e*Math.cos(v),w=Math.sqrt(e*e-C*C),g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let A=0;A<=t;A++){let F=A/t,I=s+F*r;d.x=-w*Math.cos(I),d.y=C,d.z=w*Math.sin(I),x.push(d.x,d.y,d.z),h.copy(d).normalize(),T.push(h.x,h.y,h.z),p.push(F+g,1-E),S.push(c++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let E=u[m][S+1],v=u[m][S],C=u[m+1][S],w=u[m+1][S+1];(m!==0||a>0)&&f.push(E,v,w),(m!==n-1||l<Math.PI)&&f.push(v,C,w)}this.setIndex(f),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(T,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ba=class i extends Z0{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ta=class i extends Qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new V,f=new V,x=new V;for(let T=0;T<=n;T++){let p=a+T/n*o;for(let m=0;m<=s;m++){let S=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(S),f.y=(e+t*Math.cos(p))*Math.sin(S),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),x.subVectors(f,h).normalize(),u.push(x.x,x.y,x.z),d.push(m/s),d.push(T/n)}}for(let T=1;T<=n;T++)for(let p=1;p<=s;p++){let m=(s+1)*T+p-1,S=(s+1)*(T-1)+p-1,E=(s+1)*(T-1)+p,v=(s+1)*T+p;l.push(m,S,v),l.push(S,E,v)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ku(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ku(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var qh={clone:Ps,merge:yn},o1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o1,this.fragmentShader=l1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=a1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},no=class extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var io=class extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},so=class extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function E0(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,o=2*t-n;break;case ec:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:a=e,l=2*n-t;break;case ec:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),T=x*x,p=T*x,m=-h*p+2*h*T-h*x,S=(1+h)*p+(-1.5-2*h)*T+(-.5+h)*x+1,E=(-1-f)*p+(1.5+f)*T+.5*x,v=f*p-f*T;for(let C=0;C!==o;++C)r[C]=m*a[u+C]+S*a[c+C]+E*a[l+C]+v*a[d+C];return r}},ao=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},oo=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lo=class extends is{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-t)/(s-t),T=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*T+a[l+p]*x;return r}let h=o*2,f=e-1;for(let x=0;x!==o;++x){let T=a[c+x],p=a[l+x],m=f*h+x*2,S=d[m],E=d[m+1],v=e*h+x*2,C=u[v],w=u[v+1],g=u1(n,t,S,C,s);r[x]=Yh(g,T,E,w,p)}return r}};function Yh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function c1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function u1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Yh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=c1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),E0(e.settings)&&(n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case H0:t=this.InterpolantFactoryMethodLinear;break;case P0:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return H0;case this.InterpolantFactoryMethodSmooth:return P0;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;E0(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;E0(this.settings)&&($u(this.settings.inTangents,e),$u(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ot("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===P0,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let x=0;x!==n;++x){let T=t[d+x];if(T!==t[h+x]||T!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,E0(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $u(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=H0;var ss=class extends zn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=jr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};co.prototype.ValueTypeName="color";var uo=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="number";var ho=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Aa=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends zn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=jr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};fo.prototype.ValueTypeName="vector";var D0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ju(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ju(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ju(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var po=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kh=new po,vr=class{constructor(e){this.manager=e!==void 0?e:Kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=new WeakMap,mo=class extends vr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=D0.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=sr.get(a);d===void 0&&(d=[],sr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=ur("img");function l(){u(),t&&t(this);let d=sr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),D0.remove(`image:${e}`);let h=sr.get(this)||[];for(let f=0;f<h.length;f++){let x=h[f];x.onError&&x.onError(d)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),D0.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var wa=class extends vr{constructor(e){super(e)}load(e,t,n,s){let r=new xn,a=new mo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yr=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ea=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$l=new Ot,ju=new V,Qu=new V,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){$l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($l,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},R0=new V,C0=new Pn,_i=new V,Ca=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(R0,C0,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(R0,C0,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(R0,C0,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(R0,C0,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new V,eh=new _e,th=new _e,gn=class extends Ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=W0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return W0*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rc=class extends Ra{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},Ia=class extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pa=class extends Ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ac=class extends Ra{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rr=-90,ar=1,Mr=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(rr,ar,e,t);s.layers=this.layers,this.add(s);let r=new gn(rr,ar,e,t);r.layers=this.layers,this.add(r);let a=new gn(rr,ar,e,t);a.layers=this.layers,this.add(a);let o=new gn(rr,ar,e,t);o.layers=this.layers,this.add(o);let l=new gn(rr,ar,e,t);l.layers=this.layers,this.add(l);let c=new gn(rr,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},go=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zc="\\[\\]\\.:\\/",h1=new RegExp("["+zc+"]","g"),Bc="[^"+zc+"]",d1="[^"+zc.replace("\\.","")+"]",f1=/((?:WC+[\/:])*)/.source.replace("WC",Bc),p1=/(WCOD+)?/.source.replace("WCOD",d1),m1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),g1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),_1=new RegExp("^"+f1+p1+m1+g1+"$"),x1=["material","materials","bones","map"],I0=["__proto__","constructor","prototype"],oc=class{constructor(e,t,n){let s=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(e){let t=_1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(I0.includes(n)||I0.includes(t.objectIndex)||I0.includes(s)||I0.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=oc;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zg=new Float32Array(1);var nh=new Ot,La=class{constructor(e,t,n=0,s=1/0){this.ray=new ra(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,n=[]){return lc(e,this,n,t),n.sort(ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lc(e[s],this,n,t);return n.sort(ih),n}};function ih(i,e){return i.distance-e.distance}function lc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)lc(r[a],e,t,!0)}}var qc=class qc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};qc.prototype.isMatrix2=!0;var cc=qc;function Gc(i,e,t,n){let s=v1(n);switch(t){case Cc:return i*e;case So:return i*e/s.components*s.byteLength;case bo:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case To:return i*e*2/s.components*s.byteLength;case Ic:return i*e*3/s.components*s.byteLength;case ui:return i*e*4/s.components*s.byteLength;case Ao:return i*e*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Co:return Math.max(i,16)*Math.max(e,8)/4;case wo:case Ro:return Math.max(i,8)*Math.max(e,8)/2;case Io:case Po:case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Ba:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $o:case Jo:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v1(i){switch(i){case Ln:case Ac:return{byteLength:1,components:1};case Tr:case wc:case ci:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case li:case vo:case Bn:return{byteLength:4,components:1};case Ec:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function M1(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let x=1;x<h.length;x++){let T=h[f],p=h[x];p.start<=T.start+T.count+1?T.count=Math.max(T.count,p.start+p.count-T.start):(++f,h[f]=p)}h.length=f+1;for(let x=0,T=h.length;x<T;x++){let p=h[x];i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b1=`#ifdef USE_ALPHAHASH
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
#endif`,T1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R1=`#ifdef USE_AOMAP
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
#endif`,C1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I1=`#ifdef USE_BATCHING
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
#endif`,P1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k1=`#ifdef USE_IRIDESCENCE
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
#endif`,U1=`#ifdef USE_BUMPMAP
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X1=`#define PI 3.141592653589793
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
} // validated`,q1=`vec3 transformedNormal = objectNormal;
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
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J1="gl_FragColor = linearToOutputTexel( gl_FragColor );",j1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q1=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fp=`#ifdef USE_ANISOTROPY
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,vp=`uniform sampler2D dfgLUT;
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
}`,yp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Cm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define TOON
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
}`,Km=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,e3=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:S1,alphahash_pars_fragment:b1,alphamap_fragment:T1,alphamap_pars_fragment:A1,alphatest_fragment:w1,alphatest_pars_fragment:E1,aomap_fragment:R1,aomap_pars_fragment:C1,batching_pars_vertex:I1,batching_vertex:P1,begin_vertex:L1,beginnormal_vertex:D1,bsdfs:N1,iridescence_fragment:k1,bumpmap_pars_fragment:U1,clipping_planes_fragment:F1,clipping_planes_pars_fragment:O1,clipping_planes_pars_vertex:z1,clipping_planes_vertex:B1,color_fragment:G1,color_pars_fragment:V1,color_pars_vertex:H1,color_vertex:W1,common:X1,defaultnormal_vertex:q1,displacementmap_pars_vertex:Y1,displacementmap_vertex:K1,emissivemap_fragment:Z1,emissivemap_pars_fragment:$1,colorspace_fragment:J1,colorspace_pars_fragment:j1,envmap_fragment:Q1,envmap_common_pars_fragment:ep,envmap_pars_fragment:tp,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:ap,fog_pars_fragment:op,gradientmap_pars_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:up,lights_lambert_pars_fragment:hp,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:_p,lights_physical_fragment:xp,lights_physical_pars_fragment:vp,lights_fragment_begin:yp,lights_fragment_maps:Mp,lights_fragment_end:Sp,lightprobes_pars_fragment:bp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Ep,map_fragment:Rp,map_pars_fragment:Cp,map_particle_fragment:Ip,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Np,morphcolor_vertex:kp,morphnormal_vertex:Up,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:zp,normal_fragment_maps:Bp,normal_pars_fragment:Gp,normal_pars_vertex:Vp,normal_vertex:Hp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Kp,opaque_fragment:Zp,packing:$p,premultiplied_alpha_fragment:Jp,project_vertex:jp,dithering_fragment:Qp,dithering_pars_fragment:em,roughnessmap_fragment:tm,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:om,skinning_pars_vertex:lm,skinning_vertex:cm,skinnormal_vertex:um,specularmap_fragment:hm,specularmap_pars_fragment:dm,tonemapping_fragment:fm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:_m,uv_pars_vertex:xm,uv_vertex:vm,worldpos_vertex:ym,background_vert:Mm,background_frag:Sm,backgroundCube_vert:bm,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:wm,depth_vert:Em,depth_frag:Rm,distance_vert:Cm,distance_frag:Im,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Nm,meshbasic_vert:km,meshbasic_frag:Um,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:zm,meshmatcap_frag:Bm,meshnormal_vert:Gm,meshnormal_frag:Vm,meshphong_vert:Hm,meshphong_frag:Wm,meshphysical_vert:Xm,meshphysical_frag:qm,meshtoon_vert:Ym,meshtoon_frag:Km,points_vert:Zm,points_frag:$m,shadow_vert:Jm,shadow_frag:jm,sprite_vert:Qm,sprite_frag:e3},Wa=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Es});r.uniforms.tEquirect.value=t;let a=new Ze(s,r),o=t.minFilter;return t.minFilter===Cs&&(t.minFilter=bn),new Mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},al=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Ze(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===zi||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ol(i,e,t){return new Wa(i,{minFilter:Cs,generateMipmaps:e,type:ci,colorSpace:Qr,depthBuffer:t})}function Rr(i,e,t){return new Tn({name:i,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:rn,blending:Es,depthTest:!1,depthWrite:!1})}function Zh(i){return Rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $h(i){return Rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t3=256,Jh=256,n3=512,Zc=class{constructor(e){this._cubeMapGenerator=new al(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(il(6/r),16),t3),o=Math.min(2*a,Jh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ol(a,!1,!1),n.texture.minFilter=bn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i3());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===zi||e.mapping===os?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(il(s),Jh),n3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function i3(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},wi={basic:{uniforms:yn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:yn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:yn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:yn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:yn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new et(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:yn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:yn([Ue.points,Ue.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:yn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:yn([Ue.common,Ue.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:yn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:yn([Ue.sprite,Ue.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:yn([Ue.common,Ue.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:yn([Ue.lights,Ue.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};wi.physical={uniforms:yn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var sl={r:0,b:0,g:0},s3=new Ot,_d=new mt;_d.set(-1,0,0,0,1,0,0,0,1);function r3(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,x=null;function T(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let g=w.mapping;(g===zi||g===os||g===Na||g===ka)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(C):w=e.get(w)}return w}function p(C){let w=C.background,g=f.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(C,g));let A=C.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==A){let F=w.image;if(!(F&&(w.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;x===null&&(x=new Zc(i)),g.renderTarget=x.fromTexture(w,A,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=A}return g.renderTarget.texture}function m(C){let w=!1,g=T(C);g===null?E(a,o):g&&g.isColor&&(E(g,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(C,w){let g=T(w);g&&g.isCubeTexture?(c===void 0&&(c=new Ze(new ai(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Ps(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s3.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=Rt.getTransfer(g.colorSpace)!==Ut,(u!==g||d!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ze(new On(2,2),new Tn({name:"BackgroundMaterial",uniforms:Ps(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(g.colorSpace)!==Ut,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,w){C.getRGB(sl,Oc(i)),t.buffers.color.setClear(sl.r,sl.g,sl.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,w=1){a.set(C),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:m,addToRenderList:S,dispose:v}}function a3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(H,q,D,X,J){let re=!1,$=d(H,X,D,q);r!==$&&(r=$,c(r.object)),re=f(H,X,D,J),re&&x(H,X,D,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,v(H,q,D,X),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function u(H){return i.deleteVertexArray(H)}function d(H,q,D,X){let J=X.wireframe===!0,re=n[q.id];re===void 0&&(re={},n[q.id]=re);let $=H.isInstancedMesh===!0?H.id:0,ue=re[$];ue===void 0&&(ue={},re[$]=ue);let te=ue[D.id];te===void 0&&(te={},ue[D.id]=te);let oe=te[J];return oe===void 0&&(oe=h(l()),te[J]=oe),oe}function h(H){let q=[],D=[],X=[];for(let J=0;J<t;J++)q[J]=0,D[J]=0,X[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:D,attributeDivisors:X,object:H,attributes:{},index:null}}function f(H,q,D,X){let J=r.attributes,re=q.attributes,$=0,ue=D.getAttributes();for(let te in ue)if(ue[te].location>=0){let ve=J[te],Le=re[te];if(Le===void 0&&(te==="instanceMatrix"&&H.instanceMatrix&&(Le=H.instanceMatrix),te==="instanceColor"&&H.instanceColor&&(Le=H.instanceColor)),ve===void 0||ve.attribute!==Le||Le&&ve.data!==Le.data)return!0;$++}return r.attributesNum!==$||r.index!==X}function x(H,q,D,X){let J={},re=q.attributes,$=0,ue=D.getAttributes();for(let te in ue)if(ue[te].location>=0){let ve=re[te];ve===void 0&&(te==="instanceMatrix"&&H.instanceMatrix&&(ve=H.instanceMatrix),te==="instanceColor"&&H.instanceColor&&(ve=H.instanceColor));let Le={};Le.attribute=ve,ve&&ve.data&&(Le.data=ve.data),J[te]=Le,$++}r.attributes=J,r.attributesNum=$,r.index=X}function T(){let H=r.newAttributes;for(let q=0,D=H.length;q<D;q++)H[q]=0}function p(H){m(H,0)}function m(H,q){let D=r.newAttributes,X=r.enabledAttributes,J=r.attributeDivisors;D[H]=1,X[H]===0&&(i.enableVertexAttribArray(H),X[H]=1),J[H]!==q&&(i.vertexAttribDivisor(H,q),J[H]=q)}function S(){let H=r.newAttributes,q=r.enabledAttributes;for(let D=0,X=q.length;D<X;D++)q[D]!==H[D]&&(i.disableVertexAttribArray(D),q[D]=0)}function E(H,q,D,X,J,re,$){$===!0?i.vertexAttribIPointer(H,q,D,J,re):i.vertexAttribPointer(H,q,D,X,J,re)}function v(H,q,D,X){T();let J=X.attributes,re=D.getAttributes(),$=q.defaultAttributeValues;for(let ue in re){let te=re[ue];if(te.location>=0){let oe=J[ue];if(oe===void 0&&(ue==="instanceMatrix"&&H.instanceMatrix&&(oe=H.instanceMatrix),ue==="instanceColor"&&H.instanceColor&&(oe=H.instanceColor)),oe!==void 0){let ve=oe.normalized,Le=oe.itemSize,nt=e.get(oe);if(nt===void 0)continue;let ae=nt.buffer,Pe=nt.type,Oe=nt.bytesPerElement,Je=Pe===i.INT||Pe===i.UNSIGNED_INT||oe.gpuType===vo;if(oe.isInterleavedBufferAttribute){let De=oe.data,$e=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Ft=oe.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let it=0;it<te.locationSize;it++)m(te.location+it,De.meshPerAttribute);H.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let it=0;it<te.locationSize;it++)p(te.location+it);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let it=0;it<te.locationSize;it++)E(te.location+it,Le/te.locationSize,Pe,ve,$e*Oe,(Ft+Le/te.locationSize*it)*Oe,Je)}else{if(oe.isInstancedBufferAttribute){for(let De=0;De<te.locationSize;De++)m(te.location+De,oe.meshPerAttribute);H.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let De=0;De<te.locationSize;De++)p(te.location+De);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let De=0;De<te.locationSize;De++)E(te.location+De,Le/te.locationSize,Pe,ve,Le*Oe,Le/te.locationSize*De*Oe,Je)}}else if($!==void 0){let ve=$[ue];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(te.location,ve);break;case 3:i.vertexAttrib3fv(te.location,ve);break;case 4:i.vertexAttrib4fv(te.location,ve);break;default:i.vertexAttrib1fv(te.location,ve)}}}}S()}function C(){F();for(let H in n){let q=n[H];for(let D in q){let X=q[D];for(let J in X){let re=X[J];for(let $ in re)u(re[$].object),delete re[$];delete X[J]}}delete n[H]}}function w(H){if(n[H.id]===void 0)return;let q=n[H.id];for(let D in q){let X=q[D];for(let J in X){let re=X[J];for(let $ in re)u(re[$].object),delete re[$];delete X[J]}}delete n[H.id]}function g(H){for(let q in n){let D=n[q];for(let X in D){let J=D[X];if(J[H.id]===void 0)continue;let re=J[H.id];for(let $ in re)u(re[$].object),delete re[$];delete J[H.id]}}}function A(H){for(let q in n){let D=n[q],X=H.isInstancedMesh===!0?H.id:0,J=D[X];if(J!==void 0){for(let re in J){let $=J[re];for(let ue in $)u($[ue].object),delete $[ue];delete J[re]}delete D[X],Object.keys(D).length===0&&delete n[q]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:T,enableAttribute:p,disableUnusedAttributes:S}}function o3(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function l3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ui&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let A=g===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Ln&&g!==Bn&&!A&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ut("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:v,maxSamples:C,samples:w}}function c3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let x=d.clippingPlanes,T=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{let S=r?0:n,E=S*4,v=m.clippingState||null;l.value=v,v=u(x,h,E,f);for(let C=0;C!==E;++C)v[C]=t[C];m.clippingState=v,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,x){let T=d!==null?d.length:0,p=null;if(T!==0){if(p=l.value,x!==!0||p===null){let m=f+T*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,v=f;E!==T;++E,v+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,p}}var jh=256,u3=3,h3=20,xd=256,vd=16,d3=3,f3=new V,p3=new et,Er=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=f3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(p3));let p=new Mr(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=x,e.background=T,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jh,il(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===os?this._setSize(e.image.length===0?jh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ol(e,!1,!1),n=Math.log2(e)-u3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ol(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m3(),this._integrationMaterial=g3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-d3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function m3(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function g3(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function _3(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h3}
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
	`)}function x3(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Na||f===ka)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let T=new Wa(x.height);return T.fromEquirectangularTexture(i,h),e.set(h,T),h.addEventListener("dispose",c),o(T.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,x=f===Na||f===ka,T=f===zi||f===os;if(x||T){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Er(i)),p=x?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let S=h.image;return x&&S&&S.height>0||T&&S&&l(S)?(n===null&&(n=new Er(i)),p=x?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===Na?h.mapping=zi:f===ka&&(h.mapping=os),h}function l(h){let f=0,x=6;for(let T=0;T<x;T++)h[T]!==void 0&&f++;return f===x}function c(h){let f=h.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function v3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function y3(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let T=r.get(x);T&&(e.remove(T),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function u(x){let T=x.attributes;for(let p in T)e.update(T[p],i.ARRAY_BUFFER)}function d(x){let T=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let S=T!==null?T.count:p.count-1,E=p.count>=65535?sa:ia,v=new E(Math.ceil(S/3)*6,1),C=v.array;if(T!==null){let g=T.array;m=T.version;for(let A=0,F=0;A<S;A+=3){let I=g[A+0],H=g[A+1],q=g[A+2];C[F++]=I,C[F++]=H,C[F++]=H,C[F++]=q,C[F++]=q,C[F++]=I}}else{m=p.version;for(let g=0,A=0;g<S;g+=3){let F=g+0,I=g+1,H=g+2;C[A++]=F,C[A++]=I,C[A++]=I,C[A++]=H,C[A++]=H,C[A++]=F}}v.version=m;let w=r.get(x);w&&e.remove(w),r.set(x,v)}function h(x){let T=r.get(x);if(T){let p=x.index;p!==null&&T.version<p.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let T=s[x].deref();T!==void 0&&l(T)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function M3(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let T=0;for(let p=0;p<f;p++)T+=h[p];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function S3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function b3(i,e,t){let n=new WeakMap,s=new Wt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let F=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;f===!0&&(E=1),x===!0&&(E=2),T===!0&&(E=3);let v=o.attributes.position.count*E,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*C*4*d),g=new ta(w,v,C,d);g.type=Bn,g.needsUpdate=!0;let A=E*4;for(let I=0;I<d;I++){let H=p[I],q=m[I],D=S[I],X=v*C*4*I;for(let J=0;J<H.count;J++){let re=J*A;f===!0&&(s.fromBufferAttribute(H,J),w[X+re+0]=s.x,w[X+re+1]=s.y,w[X+re+2]=s.z,w[X+re+3]=0),x===!0&&(s.fromBufferAttribute(q,J),w[X+re+4]=s.x,w[X+re+5]=s.y,w[X+re+6]=s.z,w[X+re+7]=0),T===!0&&(s.fromBufferAttribute(D,J),w[X+re+8]=s.x,w[X+re+9]=s.y,w[X+re+10]=s.z,w[X+re+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new _e(v,C)},n.set(o,h),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let T=0;T<c.length;T++)f+=c[T];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function T3(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var A3={[_c]:"LINEAR_TONE_MAPPING",[xc]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[Da]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function w3(i,e,t,n,s,r){let a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Qt;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let d=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ze(u,d),f=new Pa(-1,1,1,-1,0,1),x=null,T=null,p=!1,m,S=null,E=[],v=!1,C=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let A=0;A<E.length;A++){let F=E[A];F.setSize&&F.setSize(w,g)}},this.setEffects=function(w){E=w,v=E.length>0&&E[0].isRenderPass===!0;let g=a.width,A=a.height;E.length>0&&o===null&&(o=new Un(g,A,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new Un(g,A,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&E.some(I=>I.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Fi(g,A),r===!0&&(c.format=Ti,c.type=Is)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let I=0;I<E.length;I++){let H=E[I];H.setSize&&H.setSize(g,A),F&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(w,g){if(p||w.toneMapping===bi&&E.length===0)return!1;if(S=g,g!==null){let A=g.width,F=g.height;(a.width!==A||a.height!==F)&&this.setSize(A,F)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=bi,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=m,p=!0;let g=performance.now(),A=(g-C)/1e3;C=g;let F=a,I=o;for(let H=0;H<E.length;H++){let q=E[H];q.enabled!==!1&&(q.render(w,I,F,A),q.needsSwap!==!1&&(F=I,I=I===o?l:o))}if(x!==w.outputColorSpace||T!==w.toneMapping){x=w.outputColorSpace,T=w.toneMapping,d.defines={},Rt.getTransfer(x)===Ut&&(d.defines.SRGB_TRANSFER="");let H=A3[T];H&&(d.defines[H]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,w.setRenderTarget(S),w.render(h,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var yd=new xn,Md=new Fi(1,1),Sd=new ua(1),bd=new ta,Td=new Y0,Ad=new la,Qh=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qh[s];if(r===void 0&&(r=new Float32Array(s),Qh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cl(i,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function E3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function C3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function I3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function P3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),on(t,n)}}function L3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),on(t,n)}}function D3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),on(t,n)}}function N3(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function U3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function F3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function O3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function B3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function G3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function ul(i){return i.version===0&&(i.compareFunction=Dc,i.needsUpdate=!0),i}function V3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(Md):r=yd,t.setTexture2D(e||r,s)}function H3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Td,s)}function W3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(Sd):r=Ad,t.setTextureCube(e||r,s)}function X3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bd,s)}function q3(i){switch(i){case 5126:return E3;case 35664:return R3;case 35665:return C3;case 35666:return I3;case 35674:return P3;case 35675:return L3;case 35676:return D3;case 5124:case 35670:return N3;case 35667:case 35671:return k3;case 35668:case 35672:return U3;case 35669:case 35673:return F3;case 5125:return O3;case 36294:return z3;case 36295:return B3;case 36296:return G3;case 35678:case 36198:case 36298:case 36306:case 35682:return V3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return W3;case 36289:case 36303:case 36311:case 36292:return X3}}function Y3(i,e){i.uniform1fv(this.addr,e)}function K3(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Z3(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function $3(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function J3(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function j3(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Q3(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e2(i,e){i.uniform1iv(this.addr,e)}function t2(i,e){i.uniform2iv(this.addr,e)}function n2(i,e){i.uniform3iv(this.addr,e)}function i2(i,e){i.uniform4iv(this.addr,e)}function s2(i,e){i.uniform1uiv(this.addr,e)}function r2(i,e){i.uniform2uiv(this.addr,e)}function a2(i,e){i.uniform3uiv(this.addr,e)}function o2(i,e){i.uniform4uiv(this.addr,e)}function l2(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul(Md):a=yd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function c2(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Td,r[a])}function u2(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ul(Sd):a=Ad;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function h2(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bd,r[a])}function d2(i){switch(i){case 5126:return Y3;case 35664:return K3;case 35665:return Z3;case 35666:return $3;case 35674:return J3;case 35675:return j3;case 35676:return Q3;case 5124:case 35670:return e2;case 35667:case 35671:return t2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return r2;case 36295:return a2;case 36296:return o2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return h2}}var $c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q3(t.type)}},Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d2(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function sd(i,e){i.seq.push(e),i.map[e.id]=e}function f2(i,e,t){let n=i.name,s=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),a=Yc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sd(t,c===void 0?new $c(o,i,e):new Jc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new jc(o),sd(t,d)),t=d}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);f2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function rd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var p2=37297,m2=0;function g2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ad=new mt;function _2(i){Rt._getMatrix(ad,Rt.workingColorSpace,i);let e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+g2(i.getShaderSource(e),o)}else return r}function x2(i,e){let t=_2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var v2={[_c]:"Linear",[xc]:"Reinhard",[vc]:"Cineon",[yc]:"ACESFilmic",[Sc]:"AgX",[Da]:"Neutral",[Mc]:"Custom"};function y2(i,e){let t=v2[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new V;function M2(){Rt.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function b2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ha(i){return i!==""}function ld(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(A2,w2)}function w2(i,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}var E2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(E2,R2)}function R2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var C2={[ws]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function I2(i){return C2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P2={[os]:"ENVMAP_MODE_REFRACTION"};function L2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D2={[gc]:"ENVMAP_BLENDING_MULTIPLY",[Ah]:"ENVMAP_BLENDING_MIX",[wh]:"ENVMAP_BLENDING_ADD"};function N2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D2[i.combine]||"ENVMAP_BLENDING_NONE"}function k2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=I2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=L2(t),d=N2(t),h=S2(t),f=b2(r),x=s.createProgram(),T,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ha).join(`
`),T.length>0&&(T+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ha).join(`
`),p.length>0&&(p+=`
`)):(T=[hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),p=[hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?St.tonemapping_pars_fragment:"",t.toneMapping!==bi?y2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,x2("linearToOutputTexel",t.outputColorSpace),M2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Qc(a),a=ld(a,t),a=cd(a,t),o=Qc(o),o=ld(o,t),o=cd(o,t),a=ud(a),o=ud(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,T=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,p=["#define varying in",t.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+T+a,E=m+p+o,v=rd(s,s.VERTEX_SHADER,S),C=rd(s,s.FRAGMENT_SHADER,E);s.attachShader(x,v),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(C)||"",X=H.trim(),J=q.trim(),re=D.trim(),$=!0,ue=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,C);else{let te=od(s,v,"vertex"),oe=od(s,C,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+te+`
`+oe)}else X!==""?ut("WebGLProgram: Program Info Log:",X):(J===""||re==="")&&(ue=!1);ue&&(I.diagnostics={runnable:$,programLog:X,vertexShader:{log:J,prefix:T},fragmentShader:{log:re,prefix:p}})}s.deleteShader(v),s.deleteShader(C),g=new wr(s,x),A=T2(s,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,p2)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=C,this}var U2=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=U2++,this.code=e,this.usedTimes=0}};function F2(i){return i===ls||i===Ba||i===Ga}function O2(i,e,t,n,s,r){let a=new fr,o=new eu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,A,F,I,H,q){let D=I.fog,X=H.geometry,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,re=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,$=e.get(g.envMap||J,re),ue=h[g.type],te=n.precision;g.precision!==null&&(te=n.getMaxPrecision(g.precision),te!==g.precision&&ut("WebGLProgram.getParameters:",g.precision,"not supported, using",te,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ve=oe!==void 0?oe.length:0,Le=0;X.morphAttributes.position!==void 0&&(Le=1),X.morphAttributes.normal!==void 0&&(Le=2),X.morphAttributes.color!==void 0&&(Le=3);let nt,ae,Pe,Oe;if(ue){let ge=wi[ue];nt=ge.vertexShader,ae=ge.fragmentShader}else{nt=g.vertexShader,ae=g.fragmentShader;let ge=o.getVertexShaderStage(g),at=o.getFragmentShaderStage(g);o.update(g,ge,at),Pe=ge.id,Oe=at.id}let Je=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),$e=H.isInstancedMesh===!0,Ft=H.isBatchedMesh===!0,it=!!g.map,rt=!!g.matcap,Mt=!!$,fe=Mt&&$.isPMREMTexture===!0,we=!!g.aoMap,Me=!!g.lightMap,Be=!!g.bumpMap&&g.wireframe===!1,Ee=!!g.normalMap,lt=!!g.displacementMap,Re=!!g.emissiveMap,je=!!g.metalnessMap,_t=!!g.roughnessMap,wt=g.anisotropy>0,N=g.clearcoat>0,Dt=g.diffuseRoughness>0,dt=g.dispersion>0,Ct=g.retroreflectivity>0,be=g.iridescence>0,Pt=g.sheen>0,st=g.transmission>0,ke=wt&&!!g.anisotropyMap,R=N&&!!g.clearcoatMap,y=N&&!!g.clearcoatNormalMap,K=N&&!!g.clearcoatRoughnessMap,me=Dt&&!!g.diffuseRoughnessMap,he=be&&!!g.iridescenceMap,ye=be&&!!g.iridescenceThicknessMap,Ae=Pt&&!!g.sheenColorMap,se=Pt&&!!g.sheenRoughnessMap,ie=!!g.specularMap,Se=!!g.specularColorMap,Fe=!!g.specularIntensityMap,_=st&&!!g.transmissionMap,k=st&&!!g.thicknessMap,W=!!g.gradientMap,U=!!g.alphaMap,P=g.alphaTest>0,le=!!g.alphaHash,ce=!!g.extensions,Q=bi;g.toneMapped&&(Je===null||Je.isXRRenderTarget===!0)&&(Q=i.toneMapping);let ze=fe?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,xe={shaderID:ue,shaderType:g.type,shaderName:g.name,vertexShader:nt,fragmentShader:ae,defines:g.defines,customVertexShaderID:Pe,customFragmentShaderID:Oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:te,batching:Ft,batchingColor:Ft&&H._colorsTexture!==null,instancing:$e,instancingColor:$e&&H.instanceColor!==null,instancingMorph:$e&&H.morphTexture!==null,outputColorSpace:Je===null?i.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:it,matcap:rt,envMap:Mt,envMapMode:Mt&&$.mapping,envMapPMREM:fe,envMapMaxLod:fe?ze.length-1:null,envMapSize:fe?ze[0].width:null,aoMap:we,lightMap:Me,bumpMap:Be,normalMap:Ee,displacementMap:lt,emissiveMap:Re,normalMapObjectSpace:Ee&&g.normalMapType===Ch,normalMapTangentSpace:Ee&&g.normalMapType===nl,packedNormalMap:Ee&&g.normalMapType===nl&&F2(g.normalMap.format),metalnessMap:je,roughnessMap:_t,anisotropy:wt,anisotropyMap:ke,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:K,diffuseRoughness:Dt,diffuseRoughnessMap:me,dispersion:dt,retroreflection:Ct,iridescence:be,iridescenceMap:he,iridescenceThicknessMap:ye,sheen:Pt,sheenColorMap:Ae,sheenRoughnessMap:se,specularMap:ie,specularColorMap:Se,specularIntensityMap:Fe,transmission:st,transmissionMap:_,thicknessMap:k,gradientMap:W,opaque:g.transparent===!1&&g.blending===br&&g.alphaToCoverage===!1,alphaMap:U,alphaTest:P,alphaHash:le,combine:g.combine,mapUv:it&&f(g.map.channel),aoMapUv:we&&f(g.aoMap.channel),lightMapUv:Me&&f(g.lightMap.channel),bumpMapUv:Be&&f(g.bumpMap.channel),normalMapUv:Ee&&f(g.normalMap.channel),displacementMapUv:lt&&f(g.displacementMap.channel),emissiveMapUv:Re&&f(g.emissiveMap.channel),metalnessMapUv:je&&f(g.metalnessMap.channel),roughnessMapUv:_t&&f(g.roughnessMap.channel),anisotropyMapUv:ke&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(g.sheenRoughnessMap.channel),specularMapUv:ie&&f(g.specularMap.channel),specularColorMapUv:Se&&f(g.specularColorMap.channel),specularIntensityMapUv:Fe&&f(g.specularIntensityMap.channel),transmissionMapUv:_&&f(g.transmissionMap.channel),thicknessMapUv:k&&f(g.thicknessMap.channel),alphaMapUv:U&&f(g.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ee||wt),vertexNormals:!!X.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!X.attributes.uv&&(it||U),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||X.attributes.normal===void 0&&Ee===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:De,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Le,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Q,decodeVideoTexture:it&&g.map.isVideoTexture===!0&&Rt.getTransfer(g.map.colorSpace)===Ut,decodeVideoTextureEmissive:Re&&g.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(g.emissiveMap.colorSpace)===Ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===An,flipSided:g.side===rn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ce&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&g.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function T(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)A.push(F),A.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(p(A,g),m(A,g)),A.push(g.customProgramCacheKey),A.join()}function p(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function m(g,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let A=h[g.type],F;if(A){let I=wi[A];F=qh.clone(I.uniforms)}else F=g.uniforms;return F}function E(g,A){let F=u.get(A);return F!==void 0?++F.usedTimes:(F=new k2(i,A,g,s),c.push(F),u.set(A,F)),F}function v(g){if(--g.usedTimes===0){let A=c.indexOf(g);c[A]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:S,acquireProgram:E,releaseProgram:v,releaseShaderCache:C,programs:c,dispose:w}}function z2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function B2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,x,T,p,m){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:f,material:x,materialVariant:a(h),groupOrder:T,renderOrder:h.renderOrder,z:p,group:m},i[e]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=x,S.materialVariant=a(h),S.groupOrder=T,S.renderOrder=h.renderOrder,S.z=p,S.group=m),e++,S}function l(h,f,x,T,p,m,S){S.reversedDepth===!0&&(p=-p);let E=o(h,f,x,T,p,m);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function c(h,f,x,T,p,m){let S=o(h,f,x,T,p,m);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function u(h,f){t.length>1&&t.sort(h||B2),n.length>1&&n.sort(f||dd),s.length>1&&s.sort(f||dd)}function d(){for(let h=e,f=i.length;h<f;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function G2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new fd,i.set(n,[a])):s>=r.length?(a=new fd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function V2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new et};break;case"SpotLight":t={position:new V,direction:new V,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function H2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W2=0;function X2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q2(i){let e=new V2,t=H2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ot,a=new Ot;function o(c){let u=0,d=0,h=0,f=0,x=0,T=0,p=0,m=0,S=0,E=0,v=0,C=0,w=0,g=0,A=0,F=0;c.sort(X2);for(let H=0,q=c.length;H<q;H++){let D=c[H],X=D.color,J=D.intensity,re=D.distance,$=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ls?$=D.shadow.map.texture:$=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=X.r*J,d+=X.g*J,h+=X.b*J;else if(D.isSunLight){let ue=e.get(D);if(ue.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,oe=t.get(D);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[x]=oe,n.sunShadowMap[x]=$;let ve=te.getViewportCount();for(let Le=0;Le<ve;Le++)n.sunShadowMatrix[T+Le]=te.getMatrix(Le),n.sunShadowCascade[T+Le]=te._cascadeData[Le];T+=ve,x++}n.sun[f]=ue,f++}else if(D.isDirectionalLight){let ue=e.get(D);if(ue.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,oe=t.get(D);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,n.directionalShadow[p]=oe,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=D.shadow.matrix,C++}n.directional[p]=ue,p++}else if(D.isSpotLight){let ue=e.get(D);ue.position.setFromMatrixPosition(D.matrixWorld),ue.color.copy(X).multiplyScalar(J),ue.distance=re,ue.coneCos=Math.cos(D.angle),ue.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ue.decay=D.decay,n.spot[S]=ue;let te=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,te.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[S]=te.matrix,D.castShadow){let oe=t.get(D);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,n.spotShadow[S]=oe,n.spotShadowMap[S]=$,g++}S++}else if(D.isRectAreaLight){let ue=e.get(D);ue.color.copy(X).multiplyScalar(J),ue.halfWidth.set(D.width*.5,0,0),ue.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=ue,E++}else if(D.isPointLight){let ue=e.get(D);if(ue.color.copy(D.color).multiplyScalar(D.intensity),ue.distance=D.distance,ue.decay=D.decay,D.castShadow){let te=D.shadow,oe=t.get(D);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,oe.shadowCameraNear=te.camera.near,oe.shadowCameraFar=te.camera.far,n.pointShadow[m]=oe,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=ue,m++}else if(D.isHemisphereLight){let ue=e.get(D);ue.skyColor.copy(D.color).multiplyScalar(J),ue.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[v]=ue,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==S||I.rectAreaLength!==E||I.hemiLength!==v||I.numSunShadows!==x||I.numDirectionalShadows!==C||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+A-F,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=F,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=S,I.rectAreaLength=E,I.hemiLength=v,I.numSunShadows=x,I.numDirectionalShadows=C,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=A,n.version=W2++)}function l(c,u){let d=0,h=0,f=0,x=0,T=0,p=0,m=u.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let v=c[S];if(v.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),h++}else if(v.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(v.isRectAreaLight){let C=n.rectArea[T];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),T++}else if(v.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function pd(i){let e=new q2(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Y2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pd(i),e.set(s,[o])):r>=a.length?(o=new pd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var K2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z2=`uniform sampler2D shadow_pass;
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
}`,$2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],J2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],md=new Ot,Va=new V,Kc=new V;function j2(i,e,t){let n=new ts,s=new _e,r=new _e,a=new Wt,o=new io,l=new so,c={},u=t.maxTextureSize,d={[as]:rn,[rn]:as,[An]:An},h=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:K2,fragmentShader:Z2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let x=new Qt;x.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Ze(x,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let m=this.type;this.render=function(w,g,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===ah&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Es),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let D=m!==this.type;D&&g.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(J=>J.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,J=w.length;X<J;X++){let re=w[X],$=re.shadow;if($===void 0){ut("WebGLShadowMap:",re,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ue=$.getFrameExtents();s.multiply(ue),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,$.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=te,$.map===null||D===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Sr){if(re.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Un(s.x,s.y,{format:ls,type:ci,minFilter:bn,magFilter:bn,generateMipmaps:!1}),$.map.texture.name=re.name+".shadowMap",$.map.depthTexture=new Fi(s.x,s.y,Bn),$.map.depthTexture.name=re.name+".shadowMapDepth",$.map.depthTexture.format=yi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=$t,$.map.depthTexture.magFilter=$t}else re.isPointLight?($.map=new Wa(s.x),$.map.depthTexture=new ua(s.x,li)):($.map=new Un(s.x,s.y),$.map.depthTexture=new Fi(s.x,s.y,li)),$.map.depthTexture.name=re.name+".shadowMap",$.map.depthTexture.format=yi,this.type===ws?($.map.depthTexture.compareFunction=te?Lc:Pc,$.map.depthTexture.minFilter=bn,$.map.depthTexture.magFilter=bn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=$t,$.map.depthTexture.magFilter=$t);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let oe=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();re.isPointLight!==!0&&$.updateMatrices(re,A);let ve=($.camera.layers.mask&4294967294)!==0?$.camera.layers:A.layers;for(let Le=0;Le<oe;Le++){let nt=$.getCamera(Le);if(re.isPointLight){let ae=$.camera,Pe=$.matrix,Oe=re.distance||ae.far;Oe!==ae.far&&(ae.far=Oe,ae.updateProjectionMatrix()),Va.setFromMatrixPosition(re.matrixWorld),ae.position.copy(Va),Kc.copy(ae.position),Kc.add($2[Le]),ae.up.copy(J2[Le]),ae.lookAt(Kc),ae.updateMatrixWorld(),Pe.makeTranslation(-Va.x,-Va.y,-Va.z),md.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),$._frustum.setFromProjectionMatrix(md,ae.coordinateSystem,ae.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Le),i.clear();else{Le===0&&(i.setRenderTarget($.map),i.clear());let ae=$.getViewport(Le);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),q.viewport(a)}n=$.getFrustum(Le),v(g,A,nt,re,ve,this.type)}$.isPointLightShadow!==!0&&this.type===Sr&&S($,A),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(F,I,H)};function S(w,g){let A=e.update(T);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Un(s.x,s.y,{format:ls,type:ci}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,A,h,T,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,A,f,T,null)}function E(w,g,A,F){let I=null,H=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(H!==void 0)I=H;else if(I=A.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let q=I.uuid,D=g.uuid,X=c[q];X===void 0&&(X={},c[q]=X);let J=X[D];J===void 0&&(J=I.clone(),X[D]=J,g.addEventListener("dispose",C)),I=J}if(I.visible=g.visible,I.wireframe=g.wireframe,F===Sr?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:d[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=i.properties.get(I);q.light=A}return I}function v(w,g,A,F,I,H){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&H===Sr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let X=e.update(w),J=w.material;if(Array.isArray(J)){let re=X.groups;for(let $=0,ue=re.length;$<ue;$++){let te=re[$],oe=J[te.materialIndex];if(oe&&oe.visible){let ve=E(w,oe,F,H);w.onBeforeShadow(i,w,g,A,X,ve,te),i.renderBufferDirect(A,null,X,ve,w,te),w.onAfterShadow(i,w,g,A,X,ve,te)}}}else if(J.visible){let re=E(w,J,F,H);w.onBeforeShadow(i,w,g,A,X,re,null),i.renderBufferDirect(A,null,X,re,w,null),w.onAfterShadow(i,w,g,A,X,re,null)}}let D=w.children;for(let X=0,J=D.length;X<J;X++)v(D[X],g,A,F,I,H)}function C(w){w.target.removeEventListener("dispose",C);for(let A in c){let F=c[A],I=w.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Q2(i,e){function t(){let _=!1,k=new Wt,W=null,U=new Wt(0,0,0,0);return{setMask:function(P){W!==P&&!_&&(i.colorMask(P,P,P,P),W=P)},setLocked:function(P){_=P},setClear:function(P,le,ce,Q,ze){ze===!0&&(P*=Q,le*=Q,ce*=Q),k.set(P,le,ce,Q),U.equals(k)===!1&&(i.clearColor(P,le,ce,Q),U.copy(k))},reset:function(){_=!1,W=null,U.set(-1,0,0,0)}}}function n(){let _=!1,k=!1,W=null,U=null,P=null;return{setReversed:function(le){if(k!==le){let ce=e.get("EXT_clip_control");le?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),k=le;let Q=P;P=null,this.setClear(Q)}},getReversed:function(){return k},setTest:function(le){le?De(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(le){W!==le&&!_&&(i.depthMask(le),W=le)},setFunc:function(le){if(k&&(le=Bh[le]),U!==le){switch(le){case N0:i.depthFunc(i.NEVER);break;case k0:i.depthFunc(i.ALWAYS);break;case U0:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case F0:i.depthFunc(i.EQUAL);break;case O0:i.depthFunc(i.GEQUAL);break;case z0:i.depthFunc(i.GREATER);break;case B0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=le}},setLocked:function(le){_=le},setClear:function(le){P!==le&&(P=le,k&&(le=1-le),i.clearDepth(le))},reset:function(){_=!1,W=null,U=null,P=null,k=!1}}}function s(){let _=!1,k=null,W=null,U=null,P=null,le=null,ce=null,Q=null,ze=null;return{setTest:function(xe){_||(xe?De(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(xe){k!==xe&&!_&&(i.stencilMask(xe),k=xe)},setFunc:function(xe,ge,at){(W!==xe||U!==ge||P!==at)&&(i.stencilFunc(xe,ge,at),W=xe,U=ge,P=at)},setOp:function(xe,ge,at){(le!==xe||ce!==ge||Q!==at)&&(i.stencilOp(xe,ge,at),le=xe,ce=ge,Q=at)},setLocked:function(xe){_=xe},setClear:function(xe){ze!==xe&&(i.clearStencil(xe),ze=xe)},reset:function(){_=!1,k=null,W=null,U=null,P=null,le=null,ce=null,Q=null,ze=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,x=[],T=null,p=!1,m=null,S=null,E=null,v=null,C=null,w=null,g=null,A=new et(0,0,0),F=0,I=!1,H=null,q=null,D=null,X=null,J=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ue=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(te)[1]),$=ue>=1):te.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),$=ue>=2);let oe=null,ve={},Le=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),ae=new Wt().fromArray(Le),Pe=new Wt().fromArray(nt);function Oe(_,k,W,U){let P=new Uint8Array(4),le=i.createTexture();i.bindTexture(_,le),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<W;ce++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,U,0,i.RGBA,i.UNSIGNED_BYTE,P):i.texImage2D(k+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,P);return le}let Je={};Je[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Je[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Je[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(i.DEPTH_TEST),a.setFunc(lr),Ee(!1),lt(uc),De(i.CULL_FACE),Me(Es);function De(_){u[_]!==!0&&(i.enable(_),u[_]=!0)}function $e(_){u[_]!==!1&&(i.disable(_),u[_]=!1)}function Ft(_,k){return _===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===k&&h[i.READ_FRAMEBUFFER]===k?!1:(i.bindFramebuffer(i.FRAMEBUFFER,k),h[i.DRAW_FRAMEBUFFER]=k,h[i.READ_FRAMEBUFFER]=k,!0):h[_]===k?!1:(i.bindFramebuffer(_,k),h[_]=k,!0)}function it(_){return _===i.FRAMEBUFFER&&(_=i.DRAW_FRAMEBUFFER),h[_]||null}function rt(_,k){let W=x,U=!1;if(_){W=f.get(k),W===void 0&&(W=[],f.set(k,W));let P=_.textures;if(W.length!==P.length||W[0]!==i.COLOR_ATTACHMENT0){for(let le=0,ce=P.length;le<ce;le++)W[le]=i.COLOR_ATTACHMENT0+le;W.length=P.length,U=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,U=!0);U&&i.drawBuffers(W)}function Mt(_){return T!==_?(i.useProgram(_),T=_,!0):!1}let fe={[Rs]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[ch]:i.FUNC_REVERSE_SUBTRACT};fe[uh]=i.MIN,fe[hh]=i.MAX;let we={[dh]:i.ZERO,[fh]:i.ONE,[ph]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[yh]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[gh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[_h]:i.ONE_MINUS_DST_ALPHA,[Mh]:i.CONSTANT_COLOR,[Sh]:i.ONE_MINUS_CONSTANT_COLOR,[bh]:i.CONSTANT_ALPHA,[Th]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(_,k,W,U,P,le,ce,Q,ze,xe){if(_===Es){p===!0&&($e(i.BLEND),p=!1);return}if(p===!1&&(De(i.BLEND),p=!0),_!==oh){if(_!==m||xe!==I){if((S!==Rs||C!==Rs)&&(i.blendEquation(i.FUNC_ADD),S=Rs,C=Rs),xe)switch(_){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",_);break}else switch(_){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",_);break}E=null,v=null,w=null,g=null,A.set(0,0,0),F=0,m=_,I=xe}return}P=P||k,le=le||W,ce=ce||U,(k!==S||P!==C)&&(i.blendEquationSeparate(fe[k],fe[P]),S=k,C=P),(W!==E||U!==v||le!==w||ce!==g)&&(i.blendFuncSeparate(we[W],we[U],we[le],we[ce]),E=W,v=U,w=le,g=ce),(Q.equals(A)===!1||ze!==F)&&(i.blendColor(Q.r,Q.g,Q.b,ze),A.copy(Q),F=ze),m=_,I=!1}function Be(_,k){_.side===An?$e(i.CULL_FACE):De(i.CULL_FACE);let W=_.side===rn;k&&(W=!W),Ee(W),_.blending===br&&_.transparent===!1?Me(Es):Me(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),a.setFunc(_.depthFunc),a.setTest(_.depthTest),a.setMask(_.depthWrite),r.setMask(_.colorWrite);let U=_.stencilWrite;o.setTest(U),U&&(o.setMask(_.stencilWriteMask),o.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),o.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),je(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(_){H!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),H=_)}function lt(_){_!==sh?(De(i.CULL_FACE),_!==q&&(_===uc?i.cullFace(i.BACK):_===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),q=_}function Re(_){_!==D&&($&&i.lineWidth(_),D=_)}function je(_,k,W){_?(De(i.POLYGON_OFFSET_FILL),(X!==k||J!==W)&&(X=k,J=W,a.getReversed()&&(k=-k,W=-W),i.polygonOffset(k,W))):$e(i.POLYGON_OFFSET_FILL)}function _t(_){_?De(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function wt(_){_===void 0&&(_=i.TEXTURE0+re-1),oe!==_&&(i.activeTexture(_),oe=_)}function N(_,k,W){W===void 0&&(oe===null?W=i.TEXTURE0+re-1:W=oe);let U=ve[W];U===void 0&&(U={type:void 0,texture:void 0},ve[W]=U),(U.type!==_||U.texture!==k)&&(oe!==W&&(i.activeTexture(W),oe=W),i.bindTexture(_,k||Je[_]),U.type=_,U.texture=k)}function Dt(){let _=ve[oe];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(_){ot("WebGLState:",_)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(_){ot("WebGLState:",_)}}function be(){try{i.texSubImage2D(...arguments)}catch(_){ot("WebGLState:",_)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(_){ot("WebGLState:",_)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(_){ot("WebGLState:",_)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(_){ot("WebGLState:",_)}}function R(){try{i.texStorage2D(...arguments)}catch(_){ot("WebGLState:",_)}}function y(){try{i.texStorage3D(...arguments)}catch(_){ot("WebGLState:",_)}}function K(){try{i.texImage2D(...arguments)}catch(_){ot("WebGLState:",_)}}function me(){try{i.texImage3D(...arguments)}catch(_){ot("WebGLState:",_)}}function he(_){return d[_]!==void 0?d[_]:i.getParameter(_)}function ye(_,k){d[_]!==k&&(i.pixelStorei(_,k),d[_]=k)}function Ae(_){ae.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),ae.copy(_))}function se(_){Pe.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),Pe.copy(_))}function ie(_,k){let W=c.get(k);W===void 0&&(W=new WeakMap,c.set(k,W));let U=W.get(_);U===void 0&&(U=i.getUniformBlockIndex(k,_.name),i.uniformBlockBinding(k,U,U),W.set(_,U))}function Se(_,k,W){let P=c.get(k).get(_);l[P]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,P,W),l[P]=W)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},oe=null,ve={},h={},l={},f=new WeakMap,x=[],T=null,p=!1,m=null,S=null,E=null,v=null,C=null,w=null,g=null,A=new et(0,0,0),F=0,I=!1,H=null,q=null,D=null,X=null,J=null,ae.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:De,disable:$e,bindFramebuffer:Ft,getBoundFramebuffer:it,drawBuffers:rt,useProgram:Mt,setBlending:Me,setMaterial:Be,setFlipSided:Ee,setCullFace:lt,setLineWidth:Re,setPolygonOffset:je,setScissorTest:_t,activeTexture:wt,bindTexture:N,unbindTexture:Dt,compressedTexImage2D:dt,compressedTexImage3D:Ct,texImage2D:K,texImage3D:me,pixelStorei:ye,getParameter:he,updateUBOMapping:ie,uniformBlockBinding:Se,texStorage2D:R,texStorage3D:y,texSubImage2D:be,texSubImage3D:Pt,compressedTexSubImage2D:st,compressedTexSubImage3D:ke,scissor:Ae,viewport:se,reset:Fe}}function eg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap,d=new Set,h,f=new WeakMap,x=new Set,T=new FinalizationRegistry(R=>x.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return p?new OffscreenCanvas(R,y):ur("canvas")}function S(R,y,K){let me=1,he=ke(R);if((he.width>K||he.height>K)&&(me=K/Math.max(he.width,he.height)),me<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ye=Math.floor(me*he.width),Ae=Math.floor(me*he.height);h===void 0&&(h=m(ye,Ae));let se=y?m(ye,Ae):h;return se.width=ye,se.height=Ae,se.getContext("2d").drawImage(R,0,0,ye,Ae),ut("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ye+"x"+Ae+")."),se}else return"data"in R&&ut("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function E(R){return R.type===Bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,y,K,me,he,ye=!1){if(R!==null){if(i[R]!==void 0)return i[R];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ae;me&&(Ae=e.get("EXT_texture_norm16"),Ae||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=y;if(y===i.RED&&(K===i.FLOAT&&(se=i.R32F),K===i.HALF_FLOAT&&(se=i.R16F),K===i.UNSIGNED_BYTE&&(se=i.R8),K===i.UNSIGNED_SHORT&&Ae&&(se=Ae.R16_EXT),K===i.SHORT&&Ae&&(se=Ae.R16_SNORM_EXT)),y===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.R8UI),K===i.UNSIGNED_SHORT&&(se=i.R16UI),K===i.UNSIGNED_INT&&(se=i.R32UI),K===i.BYTE&&(se=i.R8I),K===i.SHORT&&(se=i.R16I),K===i.INT&&(se=i.R32I)),y===i.RG&&(K===i.FLOAT&&(se=i.RG32F),K===i.HALF_FLOAT&&(se=i.RG16F),K===i.UNSIGNED_BYTE&&(se=i.RG8),K===i.UNSIGNED_SHORT&&Ae&&(se=Ae.RG16_EXT),K===i.SHORT&&Ae&&(se=Ae.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RG8UI),K===i.UNSIGNED_SHORT&&(se=i.RG16UI),K===i.UNSIGNED_INT&&(se=i.RG32UI),K===i.BYTE&&(se=i.RG8I),K===i.SHORT&&(se=i.RG16I),K===i.INT&&(se=i.RG32I)),y===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RGB8UI),K===i.UNSIGNED_SHORT&&(se=i.RGB16UI),K===i.UNSIGNED_INT&&(se=i.RGB32UI),K===i.BYTE&&(se=i.RGB8I),K===i.SHORT&&(se=i.RGB16I),K===i.INT&&(se=i.RGB32I)),y===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),K===i.UNSIGNED_INT&&(se=i.RGBA32UI),K===i.BYTE&&(se=i.RGBA8I),K===i.SHORT&&(se=i.RGBA16I),K===i.INT&&(se=i.RGBA32I)),y===i.RGB&&(K===i.UNSIGNED_SHORT&&Ae&&(se=Ae.RGB16_EXT),K===i.SHORT&&Ae&&(se=Ae.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),y===i.RGBA){let ie=ye?ea:Rt.getTransfer(he);K===i.FLOAT&&(se=i.RGBA32F),K===i.HALF_FLOAT&&(se=i.RGBA16F),K===i.UNSIGNED_BYTE&&(se=ie===Ut?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ae&&(se=Ae.RGBA16_EXT),K===i.SHORT&&Ae&&(se=Ae.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function g(R,y){let K;return R?y===null||y===li||y===Is?K=i.DEPTH24_STENCIL8:y===Bn?K=i.DEPTH32F_STENCIL8:y===Tr&&(K=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===li||y===Is?K=i.DEPTH_COMPONENT24:y===Bn?K=i.DEPTH_COMPONENT32F:y===Tr&&(K=i.DEPTH_COMPONENT16),K}function A(R,y){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==bn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function F(R){let y=new WeakRef(R);n.get(R).__ref=y,x.add(y),T.register(R,y,y)}function I(R){let y=n.get(R).__ref;y!==void 0&&(x.delete(y),T.unregister(y))}function H(R){D(R.target)}function q(R){X(R.target)}function D(R){R.removeEventListener("dispose",H),I(R),re(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function X(R){R.removeEventListener("dispose",q),I(R),ue(R)}function J(){for(let R of x){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?X(y):D(y))}x.clear(),d.clear()}function re(R){let y=n.get(R);if(y.__webglInit===void 0)return;let K=R.source,me=f.get(K);if(me){let he=me[y.__cacheKey];he.usedTimes--,he.usedTimes===0&&$(R),Object.keys(me).length===0&&f.delete(K)}n.remove(R)}function $(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let K=R.source,me=f.get(K);delete me[y.__cacheKey],a.memory.textures--}function ue(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&D(K),R.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(y.__webglFramebuffer[he]))for(let ye=0;ye<y.__webglFramebuffer[he].length;ye++)i.deleteFramebuffer(y.__webglFramebuffer[he][ye]);else i.deleteFramebuffer(y.__webglFramebuffer[he]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[he])}else{if(Array.isArray(y.__webglFramebuffer))for(let he=0;he<y.__webglFramebuffer.length;he++)i.deleteFramebuffer(y.__webglFramebuffer[he]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let he=0;he<y.__webglColorRenderbuffer.length;he++)y.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[he]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let me=R.textures;for(let he=0,ye=me.length;he<ye;he++){let Ae=n.get(me[he]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(me[he])}n.remove(R)}let te=0;function oe(){te=0}function ve(){return te}function Le(R){te=R}function nt(){let R=te;return R>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,R}function ae(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function Pe(R,y){let K=n.get(R);if(R.isVideoTexture&&Pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let me=R.image;if(me===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(K,R,y);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+y)}function Oe(R,y){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Me(K,R,y);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+y)}function Je(R,y){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Me(K,R,y);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+y)}function De(R,y){let K=n.get(R);if(R.version>0&&K.__version!==R.version){Be(K,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+y)}let $e={[G0]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[V0]:i.MIRRORED_REPEAT},Ft={[$t]:i.NEAREST,[xo]:i.NEAREST_MIPMAP_NEAREST,[Tc]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Eh]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},it={[Ph]:i.NEVER,[Dc]:i.ALWAYS,[Lh]:i.LESS,[Pc]:i.LEQUAL,[Dh]:i.EQUAL,[Lc]:i.GEQUAL,[Nh]:i.GREATER,[kh]:i.NOTEQUAL};function rt(R,y){let K=y.magFilter,me=y.minFilter;if(y.type===Bn&&y.format!==yi&&y.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((K!==$t||me!==$t&&me!==xo)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=$t,me=me!==$t&&me!==bn&&y.mipmaps.length>0?xo:$t),i.texParameteri(R,i.TEXTURE_WRAP_S,$e[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$e[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$e[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ft[K]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ft[me]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,it[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$t||y.minFilter!==Tc&&y.minFilter!==Cs||y.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Mt(R,y){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",H),F(y));let me=y.source,he=f.get(me);he===void 0&&(he={},f.set(me,he));let ye=ae(y);if(ye!==R.__cacheKey){he[ye]===void 0&&(he[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),he[ye].usedTimes++;let Ae=he[R.__cacheKey];Ae!==void 0&&(he[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&$(y)),R.__cacheKey=ye,R.__webglTexture=he[ye].texture}return K}function fe(R,y,K){return Math.floor(Math.floor(R/K)/y)}function we(R,y,K,me){let ye=R.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,K,me,y.data);else{ye.sort((Fe,_)=>Fe.start-_.start);let Ae=0;for(let Fe=1;Fe<ye.length;Fe++){let _=ye[Ae],k=ye[Fe],W=_.start+_.count,U=fe(k.start,y.width,4),P=fe(_.start,y.width,4);k.start<=W+1&&U===P&&fe(k.start+k.count-1,y.width,4)===U?_.count=Math.max(_.count,k.start+k.count-_.start):(++Ae,ye[Ae]=k)}ye.length=Ae+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Fe=0,_=ye.length;Fe<_;Fe++){let k=ye[Fe],W=Math.floor(k.start/4),U=Math.ceil(k.count/4),P=W%y.width,le=Math.floor(W/y.width),ce=U,Q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,P),t.pixelStorei(i.UNPACK_SKIP_ROWS,le),t.texSubImage2D(i.TEXTURE_2D,0,P,le,ce,Q,K,me,y.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Me(R,y,K){let me=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(me=i.TEXTURE_3D);let he=Mt(R,y),ye=y.source;t.bindTexture(me,R.__webglTexture,i.TEXTURE0+K);let Ae=n.get(ye);if(ye.version!==Ae.__version||he===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Q=Rt.getPrimaries(Rt.workingColorSpace),ze=y.colorSpace===Bi?null:Rt.getPrimaries(y.colorSpace),xe=y.colorSpace===Bi||Q===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ie=S(y.image,!1,s.maxTextureSize);ie=st(y,ie);let Se=r.convert(y.format,y.colorSpace),Fe=r.convert(y.type),_=w(y.internalFormat,Se,Fe,y.normalized,y.colorSpace,y.isVideoTexture);rt(me,y);let k,W=y.mipmaps,U=y.isVideoTexture!==!0,P=Ae.__version===void 0||he===!0,le=ye.dataReady,ce=A(y,ie);if(y.isDepthTexture)_=g(y.format===Ti,y.type),P&&(U?t.texStorage2D(i.TEXTURE_2D,1,_,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,_,ie.width,ie.height,0,Se,Fe,null));else if(y.isDataTexture)if(W.length>0){U&&P&&t.texStorage2D(i.TEXTURE_2D,ce,_,W[0].width,W[0].height);for(let Q=0,ze=W.length;Q<ze;Q++)k=W[Q],U?le&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,k.width,k.height,Se,Fe,k.data):t.texImage2D(i.TEXTURE_2D,Q,_,k.width,k.height,0,Se,Fe,k.data);y.generateMipmaps=!1}else U?(P&&t.texStorage2D(i.TEXTURE_2D,ce,_,ie.width,ie.height),le&&we(y,ie,Se,Fe)):t.texImage2D(i.TEXTURE_2D,0,_,ie.width,ie.height,0,Se,Fe,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&P&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,_,W[0].width,W[0].height,ie.depth);for(let Q=0,ze=W.length;Q<ze;Q++)if(k=W[Q],y.format!==ui)if(Se!==null)if(U){if(le)if(y.layerUpdates.size>0){let xe=Gc(k.width,k.height,y.format,y.type);for(let ge of y.layerUpdates){let at=k.data.subarray(ge*xe/k.data.BYTES_PER_ELEMENT,(ge+1)*xe/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ge,k.width,k.height,1,Se,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,k.width,k.height,ie.depth,Se,k.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,_,k.width,k.height,ie.depth,0,k.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,k.width,k.height,ie.depth,Se,Fe,k.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,_,k.width,k.height,ie.depth,0,Se,Fe,k.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{U&&P&&t.texStorage2D(i.TEXTURE_2D,ce,_,W[0].width,W[0].height);for(let Q=0,ze=W.length;Q<ze;Q++)k=W[Q],y.format!==ui?Se!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,k.width,k.height,Se,k.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,_,k.width,k.height,0,k.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,k.width,k.height,Se,Fe,k.data):t.texImage2D(i.TEXTURE_2D,Q,_,k.width,k.height,0,Se,Fe,k.data)}else if(y.isDataArrayTexture)if(U){if(P&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,_,ie.width,ie.height,ie.depth),le)if(y.layerUpdates.size>0){let Q=Gc(ie.width,ie.height,y.format,y.type);for(let ze of y.layerUpdates){let xe=ie.data.subarray(ze*Q/ie.data.BYTES_PER_ELEMENT,(ze+1)*Q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,ie.width,ie.height,1,Se,Fe,xe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,Fe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_,ie.width,ie.height,ie.depth,0,Se,Fe,ie.data);else if(y.isData3DTexture)U?(P&&t.texStorage3D(i.TEXTURE_3D,ce,_,ie.width,ie.height,ie.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,Fe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,_,ie.width,ie.height,ie.depth,0,Se,Fe,ie.data);else if(y.isFramebufferTexture){if(P)if(U)t.texStorage2D(i.TEXTURE_2D,ce,_,ie.width,ie.height);else{let Q=ie.width,ze=ie.height;for(let xe=0;xe<ce;xe++)t.texImage2D(i.TEXTURE_2D,xe,_,Q,ze,0,Se,Fe,null),Q>>=1,ze>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Q=i.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==Q){Q.appendChild(ie),d.add(y),Q.onpaint=at=>{let xt=at.changedElements;for(let At of d)xt.includes(At.image)&&(At.needsUpdate=!0)},Q.requestPaint();return}let ze;try{ze=Q.getElementImageDefaultSize(ie)}catch(at){if(at.name!=="InvalidStateError")throw at;Q.requestPaint();return}let xe=Math.ceil(ze.width),ge=Math.ceil(ze.height);if(xe===0||ge===0)return;(P||R.__width!==xe||R.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,xe,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=xe,R.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:xe,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(W.length>0){if(U&&P){let Q=ke(W[0]);t.texStorage2D(i.TEXTURE_2D,ce,_,Q.width,Q.height)}for(let Q=0,ze=W.length;Q<ze;Q++)k=W[Q],U?le&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Se,Fe,k):t.texImage2D(i.TEXTURE_2D,Q,_,Se,Fe,k);y.generateMipmaps=!1}else if(U){if(P){let Q=ke(ie);t.texStorage2D(i.TEXTURE_2D,ce,_,Q.width,Q.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Fe,ie)}else t.texImage2D(i.TEXTURE_2D,0,_,Se,Fe,ie);E(y)&&y.mipmapsAutoUpdate===!0&&v(me),Ae.__version=ye.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Be(R,y,K){if(y.image.length!==6)return;let me=Mt(R,y),he=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let ye=n.get(he);if(he.version!==ye.__version||me===!0){t.activeTexture(i.TEXTURE0+K);let Ae=Rt.getPrimaries(Rt.workingColorSpace),se=y.colorSpace===Bi?null:Rt.getPrimaries(y.colorSpace),ie=y.colorSpace===Bi||Ae===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Se=y.isCompressedTexture||y.image[0].isCompressedTexture,Fe=y.image[0]&&y.image[0].isDataTexture,_=[];for(let ge=0;ge<6;ge++)!Se&&!Fe?_[ge]=S(y.image[ge],!0,s.maxCubemapSize):_[ge]=Fe?y.image[ge].image:y.image[ge],_[ge]=st(y,_[ge]);let k=_[0],W=r.convert(y.format,y.colorSpace),U=r.convert(y.type),P=w(y.internalFormat,W,U,y.normalized,y.colorSpace),le=y.isVideoTexture!==!0,ce=ye.__version===void 0||me===!0,Q=he.dataReady,ze=A(y,k);rt(i.TEXTURE_CUBE_MAP,y);let xe;if(y.isDepthTexture){if(P=g(y.format===Ti,y.type),ce)if(le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,P,k.width,k.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,P,k.width,k.height,0,W,U,null)}else if(Se){le&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,P,k.width,k.height);for(let ge=0;ge<6;ge++){xe=_[ge].mipmaps;for(let at=0;at<xe.length;at++){let xt=xe[at];y.format!==ui?W!==null?le?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at,0,0,xt.width,xt.height,W,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at,P,xt.width,xt.height,0,xt.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at,0,0,xt.width,xt.height,W,U,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at,P,xt.width,xt.height,0,W,U,xt.data)}}}else{if(xe=y.mipmaps,le&&ce){xe.length>0&&ze++;let ge=ke(_[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,P,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Fe){le?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,_[ge].width,_[ge].height,W,U,_[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,P,_[ge].width,_[ge].height,0,W,U,_[ge].data);for(let at=0;at<xe.length;at++){let At=xe[at].image[ge].image;le?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at+1,0,0,At.width,At.height,W,U,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at+1,P,At.width,At.height,0,W,U,At.data)}}else{le?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,W,U,_[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,P,W,U,_[ge]);for(let at=0;at<xe.length;at++){let xt=xe[at];le?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at+1,0,0,W,U,xt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at+1,P,W,U,xt.image[ge])}}}E(y)&&y.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ye.__version=he.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ee(R,y,K,me,he,ye){let Ae=r.convert(K.format,K.colorSpace),se=r.convert(K.type),ie=w(K.internalFormat,Ae,se,K.normalized,K.colorSpace),Se=n.get(y),Fe=n.get(K);if(Fe.__renderTarget=y,!Se.__hasExternalTextures){let _=Math.max(1,y.width>>ye),k=Math.max(1,y.height>>ye);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ye,ie,_,k,y.depth,0,Ae,se,null):t.texImage2D(he,ye,ie,_,k,0,Ae,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,he,Fe.__webglTexture,0,Ct(y)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,he,Fe.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(R,y,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let me=y.depthTexture,he=me&&me.isDepthTexture?me.type:null,ye=g(y.stencilBuffer,he),Ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(y),ye,y.width,y.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(y),ye,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ye,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,R)}else{let me=y.textures;for(let he=0;he<me.length;he++){let ye=me[he],Ae=r.convert(ye.format,ye.colorSpace),se=r.convert(ye.type),ie=w(ye.internalFormat,Ae,se,ye.normalized,ye.colorSpace);be(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(y),ie,y.width,y.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(y),ie,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ie,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(R,y,K){let me=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(y.depthTexture);he.__renderTarget=y;let ye=me?y.depthTexture.image[0]:y.depthTexture.image;(!he.__webglTexture||ye.width!==y.width||ye.height!==y.height)&&(ye.width=y.width,ye.height=y.height,y.depthTexture.needsUpdate=!0),me?De(y.depthTexture,0):Pe(y.depthTexture,0);let Ae=he.__webglTexture,se=Ct(y),ie=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Se=y.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===yi)be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ie,Ae,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ie,Ae,0);else if(y.depthTexture.format===Ti)be(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ie,Ae,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ie,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(R){let y=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let me=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),me){let he=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,me.removeEventListener("dispose",he)};me.addEventListener("dispose",he),y.__depthDisposeCallback=he}y.__boundDepthTexture=me}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(K)for(let me=0;me<6;me++)Re(y.__webglFramebuffer[me],R,me);else R.texture.mipmaps.length>0?Re(y.__webglFramebuffer[0],R,0):Re(y.__webglFramebuffer,R,0);else if(K){y.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[me]),y.__webglDepthbuffer[me]===void 0)y.__webglDepthbuffer[me]=i.createRenderbuffer(),lt(y.__webglDepthbuffer[me],R,!1);else{let he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=y.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ye)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),lt(y.__webglDepthbuffer,R,!1);else{let he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(R,y,K){let me=n.get(R);y!==void 0&&Ee(me.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&je(R)}function wt(R){let y=R.texture,K=n.get(R),me=n.get(y);R.addEventListener("dispose",q),F(R);let he=R.textures,ye=R.isWebGLCubeRenderTarget===!0,Ae=he.length>1;if(Ae||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=y.version,a.memory.textures++),ye){K.__webglFramebuffer=[];for(let se=0;se<6;se++)if(y.mipmaps.length>0){K.__webglFramebuffer[se]=[];for(let ie=0;ie<y.mipmaps.length;ie++)K.__webglFramebuffer[se][ie]=i.createFramebuffer()}else K.__webglFramebuffer[se]=i.createFramebuffer()}else{if(y.mipmaps.length>0){K.__webglFramebuffer=[];for(let se=0;se<y.mipmaps.length;se++)K.__webglFramebuffer[se]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let se=0,ie=he.length;se<ie;se++){let Se=n.get(he[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let se=0;se<he.length;se++){let ie=he[se];K.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[se]);let Se=r.convert(ie.format,ie.colorSpace),Fe=r.convert(ie.type),_=w(ie.internalFormat,Se,Fe,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),k=Ct(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,_,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,K.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),rt(i.TEXTURE_CUBE_MAP,y);for(let se=0;se<6;se++)if(y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)Ee(K.__webglFramebuffer[se][ie],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ie);else Ee(K.__webglFramebuffer[se],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);E(y)?v(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let se=0,ie=he.length;se<ie;se++){let Se=he[se],Fe=n.get(Se),_=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_,Fe.__webglTexture),rt(_,Se),Ee(K.__webglFramebuffer,R,Se,i.COLOR_ATTACHMENT0+se,_,0),E(Se)&&v(_)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,me.__webglTexture),rt(se,y),y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)Ee(K.__webglFramebuffer[ie],R,y,i.COLOR_ATTACHMENT0,se,ie);else Ee(K.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,se,0);E(y)?v(se):y.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&je(R)}function N(R){let y=R.textures;for(let K=0,me=y.length;K<me;K++){let he=y[K];if(E(he)&&he.mipmapsAutoUpdate===!0){let ye=C(R),Ae=n.get(he).__webglTexture;t.bindTexture(ye,Ae),v(ye),t.unbindTexture()}}}let Dt=[];function dt(R){if(R.samples>0){if(be(R)===!1){let y=R.textures,K=R.width,me=R.height,he=i.COLOR_BUFFER_BIT,ye=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(R),se=y.length>1;if(se)for(let Se=0;Se<y.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Se=0;Se<y.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let Fe=n.get(y[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,K,me,0,0,K,me,he,i.NEAREST),l===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Dt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<y.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let Fe=n.get(y[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ct(R){return Math.min(s.maxSamples,R.samples)}function be(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pt(R){let y=a.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function st(R,y){let K=R.colorSpace,me=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==Qr&&K!==Bi&&(Rt.getTransfer(K)===Ut?(me!==ui||he!==Ln)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",K)),y}function ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=oe,this.getTextureUnits=ve,this.setTextureUnits=Le,this.setTexture2D=Pe,this.setTexture2DArray=Oe,this.setTexture3D=Je,this.setTextureCube=De,this.rebindTextures=_t,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=be,this.dispose=J}function tg(i,e){function t(n,s=Bi){let r,a=Rt.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===wc)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Cc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===ui)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===So)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===Oa||n===za)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Eo||n===Ro||n===Co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Po||n===Lo||n===Do||n===No||n===Ba||n===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Po)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Do)return r.COMPRESSED_R11_EAC;if(n===No)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Fo||n===Oo||n===zo||n===Bo||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===Zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===Jo||n===jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===el||n===Ga||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tn({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,x=null,T=typeof XRWebGLBinding<"u",p=new nu,m={},S=t.getContextAttributes(),E=null,v=null,C=[],w=[],g=new _e,A=null,F=null,I=new gn;I.viewport=new Wt;let H=new gn;H.viewport=new Wt;let q=[I,H],D=new go,X=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Pe=C[ae];return Pe===void 0&&(Pe=new pr,C[ae]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(ae){let Pe=C[ae];return Pe===void 0&&(Pe=new pr,C[ae]=Pe),Pe.getGripSpace()},this.getHand=function(ae){let Pe=C[ae];return Pe===void 0&&(Pe=new pr,C[ae]=Pe),Pe.getHandSpace()};function re(ae){let Pe=w.indexOf(ae.inputSource);if(Pe===-1)return;let Oe=C[Pe];Oe!==void 0&&(Oe.update(ae.inputSource,ae.frame,c||a),Oe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function $(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ue);for(let ae=0;ae<C.length;ae++){let Pe=w[ae];Pe!==null&&(w[ae]=null,C[ae].disconnect(Pe))}X=null,J=null,p.reset();for(let ae in m)delete m[ae];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,v=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(g.width,g.height,!1),F!==null){let ae=F.camera;ae.fov=F.fov,ae.zoom=F.zoom,ae.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&T&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ue),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(g),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Je=null,De=null;S.depth&&(De=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=S.stencil?Ti:yi,Je=S.stencil?Is:li);let $e={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer($e),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Un(h.textureWidth,h.textureHeight,{format:ui,type:Ln,depthTexture:new Fi(h.textureWidth,h.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Oe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Un(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ue(ae){for(let Pe=0;Pe<ae.removed.length;Pe++){let Oe=ae.removed[Pe],Je=w.indexOf(Oe);Je>=0&&(w[Je]=null,C[Je].disconnect(Oe))}for(let Pe=0;Pe<ae.added.length;Pe++){let Oe=ae.added[Pe],Je=w.indexOf(Oe);if(Je===-1){for(let $e=0;$e<C.length;$e++)if($e>=w.length){w.push(Oe),Je=$e;break}else if(w[$e]===null){w[$e]=Oe,Je=$e;break}if(Je===-1)break}let De=C[Je];De&&De.connect(Oe)}}function te(ae,Pe){Pe===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Pe.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Pe=ae.near,Oe=ae.far;p.texture!==null&&(p.depthNear>0&&(Pe=p.depthNear),p.depthFar>0&&(Oe=p.depthFar)),D.near=H.near=I.near=Pe,D.far=H.far=I.far=Oe,(X!==D.near||J!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),X=D.near,J=D.far),D.layers.mask=ae.layers.mask|6,I.layers.mask=D.layers.mask&-5,H.layers.mask=D.layers.mask&-3;let Je=ae.parent,De=D.cameras;te(D,Je);for(let $e=0;$e<De.length;$e++)te(De[$e],Je);D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&ae.isPerspectiveCamera&&(F={camera:ae,fov:ae.fov,zoom:ae.zoom}),oe(ae,D,Je)};function oe(ae,Pe,Oe){Oe===null?ae.matrix.copy(Pe.matrixWorld):(ae.matrix.copy(Oe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Pe.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Pe.projectionMatrix),ae.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=W0*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(ae){l=ae,h!==null&&(h.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(ae){return m[ae]};let ve=null;function Le(ae,Pe){if(u=Pe.getViewerPose(c||a),x=Pe,u!==null){let Oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Je=!1;Oe.length!==D.cameras.length&&(D.cameras.length=0,Je=!0);for(let it=0;it<Oe.length;it++){let rt=Oe[it],Mt=null;if(f!==null)Mt=f.getViewport(rt);else{let we=d.getViewSubImage(h,rt);Mt=we.viewport,it===0&&(e.setRenderTargetTextures(v,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(v))}let fe=q[it];fe===void 0&&(fe=new gn,fe.layers.enable(it),fe.viewport=new Wt,q[it]=fe),fe.matrix.fromArray(rt.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(rt.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),it===0&&(D.matrix.copy(fe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Je===!0&&D.cameras.push(fe)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){d=n.getBinding();let it=d.getDepthInformation(Oe[0]);it&&it.isValid&&it.texture&&p.init(it,s.renderState)}if(De&&De.includes("camera-access")&&T){e.state.unbindTexture(),d=n.getBinding();for(let it=0;it<Oe.length;it++){let rt=Oe[it].camera;if(rt){let Mt=m[rt];Mt||(Mt=new ha,m[rt]=Mt);let fe=d.getCameraImage(rt);Mt.sourceTexture=fe}}}}for(let Oe=0;Oe<C.length;Oe++){let Je=w[Oe],De=C[Oe];Je!==null&&De!==void 0&&De.update(Je,Pe,c||a)}ve&&ve(ae,Pe),Pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pe}),x=null}let nt=new gd;nt.setAnimationLoop(Le),this.setAnimationLoop=function(ae){ve=ae},this.dispose=function(){}}},sg=new Ot,wd=new mt;wd.set(-1,0,0,0,1,0,0,0,1);function rg(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Oc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),T(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,S,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=e.get(m),E=S.envMap,v=S.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function T(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ag(i,e,t,n){let s={},r={};function a(S,E){let v=E.program;n.uniformBlockBinding(S,v,s[S.id])}function o(S,E){let v=s[S.id];v===void 0&&(x(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",p));let C=E.program;n.updateUBOMapping(S,C);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let E=i.createBuffer(),v=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],v=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,g=v.length;w<g;w++){let A=v[w];if(Array.isArray(A))for(let F=0,I=A.length;F<I;F++)u(A[F],w,F,C);else u(A,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,E,v,C){if(h(S,E,v,C)===!0){let w=S.__offset,g=S.value;if(Array.isArray(g)){let A=0;for(let F=0;F<g.length;F++){let I=g[F],H=T(I,!0);d(I,S.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function d(S,E,v){typeof S=="number"||typeof S=="boolean"?E[v]=S:S.isMatrix3?(E[v]=S.elements[0],E[v+1]=S.elements[1],E[v+2]=S.elements[2],E[v+3]=0,E[v+4]=S.elements[3],E[v+5]=S.elements[4],E[v+6]=S.elements[5],E[v+7]=0,E[v+8]=S.elements[6],E[v+9]=S.elements[7],E[v+10]=S.elements[8],E[v+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-v),v):S.toArray(E,v)}function h(S,E,v,C){let w=S.value,g=E+"_"+v;if(Array.isArray(w)){C[g]===void 0&&(C[g]=[]);let A=C[g],F=!1;for(let I=0;I<w.length;I++)f(w[I],A,I)===!0&&(F=!0);return F}return f(w,C,g)}function f(S,E,v){if(E[v]===void 0)return typeof S=="number"||typeof S=="boolean"?E[v]=S:ArrayBuffer.isView(S)?E[v]=S.slice():E[v]=S.clone(),!0;{let C=E[v];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return E[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function x(S){let E=S.uniforms,v=0,C=16;for(let g=0,A=E.length;g<A;g++){let F=Array.isArray(E[g])?E[g]:[E[g]];for(let I=0,H=F.length;I<H;I++){let q=F[I],D=Array.isArray(q.value)?q.value:[q.value],X=Array.isArray(E[g])||Array.isArray(q.value),J=v;for(let $=0,ue=D.length;$<ue;$++){let te=D[$],oe=T(te,X),ve=v%C,Le=ve%oe.boundary,nt=ve+Le;v+=Le,nt!==0&&C-nt<oe.storage&&(v+=C-nt),$===0&&(J=v),v+=oe.storage}let re=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new re((v-J)/Float32Array.BYTES_PER_ELEMENT),q.__offset=J}}let w=v%C;return w>0&&(v+=C-w),S.__size=v,S.__cache={},this}function T(S,E){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(S){let E=S.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var og=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function lg(){return Ai===null&&(Ai=new aa(og,16,16,ls,ci),Ai.name="DFG_LUT",Ai.minFilter=bn,Ai.magFilter=bn,Ai.wrapS=xi,Ai.wrapT=xi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var ll=class{constructor(e={}){let{canvas:t=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let T=f,p=new Set([Ao,To,bo]),m=new Set([Ln,li,Tr,Is,yo,Mo]),S=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,g=[],A=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,H=!1,q=null,D=null,X=null,J=null;this._outputColorSpace=dn;let re=0,$=0,ue=null,te=-1,oe=null,ve=new Wt,Le=new Wt,nt=null,ae=new et(0),Pe=0,Oe=t.width,Je=t.height,De=1,$e=null,Ft=null,it=new Wt(0,0,Oe,Je),rt=new Wt(0,0,Oe,Je),Mt=!1,fe=new ts,we=new K0,Me=!1,Be=!1,Ee=new Ot,lt=new V,Re=new Wt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function wt(){return ue===null?De:1}let N=n;function Dt(b,z){return t.getContext(b,z)}let dt,Ct,be,Pt,st,ke,R,y,K,me,he,ye,Ae,se,ie,Se,Fe,_,k,W,U,P,le;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let z="webgl2";if(N=Dt(z,b),N===null)throw Dt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(b){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ot("WebGLRenderer: "+b.message),b}function ce(){dt=new v3(N),dt.init(),U=new tg(N,dt),Ct=new l3(N,dt,e,U),be=new Q2(N,dt),Ct.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),D=N.createFramebuffer(),X=N.createFramebuffer(),J=N.createFramebuffer(),Pt=new S3(N),st=new z2,ke=new eg(N,dt,be,st,Ct,U,Pt),R=new x3(I),y=new M1(N),P=new a3(N,y),K=new y3(N,y,Pt,P),me=new T3(N,K,y,P,Pt),_=new b3(N,Ct,ke),ie=new c3(st),he=new O2(I,R,dt,Ct,P,ie),ye=new rg(I,st),Ae=new G2,se=new Y2(dt),Fe=new r3(I,R,be,me,x,l),Se=new j2(I,me,Ct),le=new ag(N,Pt,Ct,be),k=new o3(N,dt,Pt),W=new M3(N,dt,Pt),Pt.programs=he.programs,I.capabilities=Ct,I.extensions=dt,I.properties=st,I.renderLists=Ae,I.shadowMap=Se,I.state=be,I.info=Pt}T!==Ln&&(F=new w3(T,t.width,t.height,o,s,r));let Q=new iu(I,N);this.xr=Q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=dt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=dt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(b){b===void 0||b===De||(De=b,this.setSize(Oe,Je,!1))},this.getSize=function(b){return b.set(Oe,Je)},this.setSize=function(b,z,ee=!0){if(Q.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=b,Je=z,t.width=Math.floor(b*De),t.height=Math.floor(z*De),ee===!0&&(t.style.width=b+"px",t.style.height=z+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Oe*De,Je*De).floor()},this.setDrawingBufferSize=function(b,z,ee){Oe=b,Je=z,De=ee,t.width=Math.floor(b*ee),t.height=Math.floor(z*ee),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(T===Ln){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ve)},this.getViewport=function(b){return b.copy(it)},this.setViewport=function(b,z,ee,Y){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,z,ee,Y),be.viewport(ve.copy(it).multiplyScalar(wt()).round())},this.getScissor=function(b){return b.copy(rt)},this.setScissor=function(b,z,ee,Y){b.isVector4?rt.set(b.x,b.y,b.z,b.w):rt.set(b,z,ee,Y),be.scissor(Le.copy(rt).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(b){be.setScissorTest(Mt=b)},this.setOpaqueSort=function(b){$e=b},this.setTransparentSort=function(b){Ft=b},this.getClearColor=function(b){return b.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,ee=!0){let Y=0;if(b){let Z=!1;if(ue!==null){let Ie=ue.texture.format;Z=p.has(Ie)}if(Z){let Ie=ue.texture.type,Xe=m.has(Ie),Ce=Fe.getClearColor(),Ne=Fe.getClearAlpha(),Ke=Ce.r,ct=Ce.g,vt=Ce.b;Xe?(S[0]=Ke,S[1]=ct,S[2]=vt,S[3]=Ne,N.clearBufferuiv(N.COLOR,0,S)):(E[0]=Ke,E[1]=ct,E[2]=vt,E[3]=Ne,N.clearBufferiv(N.COLOR,0,E))}else Y|=N.COLOR_BUFFER_BIT}z&&(Y|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),q=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),F!==null&&F.dispose(),Fe.dispose(),Ae.dispose(),se.dispose(),ke.dispose(),st.dispose(),R.dispose(),me.dispose(),K.dispose(),P.dispose(),le.dispose(),he.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",fi),Q.removeEventListener("sessionend",ps),nn.stop()};function ze(b){b.preventDefault(),kc("WebGLRenderer: Context Lost."),H=!0}function xe(){kc("WebGLRenderer: Context Restored."),H=!1;let b=Pt.autoReset,z=Se.enabled,ee=Se.autoUpdate,Y=Se.needsUpdate,Z=Se.type;ce(),Pt.autoReset=b,Se.enabled=z,Se.autoUpdate=ee,Se.needsUpdate=Y,Se.type=Z}function ge(b){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){let z=b.target;z.removeEventListener("dispose",at),xt(z)}function xt(b){At(b),st.remove(b)}function At(b){let z=st.get(b).programs;z!==void 0&&(z.forEach(function(ee){he.releaseProgram(ee)}),(b.isShaderMaterial||b.isNodeMaterial)&&he.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,ee,Y,Z,Ie){z===null&&(z=je);let Xe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ce=$n(b,z,ee,Y,Z);be.setMaterial(Y,Xe);let Ne=ee.index,Ke=1;if(Y.wireframe===!0){if(Ne=K.getWireframeAttribute(ee),Ne===void 0)return;Ke=2}let ct=ee.drawRange,vt=ee.attributes.position,Ye=ct.start*Ke,yt=(ct.start+ct.count)*Ke;Ie!==null&&(Ye=Math.max(Ye,Ie.start*Ke),yt=Math.min(yt,(Ie.start+Ie.count)*Ke)),Ne!==null?(Ye=Math.max(Ye,0),yt=Math.min(yt,Ne.count)):vt!=null&&(Ye=Math.max(Ye,0),yt=Math.min(yt,vt.count));let qt=yt-Ye;if(qt<0||qt===1/0)return;P.setup(Z,Y,Ce,ee,Ne);let kt,Ge=k;if(Ne!==null&&(kt=y.get(Ne),Ge=W,Ge.setIndex(kt)),Z.isMesh)Y.wireframe===!0?(be.setLineWidth(Y.wireframeLinewidth*wt()),Ge.setMode(N.LINES)):Ge.setMode(N.TRIANGLES);else if(Z.isLine){let ln=Y.linewidth;ln===void 0&&(ln=1),be.setLineWidth(ln*wt()),Z.isLineSegments?Ge.setMode(N.LINES):Z.isLineLoop?Ge.setMode(N.LINE_LOOP):Ge.setMode(N.LINE_STRIP)}else Z.isPoints?Ge.setMode(N.POINTS):Z.isSprite&&Ge.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Ge.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ln=Z._multiDrawStarts,qe=Z._multiDrawCounts,hn=Z._multiDrawCount,It=Ne?y.get(Ne).bytesPerElement:1,pi=st.get(Y).currentProgram.getUniforms();for(let Yt=0;Yt<hn;Yt++)pi.setValue(N,"_gl_DrawID",Yt),Ge.render(ln[Yt]/It,qe[Yt])}else if(Z.isInstancedMesh)Ge.renderInstances(Ye,qt,Z.count);else if(ee.isInstancedBufferGeometry){let ln=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qe=Math.min(ee.instanceCount,ln);Ge.renderInstances(Ye,qt,qe)}else Ge.render(Ye,qt)};function tn(b,z,ee,Y){q!==null&&b.isNodeMaterial&&q.setObject(Y,b),Me===!0&&ie.setState(b,ee,!1),b.transparent===!0&&b.side===An&&b.forceSinglePass===!1?(b.side=rn,b.needsUpdate=!0,Rn(b,z,Y),b.side=as,b.needsUpdate=!0,Rn(b,z,Y),b.side=An):Rn(b,z,Y)}this.compile=function(b,z,ee=null){ee===null&&(ee=b),q!==null&&q.renderStart(b,z,ee),w=se.get(ee),w.init(z),A.push(w),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),b!==ee&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),q!==null&&q.updateLights(w.state.lightsArray),Be=this.localClippingEnabled,Me=ie.init(this.clippingPlanes,Be),Me===!0&&ie.setGlobalState(this.clippingPlanes,z),q!==null&&Se.render(w.state.shadowsArray,ee,z);let Y=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ie=Z.material;if(Ie)if(Array.isArray(Ie))for(let Xe=0;Xe<Ie.length;Xe++){let Ce=Ie[Xe];tn(Ce,ee,z,Z),Y.add(Ce)}else tn(Ie,ee,z,Z),Y.add(Ie)}),w=A.pop(),q!==null&&q.renderEnd(),Y},this.compileAsync=function(b,z,ee=null){let Y=this.compile(b,z,ee);return new Promise(Z=>{function Ie(){if(Y.forEach(function(Xe){let Ne=st.get(Xe).currentProgram;(Ne===void 0||Ne.isReady())&&Y.delete(Xe)}),Y.size===0){Z(b);return}setTimeout(Ie,10)}dt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Hn=null;function Ci(b){Hn&&Hn(b)}function fi(){nn.stop()}function ps(){nn.start()}let nn=new gd;nn.setAnimationLoop(Ci),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(b){Hn=b,Q.setAnimationLoop(b),b===null?nn.stop():nn.start()},Q.addEventListener("sessionstart",fi),Q.addEventListener("sessionend",ps),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;q!==null&&q.renderStart(b,z);let ee=Q.enabled===!0&&Q.isPresenting===!0,Y=F!==null&&(ue===null||ee)&&F.begin(I,ue);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(z),z=Q.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,z,ue),w=se.get(b,A.length),w.init(z),w.state.textureUnits=ke.getTextureUnits(),A.push(w),Ee.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?we.setFromArrayCamera(z):fe.setFromProjectionMatrix(Ee,Xn,z.reversedDepth),Be=this.localClippingEnabled,Me=ie.init(this.clippingPlanes,Be),C=Ae.get(b,g.length),C.init(),g.push(C),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let Xe=I.xr.getDepthSensingMesh();Xe!==null&&En(Xe,z,-1/0,I.sortObjects)}En(b,z,0,I.sortObjects),C.finish(),q!==null&&q.updateLights(w.state.lightsArray),I.sortObjects===!0&&C.sort($e,Ft),_t=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,_t&&Fe.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ie.beginShadows();let Z=w.state.shadowsArray;if(Se.render(Z,b,z),Me===!0&&ie.endShadows(),(Y&&F.hasRenderPass())===!1){let Xe=C.opaque,Ce=C.transmissive;if(w.setupLights(),z.isArrayCamera){let Ne=z.cameras;if(Ce.length>0)for(let Ke=0,ct=Ne.length;Ke<ct;Ke++){let vt=Ne[Ke];Br(Xe,Ce,b,vt)}_t&&Fe.render(b);for(let Ke=0,ct=Ne.length;Ke<ct;Ke++){let vt=Ne[Ke];Sn(C,b,vt,vt.viewport)}}else Ce.length>0&&Br(Xe,Ce,b,z),_t&&Fe.render(b),Sn(C,b,z)}ue!==null&&$===0&&(ke.updateMultisampleRenderTarget(ue),ke.updateRenderTargetMipmap(ue)),Y&&F.end(I),b.isScene===!0&&b.onAfterRender(I,b,z),P.resetDefaultState(),te=-1,oe=null,A.pop(),A.length>0?(w=A[A.length-1],ke.setTextureUnits(w.state.textureUnits),Me===!0&&ie.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,q!==null&&q.renderEnd()};function En(b,z,ee,Y){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Xe=z.isArrayCamera?we:fe;if(!b.frustumCulled||b.intersectsFrustum(Xe)){Y&&Re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);let Ce=me.update(b),Ne=b.material;Ne.visible&&C.push(b,Ce,Ne,ee,Re.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){let Xe=z.isArrayCamera?we:fe;if(!b.frustumCulled||b.intersectsFrustum(Xe)){let Ce=me.update(b),Ne=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Re.copy(b.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Re.copy(Ce.boundingSphere.center)),Re.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ne)){let Ke=Ce.groups;for(let ct=0,vt=Ke.length;ct<vt;ct++){let Ye=Ke[ct],yt=Ne[Ye.materialIndex];yt&&yt.visible&&C.push(b,Ce,yt,ee,Re.z,Ye,z)}}else Ne.visible&&C.push(b,Ce,Ne,ee,Re.z,null,z)}}}let Ie=b.children;for(let Xe=0,Ce=Ie.length;Xe<Ce;Xe++)En(Ie[Xe],z,ee,Y)}function Sn(b,z,ee,Y){let{opaque:Z,transmissive:Ie,transparent:Xe}=b;w.setupLightsView(ee),Me===!0&&ie.setGlobalState(I.clippingPlanes,ee),Y&&be.viewport(ve.copy(Y)),Z.length>0&&qi(Z,z,ee),Ie.length>0&&qi(Ie,z,ee),Xe.length>0&&qi(Xe,z,ee),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Br(b,z,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Ye=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Un(1,1,{generateMipmaps:!0,type:Ye?ci:Ln,minFilter:Cs,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Ie=w.state.transmissionRenderTarget[Y.id],Xe=Y.viewport||ve;Ie.setSize(Xe.z*I.transmissionResolutionScale,Xe.w*I.transmissionResolutionScale);let Ce=I.getRenderTarget(),Ne=I.getActiveCubeFace(),Ke=I.getActiveMipmapLevel();I.setRenderTarget(Ie),I.getClearColor(ae),Pe=I.getClearAlpha(),Pe<1&&I.setClearColor(16777215,.5),I.clear(),_t&&Fe.render(ee);let ct=I.toneMapping;I.toneMapping=bi;let vt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),Me===!0&&ie.setGlobalState(I.clippingPlanes,Y),qi(b,ee,Y),ke.updateMultisampleRenderTarget(Ie),ke.updateRenderTargetMipmap(Ie),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let yt=0,qt=z.length;yt<qt;yt++){let kt=z[yt],{object:Ge,geometry:ln,material:qe,group:hn}=kt;if(qe.side===An&&Ge.layers.test(Y.layers)){let It=qe.side;qe.side=rn,qe.needsUpdate=!0,zt(Ge,ee,Y,ln,qe,hn),qe.side=It,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(ke.updateMultisampleRenderTarget(Ie),ke.updateRenderTargetMipmap(Ie))}I.setRenderTarget(Ce,Ne,Ke),I.setClearColor(ae,Pe),vt!==void 0&&(Y.viewport=vt),I.toneMapping=ct}function qi(b,z,ee){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Ie=b.length;Z<Ie;Z++){let Xe=b[Z],{object:Ce,geometry:Ne,group:Ke}=Xe,ct=Xe.material;ct.allowOverride===!0&&Y!==null&&(ct=Y),Ce.layers.test(ee.layers)&&zt(Ce,z,ee,Ne,ct,Ke)}}function zt(b,z,ee,Y,Z,Ie){q!==null&&Z.isNodeMaterial&&q.setObject(b,Z),b.onBeforeRender(I,z,ee,Y,Z,Ie),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(I,z,ee,Y,b,Ie),Z.transparent===!0&&Z.side===An&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,I.renderBufferDirect(ee,z,Y,Z,b,Ie),Z.side=as,Z.needsUpdate=!0,I.renderBufferDirect(ee,z,Y,Z,b,Ie),Z.side=An):I.renderBufferDirect(ee,z,Y,Z,b,Ie),b.onAfterRender(I,z,ee,Y,Z,Ie)}function yl(b){let z=0;for(let ee of b)ee.texture!==null&&z++;return z}function Rn(b,z,ee){z.isScene!==!0&&(z=je);let Y=st.get(b),Z=w.state.lights,Ie=w.state.shadowsArray,Xe=Z.state.version,Ce=he.getParameters(b,Z.state,Ie,z,ee,w.state.lightProbeGridArray),Ne=he.getProgramCacheKey(Ce),Ke=Y.programs;Y.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let ct=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Y.envMap=R.get(b.envMap||Y.environment,ct),Y.envMapRotation=Y.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ke===void 0&&(b.addEventListener("dispose",at),Ke=new Map,Y.programs=Ke,Y.programVariants=new Map);let vt=Ke.get(Ne);if(vt!==void 0){if(Y.currentProgram===vt&&Y.lightsStateVersion===Xe)return Cn(b,Ce),vt}else Ce.uniforms=he.getUniforms(b),q!==null&&b.isNodeMaterial&&q.build(b,ee,Ce),b.onBeforeCompile(Ce,I),vt=he.acquireProgram(Ce,Ne),Ke.set(Ne,vt),Y.uniforms=Ce.uniforms;let Ye=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ye.clippingPlanes=ie.uniform),Cn(b,Ce),Y.needsLights=Vs(b),Y.lightsStateVersion=Xe,Y.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.sunLights.value=Z.state.sun,Ye.sunLightShadows.value=Z.state.sunShadow,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ye.sunShadowCascade.value=Z.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=yl(w.state.lightProbeGridArray),Y.currentProgram=vt,Y.uniformsList=null,vt}function Gr(b,z,ee,Y,Z){let Ie=st.get(b),Xe=Ie.currentProgram.id+","+Y+","+Z,Ce=Ie.programVariants.get(Xe);return Ce===void 0?(Ce=Rn(b,z,ee),Ie.programVariants.set(Xe,Ce)):(Ie.currentProgram=Ce,Ie.uniformsList=null,Ie.outputColorSpace=Y,Ie.toneMapping=Z),Ce}function Gs(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=wr.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Cn(b,z){let ee=st.get(b);ee.outputColorSpace=z.outputColorSpace,ee.batching=z.batching,ee.batchingColor=z.batchingColor,ee.instancing=z.instancing,ee.instancingColor=z.instancingColor,ee.instancingMorph=z.instancingMorph,ee.skinning=z.skinning,ee.morphTargets=z.morphTargets,ee.morphNormals=z.morphNormals,ee.morphColors=z.morphColors,ee.morphTargetsCount=z.morphTargetsCount,ee.numClippingPlanes=z.numClippingPlanes,ee.numIntersection=z.numClipIntersection,ee.vertexAlphas=z.vertexAlphas,ee.vertexTangents=z.vertexTangents,ee.toneMapping=z.toneMapping}function $n(b,z,ee,Y,Z){z.isScene!==!0&&(z=je),ke.resetTextureUnits();let Ie=z.fog,Xe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Ce=ue===null?I.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Rt.workingColorSpace,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ke=R.get(Y.envMap||Xe,Ne),ct=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,vt=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ye=!!ee.morphAttributes.position,yt=!!ee.morphAttributes.normal,qt=!!ee.morphAttributes.color,kt=bi;Y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(kt=I.toneMapping);let Ge=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ln=Ge!==void 0?Ge.length:0,qe=st.get(Y),hn=w.state.lights;if(Me===!0&&(Be===!0||b!==oe)){let Nt=b===oe&&Y.id===te;ie.setState(Y,b,Nt)}let It=!1,pi=!1;Y.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==hn.state.version||Z.isBatchedMesh&&qe.batching===!1||!Z.isBatchedMesh&&qe.batching===!0||Z.isBatchedMesh&&qe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&qe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&qe.instancing===!1||!Z.isInstancedMesh&&qe.instancing===!0||Z.isSkinnedMesh&&qe.skinning===!1||!Z.isSkinnedMesh&&qe.skinning===!0||Z.isInstancedMesh&&qe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qe.instancingMorph===!1&&Z.morphTexture!==null||qe.envMap!==Ke||Y.fog===!0&&qe.fog!==Ie||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ie.numPlanes||qe.numIntersection!==ie.numIntersection)||qe.vertexAlphas!==ct||qe.vertexTangents!==vt||qe.morphTargets!==Ye||qe.morphNormals!==yt||qe.morphColors!==qt||qe.morphTargetsCount!==ln||qe.numLightProbeGrids!==yl(w.state.lightProbeGridArray)?It=!0:(qe.outputColorSpace!==Ce||qe.toneMapping!==kt)&&(pi=!0):(It=!0,qe.__version=Y.version);let Yt=qe.currentProgram;(It===!0||pi===!0)&&(Yt=pi===!0?Gr(Y,z,Z,Ce,kt):Rn(Y,z,Z),q&&Y.isNodeMaterial&&q.onUpdateProgram(Y,Yt,qe));let gs=!1,Jn=!1,jn=!1,Et=Yt.getUniforms(),Bt=qe.uniforms;if(be.useProgram(Yt.program)&&(gs=!0,Jn=!0,jn=!0),Y.id!==te&&(te=Y.id,Jn=!0),gs||oe!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Et.setValue(N,"projectionMatrix",b.projectionMatrix),Et.setValue(N,"viewMatrix",b.matrixWorldInverse);let Kt=Et.map.cameraPosition;Kt!==void 0&&Kt.setValue(N,lt.setFromMatrixPosition(b.matrixWorld)),Ct.logarithmicDepthBuffer&&Et.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Et.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),oe!==b&&(oe=b,Jn=!0,jn=!0)}if(qe.needsLights&&(hn.state.sunShadowMap.length>0&&Et.setValue(N,"sunShadowMap",hn.state.sunShadowMap,ke),hn.state.directionalShadowMap.length>0&&Et.setValue(N,"directionalShadowMap",hn.state.directionalShadowMap,ke),hn.state.spotShadowMap.length>0&&Et.setValue(N,"spotShadowMap",hn.state.spotShadowMap,ke),hn.state.pointShadowMap.length>0&&Et.setValue(N,"pointShadowMap",hn.state.pointShadowMap,ke)),Z.isSkinnedMesh){Et.setOptional(N,Z,"bindMatrix"),Et.setOptional(N,Z,"bindMatrixInverse");let Nt=Z.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Et.setValue(N,"boneTexture",Nt.boneTexture,ke))}Z.isBatchedMesh&&(Et.setOptional(N,Z,"batchingTexture"),Et.setValue(N,"batchingTexture",Z._matricesTexture,ke),Et.setOptional(N,Z,"batchingIdTexture"),Et.setValue(N,"batchingIdTexture",Z._indirectTexture,ke),Et.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Et.setValue(N,"batchingColorTexture",Z._colorsTexture,ke));let jt=ee.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&_.update(Z,ee,Yt),(Jn||qe.receiveShadow!==Z.receiveShadow)&&(qe.receiveShadow=Z.receiveShadow,Et.setValue(N,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(Bt.envMapIntensity.value=z.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=lg()),Jn){if(Et.setValue(N,"toneMappingExposure",I.toneMappingExposure),qe.needsLights&&ms(Bt,jn),Ie&&Y.fog===!0&&ye.refreshFogUniforms(Bt,Ie),ye.refreshMaterialUniforms(Bt,Y,De,Je,w.state.transmissionRenderTarget[b.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Nt=v,Kt=0;for(let In of w.state.lightProbeGridArray)In.texture!==null&&(Nt.textures[Kt]=In.texture,Nt.min[Kt]=In.boundingBox.min,Nt.max[Kt]=In.boundingBox.max,Nt.resolution[Kt]=In.resolution,Nt.intensity[Kt]=In.intensity,Kt++);for(let In in Nt)Nt[In].length=Kt;Bt.probesSH.value=Nt.textures,Bt.probesMin.value=Nt.min,Bt.probesMax.value=Nt.max,Bt.probesResolution.value=Nt.resolution,Bt.probesIntensity.value=Nt.intensity}wr.upload(N,Gs(qe),Bt,ke)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(wr.upload(N,Gs(qe),Bt,ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Et.setValue(N,"center",Z.center),Et.setValue(N,"modelViewMatrix",Z.modelViewMatrix),Et.setValue(N,"normalMatrix",Z.normalMatrix),Et.setValue(N,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Nt=Y.uniformsGroups;for(let Kt=0,In=Nt.length;Kt<In;Kt++){let Vr=Nt[Kt];le.update(Vr,Yt),le.bind(Vr,Yt)}}return Yt}function ms(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Vs(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(b,z,ee){let Y=st.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),st.get(b.texture).__webglTexture=z,st.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){let ee=st.get(b);ee.__webglFramebuffer=z,ee.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,ee=0){ue=b,re=z,$=ee;let Y=null,Z=!1,Ie=!1;if(b){let Ce=st.get(b);if(Ce.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(N.FRAMEBUFFER,Ce.__webglFramebuffer),ve.copy(b.viewport),Le.copy(b.scissor),nt=b.scissorTest,be.viewport(ve),be.scissor(Le),be.setScissorTest(nt),te=-1;return}else if(Ce.__webglFramebuffer===void 0)ke.setupRenderTarget(b);else if(Ce.__hasExternalTextures)ke.rebindTextures(b,st.get(b.texture).__webglTexture,st.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ct=b.depthTexture;if(Ce.__boundDepthTexture!==ct){if(ct!==null&&st.has(ct)&&(b.width!==ct.image.width||b.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(b)}}let Ne=b.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ie=!0);let Ke=st.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ke[z])?Y=Ke[z][ee]:Y=Ke[z],Z=!0):b.samples>0&&ke.useMultisampledRTT(b)===!1?Y=st.get(b).__webglMultisampledFramebuffer:Array.isArray(Ke)?Y=Ke[ee]:Y=Ke,ve.copy(b.viewport),Le.copy(b.scissor),nt=b.scissorTest}else ve.copy(it).multiplyScalar(De).round(),Le.copy(rt).multiplyScalar(De).round(),nt=Mt;if(ee!==0&&(Y=D),be.bindFramebuffer(N.FRAMEBUFFER,Y)&&be.drawBuffers(b,Y),be.viewport(ve),be.scissor(Le),be.setScissorTest(nt),Z){let Ce=st.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ce.__webglTexture,ee)}else if(Ie){let Ce=z;for(let Ne=0;Ne<b.textures.length;Ne++){let Ke=st.get(b.textures[Ne]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ne,Ke.__webglTexture,ee,Ce)}}else if(b!==null&&ee!==0){let Ce=st.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,ee)}te=-1};function Yi(b){let z=st.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Ct.textureFormatReadable(b.format),z.__typeReadable=Ct.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,ee,Y,Z,Ie,Xe,Ce=0){if(!(b&&b.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=st.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ne=Ne[Xe]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Ke=be.getBoundFramebuffer(N.READ_FRAMEBUFFER);be.bindFramebuffer(N.READ_FRAMEBUFFER,Ne);try{let ct=b.textures[Ce],vt=ct.format,Ye=ct.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ce);let yt=Yi(ct);if(yt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-Y&&ee>=0&&ee<=b.height-Z&&N.readPixels(z,ee,Y,Z,U.convert(vt),U.convert(Ye),Ie)}finally{be.bindFramebuffer(N.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(b,z,ee,Y,Z,Ie,Xe,Ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=st.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ne=Ne[Xe]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(z>=0&&z<=b.width-Y&&ee>=0&&ee<=b.height-Z){let Ke=be.getBoundFramebuffer(N.READ_FRAMEBUFFER);be.bindFramebuffer(N.READ_FRAMEBUFFER,Ne);let ct=b.textures[Ce],vt=ct.format,Ye=ct.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ce);let yt=Yi(ct);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,qt),N.bufferData(N.PIXEL_PACK_BUFFER,Ie.byteLength,N.STREAM_READ),N.readPixels(z,ee,Y,Z,U.convert(vt),U.convert(Ye),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(N.READ_FRAMEBUFFER,Ke);let kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await zh(N,kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,qt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ie),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(qt),N.deleteSync(kt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,ee=0){let Y=Math.pow(2,-ee),Z=Math.floor(b.image.width*Y),Ie=Math.floor(b.image.height*Y),Xe=z!==null?z.x:0,Ce=z!==null?z.y:0;ke.setTexture2D(b,0),be.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,ee,0,0,Xe,Ce,Z,Ie),be.unbindTexture()},this.copyTextureToTexture=function(b,z,ee=null,Y=null,Z=0,Ie=0){let Xe,Ce,Ne,Ke,ct,vt,Ye,yt,qt,kt=b.isCompressedTexture?b.mipmaps[Ie]:b.image;if(ee!==null)Xe=ee.max.x-ee.min.x,Ce=ee.max.y-ee.min.y,Ne=ee.isBox3?ee.max.z-ee.min.z:1,Ke=ee.min.x,ct=ee.min.y,vt=ee.isBox3?ee.min.z:0;else{let Et=Math.pow(2,-Z);Xe=Math.floor(b.width*Et),Ce=Math.floor(b.height*Et),b.isDataArrayTexture?Ne=kt.depth:b.isData3DTexture?Ne=Math.floor(kt.depth*Et):Ne=1,Ke=0,ct=0,vt=0}Y!==null?(Ye=Y.x,yt=Y.y,qt=Y.z):(Ye=0,yt=0,qt=0);let Ge=U.convert(z.format),ln=U.convert(z.type),qe;z.isData3DTexture?(ke.setTexture3D(z,0),qe=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ke.setTexture2DArray(z,0),qe=N.TEXTURE_2D_ARRAY):(ke.setTexture2D(z,0),qe=N.TEXTURE_2D),be.activeTexture(N.TEXTURE0),be.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),be.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),be.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let hn=be.getParameter(N.UNPACK_ROW_LENGTH),It=be.getParameter(N.UNPACK_IMAGE_HEIGHT),pi=be.getParameter(N.UNPACK_SKIP_PIXELS),Yt=be.getParameter(N.UNPACK_SKIP_ROWS),gs=be.getParameter(N.UNPACK_SKIP_IMAGES);be.pixelStorei(N.UNPACK_ROW_LENGTH,kt.width),be.pixelStorei(N.UNPACK_IMAGE_HEIGHT,kt.height),be.pixelStorei(N.UNPACK_SKIP_PIXELS,Ke),be.pixelStorei(N.UNPACK_SKIP_ROWS,ct),be.pixelStorei(N.UNPACK_SKIP_IMAGES,vt);let Jn=b.isDataArrayTexture||b.isData3DTexture,jn=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let Et=st.get(b),Bt=st.get(z),jt=st.get(Et.__renderTarget),Nt=st.get(Bt.__renderTarget);be.bindFramebuffer(N.READ_FRAMEBUFFER,jt.__webglFramebuffer),be.bindFramebuffer(N.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Kt=0;Kt<Ne;Kt++)Jn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,st.get(b).__webglTexture,Z,vt+Kt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,st.get(z).__webglTexture,Ie,qt+Kt)),N.blitFramebuffer(Ke,ct,Ke+Xe,ct+Ce,Ye,yt,Ye+Xe,yt+Ce,N.DEPTH_BUFFER_BIT,N.NEAREST);be.bindFramebuffer(N.READ_FRAMEBUFFER,null),be.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||st.has(b)){let Et=st.get(b),Bt=st.get(z);be.bindFramebuffer(N.READ_FRAMEBUFFER,X),be.bindFramebuffer(N.DRAW_FRAMEBUFFER,J);for(let jt=0;jt<Ne;jt++)Jn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.__webglTexture,Z,vt+jt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Et.__webglTexture,Z),jn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.__webglTexture,Ie,qt+jt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bt.__webglTexture,Ie),Z!==0?N.blitFramebuffer(Ke,ct,Ke+Xe,ct+Ce,Ye,yt,Ye+Xe,yt+Ce,N.COLOR_BUFFER_BIT,N.NEAREST):jn?N.copyTexSubImage3D(qe,Ie,Ye,yt,qt+jt,Ke,ct,Xe,Ce):N.copyTexSubImage2D(qe,Ie,Ye,yt,Ke,ct,Xe,Ce);be.bindFramebuffer(N.READ_FRAMEBUFFER,null),be.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else jn?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(qe,Ie,Ye,yt,qt,Xe,Ce,Ne,Ge,ln,kt.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(qe,Ie,Ye,yt,qt,kt.width,kt.height,Ne,Ge,kt.data):N.texSubImage3D(qe,Ie,Ye,yt,qt,Xe,Ce,Ne,Ge,ln,kt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ie,Ye,yt,Xe,Ce,Ge,ln,kt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ie,Ye,yt,kt.width,kt.height,Ge,kt.data):N.texSubImage2D(N.TEXTURE_2D,Ie,Ye,yt,Xe,Ce,Ge,ln,kt);be.pixelStorei(N.UNPACK_ROW_LENGTH,hn),be.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It),be.pixelStorei(N.UNPACK_SKIP_PIXELS,pi),be.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),be.pixelStorei(N.UNPACK_SKIP_IMAGES,gs),Ie===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&N.generateMipmap(qe),be.unbindTexture()},this.initRenderTarget=function(b){st.get(b).__webglFramebuffer===void 0&&ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ke.setTextureCube(b,0):b.isData3DTexture?ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ke.setTexture2DArray(b,0):ke.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){re=0,$=0,ue=null,be.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var Gi={A:{en:.969,k:[[[[.64,-.055],[.596,-.033],[.564,.116],[.38,.114],[.351,-.032],[.306,-.055],[.003,-.055],[-.022,-.049],[-.051,-.009],[.253,1.016],[.273,1.044],[.306,1.055],[.68,1.055],[.713,1.044],[.733,1.015],[1.008,-.011],[.978,-.049],[.954,-.055]]]],b:[[[[.64,0],[.611,.17],[.459,.173],[.332,.167],[.306,0],[.003,0],[.306,1],[.68,1],[.954,0]],[[.496,.723],[.478,.723],[.391,.396],[.478,.394],[.564,.396]]]],p:[{h:[[[.042,.13],[.236,.77],[.275,.696],[.32,.573],[.36,.437],[.286,.364],[.138,.216]]],d:[[1,0,0,0,0,0,0]],m:[.215,.449],a:.075},{h:[[[.003,0],[.003,0],[.042,.13],[.042,.13],[.042,.13],[.138,.216],[.138,.216],[.286,.364],[.36,.437],[.36,.437],[.36,.437],[.372,.396],[.372,.396],[.421,.27],[.421,.27],[.421,.27],[.459,.215],[.489,.172],[.489,.172],[.489,.172],[.459,.173],[.459,.173],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.306,0],[.306,0],[.306,0],[.003,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.242,.171],a:.099},{h:[[[.64,0],[.611,.17],[.489,.172],[.459,.215],[.477,.221],[.688,.323],[.837,.427],[.954,0]]],d:[[1,1,0,0,0,0,1,1]],m:[.748,.176],a:.113},{h:[[[.715,.874],[.837,.427],[.688,.323],[.477,.221],[.459,.215],[.421,.27],[.372,.396],[.36,.437],[.414,.49],[.418,.498],[.391,.396],[.478,.394],[.564,.396],[.51,.657],[.511,.659],[.66,.798]]],d:[[1,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0]],m:[.629,.505],a:.141},{h:[[[.236,.77],[.306,1],[.68,1],[.715,.874],[.66,.798],[.511,.659],[.51,.657],[.496,.723],[.478,.723],[.418,.498],[.414,.49],[.36,.437],[.32,.573],[.275,.696]]],d:[[1,1,1,0,0,1,1,1,1,1,0,0,0,0]],m:[.451,.804],a:.15}]},B:{en:.972,k:[[[[.863,.525],[.947,.446],[.983,.353],[.988,.287],[.976,.19],[.951,.13],[.914,.077],[.86,.03],[.731,-.029],[.524,-.063],[.09,-.055],[.044,-.025],[.053,.295],[.038,.999],[.065,1.047],[.61,1.054],[.732,1.031],[.833,.984],[.883,.942],[.925,.883],[.946,.826],[.956,.749],[.938,.637]],[[.562,.315],[.521,.34],[.436,.339],[.438,.251],[.543,.26],[.56,.278]],[[.446,.74],[.443,.645],[.493,.643],[.517,.656],[.53,.688],[.525,.723]]]],b:[[[[.928,.23],[.922,.203],[.913,.178],[.902,.154],[.888,.132],[.871,.112],[.852,.093],[.83,.076],[.806,.061],[.75,.035],[.718,.024],[.647,.007],[.608,.001],[.521,-.008],[.474,-.01],[.304,-.009],[.093,0],[.108,.294],[.093,1],[.539,1.002],[.604,.999],[.635,.996],[.691,.985],[.717,.978],[.764,.96],[.805,.936],[.84,.907],[.867,.874],[.877,.855],[.892,.815],[.897,.793],[.901,.745],[.9,.715],[.895,.686],[.887,.659],[.876,.633],[.862,.608],[.845,.585],[.825,.565],[.802,.546],[.776,.529],[.748,.515],[.802,.496],[.846,.472],[.87,.453],[.898,.421],[.918,.383],[.93,.339],[.934,.289],[.932,.259]],[[.619,.315],[.615,.333],[.61,.344],[.594,.363],[.572,.379],[.532,.396],[.382,.393],[.38,.325],[.385,.199],[.458,.194],[.496,.193],[.519,.196],[.54,.2],[.568,.211],[.583,.221],[.597,.233],[.611,.255],[.618,.281]],[[.393,.796],[.386,.592],[.502,.587],[.526,.597],[.552,.613],[.566,.628],[.576,.645],[.581,.659],[.585,.682],[.585,.711],[.582,.73],[.576,.746],[.567,.76],[.555,.771],[.54,.779],[.507,.788],[.463,.794]]]],p:[{h:[[[.093,0],[.093,0],[.098,.102],[.102,.17],[.102,.17],[.102,.17],[.168,.174],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.377,.312],[.377,.312],[.377,.312],[.381,.312],[.381,.312],[.381,.312],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.458,.194],[.458,.194],[.496,.193],[.496,.193],[.519,.196],[.519,.196],[.54,.2],[.54,.2],[.54,.2],[.557,.207],[.557,.207],[.557,.207],[.61,.114],[.61,.114],[.61,.114],[.624,.003],[.624,.003],[.624,.003],[.608,.001],[.608,.001],[.521,-.008],[.521,-.008],[.474,-.01],[.474,-.01],[.304,-.009],[.304,-.009],[.093,-0]]],d:[[1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.355,.102],a:.109},{h:[[[.928,.23],[.922,.203],[.913,.178],[.902,.154],[.888,.132],[.871,.112],[.852,.093],[.83,.076],[.806,.061],[.75,.035],[.718,.024],[.647,.007],[.624,.003],[.61,.114],[.557,.207],[.568,.211],[.583,.221],[.597,.233],[.611,.255],[.618,.281],[.619,.315],[.615,.333],[.61,.344],[.594,.363],[.579,.374],[.632,.399],[.808,.432],[.876,.445],[.898,.421],[.918,.383],[.93,.339],[.934,.289],[.932,.259]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1]],m:[.754,.236],a:.117},{h:[[[.579,.374],[.572,.379],[.532,.396],[.4,.393],[.396,.397],[.366,.477],[.509,.55],[.625,.655],[.727,.803],[.847,.899],[.867,.874],[.877,.855],[.892,.815],[.897,.793],[.901,.745],[.9,.715],[.895,.686],[.887,.659],[.876,.633],[.862,.608],[.845,.585],[.825,.565],[.802,.546],[.776,.529],[.748,.515],[.802,.496],[.846,.472],[.87,.453],[.876,.445],[.808,.432],[.632,.399]]],d:[[1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.686,.587],a:.131},{h:[[[.093,1],[.093,1],[.139,1],[.139,1],[.139,1],[.188,.894],[.188,.894],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.374,.624],[.374,.624],[.374,.624],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.366,.477],[.396,.397],[.396,.397],[.396,.397],[.396,.397],[.396,.397],[.4,.393],[.4,.393],[.4,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.392],[.382,.392],[.38,.325],[.38,.325],[.381,.312],[.381,.312],[.381,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.208,.176],[.208,.176],[.208,.176],[.168,.174],[.102,.17],[.102,.17],[.102,.17],[.108,.294],[.108,.294],[.093,1]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1]],m:[.214,.525],a:.159},{h:[[[.139,1],[.539,1.002],[.604,.999],[.635,.996],[.691,.985],[.717,.978],[.764,.96],[.805,.936],[.84,.907],[.847,.899],[.727,.803],[.625,.655],[.509,.55],[.366,.477],[.36,.493],[.374,.624],[.269,.695],[.188,.894]],[[.393,.796],[.386,.592],[.502,.587],[.526,.597],[.552,.613],[.566,.628],[.576,.645],[.581,.659],[.585,.682],[.585,.711],[.582,.73],[.576,.746],[.567,.76],[.555,.771],[.54,.779],[.507,.788],[.463,.794]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.473,.838],a:.169}]},C:{en:.794,k:[[[[.811,1.028],[.847,.991],[.848,.964],[.787,.698],[.725,.662],[.588,.704],[.471,.7],[.425,.65],[.409,.527],[.424,.392],[.469,.318],[.507,.3],[.576,.295],[.749,.327],[.816,.281],[.797,.007],[.784,-.023],[.757,-.041],[.67,-.061],[.477,-.071],[.332,-.049],[.21,-0],[.141,.048],[.062,.137],[.02,.216],[-.016,.341],[-.029,.49],[-.023,.595],[.007,.73],[.046,.815],[.095,.888],[.187,.973],[.348,1.047],[.445,1.066],[.598,1.07]]]],b:[[[[.794,.975],[.742,.73],[.722,.717],[.688,.733],[.65,.746],[.598,.759],[.559,.764],[.532,.765],[.496,.763],[.48,.76],[.451,.751],[.425,.738],[.414,.73],[.396,.71],[.388,.698],[.374,.671],[.369,.655],[.361,.618],[.356,.575],[.354,.527],[.356,.47],[.362,.42],[.371,.376],[.385,.339],[.393,.323],[.412,.295],[.435,.273],[.463,.257],[.479,.251],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.598,-.014],[.527,-.017],[.479,-.016],[.432,-.012],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.128,.14],[.107,.17],[.088,.201],[.072,.236],[.058,.272],[.046,.311],[.038,.353],[.031,.397],[.028,.443],[.026,.491],[.028,.54],[.032,.587],[.038,.632],[.048,.674],[.06,.714],[.075,.751],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.22,.929],[.253,.95],[.288,.967],[.325,.983],[.364,.995],[.406,1.005],[.45,1.011],[.496,1.016],[.544,1.017],[.597,1.015],[.648,1.01],[.698,1.002],[.747,.99]]]],p:[{h:[[[.529,-.017],[.527,-.017],[.479,-.016],[.432,-.012],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.14,.126],[.24,.204],[.355,.267],[.388,.27],[.385,.187],[.462,.097],[.526,-.014]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.334,.109],a:.057},{h:[[[.434,.275],[.435,.273],[.463,.257],[.479,.251],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.598,-.014],[.529,-.017],[.526,-.014],[.462,.097],[.385,.187],[.388,.27]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.592,.137],a:.082},{h:[[[.794,.975],[.742,.73],[.722,.717],[.688,.733],[.65,.746],[.598,.759],[.559,.764],[.532,.765],[.496,.763],[.48,.76],[.451,.751],[.425,.738],[.414,.73],[.396,.71],[.388,.698],[.374,.671],[.369,.655],[.361,.618],[.356,.575],[.354,.527],[.356,.47],[.362,.42],[.371,.376],[.385,.339],[.393,.323],[.412,.295],[.434,.275],[.388,.27],[.39,.322],[.298,.486],[.216,.59],[.234,.613],[.306,.709],[.375,.795],[.556,.933],[.706,1],[.747,.99]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1]],m:[.523,.766],a:.102},{h:[[[.078,.757],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.22,.929],[.253,.95],[.288,.967],[.325,.983],[.364,.995],[.406,1.005],[.45,1.011],[.496,1.016],[.544,1.017],[.597,1.015],[.648,1.01],[.698,1.002],[.706,1],[.556,.933],[.375,.795],[.306,.709],[.234,.613],[.216,.59],[.15,.672]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0]],m:[.323,.849],a:.102},{h:[[[.078,.757],[.078,.757],[.15,.672],[.15,.672],[.216,.59],[.298,.486],[.298,.486],[.298,.486],[.39,.322],[.39,.322],[.39,.322],[.388,.27],[.388,.27],[.388,.27],[.355,.267],[.355,.267],[.355,.267],[.355,.267],[.355,.267],[.24,.204],[.24,.204],[.24,.204],[.14,.126],[.14,.126],[.14,.126],[.128,.14],[.128,.14],[.107,.17],[.107,.17],[.088,.201],[.088,.201],[.072,.236],[.072,.236],[.058,.272],[.058,.272],[.046,.311],[.046,.311],[.038,.353],[.038,.353],[.031,.397],[.031,.397],[.028,.431],[.028,.443],[.028,.443],[.026,.491],[.026,.492],[.028,.54],[.028,.54],[.032,.587],[.032,.587],[.038,.632],[.038,.632],[.048,.674],[.048,.674],[.06,.714],[.06,.714],[.075,.751],[.075,.751],[.078,.757]]],d:[[1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.173,.413],a:.13}]},Ç:{en:.794,k:[[[[.349,-.117],[.359,-.055],[.248,-.019],[.141,.048],[.062,.137],[.006,.253],[-.023,.389],[-.027,.542],[-.015,.644],[.024,.772],[.069,.853],[.152,.946],[.223,.996],[.308,1.035],[.441,1.066],[.546,1.072],[.679,1.061],[.811,1.028],[.847,.991],[.848,.964],[.787,.698],[.726,.662],[.588,.705],[.49,.706],[.435,.67],[.412,.59],[.416,.429],[.435,.362],[.467,.318],[.509,.299],[.576,.295],[.749,.327],[.816,.281],[.797,.007],[.784,-.023],[.757,-.041],[.65,-.064],[.687,-.1],[.714,-.159],[.705,-.258],[.642,-.335],[.566,-.368],[.471,-.376],[.358,-.349],[.302,-.31],[.296,-.276],[.313,-.16]]]],b:[[[[.742,.73],[.722,.717],[.669,.74],[.639,.749],[.598,.759],[.569,.763],[.532,.765],[.48,.76],[.451,.751],[.437,.745],[.425,.738],[.405,.721],[.388,.698],[.374,.671],[.369,.655],[.358,.597],[.354,.552],[.356,.47],[.362,.42],[.371,.376],[.385,.339],[.402,.308],[.423,.284],[.435,.273],[.463,.257],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.62,-.012],[.551,-.017],[.543,-.065],[.602,-.098],[.621,-.111],[.641,-.129],[.655,-.153],[.662,-.175],[.663,-.203],[.656,-.234],[.647,-.253],[.626,-.278],[.608,-.292],[.576,-.308],[.551,-.316],[.523,-.32],[.478,-.321],[.434,-.316],[.406,-.308],[.378,-.298],[.351,-.284],[.368,-.168],[.38,-.164],[.399,-.179],[.419,-.191],[.44,-.2],[.462,-.206],[.473,-.207],[.486,-.205],[.494,-.199],[.497,-.19],[.496,-.178],[.486,-.166],[.402,-.121],[.423,-.01],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.128,.14],[.107,.17],[.088,.201],[.072,.236],[.058,.272],[.046,.311],[.038,.353],[.031,.397],[.028,.443],[.026,.491],[.028,.54],[.032,.587],[.038,.632],[.048,.674],[.06,.714],[.075,.751],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.22,.929],[.253,.95],[.288,.967],[.325,.983],[.364,.995],[.406,1.005],[.45,1.011],[.496,1.016],[.544,1.017],[.597,1.015],[.673,1.007],[.747,.99],[.794,.975]]]],p:[{h:[[[.464,.257],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.62,-.012],[.551,-.017],[.543,-.065],[.602,-.098],[.621,-.111],[.641,-.129],[.655,-.153],[.662,-.175],[.663,-.203],[.656,-.234],[.647,-.253],[.626,-.278],[.608,-.292],[.605,-.294],[.6,-.269],[.544,-.101],[.507,.041],[.477,.237]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.621,.071],a:.082},{h:[[[.032,.395],[.031,.397],[.028,.443],[.026,.491],[.028,.54],[.032,.587],[.038,.632],[.048,.674],[.06,.714],[.075,.751],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.192,.907],[.287,.755],[.328,.64],[.221,.531],[.093,.451]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.16,.655],a:.085},{h:[[[.032,.395],[.032,.395],[.093,.451],[.093,.451],[.093,.451],[.221,.531],[.221,.531],[.221,.531],[.328,.64],[.378,.691],[.378,.691],[.378,.691],[.385,.693],[.385,.693],[.385,.693],[.374,.671],[.374,.671],[.369,.655],[.369,.655],[.358,.597],[.358,.597],[.355,.565],[.354,.552],[.354,.552],[.356,.47],[.356,.47],[.362,.42],[.362,.42],[.371,.376],[.371,.376],[.385,.339],[.385,.339],[.385,.339],[.385,.338],[.385,.338],[.385,.338],[.375,.321],[.375,.321],[.375,.321],[.227,.214],[.227,.214],[.135,.133],[.135,.133],[.135,.133],[.128,.14],[.128,.14],[.107,.17],[.107,.17],[.088,.201],[.088,.201],[.072,.236],[.072,.236],[.058,.272],[.058,.272],[.046,.311],[.046,.311],[.038,.353],[.038,.353],[.032,.395]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.217,.38],a:.1},{h:[[[.385,.338],[.402,.308],[.423,.284],[.435,.273],[.463,.257],[.464,.257],[.477,.237],[.507,.041],[.544,-.101],[.6,-.269],[.605,-.294],[.576,-.308],[.551,-.316],[.523,-.32],[.478,-.321],[.434,-.316],[.406,-.308],[.378,-.298],[.351,-.284],[.368,-.168],[.38,-.164],[.399,-.179],[.419,-.191],[.44,-.2],[.462,-.206],[.473,-.207],[.486,-.205],[.494,-.199],[.497,-.19],[.496,-.178],[.486,-.166],[.402,-.121],[.423,-.01],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.135,.133],[.227,.214],[.375,.321]]],d:[[1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.401,.014],a:.128},{h:[[[.192,.907],[.192,.907],[.22,.929],[.22,.929],[.253,.95],[.253,.95],[.288,.967],[.288,.967],[.325,.983],[.325,.983],[.364,.995],[.364,.995],[.406,1.005],[.406,1.005],[.45,1.011],[.45,1.011],[.496,1.016],[.496,1.016],[.544,1.017],[.544,1.017],[.597,1.015],[.597,1.015],[.673,1.007],[.673,1.007],[.747,.99],[.747,.99],[.794,.975],[.794,.975],[.794,.975],[.78,.907],[.742,.73],[.742,.73],[.742,.73],[.722,.717],[.722,.717],[.722,.717],[.669,.74],[.669,.74],[.639,.749],[.639,.749],[.598,.759],[.598,.759],[.594,.759],[.569,.763],[.569,.763],[.532,.765],[.532,.765],[.532,.765],[.48,.76],[.48,.76],[.48,.76],[.451,.751],[.451,.751],[.437,.745],[.437,.745],[.425,.738],[.425,.738],[.425,.738],[.405,.721],[.405,.721],[.405,.721],[.388,.699],[.388,.698],[.388,.698],[.385,.693],[.385,.693],[.385,.693],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.328,.64],[.328,.64],[.328,.64],[.287,.755],[.287,.755],[.287,.755],[.192,.907]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.503,.869],a:.141}]},D:{en:1.028,k:[[[[1.055,.487],[1.032,.331],[.981,.199],[.902,.09],[.796,.008],[.673,-.043],[.525,-.067],[.33,-.067],[.063,-.046],[.038,.003],[.053,.295],[.045,1.027],[.092,1.055],[.589,1.06],[.717,1.041],[.828,.997],[.924,.923],[1.008,.798],[1.045,.675]],[[.622,.486],[.613,.606],[.59,.678],[.548,.707],[.456,.707],[.448,.278],[.545,.273],[.588,.298],[.61,.346]]]],b:[[[[1,.489],[.996,.439],[.989,.392],[.98,.347],[.967,.304],[.952,.265],[.934,.227],[.914,.192],[.89,.16],[.864,.13],[.835,.103],[.804,.078],[.771,.057],[.735,.038],[.697,.022],[.656,.009],[.613,-.001],[.568,-.008],[.52,-.012],[.47,-.014],[.332,-.012],[.093,0],[.108,.294],[.093,1],[.544,1.006],[.587,1.005],[.628,1.001],[.667,.995],[.704,.987],[.739,.976],[.772,.963],[.803,.947],[.832,.93],[.859,.909],[.883,.886],[.906,.861],[.926,.834],[.944,.805],[.959,.774],[.972,.74],[.983,.705],[.991,.667],[.997,.627],[1,.585],[1.002,.541]],[[.677,.487],[.673,.566],[.667,.615],[.662,.643],[.646,.689],[.636,.708],[.619,.73],[.605,.742],[.589,.751],[.562,.76],[.541,.764],[.483,.765],[.402,.759],[.391,.325],[.394,.229],[.487,.218],[.543,.217],[.556,.219],[.581,.226],[.593,.231],[.613,.245],[.631,.263],[.646,.287],[.653,.301],[.663,.333],[.674,.392],[.677,.439]]]],p:[{h:[[[.655,.308],[.663,.333],[.674,.392],[.677,.439],[.677,.487],[.673,.566],[.667,.615],[.662,.643],[.646,.689],[.64,.701],[.786,.803],[.872,.897],[.883,.886],[.906,.861],[.926,.834],[.944,.805],[.959,.774],[.972,.74],[.983,.705],[.991,.667],[.993,.654],[.874,.542],[.73,.397]]],d:[[1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.806,.643],a:.1},{h:[[[.238,1.002],[.544,1.006],[.587,1.005],[.628,1.001],[.667,.995],[.704,.987],[.739,.976],[.772,.963],[.803,.947],[.832,.93],[.859,.909],[.872,.897],[.786,.803],[.64,.701],[.636,.708],[.619,.73],[.605,.742],[.589,.751],[.562,.76],[.541,.764],[.483,.765],[.402,.759],[.398,.615],[.297,.818]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0]],m:[.536,.873],a:.136},{h:[[[.093,0],[.093,0],[.107,.273],[.107,.273],[.107,.273],[.223,.35],[.223,.35],[.223,.35],[.336,.457],[.336,.457],[.396,.505],[.396,.505],[.396,.505],[.391,.325],[.391,.325],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.487,.218],[.487,.218],[.491,.218],[.491,.218],[.491,.218],[.503,.152],[.523,.039],[.523,.039],[.523,.039],[.523,.039],[.55,-.01],[.55,-.01],[.55,-.01],[.52,-.012],[.52,-.012],[.47,-.014],[.47,-.014],[.344,-.012],[.332,-.012],[.332,-.012],[.093,-0]]],d:[[1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.301,.172],a:.141},{h:[[[.107,.273],[.108,.294],[.093,1],[.238,1.002],[.297,.818],[.398,.615],[.396,.505],[.336,.457],[.223,.35]]],d:[[1,1,1,0,0,1,0,0,0]],m:[.216,.651],a:.15},{h:[[[.491,.218],[.491,.218],[.543,.217],[.543,.217],[.543,.217],[.556,.219],[.556,.219],[.581,.226],[.581,.226],[.581,.226],[.582,.226],[.593,.231],[.593,.231],[.593,.231],[.613,.245],[.613,.245],[.613,.245],[.631,.263],[.631,.263],[.631,.263],[.646,.287],[.646,.287],[.653,.301],[.653,.301],[.655,.308],[.655,.308],[.655,.308],[.73,.397],[.73,.397],[.874,.542],[.874,.542],[.993,.654],[.993,.654],[.993,.654],[.997,.627],[.997,.627],[1,.585],[1,.585],[1.002,.541],[1.002,.541],[1,.489],[1,.489],[.996,.439],[.996,.439],[.989,.392],[.989,.392],[.98,.347],[.98,.347],[.967,.304],[.967,.304],[.952,.265],[.952,.265],[.934,.227],[.934,.227],[.914,.192],[.914,.192],[.89,.16],[.89,.16],[.864,.13],[.864,.13],[.835,.103],[.835,.103],[.804,.078],[.804,.078],[.771,.057],[.771,.057],[.735,.038],[.735,.038],[.697,.022],[.697,.022],[.656,.009],[.656,.009],[.613,-.001],[.613,-.001],[.568,-.008],[.568,-.008],[.55,-.01],[.55,-.01],[.55,-.01],[.523,.039],[.523,.039],[.523,.039],[.503,.152],[.491,.218]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.775,.269],a:.159}]},E:{en:.836,k:[[[[.797,.302],[.842,.281],[.871,.221],[.852,-.005],[.824,-.048],[.064,-.047],[.038,.003],[.053,.295],[.038,.999],[.065,1.047],[.81,1.055],[.853,1.034],[.882,.973],[.862,.748],[.832,.704],[.456,.707],[.455,.676],[.736,.676],[.773,.638],[.784,.6],[.757,.348],[.71,.324],[.446,.328],[.447,.293]]]],b:[[[[.799,.247],[.816,.226],[.798,0],[.093,0],[.108,.294],[.093,1],[.81,1],[.827,.978],[.807,.753],[.561,.762],[.402,.762],[.399,.621],[.552,.621],[.713,.626],[.73,.604],[.711,.379],[.532,.383],[.393,.383],[.391,.325],[.394,.238],[.543,.238]]]],p:[{h:[[[.441,.621],[.441,.621],[.552,.621],[.552,.621],[.713,.626],[.713,.626],[.713,.626],[.73,.604],[.73,.604],[.73,.604],[.728,.584],[.711,.379],[.711,.379],[.711,.379],[.571,.382],[.571,.382],[.571,.382],[.561,.417],[.561,.417],[.561,.417],[.561,.417],[.526,.472],[.465,.569],[.465,.569],[.441,.621]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.611,.517],a:.052},{h:[[[.1,.131],[.1,.131],[.108,.294],[.108,.294],[.108,.323],[.108,.323],[.108,.323],[.215,.384],[.215,.384],[.215,.384],[.29,.454],[.29,.454],[.29,.454],[.29,.454],[.29,.454],[.363,.607],[.363,.607],[.363,.607],[.399,.632],[.399,.632],[.399,.632],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.441,.621],[.441,.621],[.441,.621],[.465,.569],[.465,.569],[.526,.472],[.561,.417],[.561,.417],[.561,.417],[.571,.382],[.571,.382],[.571,.382],[.532,.383],[.532,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.391,.329],[.391,.329],[.391,.329],[.336,.244],[.336,.244],[.336,.244],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.118,.181],[.118,.181],[.118,.181],[.118,.181],[.1,.131]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.327,.39],a:.09},{h:[[[.169,1],[.169,1],[.81,1],[.81,1],[.81,1],[.827,.978],[.827,.978],[.827,.978],[.818,.875],[.807,.753],[.807,.753],[.807,.753],[.6,.761],[.561,.762],[.561,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.401,.712],[.401,.712],[.401,.712],[.374,.772],[.374,.772],[.374,.772],[.374,.772],[.276,.886],[.276,.886],[.169,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.545,.888],a:.13},{h:[[[.108,.323],[.093,1],[.169,1],[.276,.886],[.374,.772],[.401,.712],[.399,.632],[.363,.607],[.29,.454],[.215,.384]]],d:[[1,1,0,0,0,1,0,0,0,0]],m:[.216,.675],a:.137},{h:[[[.093,0],[.093,0],[.1,.131],[.1,.131],[.1,.131],[.118,.181],[.119,.181],[.119,.181],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.391,.329],[.391,.329],[.391,.329],[.391,.325],[.391,.325],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.543,.238],[.543,.238],[.659,.242],[.799,.247],[.799,.247],[.799,.247],[.816,.226],[.816,.226],[.816,.226],[.803,.069],[.798,0],[.798,0],[.798,0],[.093,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.465,.119],a:.166}]},F:{en:.743,k:[[[[.455,.707],[.454,.638],[.68,.642],[.705,.637],[.742,.6],[.753,.561],[.726,.31],[.679,.285],[.448,.29],[.458,.002],[.431,-.047],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.76,1.055],[.804,1.034],[.832,.973],[.803,.722],[.755,.698]]]],b:[[[[.402,.762],[.397,.583],[.502,.583],[.682,.587],[.699,.566],[.68,.34],[.481,.345],[.391,.345],[.403,0],[.093,0],[.108,.294],[.093,1],[.76,1],[.777,.978],[.757,.753],[.51,.762]]]],p:[{h:[[[.434,.583],[.434,.583],[.502,.583],[.502,.583],[.682,.587],[.682,.587],[.682,.587],[.699,.566],[.699,.566],[.699,.566],[.698,.557],[.68,.34],[.68,.34],[.68,.34],[.511,.344],[.511,.344],[.511,.344],[.497,.376],[.497,.376],[.49,.402],[.448,.537],[.434,.583]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.58,.472],a:.053},{h:[[[.393,.295],[.403,0],[.093,0],[.098,.108],[.209,.233]]],d:[[1,1,1,0,0]],m:[.266,.12],a:.069},{h:[[[.098,.108],[.098,.108],[.108,.294],[.108,.294],[.107,.355],[.107,.355],[.107,.355],[.141,.396],[.141,.396],[.141,.396],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.361,.575],[.361,.575],[.361,.575],[.397,.593],[.397,.593],[.397,.593],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.434,.583],[.434,.583],[.434,.583],[.448,.537],[.448,.537],[.49,.402],[.497,.376],[.497,.376],[.511,.344],[.511,.344],[.511,.344],[.481,.345],[.481,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.393,.295],[.393,.295],[.393,.295],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.098,.108]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.295,.371],a:.084},{h:[[[.368,1],[.368,1],[.76,1],[.76,1],[.76,1],[.777,.978],[.777,.978],[.777,.978],[.76,.787],[.757,.753],[.757,.753],[.757,.753],[.712,.754],[.51,.762],[.51,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.4,.695],[.4,.695],[.4,.695],[.387,.738],[.387,.738],[.387,.738],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.368,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.589,.88],a:.087},{h:[[[.4,.695],[.397,.593],[.361,.575],[.263,.435],[.141,.396],[.107,.355],[.093,1],[.368,1],[.437,.901],[.387,.738]]],d:[[1,0,0,0,0,1,1,0,0,0]],m:[.241,.73],a:.164}]},G:{en:.921,k:[[[[.544,.27],[.54,.438],[.565,.485],[.874,.514],[.904,.508],[.926,.487],[.933,.457],[.928,.049],[.918,.017],[.891,-.003],[.706,-.055],[.467,-.072],[.287,-.039],[.142,.043],[.04,.17],[-.017,.337],[-.029,.478],[-.023,.584],[.03,.775],[.077,.854],[.167,.947],[.248,.999],[.378,1.048],[.482,1.066],[.627,1.071],[.782,1.055],[.897,1.023],[.919,1.008],[.933,.958],[.866,.684],[.837,.647],[.765,.647],[.629,.703],[.555,.714],[.48,.71],[.433,.678],[.407,.554],[.407,.435],[.424,.329],[.46,.283]]]],b:[[[[.879,.971],[.813,.697],[.788,.697],[.744,.718],[.69,.741],[.643,.756],[.608,.764],[.558,.769],[.518,.769],[.469,.764],[.439,.755],[.415,.742],[.402,.729],[.385,.706],[.371,.676],[.365,.652],[.357,.609],[.352,.557],[.351,.495],[.352,.432],[.359,.363],[.371,.311],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.515,.216],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.802,.025],[.73,.006],[.694,-.002],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.176,.086],[.15,.111],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.046,.305],[.037,.345],[.031,.388],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.236,.929],[.271,.95],[.309,.967],[.35,.983],[.393,.995],[.439,1.005],[.487,1.011],[.537,1.016],[.623,1.017],[.687,1.013],[.775,1],[.829,.987]]]],p:[{h:[[[.351,.479],[.352,.432],[.359,.363],[.371,.311],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.494,.218],[.43,.174],[.278,.137],[.196,.07],[.176,.086],[.15,.111],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.047,.301],[.057,.323],[.267,.399]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,0,0,0]],m:[.246,.255],a:.085},{h:[[[.595,.439],[.595,.439],[.868,.458],[.878,.459],[.878,.459],[.878,.459],[.873,.323],[.873,.323],[.873,.049],[.873,.049],[.873,.049],[.806,.026],[.806,.026],[.806,.026],[.771,.071],[.771,.071],[.771,.071],[.617,.215],[.617,.215],[.617,.215],[.599,.271],[.599,.271],[.599,.271],[.598,.283],[.595,.439]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.753,.275],a:.093},{h:[[[.494,.218],[.515,.216],[.553,.215],[.6,.221],[.599,.271],[.617,.215],[.771,.071],[.806,.026],[.802,.025],[.73,.006],[.694,-.002],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.196,.07],[.278,.137],[.43,.174]]],d:[[1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.509,.087],a:.094},{h:[[[.375,.683],[.371,.676],[.365,.652],[.357,.609],[.352,.557],[.351,.495],[.351,.479],[.267,.399],[.057,.323],[.047,.301],[.046,.305],[.037,.345],[.031,.388],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.204,.906],[.31,.785],[.369,.693]]],d:[[1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1]],m:[.189,.597],a:.139},{h:[[[.204,.906],[.204,.906],[.236,.929],[.236,.929],[.271,.95],[.271,.95],[.309,.967],[.309,.967],[.35,.983],[.35,.983],[.393,.995],[.393,.995],[.439,1.005],[.439,1.005],[.487,1.011],[.487,1.011],[.537,1.016],[.537,1.016],[.623,1.017],[.623,1.017],[.687,1.013],[.687,1.013],[.775,1],[.775,1],[.829,.987],[.829,.987],[.857,.978],[.879,.971],[.879,.971],[.879,.971],[.813,.697],[.813,.697],[.813,.697],[.788,.697],[.788,.697],[.788,.697],[.744,.718],[.744,.718],[.69,.741],[.69,.741],[.643,.756],[.643,.756],[.623,.76],[.608,.764],[.608,.764],[.558,.769],[.558,.769],[.518,.769],[.518,.769],[.469,.764],[.469,.764],[.469,.764],[.439,.755],[.439,.755],[.439,.755],[.415,.742],[.415,.742],[.415,.742],[.402,.729],[.402,.729],[.402,.729],[.385,.706],[.385,.706],[.385,.706],[.375,.683],[.375,.683],[.375,.683],[.369,.693],[.369,.693],[.31,.784],[.31,.785],[.204,.906]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[.566,.875],a:.152}]},Ğ:{en:.921,k:[[[[.429,1.059],[.361,1.079],[.299,1.115],[.254,1.155],[.206,1.224],[.179,1.303],[.249,1.422],[.269,1.44],[.337,1.446],[.36,1.441],[.425,1.387],[.514,1.369],[.595,1.387],[.656,1.441],[.748,1.44],[.829,1.329],[.834,1.276],[.758,1.154],[.703,1.108],[.627,1.071],[.787,1.054],[.919,1.008],[.933,.958],[.866,.684],[.837,.647],[.788,.642],[.599,.709],[.521,.714],[.448,.697],[.423,.657],[.412,.602],[.414,.372],[.445,.293],[.486,.275],[.544,.27],[.54,.438],[.565,.485],[.874,.514],[.904,.508],[.926,.487],[.933,.457],[.928,.049],[.918,.017],[.891,-.003],[.741,-.048],[.593,-.071],[.464,-.072],[.329,-.052],[.243,-.021],[.142,.043],[.082,.105],[.021,.208],[-.016,.334],[-.029,.481],[-.014,.638],[.03,.775],[.102,.885],[.171,.95],[.29,1.019]]]],b:[[[[.879,.971],[.813,.697],[.788,.697],[.744,.718],[.69,.741],[.643,.756],[.608,.764],[.558,.769],[.518,.769],[.469,.764],[.439,.755],[.415,.742],[.402,.729],[.385,.706],[.371,.676],[.365,.652],[.357,.609],[.352,.557],[.351,.495],[.352,.432],[.359,.363],[.371,.311],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.515,.216],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.802,.025],[.73,.006],[.694,-.002],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.176,.086],[.15,.111],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.046,.305],[.037,.345],[.031,.388],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.236,.929],[.271,.95],[.309,.967],[.35,.983],[.393,.995],[.439,1.005],[.487,1.011],[.537,1.016],[.623,1.017],[.687,1.013],[.775,1],[.829,.987]]],[[[.784,1.298],[.768,1.263],[.739,1.216],[.716,1.19],[.676,1.156],[.631,1.131],[.597,1.119],[.543,1.109],[.504,1.107],[.447,1.111],[.412,1.119],[.38,1.131],[.335,1.156],[.297,1.19],[.275,1.216],[.256,1.247],[.233,1.298],[.295,1.391],[.337,1.391],[.354,1.37],[.375,1.353],[.4,1.338],[.428,1.327],[.469,1.317],[.515,1.314],[.556,1.317],[.594,1.327],[.621,1.338],[.644,1.353],[.664,1.37],[.68,1.391],[.722,1.391]]]],p:[{h:[[[.365,.654],[.365,.652],[.359,.62],[.347,.619],[.202,.565],[.029,.411],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.205,.907],[.299,.756],[.359,.667]]],d:[[1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1]],m:[.172,.669],a:.083},{h:[[[.372,.31],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.515,.216],[.551,.215],[.574,.142],[.658,.032],[.654,-.008],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.176,.086],[.15,.111],[.132,.131],[.254,.219]]],d:[[1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0]],m:[.403,.114],a:.099},{h:[[[.359,.62],[.357,.609],[.352,.557],[.351,.495],[.352,.432],[.359,.363],[.371,.311],[.372,.31],[.254,.219],[.132,.131],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.046,.305],[.037,.345],[.031,.388],[.029,.411],[.202,.565],[.347,.619]]],d:[[1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.208,.378],a:.105},{h:[[[.551,.215],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.802,.025],[.73,.006],[.694,-.002],[.654,-.008],[.658,.032],[.574,.142]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.734,.237],a:.119},{h:[[[.205,.907],[.205,.907],[.236,.929],[.236,.929],[.271,.95],[.271,.95],[.309,.967],[.309,.967],[.35,.983],[.35,.983],[.393,.995],[.393,.995],[.439,1.005],[.439,1.005],[.487,1.011],[.487,1.011],[.537,1.016],[.537,1.016],[.623,1.017],[.623,1.017],[.687,1.013],[.687,1.013],[.775,1],[.775,1],[.829,.987],[.829,.987],[.879,.971],[.879,.971],[.879,.971],[.844,.823],[.813,.697],[.813,.697],[.813,.697],[.788,.697],[.788,.697],[.788,.697],[.744,.718],[.744,.718],[.732,.723],[.69,.741],[.69,.741],[.643,.756],[.643,.756],[.608,.764],[.608,.764],[.558,.769],[.558,.769],[.518,.769],[.518,.769],[.469,.764],[.469,.764],[.469,.764],[.439,.755],[.439,.755],[.439,.755],[.415,.742],[.415,.742],[.415,.742],[.402,.729],[.402,.729],[.402,.729],[.385,.706],[.385,.706],[.385,.706],[.371,.676],[.371,.676],[.365,.654],[.365,.654],[.365,.654],[.359,.667],[.359,.667],[.299,.756],[.299,.756],[.205,.907]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[.558,.871],a:.157},{h:[[[.784,1.298],[.768,1.263],[.739,1.216],[.716,1.19],[.676,1.156],[.631,1.131],[.597,1.119],[.543,1.109],[.504,1.107],[.447,1.111],[.412,1.119],[.38,1.131],[.335,1.156],[.297,1.19],[.275,1.216],[.256,1.247],[.233,1.298],[.295,1.391],[.337,1.391],[.354,1.37],[.375,1.353],[.4,1.338],[.428,1.327],[.469,1.317],[.515,1.314],[.556,1.317],[.594,1.327],[.621,1.338],[.644,1.353],[.664,1.37],[.68,1.391],[.722,1.391]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.507,1.247],a:.104}]},H:{en:1.099,k:[[[[.46,.316],[.472,.002],[.445,-.047],[.107,-.055],[.058,-.026],[.067,.295],[.059,1.027],[.107,1.055],[.45,1.047],[.477,.999],[.469,.675],[.569,.673],[.655,.675],[.648,.999],[.675,1.047],[1.046,1.047],[1.074,.999],[1.057,.325],[1.062,-.026],[1.014,-.055],[.675,-.047],[.648,.003],[.663,.317]]]],b:[[[[1.002,.325],[1.014,0],[.703,0],[.719,.294],[.717,.371],[.55,.374],[.406,.369],[.405,.325],[.417,0],[.107,0],[.122,.294],[.107,1],[.422,1],[.413,.621],[.569,.618],[.711,.621],[.703,1],[1.019,1]]]],p:[{h:[[[.703,0],[.703,0],[.703,0],[.703,0],[.717,.262],[.719,.294],[.719,.294],[.719,.294],[.719,.294],[.718,.345],[.718,.345],[.718,.345],[.718,.345],[.718,.345],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.893,.395],[.893,.395],[.893,.395],[1.004,.41],[1.004,.41],[1.004,.41],[1.002,.325],[1.002,.325],[1.008,.159],[1.008,.159],[1.008,.159],[1.008,.159],[1.014,0],[1.014,0],[1.014,0],[1.014,0],[1.014,0],[.703,0]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.867,.182],a:.108},{h:[[[.121,.276],[.122,.294],[.11,.836],[.251,.72],[.382,.585],[.504,.551],[.441,.435],[.263,.353]]],d:[[1,1,0,0,0,0,0,0]],m:[.25,.533],a:.112},{h:[[[.107,0],[.107,0],[.121,.276],[.121,.276],[.121,.276],[.263,.353],[.263,.353],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.504,.551],[.504,.551],[.504,.551],[.603,.524],[.603,.524],[.603,.524],[.699,.371],[.699,.371],[.699,.371],[.55,.374],[.55,.374],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.406,.369],[.406,.369],[.406,.369],[.406,.369],[.406,.369],[.405,.325],[.405,.325],[.413,.114],[.417,0],[.417,0],[.417,0],[.107,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.338,.239],a:.136},{h:[[[.773,.306],[.718,.345],[.717,.371],[.699,.371],[.603,.524],[.504,.551],[.517,.576],[.709,.618],[.793,.735],[.913,.772],[1.013,.864],[1.015,.864],[1.004,.41],[.893,.395]]],d:[[0,1,1,0,0,0,0,0,0,0,1,1,0,0]],m:[.83,.558],a:.138},{h:[[[.11,.836],[.107,1],[.422,1],[.413,.621],[.569,.618],[.711,.621],[.703,1],[1.019,1],[1.015,.864],[1.013,.864],[.913,.772],[.793,.735],[.709,.618],[.517,.576],[.504,.551],[.382,.585],[.251,.72]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0]],m:[.537,.84],a:.178}]},I:{en:.505,k:[[[[.446,.325],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047],[.408,1.055],[.456,1.027]]]],b:[[[[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1]]]],p:[{h:[[[.103,.524],[.093,1],[.182,1],[.152,.897],[.212,.723],[.274,.644],[.109,.526]]],d:[[1,1,0,0,0,0,1]],m:[.152,.748],a:.044},{h:[[[.391,.325],[.396,.181],[.303,.334],[.308,.502],[.285,.63],[.274,.644],[.277,.646],[.351,.751],[.402,.777]]],d:[[1,0,0,0,0,0,0,0,1]],m:[.352,.509],a:.046},{h:[[[.182,1],[.408,1],[.402,.777],[.351,.751],[.277,.646],[.274,.644],[.212,.723],[.152,.897]]],d:[[1,1,0,0,0,0,0,0]],m:[.286,.858],a:.066},{h:[[[.396,.181],[.403,0],[.093,0],[.108,.294],[.103,.524],[.109,.526],[.274,.644],[.285,.63],[.308,.502],[.303,.334]]],d:[[1,1,1,1,1,0,0,0,0,0]],m:[.23,.264],a:.142}]},İ:{en:.505,k:[[[[.142,1.055],[.082,1.106],[.049,1.182],[.047,1.274],[.074,1.355],[.132,1.415],[.198,1.444],[.3,1.447],[.371,1.42],[.407,1.389],[.439,1.337],[.454,1.217],[.422,1.123],[.345,1.055],[.436,1.047],[.463,.999],[.446,.325],[.458,.002],[.432,-.047],[.403,-.055],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047]]]],b:[[[[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1]]],[[[.4,1.249],[.399,1.22],[.394,1.194],[.385,1.171],[.374,1.15],[.35,1.123],[.331,1.109],[.309,1.099],[.285,1.092],[.258,1.089],[.217,1.09],[.193,1.094],[.161,1.107],[.144,1.119],[.123,1.142],[.108,1.172],[.102,1.195],[.099,1.235],[.101,1.263],[.106,1.289],[.12,1.324],[.133,1.343],[.16,1.368],[.18,1.38],[.216,1.392],[.257,1.396],[.295,1.392],[.317,1.386],[.346,1.371],[.37,1.349],[.387,1.321],[.397,1.288]]]],p:[{h:[[[.104,.497],[.093,1],[.123,1],[.178,.834],[.241,.706],[.237,.553],[.239,.544],[.231,.539]]],d:[[1,1,0,0,0,0,0,0]],m:[.156,.712],a:.049},{h:[[[.391,.325],[.403,0],[.38,0],[.335,.212],[.279,.364],[.239,.544],[.377,.634],[.399,.641]]],d:[[1,1,0,0,0,0,0,1]],m:[.342,.383],a:.054},{h:[[[.123,1],[.408,1],[.399,.641],[.377,.634],[.239,.544],[.237,.553],[.241,.706],[.178,.834]]],d:[[1,1,0,0,0,0,0,0]],m:[.292,.82],a:.085},{h:[[[.38,0],[.093,0],[.108,.294],[.104,.497],[.231,.539],[.239,.544],[.279,.364],[.335,.212]]],d:[[1,1,1,0,0,0,0,0]],m:[.213,.228],a:.11},{h:[[[.4,1.249],[.399,1.22],[.394,1.194],[.385,1.171],[.374,1.15],[.35,1.123],[.331,1.109],[.309,1.099],[.285,1.092],[.258,1.089],[.217,1.09],[.193,1.094],[.161,1.107],[.144,1.119],[.123,1.142],[.108,1.172],[.102,1.195],[.099,1.235],[.101,1.263],[.106,1.289],[.12,1.324],[.133,1.343],[.16,1.368],[.18,1.38],[.216,1.392],[.257,1.396],[.295,1.392],[.317,1.386],[.346,1.371],[.37,1.349],[.387,1.321],[.397,1.288]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.25,1.242],a:.075}]},J:{en:.56,k:[[[[.518,1.027],[.51,.152],[.498,.075],[.471,.001],[.424,-.068],[.36,-.123],[.249,-.182],[.125,-.226],[.076,-.217],[-.027,-.014],[-.019,.039],[.098,.13],[.115,.203],[.105,.725],[.006,.727],[-.031,.762],[-.044,.801],[-.032,1.003],[-.003,1.048],[.47,1.055]]]],b:[[[[.453,.329],[.456,.192],[.455,.154],[.451,.119],[.444,.086],[.435,.056],[.423,.028],[.409,.002],[.38,-.034],[.357,-.056],[.331,-.077],[.301,-.096],[.266,-.114],[.227,-.132],[.159,-.157],[.108,-.173],[.028,-.014],[.028,.011],[.057,.026],[.095,.05],[.115,.066],[.132,.083],[.144,.1],[.154,.119],[.162,.139],[.167,.162],[.17,.201],[.17,.298],[.159,.782],[.028,.777],[.011,.798],[.023,1],[.47,1]]]],p:[{h:[[[.453,.329],[.456,.192],[.455,.154],[.451,.119],[.449,.108],[.438,.215],[.383,.324],[.36,.513],[.321,.568],[.328,.575],[.418,.68],[.463,.729]]],d:[[1,1,1,1,0,0,0,0,0,0,0,1]],m:[.414,.475],a:.039},{h:[[[.167,.418],[.159,.782],[.028,.777],[.011,.798],[.023,1],[.155,1],[.17,.976],[.256,.763],[.285,.62],[.321,.568],[.168,.419]]],d:[[1,1,1,1,1,0,0,0,0,0,1]],m:[.163,.757],a:.077},{h:[[[.155,1],[.47,1],[.463,.729],[.418,.68],[.328,.575],[.321,.568],[.285,.62],[.256,.763],[.17,.976]]],d:[[1,1,0,0,0,0,0,0,0]],m:[.34,.834],a:.086},{h:[[[.449,.108],[.444,.086],[.435,.056],[.423,.028],[.409,.002],[.38,-.034],[.357,-.056],[.331,-.077],[.301,-.096],[.266,-.114],[.227,-.132],[.159,-.157],[.108,-.173],[.028,-.014],[.028,.011],[.057,.026],[.095,.05],[.115,.066],[.132,.083],[.144,.1],[.154,.119],[.162,.139],[.167,.162],[.17,.201],[.17,.298],[.167,.418],[.168,.419],[.321,.568],[.36,.513],[.383,.324],[.438,.215]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.262,.156],a:.169}]},K:{en:.971,k:[[[[.449,.245],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.045,1.027],[.093,1.055],[.436,1.047],[.463,.999],[.457,.784],[.612,1.047],[.641,1.055],[.997,1.047],[1.017,1.027],[1.016,.971],[.741,.528],[1.044,.098],[1.054,.057],[1.035,-.007],[1.006,-.023],[.815,-.058],[.693,-.073],[.66,-.067],[.605,-.027]]]],b:[[[[1,.065],[.995,.031],[.899,.012],[.806,-.004],[.686,-.019],[.652,0],[.509,.25],[.394,.459],[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1],[.397,.583],[.589,.892],[.641,1],[.969,1],[.675,.527],[.764,.392],[.828,.3],[.894,.207]]]],p:[{h:[[[.104,.491],[.104,.491],[.198,.614],[.198,.614],[.302,.735],[.302,.735],[.302,.735],[.365,.767],[.402,.786],[.402,.786],[.402,.786],[.397,.586],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.399,.585],[.399,.585],[.399,.585],[.507,.47],[.507,.47],[.507,.47],[.444,.424],[.444,.424],[.444,.424],[.416,.418],[.416,.418],[.416,.418],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.393,.414],[.393,.414],[.393,.414],[.206,.374],[.206,.374],[.206,.374],[.206,.374],[.11,.322],[.11,.322],[.11,.322],[.108,.321],[.108,.321],[.108,.321],[.104,.491]]],d:[[1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1]],m:[.288,.53],a:.094},{h:[[[.093,1],[.093,1],[.408,1],[.408,1],[.408,1],[.402,.786],[.402,.786],[.402,.786],[.365,.767],[.302,.735],[.302,.735],[.302,.735],[.302,.735],[.302,.735],[.198,.614],[.198,.614],[.104,.491],[.104,.491],[.104,.491],[.093,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1]],m:[.228,.821],a:.103},{h:[[[.393,.414],[.391,.325],[.403,0],[.093,0],[.108,.294],[.108,.321],[.11,.322],[.206,.374]]],d:[[1,1,1,1,1,1,0,0]],m:[.254,.187],a:.111},{h:[[[.399,.585],[.399,.585],[.589,.892],[.589,.892],[.631,.978],[.641,1],[.641,1],[.641,1],[.969,1],[.969,1],[.969,1],[.714,.589],[.714,.589],[.714,.589],[.631,.561],[.631,.561],[.631,.561],[.631,.561],[.507,.47],[.507,.47],[.507,.47],[.399,.585]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.667,.767],a:.146},{h:[[[.416,.418],[.416,.418],[.444,.424],[.444,.424],[.444,.424],[.444,.424],[.444,.424],[.507,.47],[.631,.561],[.631,.561],[.631,.561],[.714,.589],[.714,.589],[.714,.589],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.764,.392],[.764,.392],[.828,.3],[.828,.3],[.894,.207],[.894,.207],[1,.065],[1,.065],[1,.065],[.995,.031],[.995,.031],[.995,.031],[.899,.012],[.899,.012],[.806,-.004],[.806,-.004],[.705,-.016],[.686,-.019],[.686,-.019],[.686,-.019],[.652,-0],[.652,0],[.652,0],[.509,.25],[.509,.25],[.416,.418]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.697,.245],a:.174}]},L:{en:.699,k:[[[[.742,.266],[.753,.227],[.735,-.004],[.706,-.048],[.085,-.055],[.036,-.026],[.045,.295],[.03,.999],[.057,1.047],[.4,1.055],[.448,1.027],[.439,.308],[.682,.308],[.706,.303]]]],b:[[[[.699,.232],[.68,0],[.085,0],[.1,.294],[.085,1],[.4,1],[.383,.325],[.386,.253],[.682,.253]]]],p:[{h:[[[.699,.232],[.68,0],[.449,0],[.458,.103],[.426,.248],[.423,.253],[.682,.253]]],d:[[1,1,0,0,1,1,1]],m:[.568,.13],a:.062},{h:[[[.171,1],[.4,1],[.39,.577],[.314,.555],[.299,.542],[.29,.689],[.225,.824],[.175,.972]]],d:[[1,1,0,0,0,0,0,0]],m:[.312,.82],a:.066},{h:[[[.085,0],[.085,0],[.089,.085],[.089,.085],[.089,.085],[.126,.122],[.126,.122],[.126,.122],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.316,.269],[.316,.269],[.316,.269],[.371,.321],[.384,.333],[.384,.333],[.384,.333],[.383,.325],[.383,.325],[.384,.304],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.423,.253],[.423,.253],[.423,.253],[.426,.248],[.426,.248],[.426,.248],[.458,.103],[.458,.103],[.458,.103],[.449,0],[.449,0],[.449,0],[.085,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.303,.108],a:.069},{h:[[[.089,.085],[.089,.085],[.1,.294],[.1,.294],[.098,.384],[.098,.384],[.098,.384],[.137,.397],[.137,.397],[.137,.397],[.137,.397],[.137,.397],[.299,.542],[.314,.555],[.314,.555],[.314,.555],[.39,.577],[.39,.577],[.39,.577],[.384,.333],[.384,.333],[.384,.333],[.371,.321],[.316,.269],[.316,.269],[.316,.269],[.316,.269],[.316,.269],[.254,.128],[.254,.128],[.254,.128],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.089,.085]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.24,.331],a:.088},{h:[[[.098,.384],[.085,1],[.171,1],[.175,.972],[.225,.824],[.29,.689],[.299,.542],[.137,.397]]],d:[[1,1,0,0,0,0,0,0]],m:[.172,.686],a:.089}]},M:{en:1.246,k:[[[[.368,.309],[.345,-.029],[.298,-.055],[.011,-.047],[-.009,-.024],[-.015,.005],[.092,1.031],[.138,1.055],[.519,1.049],[.548,1.011],[.624,.678],[.71,1.012],[.74,1.05],[1.116,1.055],[1.162,1.03],[1.251,.004],[1.245,-.025],[1.225,-.047],[.924,-.055],[.877,-.028],[.86,.327],[.772,.076],[.752,.049],[.72,.039],[.487,.039],[.454,.05],[.434,.079]]]],b:[[[[1.196,0],[.924,0],[.917,.303],[.9,.555],[.881,.555],[.72,.094],[.487,.094],[.354,.555],[.335,.555],[.314,.332],[.298,0],[.04,0],[.138,1],[.495,1],[.524,.858],[.612,.495],[.631,.495],[.728,.847],[.764,1],[1.116,1]]]],p:[{h:[[[.831,.413],[.72,.094],[.487,.094],[.463,.177],[.492,.197],[.573,.31],[.724,.479],[.75,.489],[.783,.478]]],d:[[1,1,1,0,0,0,0,0,0]],m:[.662,.261],a:.082},{h:[[[.085,.465],[.085,.465],[.138,1],[.138,1],[.138,1],[.495,1],[.495,1],[.495,1],[.524,.858],[.524,.858],[.535,.812],[.535,.812],[.535,.812],[.504,.783],[.433,.716],[.433,.716],[.433,.716],[.297,.639],[.297,.639],[.297,.639],[.134,.498],[.134,.498],[.086,.465]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1]],m:[.286,.8],a:.146},{h:[[[.9,.553],[.9,.553],[1.089,.667],[1.089,.667],[1.14,.7],[1.14,.7],[1.14,.7],[1.196,0],[1.196,0],[1.196,0],[.924,0],[.924,0],[.924,0],[.917,.299],[.917,.303],[.917,.303],[.9,.553]]],d:[[1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[1.047,.31],a:.162},{h:[[[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.728,.847],[.728,.847],[.728,.847],[.728,.847],[.756,.966],[.764,1],[.764,1],[.764,1],[.764,1],[.764,1],[1.116,1],[1.116,1],[1.116,1],[1.116,1],[1.116,1],[1.14,.7],[1.14,.7],[1.14,.7],[1.14,.7],[1.14,.7],[1.089,.667],[1.089,.667],[1.089,.667],[1.089,.667],[.9,.553],[.9,.553],[.9,.553],[.9,.553],[.9,.553],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.876,.54],[.876,.54],[.876,.54],[.876,.54],[.831,.413],[.831,.413],[.831,.413],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.639,.526]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.894,.758],a:.188},{h:[[[.04,0],[.04,0],[.085,.465],[.085,.465],[.085,.465],[.085,.465],[.086,.465],[.134,.498],[.134,.498],[.134,.498],[.134,.498],[.297,.639],[.297,.639],[.297,.639],[.297,.639],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.504,.783],[.535,.812],[.535,.812],[.535,.812],[.535,.812],[.535,.812],[.588,.592],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.573,.31],[.573,.31],[.573,.31],[.573,.31],[.492,.197],[.492,.197],[.492,.197],[.492,.197],[.492,.197],[.463,.177],[.463,.177],[.463,.177],[.463,.177],[.463,.177],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.314,.332],[.314,.332],[.314,.332],[.314,.332],[.302,.07],[.302,.07],[.302,.07],[.302,.07],[.298,0],[.298,0],[.298,0],[.158,0],[.158,-0],[.158,0],[.158,0],[.04,0],[.04,0],[.04,0]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.336,.382],a:.256}]},N:{en:1.097,k:[[[[.417,.349],[.422,-.026],[.374,-.055],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.458,1.047],[.671,.659],[.672,1.015],[.717,1.044],[1.031,1.055],[1.052,1.034],[1.06,1.005],[1.043,.326],[1.048,-.026],[1,-.055],[.635,-.047]]]],b:[[[[.988,.326],[1,0],[.663,0],[.382,.535],[.363,.535],[.362,.362],[.374,0],[.093,0],[.108,.294],[.093,1],[.43,1],[.711,.465],[.73,.465],[.72,.989],[1.005,1.006]]]],p:[{h:[[[.547,.22],[.504,.301],[.533,.318],[.693,.45],[.717,.465],[.73,.465],[.729,.473],[.847,.547],[.937,.637],[.996,.677],[.991,.447],[.967,.431],[.866,.394],[.666,.296]]],d:[[1,0,0,0,1,1,0,0,0,1,0,0,0,0]],m:[.79,.435],a:.073},{h:[[[.729,.473],[.72,.989],[1.005,1.006],[.996,.677],[.937,.637],[.847,.547]]],d:[[1,1,1,0,0,0]],m:[.852,.782],a:.118},{h:[[[.988,.326],[1,0],[.663,0],[.547,.22],[.666,.296],[.866,.394],[.967,.431],[.991,.447]]],d:[[1,1,1,0,0,0,0,1]],m:[.813,.185],a:.14},{h:[[[.504,.301],[.382,.535],[.38,.535],[.33,.639],[.242,.74],[.156,.924],[.121,1],[.43,1],[.711,.465],[.717,.465],[.693,.45],[.533,.318]]],d:[[1,1,0,0,0,0,1,1,1,0,0,0]],m:[.431,.694],a:.189},{h:[[[.093,1],[.093,1],[.093,1],[.093,1],[.121,1],[.121,1],[.121,1],[.121,1],[.121,1],[.156,.924],[.156,.924],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.33,.639],[.33,.639],[.33,.639],[.33,.639],[.33,.639],[.38,.535],[.38,.535],[.38,.535],[.38,.535],[.38,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.362,.362],[.362,.362],[.362,.362],[.362,.362],[.366,.224],[.37,.123],[.37,.123],[.37,.123],[.37,.123],[.374,0],[.374,0],[.374,0],[.093,0],[.093,0],[.093,0],[.094,.018],[.094,.018],[.094,.018],[.094,.018],[.097,.079],[.108,.294],[.108,.294],[.108,.294],[.108,.294],[.093,1]]],d:[[1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.221,.404],a:.208}]},O:{en:1.009,k:[[[[1.037,.473],[1.016,.325],[.986,.233],[.922,.122],[.86,.054],[.757,-.016],[.67,-.049],[.534,-.072],[.394,-.068],[.306,-.05],[.199,-.003],[.131,.048],[.057,.137],[.017,.215],[-.017,.337],[-.028,.434],[-.023,.585],[-.006,.684],[.04,.808],[.09,.885],[.179,.972],[.257,1.019],[.38,1.059],[.479,1.072],[.615,1.068],[.703,1.05],[.81,1.004],[.932,.894],[.975,.826],[1.017,.712],[1.033,.62]],[[.416,.655],[.412,.381],[.438,.288],[.482,.267],[.567,.275],[.596,.337],[.603,.506],[.588,.652],[.561,.703],[.499,.716],[.432,.697]]]],b:[[[[.982,.475],[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.616,-.006],[.574,-.013],[.529,-.017],[.482,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.983,.526]],[[.351,.499],[.354,.411],[.358,.375],[.365,.329],[.375,.293],[.384,.273],[.394,.256],[.405,.242],[.419,.231],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.657,.403],[.658,.507],[.652,.607],[.642,.665],[.634,.689],[.626,.709],[.616,.726],[.604,.739],[.59,.75],[.566,.762],[.535,.769],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.361,.666],[.353,.597]]]],p:[{h:[[[.982,.475],[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.631,-.002],[.548,.078],[.521,.109],[.561,.157],[.761,.248],[.787,.404],[.891,.456],[.982,.567],[.983,.526]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1]],m:[.788,.23],a:.099},{h:[[[.094,.184],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.093,.788],[.095,.771],[.22,.636],[.339,.505],[.332,.501],[.244,.409],[.171,.266]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0]],m:[.142,.486],a:.1},{h:[[[.094,.184],[.094,.184],[.094,.184],[.094,.184],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.244,.409],[.244,.409],[.244,.409],[.244,.409],[.244,.409],[.332,.501],[.332,.501],[.332,.501],[.332,.501],[.332,.501],[.339,.505],[.351,.51],[.351,.51],[.351,.51],[.351,.51],[.351,.51],[.351,.499],[.351,.499],[.351,.499],[.351,.499],[.351,.492],[.354,.411],[.354,.411],[.354,.411],[.354,.411],[.358,.375],[.358,.375],[.358,.375],[.358,.375],[.365,.329],[.365,.329],[.365,.329],[.365,.329],[.375,.293],[.375,.293],[.375,.293],[.375,.293],[.383,.273],[.383,.273],[.384,.273],[.384,.273],[.394,.256],[.394,.256],[.394,.256],[.394,.256],[.394,.256],[.394,.256],[.405,.242],[.405,.242],[.405,.242],[.405,.242],[.405,.242],[.405,.242],[.419,.231],[.419,.231],[.419,.231],[.419,.231],[.419,.231],[.419,.231],[.423,.23],[.423,.23],[.423,.23],[.423,.23],[.423,.23],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.521,.109],[.521,.109],[.521,.109],[.548,.078],[.548,.078],[.631,-.002],[.631,-.002],[.631,-.002],[.616,-.006],[.616,-.006],[.574,-.013],[.574,-.013],[.529,-.017],[.529,-.017],[.482,-.019],[.482,-.019],[.44,-.017],[.44,-.017],[.428,-.016],[.428,-.016],[.428,-.016],[.428,-.016],[.399,-.013],[.399,-.013],[.399,-.013],[.399,-.013],[.36,-.007],[.36,-.007],[.36,-.007],[.36,-.007],[.324,.002],[.324,.002],[.324,.002],[.324,.002],[.289,.014],[.289,.014],[.289,.014],[.289,.014],[.256,.028],[.256,.028],[.256,.028],[.256,.028],[.226,.045],[.226,.045],[.226,.045],[.226,.045],[.197,.065],[.197,.065],[.197,.065],[.197,.065],[.17,.087],[.17,.087],[.17,.087],[.17,.087],[.145,.112],[.145,.112],[.145,.112],[.145,.112],[.123,.139],[.123,.139],[.123,.139],[.123,.139],[.102,.169],[.102,.169],[.102,.169],[.102,.169],[.094,.184]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.33,.176],a:.122},{h:[[[.521,.109],[.425,.219],[.423,.23],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.657,.403],[.658,.507],[.652,.607],[.642,.665],[.634,.689],[.626,.709],[.616,.726],[.614,.727],[.71,.769],[.764,.926],[.789,.951],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.982,.567],[.891,.456],[.787,.404],[.761,.248],[.561,.157]]],d:[[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.769,.564],a:.167},{h:[[[.093,.788],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.789,.951],[.764,.926],[.71,.769],[.614,.727],[.604,.739],[.59,.75],[.566,.762],[.535,.769],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.361,.666],[.353,.597],[.351,.51],[.339,.505],[.22,.636],[.095,.771]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.421,.834],a:.176}]},Ö:{en:1.009,k:[[[[.372,1.058],[.272,1.071],[.221,1.103],[.19,1.145],[.172,1.2],[.172,1.277],[.184,1.323],[.226,1.384],[.279,1.418],[.358,1.434],[.439,1.419],[.508,1.366],[.55,1.404],[.623,1.431],[.695,1.431],[.763,1.406],[.805,1.368],[.832,1.314],[.834,1.199],[.783,1.106],[.735,1.073],[.673,1.058],[.81,1.004],[.903,.929],[.972,.83],[1.017,.712],[1.033,.62],[1.037,.47],[1.016,.325],[.986,.233],[.922,.122],[.86,.054],[.757,-.016],[.67,-.049],[.579,-.068],[.434,-.072],[.31,-.051],[.23,-.02],[.162,.023],[.08,.104],[.035,.177],[-.008,.293],[-.027,.431],[-.023,.585],[-.006,.684],[.04,.808],[.09,.885],[.179,.972],[.257,1.019]],[[.406,.477],[.421,.329],[.444,.282],[.51,.265],[.575,.281],[.596,.337],[.603,.506],[.588,.652],[.561,.703],[.499,.716],[.432,.697],[.414,.645]]]],b:[[[[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.616,-.006],[.574,-.013],[.529,-.017],[.482,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.983,.526],[.982,.475]],[[.351,.475],[.358,.375],[.368,.316],[.375,.293],[.384,.273],[.394,.256],[.405,.242],[.419,.231],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.657,.403],[.658,.507],[.652,.607],[.642,.665],[.634,.689],[.626,.709],[.616,.726],[.604,.739],[.59,.75],[.566,.762],[.535,.769],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.367,.687],[.359,.654],[.352,.58]]],[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]]],p:[{h:[[[.106,.163],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.036,.355],[.103,.381],[.161,.513],[.316,.677],[.37,.696],[.367,.687],[.359,.654],[.352,.58],[.351,.475],[.358,.375],[.359,.369],[.231,.191],[.107,.163]]],d:[[1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,0,0,1]],m:[.221,.397],a:.096},{h:[[[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.808,.082],[.806,.132],[.761,.251],[.652,.346],[.657,.403],[.658,.507],[.655,.56],[.78,.603],[.97,.67],[.972,.657],[.978,.615],[.982,.571],[.983,.526],[.982,.475]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,0,0,1,1,1,1,1,1]],m:[.829,.414],a:.125},{h:[[[.456,1.015],[.456,1.015],[.48,1.017],[.48,1.017],[.527,1.019],[.527,1.019],[.57,1.017],[.57,1.017],[.61,1.013],[.61,1.013],[.649,1.007],[.649,1.007],[.686,.998],[.686,.998],[.72,.986],[.72,.986],[.75,.974],[.753,.972],[.753,.972],[.784,.955],[.784,.955],[.812,.936],[.812,.936],[.839,.914],[.839,.914],[.864,.889],[.864,.889],[.887,.863],[.887,.863],[.907,.834],[.907,.834],[.925,.803],[.925,.803],[.94,.769],[.94,.769],[.953,.734],[.953,.734],[.964,.697],[.964,.697],[.97,.67],[.97,.67],[.97,.67],[.78,.603],[.655,.56],[.655,.56],[.655,.56],[.652,.607],[.652,.607],[.642,.665],[.642,.665],[.634,.688],[.634,.689],[.626,.709],[.626,.709],[.616,.726],[.616,.726],[.616,.726],[.604,.739],[.604,.739],[.604,.739],[.59,.75],[.59,.75],[.59,.75],[.566,.762],[.566,.762],[.566,.762],[.535,.769],[.535,.769],[.535,.769],[.501,.771],[.499,.771],[.499,.771],[.499,.771],[.499,.771],[.499,.771],[.505,.893],[.505,.893],[.505,.893],[.505,.893],[.505,.893],[.456,1.015]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.712,.807],a:.138},{h:[[[.036,.355],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.456,1.015],[.505,.893],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.37,.696],[.316,.677],[.161,.513],[.103,.381]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,0,0,0,0]],m:[.243,.741],a:.151},{h:[[[.808,.082],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.616,-.006],[.574,-.013],[.529,-.017],[.482,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.106,.163],[.107,.163],[.231,.191],[.359,.369],[.368,.316],[.375,.293],[.384,.273],[.394,.256],[.405,.242],[.419,.231],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.652,.346],[.761,.251],[.806,.132]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.486,.134],a:.153},{h:[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.355,1.245],a:.057},{h:[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.654,1.245],a:.057}]},P:{en:.917,k:[[[[.971,.66],[.939,.507],[.893,.422],[.828,.35],[.747,.294],[.658,.256],[.528,.23],[.45,.229],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047],[.6,1.056],[.764,1.022],[.844,.975],[.922,.887],[.961,.784]],[[.537,.663],[.514,.717],[.456,.731],[.452,.557],[.497,.555],[.513,.569],[.532,.604]]]],b:[[[[.916,.66],[.912,.614],[.903,.571],[.889,.531],[.871,.492],[.849,.456],[.823,.423],[.794,.393],[.76,.367],[.723,.344],[.683,.324],[.639,.307],[.594,.295],[.52,.285],[.393,.283],[.403,0],[.093,0],[.108,.294],[.093,1],[.6,1.001],[.661,.994],[.716,.981],[.741,.972],[.765,.961],[.807,.935],[.843,.902],[.872,.863],[.894,.819],[.908,.769],[.916,.713]],[[.592,.665],[.587,.701],[.576,.73],[.566,.745],[.545,.763],[.518,.776],[.484,.784],[.457,.787],[.402,.782],[.396,.505],[.512,.499],[.535,.514],[.554,.532],[.564,.545],[.58,.574],[.585,.591],[.59,.62]]]],p:[{h:[[[.589,.613],[.589,.613],[.59,.62],[.59,.62],[.59,.62],[.591,.651],[.591,.651],[.591,.651],[.678,.702],[.678,.702],[.678,.702],[.678,.702],[.784,.807],[.784,.807],[.867,.87],[.867,.87],[.867,.87],[.872,.863],[.872,.863],[.872,.863],[.894,.819],[.894,.819],[.894,.819],[.908,.769],[.908,.769],[.908,.769],[.916,.713],[.916,.713],[.916,.66],[.916,.66],[.912,.614],[.912,.614],[.903,.571],[.903,.571],[.889,.531],[.889,.531],[.871,.492],[.871,.492],[.871,.492],[.852,.46],[.852,.46],[.852,.46],[.85,.461],[.815,.491],[.815,.491],[.815,.491],[.815,.491],[.621,.57],[.621,.57],[.621,.57],[.589,.613]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.786,.653],a:.076},{h:[[[.852,.46],[.849,.456],[.823,.423],[.794,.393],[.76,.367],[.723,.344],[.683,.324],[.639,.307],[.594,.295],[.52,.285],[.393,.283],[.403,0],[.093,0],[.1,.133],[.195,.208],[.312,.253],[.508,.374],[.636,.409],[.832,.435],[.85,.461]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1]],m:[.374,.191],a:.099},{h:[[[.85,.461],[.832,.435],[.636,.409],[.508,.374],[.312,.253],[.195,.208],[.1,.133],[.108,.294],[.107,.343],[.121,.361],[.317,.451],[.396,.523],[.396,.505],[.512,.499],[.535,.514],[.554,.532],[.564,.545],[.58,.574],[.585,.591],[.589,.613],[.621,.57],[.815,.491]]],d:[[1,0,0,0,0,0,1,1,0,0,0,1,1,1,1,1,1,1,1,0,0,0]],m:[.42,.393],a:.117},{h:[[[.107,.343],[.093,.979],[.207,.895],[.355,.79],[.401,.766],[.396,.523],[.317,.451],[.121,.361]]],d:[[1,0,0,0,1,0,0,0]],m:[.228,.651],a:.132},{h:[[[.591,.651],[.592,.665],[.587,.701],[.576,.73],[.566,.745],[.545,.763],[.518,.776],[.484,.784],[.457,.787],[.402,.782],[.401,.766],[.355,.79],[.207,.895],[.093,.979],[.093,1],[.6,1.001],[.661,.994],[.716,.981],[.741,.972],[.765,.961],[.807,.935],[.843,.902],[.867,.87],[.784,.807],[.678,.702]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.517,.881],a:.142}]},R:{en:.975,k:[[[[.825,.383],[1.018,.105],[1.024,.031],[1.011,.003],[.984,-.014],[.821,-.054],[.642,-.071],[.579,-.017],[.46,.243],[.45,.243],[.458,.002],[.431,-.047],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.634,1.053],[.758,1.025],[.859,.966],[.917,.902],[.947,.843],[.969,.755],[.972,.669],[.959,.59],[.93,.515],[.886,.446]],[[.456,.731],[.452,.576],[.496,.574],[.53,.612],[.535,.685],[.513,.72]]]],b:[[[[.969,.039],[.906,.021],[.813,0],[.751,-.01],[.658,-.019],[.629,.006],[.547,.181],[.496,.298],[.393,.298],[.403,0],[.093,0],[.108,.294],[.093,1],[.567,1.002],[.632,.998],[.69,.989],[.742,.973],[.787,.951],[.827,.922],[.844,.905],[.873,.868],[.895,.825],[.903,.801],[.914,.75],[.917,.722],[.918,.675],[.914,.641],[.907,.607],[.896,.574],[.882,.543],[.865,.512],[.844,.483],[.809,.442],[.781,.417],[.751,.394],[.862,.227],[.974,.073]],[[.402,.782],[.396,.524],[.509,.518],[.532,.531],[.558,.553],[.572,.572],[.582,.594],[.59,.63],[.592,.662],[.589,.696],[.581,.724],[.566,.747],[.554,.759],[.538,.769],[.519,.777],[.497,.782],[.457,.787]]]],p:[{h:[[[.108,.32],[.099,.694],[.192,.672],[.26,.699],[.347,.544],[.437,.464],[.426,.46],[.25,.347]]],d:[[1,0,0,0,0,0,0,0]],m:[.225,.507],a:.082},{h:[[[.093,1],[.093,1],[.106,1],[.567,1.002],[.567,1.002],[.632,.998],[.632,.998],[.69,.989],[.69,.989],[.742,.973],[.742,.973],[.742,.973],[.766,.961],[.766,.961],[.766,.961],[.726,.958],[.726,.958],[.726,.958],[.726,.958],[.576,.899],[.576,.899],[.576,.899],[.576,.899],[.576,.899],[.482,.804],[.482,.804],[.482,.804],[.445,.786],[.445,.786],[.445,.786],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.401,.765],[.401,.765],[.401,.765],[.292,.711],[.292,.711],[.26,.699],[.192,.672],[.192,.672],[.192,.672],[.099,.694],[.099,.694],[.099,.694],[.093,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1]],m:[.329,.874],a:.131},{h:[[[.752,-.009],[.751,-.01],[.658,-.019],[.629,.006],[.547,.181],[.496,.298],[.393,.298],[.403,0],[.093,0],[.108,.294],[.108,.32],[.25,.347],[.426,.46],[.437,.464],[.451,.452],[.506,.314],[.57,.192],[.7,.062]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0]],m:[.324,.187],a:.14},{h:[[[.766,.961],[.787,.951],[.827,.922],[.844,.905],[.873,.868],[.895,.825],[.903,.801],[.914,.75],[.917,.722],[.918,.675],[.916,.66],[.807,.615],[.618,.572],[.536,.503],[.437,.464],[.347,.544],[.26,.699],[.292,.711],[.401,.765],[.396,.524],[.509,.518],[.532,.531],[.558,.553],[.572,.572],[.582,.594],[.59,.63],[.592,.662],[.589,.696],[.581,.724],[.566,.747],[.554,.759],[.538,.769],[.519,.777],[.497,.782],[.457,.787],[.445,.786],[.482,.804],[.576,.899],[.726,.958]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.654,.737],a:.14},{h:[[[.969,.039],[.906,.021],[.813,0],[.752,-.009],[.7,.062],[.57,.192],[.506,.314],[.451,.452],[.437,.464],[.536,.503],[.618,.572],[.807,.615],[.916,.66],[.914,.641],[.907,.607],[.896,.574],[.882,.543],[.865,.512],[.844,.483],[.809,.442],[.781,.417],[.751,.394],[.862,.227],[.974,.073]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.715,.317],a:.181}]},S:{en:.816,k:[[[[.413,.267],[.148,.405],[.044,.513],[.018,.57],[.002,.671],[.011,.76],[.04,.841],[.079,.902],[.14,.965],[.215,1.014],[.303,1.05],[.422,1.072],[.562,1.069],[.78,1.017],[.815,.98],[.816,.954],[.755,.678],[.666,.639],[.534,.701],[.427,.724],[.686,.59],[.745,.54],[.796,.473],[.83,.381],[.833,.278],[.811,.188],[.76,.097],[.699,.035],[.623,-.014],[.534,-.05],[.436,-.069],[.322,-.073],[.12,-.044],[.012,-.013],[-.024,.023],[.018,.318],[.027,.34],[.075,.375],[.105,.383],[.134,.373],[.304,.283]]]],b:[[[[.762,.964],[.713,.713],[.669,.694],[.618,.723],[.554,.753],[.494,.772],[.447,.78],[.413,.778],[.387,.769],[.375,.761],[.369,.754],[.364,.743],[.362,.734],[.363,.718],[.367,.707],[.373,.697],[.387,.684],[.436,.655],[.578,.587],[.652,.546],[.684,.522],[.703,.504],[.73,.473],[.747,.449],[.766,.411],[.777,.367],[.781,.318],[.778,.281],[.772,.246],[.762,.212],[.739,.163],[.718,.133],[.694,.105],[.666,.079],[.635,.056],[.6,.036],[.562,.018],[.521,.003],[.478,-.007],[.432,-.015],[.384,-.018],[.327,-.018],[.23,-.009],[.13,.01],[.028,.04],[.073,.309],[.104,.328],[.162,.288],[.224,.255],[.287,.23],[.343,.215],[.391,.21],[.415,.212],[.434,.215],[.45,.222],[.461,.231],[.468,.241],[.473,.257],[.472,.274],[.468,.286],[.461,.297],[.446,.311],[.396,.341],[.255,.407],[.182,.448],[.151,.472],[.132,.49],[.106,.521],[.09,.544],[.072,.583],[.061,.627],[.057,.675],[.059,.714],[.066,.75],[.076,.785],[.091,.819],[.121,.866],[.145,.895],[.173,.921],[.204,.944],[.238,.964],[.276,.982],[.316,.997],[.379,1.011],[.424,1.017],[.471,1.019],[.559,1.014],[.646,.999],[.704,.984]]]],p:[{h:[[[.626,.56],[.652,.546],[.684,.522],[.703,.504],[.73,.473],[.747,.449],[.766,.411],[.777,.367],[.781,.318],[.778,.281],[.772,.246],[.762,.212],[.739,.163],[.718,.133],[.694,.105],[.666,.079],[.635,.056],[.626,.051],[.618,.182],[.564,.34],[.556,.503],[.587,.546]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.666,.33],a:.075},{h:[[[.351,1.005],[.351,1.005],[.379,1.011],[.379,1.011],[.424,1.017],[.424,1.017],[.471,1.019],[.471,1.019],[.559,1.014],[.559,1.014],[.562,1.013],[.646,.999],[.646,.999],[.704,.984],[.704,.984],[.762,.964],[.762,.964],[.762,.964],[.713,.713],[.713,.713],[.713,.713],[.669,.694],[.669,.694],[.669,.694],[.618,.723],[.618,.723],[.554,.753],[.554,.753],[.494,.772],[.494,.772],[.494,.772],[.447,.78],[.447,.78],[.447,.78],[.413,.778],[.413,.778],[.413,.778],[.413,.778],[.4,.774],[.4,.774],[.4,.774],[.402,.786],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.351,1.005]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.575,.877],a:.089},{h:[[[.136,.486],[.136,.486],[.195,.53],[.195,.53],[.195,.53],[.195,.53],[.195,.53],[.255,.636],[.255,.636],[.255,.636],[.368,.752],[.368,.752],[.368,.752],[.364,.743],[.364,.743],[.364,.743],[.364,.743],[.362,.734],[.362,.734],[.362,.734],[.362,.734],[.363,.718],[.363,.718],[.363,.718],[.363,.718],[.367,.707],[.367,.707],[.367,.707],[.373,.697],[.373,.697],[.373,.697],[.387,.684],[.387,.684],[.387,.684],[.425,.662],[.436,.655],[.436,.655],[.578,.587],[.578,.587],[.626,.56],[.626,.56],[.626,.56],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.556,.503],[.491,.41],[.491,.41],[.491,.41],[.392,.343],[.392,.343],[.392,.343],[.255,.407],[.255,.407],[.182,.448],[.182,.448],[.151,.472],[.151,.472],[.136,.486]]],d:[[1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1]],m:[.373,.525],a:.096},{h:[[[.136,.486],[.136,.486],[.132,.49],[.132,.49],[.106,.521],[.106,.521],[.09,.544],[.09,.544],[.09,.544],[.072,.583],[.072,.583],[.072,.583],[.061,.627],[.061,.627],[.061,.627],[.057,.675],[.057,.675],[.059,.714],[.059,.714],[.066,.75],[.066,.75],[.076,.785],[.076,.785],[.091,.819],[.091,.819],[.091,.819],[.121,.866],[.121,.866],[.145,.895],[.145,.895],[.173,.921],[.173,.921],[.204,.944],[.204,.944],[.238,.964],[.238,.964],[.276,.982],[.276,.982],[.315,.997],[.316,.997],[.351,1.005],[.351,1.005],[.351,1.005],[.417,.942],[.417,.942],[.417,.942],[.402,.786],[.4,.774],[.4,.774],[.4,.774],[.387,.769],[.387,.769],[.387,.769],[.387,.769],[.381,.765],[.375,.761],[.375,.761],[.375,.761],[.369,.754],[.369,.754],[.369,.754],[.369,.754],[.368,.752],[.368,.752],[.368,.752],[.255,.636],[.255,.636],[.254,.636],[.254,.636],[.195,.53],[.195,.53],[.195,.53],[.136,.486]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.226,.769],a:.11},{h:[[[.028,.04],[.028,.04],[.039,.106],[.073,.309],[.073,.309],[.073,.309],[.104,.328],[.104,.328],[.104,.328],[.162,.288],[.162,.288],[.224,.255],[.224,.255],[.241,.249],[.287,.23],[.287,.23],[.343,.215],[.343,.215],[.343,.215],[.391,.21],[.391,.21],[.391,.21],[.415,.212],[.415,.212],[.434,.215],[.434,.215],[.434,.215],[.45,.222],[.45,.222],[.45,.222],[.45,.222],[.461,.231],[.461,.231],[.461,.231],[.461,.231],[.468,.241],[.468,.241],[.468,.241],[.468,.241],[.468,.241],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.468,.286],[.468,.286],[.468,.286],[.461,.297],[.461,.297],[.461,.297],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.396,.341],[.396,.341],[.392,.343],[.392,.343],[.392,.343],[.491,.41],[.491,.41],[.491,.41],[.491,.41],[.491,.41],[.556,.503],[.556,.503],[.556,.503],[.564,.34],[.564,.34],[.564,.34],[.564,.34],[.618,.182],[.618,.182],[.618,.182],[.626,.051],[.626,.051],[.626,.051],[.6,.036],[.6,.036],[.562,.018],[.562,.018],[.521,.003],[.521,.003],[.478,-.007],[.478,-.007],[.432,-.015],[.432,-.015],[.384,-.018],[.384,-.018],[.327,-.018],[.327,-.018],[.23,-.009],[.23,-.009],[.13,.01],[.13,.01],[.028,.04]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.346,.157],a:.167}]},Ş:{en:.816,k:[[[[.25,-.117],[.257,-.067],[.012,-.012],[-.024,.023],[.027,.34],[.105,.383],[.261,.299],[.354,.269],[.413,.267],[.155,.4],[.059,.492],[.021,.562],[.004,.641],[.007,.738],[.035,.829],[.089,.914],[.153,.975],[.251,1.031],[.325,1.056],[.506,1.073],[.599,1.064],[.779,1.017],[.815,.98],[.816,.954],[.755,.678],[.666,.639],[.533,.701],[.427,.724],[.711,.571],[.79,.483],[.828,.391],[.827,.238],[.784,.132],[.721,.054],[.668,.013],[.531,-.051],[.589,-.101],[.61,-.141],[.619,-.199],[.598,-.274],[.536,-.34],[.46,-.37],[.344,-.373],[.254,-.347],[.203,-.31],[.198,-.276],[.215,-.16]]]],b:[[[[.713,.713],[.669,.694],[.618,.723],[.554,.753],[.505,.769],[.455,.78],[.425,.78],[.396,.774],[.375,.761],[.365,.747],[.362,.73],[.365,.713],[.373,.697],[.387,.684],[.436,.655],[.564,.594],[.63,.559],[.674,.53],[.713,.494],[.747,.449],[.766,.411],[.774,.382],[.779,.351],[.78,.3],[.772,.246],[.755,.195],[.739,.163],[.718,.133],[.68,.091],[.635,.056],[.581,.026],[.521,.003],[.453,-.012],[.444,-.065],[.503,-.098],[.528,-.115],[.549,-.138],[.56,-.164],[.564,-.192],[.56,-.224],[.548,-.253],[.535,-.27],[.509,-.292],[.488,-.304],[.452,-.316],[.424,-.32],[.379,-.321],[.35,-.318],[.307,-.308],[.279,-.298],[.252,-.284],[.269,-.168],[.281,-.164],[.305,-.182],[.326,-.193],[.35,-.203],[.371,-.207],[.383,-.206],[.393,-.202],[.398,-.193],[.398,-.18],[.392,-.17],[.384,-.164],[.303,-.121],[.323,-.018],[.23,-.009],[.164,.003],[.096,.019],[.028,.04],[.073,.309],[.104,.328],[.147,.297],[.177,.279],[.24,.248],[.302,.226],[.343,.215],[.368,.211],[.391,.21],[.415,.212],[.434,.215],[.45,.222],[.461,.231],[.47,.245],[.473,.257],[.472,.274],[.465,.291],[.457,.302],[.446,.311],[.425,.325],[.373,.352],[.255,.407],[.182,.448],[.141,.481],[.106,.521],[.083,.557],[.072,.583],[.064,.612],[.059,.643],[.058,.695],[.062,.732],[.07,.768],[.083,.802],[.11,.851],[.132,.881],[.158,.908],[.188,.933],[.221,.954],[.276,.982],[.336,1.002],[.379,1.011],[.424,1.017],[.501,1.018],[.588,1.01],[.675,.992],[.762,.964]]]],p:[{h:[[[.028,.04],[.028,.04],[.049,.17],[.073,.309],[.073,.309],[.073,.309],[.104,.328],[.104,.328],[.104,.328],[.147,.297],[.147,.297],[.177,.279],[.177,.279],[.229,.254],[.24,.248],[.24,.248],[.285,.232],[.285,.232],[.285,.232],[.194,.056],[.194,.056],[.194,.056],[.143,.008],[.143,.008],[.143,.008],[.096,.019],[.096,.019],[.028,.04]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1]],m:[.139,.163],a:.05},{h:[[[.232,.96],[.232,.96],[.253,.934],[.253,.934],[.253,.934],[.276,.693],[.276,.693],[.276,.693],[.276,.692],[.347,.52],[.347,.52],[.391,.416],[.391,.416],[.394,.408],[.412,.364],[.412,.364],[.412,.364],[.394,.342],[.394,.342],[.394,.342],[.373,.352],[.373,.352],[.361,.358],[.255,.407],[.255,.407],[.182,.448],[.182,.448],[.182,.448],[.141,.481],[.141,.481],[.141,.481],[.106,.521],[.106,.521],[.106,.521],[.083,.557],[.083,.557],[.083,.557],[.072,.583],[.072,.583],[.064,.612],[.064,.612],[.059,.643],[.059,.643],[.058,.695],[.058,.695],[.062,.732],[.062,.732],[.07,.768],[.07,.768],[.083,.802],[.083,.802],[.083,.802],[.11,.851],[.11,.851],[.132,.881],[.132,.881],[.158,.908],[.158,.908],[.188,.933],[.188,.933],[.221,.954],[.221,.954],[.232,.96]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.21,.638],a:.11},{h:[[[.539,.01],[.521,.003],[.453,-.012],[.444,-.065],[.503,-.098],[.528,-.115],[.549,-.138],[.56,-.164],[.564,-.192],[.56,-.224],[.548,-.253],[.535,-.27],[.509,-.292],[.488,-.304],[.452,-.316],[.424,-.32],[.379,-.321],[.35,-.318],[.307,-.308],[.279,-.298],[.252,-.284],[.269,-.168],[.281,-.164],[.305,-.182],[.326,-.193],[.35,-.203],[.371,-.207],[.383,-.206],[.393,-.202],[.398,-.193],[.398,-.18],[.392,-.17],[.384,-.164],[.303,-.121],[.323,-.018],[.23,-.009],[.164,.003],[.143,.008],[.194,.056],[.285,.232],[.302,.226],[.343,.215],[.368,.211],[.391,.21],[.415,.212],[.434,.215],[.45,.222],[.461,.231],[.463,.235],[.477,.2]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0]],m:[.384,-.044],a:.131},{h:[[[.394,.342],[.394,.342],[.394,.342],[.394,.342],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.394,.408],[.394,.408],[.394,.408],[.491,.567],[.491,.567],[.491,.567],[.534,.608],[.534,.608],[.534,.608],[.564,.594],[.564,.594],[.629,.56],[.629,.56],[.629,.56],[.629,.56],[.63,.559],[.63,.559],[.63,.559],[.63,.559],[.674,.53],[.674,.53],[.674,.53],[.674,.53],[.713,.494],[.713,.494],[.713,.494],[.713,.494],[.747,.45],[.747,.449],[.747,.449],[.747,.449],[.766,.411],[.766,.411],[.766,.411],[.766,.411],[.774,.382],[.774,.382],[.774,.382],[.774,.382],[.779,.351],[.779,.351],[.779,.351],[.779,.351],[.78,.3],[.78,.3],[.78,.3],[.78,.3],[.772,.246],[.772,.246],[.772,.246],[.772,.246],[.755,.195],[.755,.195],[.755,.195],[.755,.195],[.739,.163],[.739,.163],[.739,.163],[.739,.163],[.718,.133],[.718,.133],[.718,.133],[.718,.133],[.68,.091],[.68,.091],[.68,.091],[.68,.091],[.635,.056],[.635,.056],[.635,.056],[.635,.056],[.581,.026],[.581,.026],[.581,.026],[.581,.026],[.539,.01],[.539,.01],[.539,.01],[.539,.01],[.539,.01],[.477,.2],[.477,.2],[.477,.2],[.477,.2],[.463,.235],[.463,.235],[.463,.235],[.463,.235],[.463,.235],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.457,.302],[.457,.302],[.457,.302],[.457,.302],[.457,.302],[.457,.302],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.428,.323],[.425,.325],[.425,.325],[.425,.325],[.425,.325],[.394,.342]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.596,.322],a:.147},{h:[[[.232,.96],[.232,.96],[.276,.982],[.276,.982],[.336,1.002],[.336,1.002],[.379,1.011],[.379,1.011],[.424,1.017],[.424,1.017],[.501,1.018],[.501,1.018],[.588,1.01],[.588,1.01],[.675,.992],[.675,.992],[.762,.964],[.762,.964],[.762,.964],[.719,.745],[.719,.745],[.719,.745],[.719,.745],[.718,.741],[.713,.713],[.713,.713],[.713,.713],[.713,.713],[.713,.713],[.692,.704],[.669,.694],[.669,.694],[.669,.694],[.669,.694],[.669,.694],[.64,.711],[.64,.711],[.64,.711],[.64,.711],[.618,.723],[.618,.723],[.554,.753],[.554,.753],[.505,.769],[.505,.769],[.455,.78],[.455,.78],[.455,.78],[.425,.78],[.425,.78],[.425,.78],[.396,.774],[.396,.774],[.396,.774],[.396,.774],[.375,.761],[.375,.761],[.375,.761],[.375,.761],[.375,.761],[.365,.747],[.365,.747],[.365,.747],[.365,.747],[.365,.747],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.365,.713],[.365,.713],[.365,.713],[.365,.713],[.373,.697],[.373,.697],[.373,.697],[.373,.697],[.387,.684],[.387,.684],[.387,.684],[.436,.655],[.436,.655],[.534,.608],[.534,.608],[.534,.608],[.491,.567],[.491,.567],[.491,.567],[.491,.567],[.394,.408],[.394,.408],[.394,.408],[.391,.416],[.391,.416],[.347,.52],[.276,.693],[.276,.693],[.276,.693],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.232,.96]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.478,.81],a:.163}]},T:{en:.802,k:[[[[.836,1.012],[.848,.974],[.822,.722],[.774,.698],[.607,.705],[.606,-.026],[.558,-.055],[.221,-.047],[.194,.003],[.209,.295],[.203,.705],[.033,.698],[.009,.702],[-.029,.739],[-.042,.778],[-.017,1.03],[.029,1.055],[.776,1.055],[.8,1.049]]]],b:[[[[.793,.978],[.776,.753],[.553,.762],[.546,.325],[.558,0],[.249,0],[.264,.294],[.257,.762],[.031,.753],[.012,.774],[.029,1],[.776,1]]]],p:[{h:[[[.237,.761],[.031,.753],[.012,.774],[.029,1],[.194,1],[.196,.988],[.223,.867],[.234,.764]]],d:[[1,1,1,1,0,0,0,1]],m:[.119,.872],a:.048},{h:[[[.249,0],[.249,0],[.255,.124],[.255,.124],[.255,.124],[.442,.19],[.442,.19],[.442,.19],[.442,.19],[.442,.19],[.515,.255],[.531,.27],[.531,.27],[.531,.27],[.547,.281],[.547,.281],[.547,.281],[.558,0],[.558,0],[.558,0],[.249,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1]],m:[.423,.098],a:.056},{h:[[[.255,.124],[.264,.294],[.257,.736],[.257,.736],[.344,.631],[.344,.506],[.468,.363],[.515,.255],[.442,.19]]],d:[[1,1,1,0,0,0,0,0,0]],m:[.347,.366],a:.08},{h:[[[.194,1],[.194,1],[.776,1],[.776,1],[.776,1],[.793,.978],[.793,.978],[.793,.978],[.791,.953],[.791,.953],[.791,.953],[.718,.91],[.718,.91],[.718,.91],[.595,.808],[.595,.808],[.595,.808],[.415,.785],[.415,.785],[.415,.785],[.257,.736],[.257,.736],[.257,.736],[.257,.736],[.257,.737],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.256,.762],[.256,.762],[.256,.762],[.256,.762],[.237,.761],[.237,.761],[.237,.761],[.234,.764],[.234,.764],[.234,.764],[.223,.867],[.223,.867],[.196,.988],[.196,.988],[.194,1]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.454,.9],a:.106},{h:[[[.791,.953],[.776,.753],[.553,.762],[.546,.325],[.547,.281],[.531,.27],[.515,.255],[.468,.363],[.344,.506],[.344,.631],[.257,.736],[.415,.785],[.595,.808],[.718,.91]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0]],m:[.506,.639],a:.116}]},U:{en:1.009,k:[[[[.623,1.055],[.966,1.047],[.993,.999],[.979,.3],[.958,.191],[.913,.101],[.848,.031],[.787,-.009],[.611,-.065],[.449,-.073],[.333,-.058],[.23,-.025],[.167,.012],[.076,.107],[.047,.166],[.024,.261],[.023,1.027],[.071,1.055],[.382,1.055],[.43,1.027],[.423,.351],[.449,.291],[.522,.282],[.566,.3],[.581,.351],[.575,1.027]]]],b:[[[[.938,1],[.924,.301],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.762,.04],[.735,.026],[.674,.004],[.606,-.01],[.529,-.018],[.449,-.018],[.411,-.015],[.342,-.004],[.28,.014],[.252,.026],[.225,.04],[.201,.055],[.179,.073],[.158,.092],[.14,.112],[.124,.134],[.111,.158],[.099,.184],[.09,.21],[.083,.239],[.078,.269],[.076,.301],[.08,.493],[.071,1],[.382,1],[.368,.376],[.369,.346],[.375,.308],[.387,.277],[.398,.261],[.421,.243],[.45,.231],[.487,.226],[.528,.227],[.563,.235],[.583,.243],[.606,.261],[.617,.277],[.63,.308],[.636,.346],[.637,.376],[.623,1]]]],p:[{h:[[[.071,1],[.071,1],[.382,1],[.382,1],[.382,1],[.376,.749],[.376,.749],[.376,.749],[.333,.721],[.333,.721],[.327,.718],[.242,.669],[.242,.669],[.079,.586],[.079,.586],[.079,.586],[.071,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.215,.83],a:.102},{h:[[[.93,.597],[.924,.301],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.788,.055],[.751,.107],[.68,.271],[.635,.338],[.636,.346],[.637,.376],[.635,.473],[.707,.496],[.897,.58]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,0,0,0]],m:[.798,.341],a:.106},{h:[[[.079,.586],[.079,.586],[.242,.669],[.242,.669],[.327,.718],[.333,.721],[.333,.721],[.376,.749],[.376,.749],[.376,.749],[.374,.63],[.368,.376],[.368,.376],[.368,.363],[.368,.363],[.368,.363],[.35,.354],[.35,.354],[.35,.354],[.35,.354],[.35,.354],[.256,.247],[.256,.247],[.256,.247],[.099,.183],[.099,.183],[.099,.183],[.099,.184],[.099,.184],[.09,.21],[.09,.21],[.083,.239],[.083,.239],[.078,.269],[.078,.269],[.076,.301],[.076,.301],[.08,.493],[.08,.493],[.079,.586]]],d:[[1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.224,.458],a:.12},{h:[[[.623,1],[.623,1],[.938,1],[.938,1],[.938,1],[.93,.597],[.93,.597],[.93,.597],[.897,.58],[.897,.58],[.707,.496],[.707,.496],[.635,.473],[.635,.473],[.635,.473],[.625,.893],[.623,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1]],m:[.774,.766],a:.143},{h:[[[.788,.055],[.762,.04],[.735,.026],[.674,.004],[.606,-.01],[.529,-.018],[.449,-.018],[.411,-.015],[.342,-.004],[.28,.014],[.252,.026],[.225,.04],[.201,.055],[.179,.073],[.158,.092],[.14,.112],[.124,.134],[.111,.158],[.099,.183],[.256,.247],[.35,.354],[.368,.363],[.369,.346],[.375,.308],[.387,.277],[.398,.261],[.421,.243],[.45,.231],[.487,.226],[.528,.227],[.563,.235],[.583,.243],[.606,.261],[.617,.277],[.63,.308],[.635,.338],[.68,.271],[.751,.107]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.451,.133],a:.152}]},Ü:{en:1.009,k:[[[[.981,.333],[.96,.195],[.916,.105],[.844,.028],[.726,-.037],[.577,-.069],[.409,-.07],[.264,-.038],[.167,.012],[.076,.107],[.047,.166],[.024,.261],[.023,1.027],[.071,1.055],[.382,1.055],[.43,1.027],[.425,.339],[.442,.296],[.501,.281],[.562,.296],[.58,.339],[.575,1.027],[.623,1.055],[.966,1.047],[.993,.999]]],[[[.501,1.125],[.447,1.079],[.379,1.058],[.282,1.066],[.221,1.103],[.182,1.163],[.169,1.243],[.184,1.323],[.219,1.377],[.279,1.418],[.358,1.434],[.439,1.419],[.508,1.366],[.578,1.418],[.657,1.434],[.737,1.419],[.795,1.379],[.832,1.314],[.839,1.233],[.82,1.157],[.772,1.096],[.707,1.063],[.61,1.059],[.544,1.083]]]],b:[[[[.926,.334],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.762,.04],[.735,.026],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.252,.026],[.225,.04],[.201,.055],[.179,.073],[.158,.092],[.14,.112],[.124,.134],[.111,.158],[.099,.184],[.09,.21],[.083,.239],[.078,.269],[.076,.334],[.08,.493],[.071,1],[.382,1],[.368,.376],[.37,.332],[.375,.308],[.382,.286],[.392,.269],[.405,.254],[.421,.243],[.44,.235],[.462,.229],[.501,.226],[.541,.229],[.563,.235],[.583,.243],[.599,.254],[.612,.269],[.622,.286],[.63,.308],[.635,.332],[.637,.376],[.623,1],[.938,1],[.927,.493]]],[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]]],p:[{h:[[[.761,.039],[.735,.026],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.258,.023],[.378,.188],[.538,.219],[.563,.234],[.563,.235],[.576,.24],[.705,.142]]],d:[[1,1,1,1,1,1,1,1,1,0,0,1,1,1,0,0]],m:[.515,.091],a:.085},{h:[[[.926,.334],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.762,.04],[.761,.039],[.705,.142],[.576,.24],[.583,.243],[.599,.254],[.604,.26],[.67,.301],[.818,.458],[.929,.562],[.927,.493]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,0,0,0,1,1]],m:[.798,.277],a:.087},{h:[[[.071,1],[.071,1],[.382,1],[.382,1],[.382,1],[.377,.777],[.377,.777],[.377,.777],[.345,.74],[.345,.74],[.345,.74],[.217,.689],[.141,.659],[.141,.659],[.078,.639],[.078,.639],[.078,.639],[.075,.803],[.071,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.216,.846],a:.093},{h:[[[.604,.26],[.604,.26],[.612,.269],[.612,.269],[.612,.269],[.622,.286],[.622,.286],[.622,.286],[.63,.308],[.63,.308],[.63,.308],[.635,.332],[.635,.332],[.637,.376],[.637,.376],[.626,.876],[.623,1],[.623,1],[.623,1],[.938,1],[.938,1],[.938,1],[.929,.562],[.929,.562],[.929,.562],[.818,.458],[.818,.458],[.67,.301],[.67,.301],[.67,.301],[.604,.26]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.768,.706],a:.177},{h:[[[.078,.639],[.078,.639],[.141,.659],[.141,.659],[.217,.689],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.377,.777],[.377,.777],[.377,.777],[.37,.46],[.368,.376],[.368,.376],[.37,.332],[.37,.332],[.375,.308],[.375,.308],[.382,.286],[.382,.286],[.382,.286],[.392,.269],[.392,.269],[.392,.269],[.405,.254],[.405,.254],[.405,.254],[.421,.243],[.421,.243],[.421,.243],[.44,.235],[.44,.235],[.44,.235],[.462,.229],[.462,.229],[.462,.229],[.501,.226],[.501,.226],[.501,.226],[.541,.229],[.541,.229],[.541,.229],[.563,.234],[.563,.234],[.563,.234],[.538,.219],[.538,.219],[.538,.219],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.258,.024],[.258,.024],[.258,.024],[.252,.026],[.252,.026],[.225,.04],[.225,.04],[.201,.055],[.201,.055],[.179,.073],[.179,.073],[.158,.092],[.158,.092],[.14,.112],[.14,.112],[.124,.134],[.124,.134],[.111,.158],[.111,.158],[.099,.184],[.099,.184],[.09,.21],[.09,.21],[.083,.239],[.083,.239],[.078,.269],[.078,.269],[.076,.334],[.076,.334],[.08,.493],[.08,.493],[.078,.639]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.239,.39],a:.181},{h:[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.355,1.245],a:.057},{h:[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.654,1.245],a:.057}]},V:{en:.951,k:[[[[.478,.477],[.571,.827],[.609,1.032],[.654,1.055],[.957,1.055],[1.001,1.033],[1.009,.984],[.706,-.016],[.687,-.044],[.654,-.055],[.28,-.055],[.246,-.044],[.227,-.015],[-.047,.985],[-.038,1.033],[.006,1.055],[.32,1.055],[.364,1.033]]]],b:[[[[.654,0],[.28,0],[.006,1],[.32,1],[.348,.835],[.464,.277],[.482,.277],[.624,.816],[.654,1],[.957,1]]]],p:[{h:[[[.36,.14],[.358,.223],[.414,.301],[.448,.354],[.464,.277],[.482,.277],[.533,.468],[.623,.552],[.795,.698],[.877,.736],[.791,.454],[.74,.423],[.627,.317],[.47,.221],[.376,.158]]],d:[[0,0,0,1,1,1,0,0,0,1,0,0,0,0,0]],m:[.636,.445],a:.089},{h:[[[.269,.04],[.269,.04],[.283,.051],[.283,.051],[.283,.051],[.36,.14],[.376,.158],[.376,.158],[.376,.158],[.47,.221],[.47,.221],[.627,.317],[.627,.317],[.627,.317],[.74,.423],[.74,.423],[.74,.423],[.791,.454],[.791,.454],[.791,.454],[.654,0],[.654,0],[.654,0],[.448,0],[.28,0],[.28,0],[.28,0],[.269,.04]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.552,.155],a:.103},{h:[[[.006,1],[.006,1],[.078,1],[.078,1],[.078,1],[.078,1],[.078,1],[.12,.866],[.12,.866],[.12,.866],[.12,.866],[.185,.762],[.185,.762],[.185,.762],[.24,.588],[.24,.588],[.295,.397],[.295,.397],[.295,.397],[.295,.397],[.356,.303],[.356,.303],[.356,.303],[.358,.223],[.36,.14],[.36,.14],[.36,.14],[.283,.051],[.283,.051],[.283,.051],[.269,.04],[.269,.04],[.269,.04],[.244,.131],[.006,1]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.202,.501],a:.106},{h:[[[.533,.468],[.624,.816],[.654,1],[.957,1],[.877,.736],[.795,.698],[.623,.552]]],d:[[1,1,1,1,0,0,0]],m:[.741,.805],a:.107},{h:[[[.078,1],[.32,1],[.348,.835],[.448,.354],[.414,.301],[.358,.223],[.356,.303],[.295,.397],[.24,.588],[.185,.762],[.12,.866],[.078,1]]],d:[[1,1,1,0,0,0,0,0,0,0,0,1]],m:[.288,.687],a:.123}]},Y:{en:.918,k:[[[[.463,.737],[.602,1.045],[.634,1.055],[.949,1.055],[.996,1.028],[.998,.974],[.648,.307],[.651,-.026],[.603,-.055],[.294,-.055],[.265,-.047],[.239,.003],[.253,.298],[-.062,.977],[-.059,1.03],[-.012,1.055],[.312,1.055],[.345,1.044],[.365,1.016]]]],b:[[[[.59,.263],[.603,0],[.294,0],[.309,.263],[.308,.311],[-.012,1],[.312,1],[.337,.917],[.45,.615],[.468,.615],[.598,.906],[.634,1],[.949,1],[.594,.321]]]],p:[{h:[[[.308,.306],[.308,.311],[.197,.549],[.261,.568],[.424,.611],[.447,.622],[.45,.615],[.454,.615],[.485,.492],[.509,.457],[.434,.392]]],d:[[1,1,0,0,0,1,1,0,0,0,0]],m:[.357,.479],a:.055},{h:[[[.454,.615],[.454,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.478,.638],[.478,.638],[.478,.638],[.533,.664],[.533,.664],[.654,.713],[.654,.713],[.796,.755],[.809,.758],[.809,.758],[.825,.764],[.825,.764],[.825,.764],[.598,.33],[.598,.33],[.598,.33],[.509,.457],[.485,.492],[.485,.492],[.485,.492],[.454,.615]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,1]],m:[.618,.571],a:.073},{h:[[[.478,.638],[.478,.638],[.598,.906],[.598,.906],[.634,1],[.634,1],[.634,1],[.949,1],[.949,1],[.949,1],[.832,.776],[.825,.764],[.825,.764],[.825,.764],[.809,.758],[.809,.758],[.796,.755],[.654,.713],[.654,.713],[.533,.664],[.533,.664],[.478,.638]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.714,.854],a:.087},{h:[[[.59,.263],[.603,0],[.294,0],[.309,.263],[.308,.306],[.434,.392],[.509,.457],[.598,.33],[.594,.321]]],d:[[1,1,1,1,0,0,0,1,1]],m:[.455,.191],a:.112},{h:[[[-.012,1],[-.012,1],[.312,1],[.312,1],[.312,1],[.337,.917],[.337,.917],[.347,.889],[.383,.795],[.447,.622],[.447,.622],[.447,.622],[.424,.611],[.424,.611],[.424,.611],[.261,.568],[.261,.568],[.197,.549],[.197,.549],[.197,.549],[-.012,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.229,.796],a:.125}]},Z:{en:.881,k:[[[[.887,.779],[.875,.745],[.518,.284],[.841,.298],[.891,.273],[.909,.223],[.875,-.039],[.828,-.063],[.201,-.055],[.047,-.064],[-.004,-.038],[-.012,.212],[-0,.245],[.364,.716],[.052,.701],[.007,.72],[-.018,.773],[.013,1.035],[.06,1.06],[.859,1.049],[.887,1.002]]]],b:[[[[.832,.779],[.406,.229],[.655,.229],[.845,.243],[.855,.229],[.83,-.008],[.555,0],[.199,0],[.043,-.009],[.043,.212],[.476,.771],[.233,.771],[.048,.756],[.037,.768],[.059,1.005],[.291,1],[.714,1],[.832,1.002]]]],p:[{h:[[[.7,.608],[.433,.263],[.396,.316],[.305,.424],[.473,.57]]],d:[[1,0,0,0,0]],m:[.483,.456],a:.056},{h:[[[.458,.229],[.655,.229],[.845,.243],[.855,.229],[.83,-.008],[.555,0],[.486,0],[.494,.179]]],d:[[1,1,1,1,1,1,0,0]],m:[.668,.117],a:.084},{h:[[[.037,.768],[.037,.768],[.055,.96],[.059,1.005],[.059,1.005],[.059,1.005],[.291,1],[.291,1],[.703,1],[.703,1],[.703,1],[.569,.895],[.569,.895],[.446,.814],[.446,.814],[.393,.771],[.393,.771],[.393,.771],[.233,.771],[.233,.771],[.15,.764],[.048,.756],[.048,.756],[.048,.756],[.037,.768]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1]],m:[.304,.896],a:.117},{h:[[[.832,.779],[.7,.608],[.473,.57],[.305,.424],[.277,.457],[.271,.506],[.476,.771],[.393,.771],[.446,.814],[.569,.895],[.703,1],[.714,1],[.832,1.002]]],d:[[1,0,0,0,0,1,1,0,0,0,1,1,1]],m:[.594,.742],a:.146},{h:[[[.043,.212],[.043,.212],[.083,.263],[.271,.506],[.271,.506],[.271,.506],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.305,.424],[.396,.316],[.396,.316],[.433,.263],[.433,.263],[.433,.263],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.458,.229],[.458,.229],[.458,.229],[.494,.179],[.494,.179],[.494,.179],[.486,0],[.486,0],[.486,0],[.199,0],[.199,-0],[.043,-.009],[.043,-.009],[.043,-.009],[.043,.212]]],d:[[1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1]],m:[.261,.182],a:.154}]},Q:{en:1.022,k:[[[[.878,.072],[1.152,-.041],[1.196,-.098],[1.194,-.146],[1.136,-.243],[1.036,-.356],[1,-.377],[.95,-.376],[.794,-.291],[.487,-.073],[.351,-.061],[.23,-.02],[.162,.023],[.08,.104],[.035,.177],[-.009,.297],[-.028,.434],[-.023,.588],[.006,.725],[.043,.812],[.09,.885],[.179,.972],[.257,1.019],[.38,1.059],[.479,1.072],[.615,1.068],[.779,1.02],[.847,.978],[.929,.898],[.975,.826],[1.017,.712],[1.037,.49],[1.024,.366],[.993,.252],[.942,.151]],[[.52,.266],[.571,.277],[.587,.303],[.602,.406],[.6,.567],[.588,.651],[.569,.696],[.543,.711],[.48,.715],[.437,.703],[.42,.671],[.406,.56],[.411,.397],[.441,.285]]]],b:[[[[1.133,-.144],[1.093,-.209],[1.047,-.267],[.997,-.317],[.975,-.328],[.923,-.3],[.821,-.243],[.725,-.183],[.634,-.12],[.59,-.087],[.507,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.982,.493],[.978,.432],[.97,.374],[.957,.32],[.94,.269],[.919,.222],[.895,.179],[.866,.14],[.833,.105],[.816,.089],[.777,.06],[.885,.007],[.957,-.025],[1.028,-.054],[1.133,-.093],[1.145,-.121]],[[.522,.21],[.563,.215],[.58,.22],[.601,.231],[.613,.241],[.623,.253],[.632,.268],[.639,.285],[.65,.328],[.657,.403],[.658,.484],[.655,.571],[.65,.623],[.642,.665],[.63,.699],[.621,.718],[.61,.733],[.59,.75],[.575,.758],[.556,.765],[.524,.77],[.476,.77],[.446,.766],[.429,.761],[.415,.754],[.402,.746],[.391,.735],[.382,.722],[.367,.687],[.357,.641],[.351,.562],[.351,.475],[.356,.392],[.362,.343],[.371,.304],[.384,.273],[.399,.249],[.419,.231],[.444,.22],[.474,.213]]]],p:[{h:[[[.642,.661],[.642,.661],[.711,.695],[.711,.695],[.711,.695],[.711,.695],[.838,.825],[.838,.825],[.838,.825],[.903,.84],[.903,.84],[.903,.84],[.907,.834],[.907,.834],[.925,.803],[.925,.803],[.94,.769],[.94,.769],[.953,.734],[.953,.734],[.964,.697],[.964,.697],[.972,.657],[.972,.657],[.978,.615],[.978,.615],[.982,.571],[.982,.571],[.982,.493],[.982,.493],[.98,.462],[.978,.432],[.978,.432],[.97,.374],[.97,.374],[.957,.32],[.957,.32],[.941,.27],[.941,.27],[.941,.27],[.92,.292],[.92,.292],[.872,.332],[.745,.437],[.745,.437],[.658,.5],[.658,.5],[.658,.5],[.655,.571],[.655,.571],[.65,.623],[.65,.623],[.642,.661]]],d:[[1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1]],m:[.839,.571],a:.122},{h:[[[.069,.233],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.144,.864],[.253,.791],[.366,.684],[.357,.641],[.351,.562],[.351,.475],[.354,.422],[.315,.373],[.184,.316]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,0,0,0]],m:[.183,.551],a:.149},{h:[[[.144,.864],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.903,.84],[.838,.825],[.711,.695],[.642,.661],[.642,.665],[.63,.699],[.621,.718],[.61,.733],[.59,.75],[.575,.758],[.556,.765],[.524,.77],[.476,.77],[.446,.766],[.429,.761],[.415,.754],[.402,.746],[.391,.735],[.382,.722],[.367,.687],[.366,.684],[.253,.791]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0]],m:[.527,.866],a:.16},{h:[[[1.133,-.144],[1.093,-.209],[1.047,-.267],[.997,-.317],[.975,-.328],[.923,-.3],[.821,-.243],[.725,-.183],[.634,-.12],[.59,-.087],[.507,-.019],[.495,-.018],[.526,.039],[.706,.13],[.85,.295],[.872,.332],[.92,.292],[.941,.27],[.94,.269],[.919,.222],[.895,.179],[.866,.14],[.833,.105],[.816,.089],[.777,.06],[.885,.007],[.957,-.025],[1.028,-.054],[1.133,-.093],[1.145,-.121]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.83,-.049],a:.17},{h:[[[.495,-.018],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.233],[.184,.316],[.315,.373],[.354,.422],[.356,.392],[.362,.343],[.371,.304],[.384,.273],[.399,.249],[.419,.231],[.444,.22],[.474,.213],[.522,.21],[.563,.215],[.58,.22],[.601,.231],[.613,.241],[.623,.253],[.632,.268],[.639,.285],[.65,.328],[.657,.403],[.658,.484],[.658,.5],[.745,.437],[.872,.332],[.85,.295],[.706,.13],[.526,.039]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0]],m:[.457,.201],a:.184}]},W:{en:1.413,k:[[[[.456,.526],[.517,.767],[.467,.988],[.47,1.02],[.49,1.045],[.521,1.055],[.833,1.055],[.878,1.031],[.972,.522],[1.084,1.032],[1.128,1.055],[1.413,1.055],[1.457,1.033],[1.465,.984],[1.17,-.016],[1.15,-.044],[1.117,-.055],[.766,-.05],[.737,-.014],[.688,.172],[.644,-.013],[.614,-.05],[.261,-.055],[.218,-.034],[-.027,.987],[-.025,1.02],[-.005,1.045],[.026,1.055],[.326,1.055],[.372,1.031]]]],b:[[[[1.117,0],[.79,0],[.696,.362],[.677,.362],[.59,0],[.261,0],[.026,1],[.326,1],[.342,.845],[.439,.311],[.457,.311],[.573,.767],[.521,1],[.833,1],[.855,.815],[.96,.311],[.978,.311],[1.1,.827],[1.128,1],[1.413,1]]]],p:[{h:[[[.026,1],[.026,1],[.326,1],[.326,1],[.326,1],[.332,.939],[.342,.845],[.342,.845],[.375,.663],[.375,.663],[.375,.663],[.322,.578],[.322,.578],[.322,.578],[.159,.461],[.159,.461],[.159,.461],[.153,.459],[.153,.459],[.153,.459],[.026,1]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1]],m:[.209,.773],a:.126},{h:[[[.521,1],[.521,1],[.833,1],[.833,1],[.833,1],[.855,.815],[.855,.815],[.903,.584],[.903,.584],[.903,.584],[.807,.518],[.807,.518],[.807,.518],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.637,.563],[.637,.563],[.637,.563],[.553,.687],[.553,.687],[.553,.687],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.566,.799],[.521,1]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.715,.777],a:.135},{h:[[[.26,.007],[.153,.459],[.159,.461],[.322,.578],[.375,.663],[.439,.311],[.457,.311],[.553,.687],[.637,.563],[.783,.544],[.807,.518],[.753,.48],[.624,.347],[.518,.228],[.381,.07]]],d:[[1,1,0,0,1,1,1,0,0,0,0,0,0,0,0]],m:[.418,.36],a:.19},{h:[[[.979,.313],[.979,.313],[1.096,.808],[1.1,.827],[1.1,.827],[1.128,1],[1.128,1],[1.128,1],[1.413,1],[1.413,1],[1.413,1],[1.155,.126],[1.155,.126],[1.155,.126],[1.016,.255],[1.016,.255],[1.016,.255],[.979,.313]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[1.179,.618],a:.197},{h:[[[.26,.007],[.26,.007],[.381,.07],[.381,.07],[.381,.07],[.381,.07],[.381,.07],[.518,.228],[.518,.228],[.624,.347],[.624,.347],[.753,.48],[.753,.48],[.753,.48],[.807,.518],[.903,.584],[.903,.584],[.903,.584],[.95,.359],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.979,.313],[.979,.313],[.979,.313],[1.016,.255],[1.016,.255],[1.016,.255],[1.016,.255],[1.155,.126],[1.155,.126],[1.155,.126],[1.117,0],[1.117,0],[1.117,0],[.79,0],[.79,0],[.79,0],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.59,0],[.59,0],[.59,0],[.261,0],[.261,0],[.261,0],[.26,.007]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.791,.206],a:.215}]},X:{en:1.019,k:[[[[.772,.528],[1.057,.027],[1.057,-.028],[1.037,-.048],[.64,-.055],[.61,-.046],[.494,.177],[.363,-.046],[.02,-.055],[-.028,-.027],[-.027,.029],[.253,.481],[-.037,.972],[-.037,1.027],[-.017,1.048],[.382,1.055],[.412,1.046],[.525,.829],[.641,1.046],[.671,1.055],[1.022,1.047],[1.049,.999],[1.041,.971]]]],b:[[[[.708,.529],[1.009,0],[.64,0],[.587,.122],[.498,.284],[.383,.107],[.334,0],[.02,0],[.317,.481],[.011,1],[.382,1],[.436,.875],[.524,.717],[.624,.892],[.671,1],[.994,1]]]],p:[{h:[[[.14,.194],[.317,.481],[.213,.657],[.329,.716],[.398,.791],[.41,.775],[.487,.605],[.532,.451],[.505,.435],[.328,.362],[.175,.211]]],d:[[1,1,0,0,0,0,0,0,0,0,0]],m:[.363,.531],a:.085},{h:[[[.011,1],[.011,1],[.382,1],[.382,1],[.382,1],[.436,.875],[.436,.875],[.455,.84],[.455,.84],[.455,.84],[.409,.804],[.409,.804],[.409,.804],[.398,.791],[.329,.716],[.329,.716],[.329,.716],[.213,.657],[.213,.657],[.213,.657],[.011,1]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1]],m:[.247,.866],a:.092},{h:[[[.645,0],[.64,0],[.587,.122],[.498,.284],[.383,.107],[.334,0],[.02,0],[.14,.194],[.175,.211],[.328,.362],[.505,.435],[.532,.451],[.551,.386],[.578,.196],[.612,.078]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.323,.194],a:.12},{h:[[[.708,.529],[1.009,0],[.645,0],[.612,.078],[.578,.196],[.551,.386],[.532,.451],[.641,.515],[.784,.654]]],d:[[1,1,1,0,0,0,0,0,1]],m:[.732,.233],a:.149},{h:[[[.398,.791],[.398,.791],[.409,.804],[.409,.804],[.409,.804],[.455,.84],[.455,.84],[.455,.84],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.624,.892],[.624,.892],[.662,.979],[.671,1],[.671,1],[.671,1],[.994,1],[.994,1],[.994,1],[.784,.654],[.784,.654],[.784,.654],[.641,.515],[.641,.515],[.641,.515],[.532,.451],[.532,.451],[.532,.451],[.487,.605],[.487,.605],[.41,.775],[.41,.775],[.41,.775],[.398,.791]]],d:[[0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0]],m:[.685,.766],a:.152}]}};var Gn={oran:.853,boy:1.0063,taban:.0032,sol:.4291,parca:{ustbacakS:{z:0,e:[-.1194,.5232],k:[[[-.0225,.4196],[-.009,.4195],[-.0079,.4228],[-.0636,.5232],[-.1342,.5359],[-.1342,.5262],[-.1373,.5221],[-.1564,.5211],[-.1604,.5131],[-.1664,.5101],[-.185,.4411],[-.1185,.4345]],[[-.1101,.2597],[-.0688,.2916],[-.0688,.2977],[-.0568,.3058],[-.0507,.3138],[-.0286,.3772],[-.0225,.4004],[-.0225,.4196],[-.0764,.4279],[-.1068,.3534],[-.1554,.2709]],[[-.0764,.4279],[-.1185,.4345],[-.1856,.4406],[-.1976,.3974],[-.1956,.3289],[-.1906,.3209],[-.1906,.3118],[-.1976,.3017],[-.2067,.3007],[-.2101,.2843],[-.1554,.2709],[-.1068,.3534]]]},altbacakS:{z:1,e:[-.1379,.2974],k:[[[-.1008,.335],[-.1956,.335],[-.1956,.3289],[-.1906,.3209],[-.1906,.3118],[-.1976,.3017],[-.2067,.3007],[-.2067,.2957],[-.2097,.2937],[-.2097,.2846],[-.2147,.2796],[-.2288,.2273],[-.2228,.1739],[-.2238,.1582],[-.1462,.1733],[-.0537,.186],[-.0467,.2031],[-.0527,.2645],[-.0547,.2706],[-.0688,.2826],[-.0688,.2977],[-.0653,.3007]],[[-.2238,.1582],[-.2308,.1307],[-.2349,.0864],[-.249,.0663],[-.253,.0582],[-.253,.0522],[-.2631,.0441],[-.2691,.032],[-.2701,.0129],[-.2661,.0079],[-.2077,.0039],[-.2047,.0019],[-.2047,-.0022],[-.1503,-.0022],[-.1493,.0029],[-.1406,.0046],[-.2193,.159]],[[-.1406,.0046],[-.1151,.0099],[-.104,.019],[-.0759,.024],[-.0688,.0341],[-.0668,.0582],[-.0749,.0854],[-.0749,.0944],[-.0698,.0975],[-.0688,.1568],[-.0537,.186],[-.1462,.1733],[-.2193,.159]]]},ustbacakR:{z:0,e:[.1222,.5232],k:[[[.0217,.3957],[.0298,.3648],[.0479,.3128],[.063,.2982],[.1129,.2597],[.205,.2936],[.2029,.2957],[.2029,.3048],[.1948,.3068],[.1868,.3168],[.1868,.3269],[.1902,.3323],[.1189,.3642]],[[.0107,.4228],[.0115,.4203],[.0197,.4205],[.0217,.4185],[.0217,.3957],[.1189,.3642],[.1902,.3323],[.1918,.334],[.1938,.3864],[.0225,.4441]],[[.1938,.3864],[.1918,.4084],[.1757,.4628],[.1747,.4758],[.1667,.497],[.1667,.504],[.1596,.5171],[.1496,.5242],[.1334,.5231],[.1314,.5349],[.0664,.5232],[.0225,.4441]]]},altbacakR:{z:1,e:[.1407,.2974],k:[[[.0459,.2032],[.0539,.181],[.068,.1558],[.07,.1427],[.068,.1045],[.0741,.0944],[.0731,.0763],[.068,.0612],[.07,.028],[.065,.027],[.06,.022],[.06,.0119],[.062,.0099],[.069,.0099],[.0831,.0049],[.1033,.0039],[.1063,.0019],[.1063,-.0022],[.2089,-.0022],[.2089,.0019],[.2119,.0039],[.2472,.0049],[.2602,.0069],[.2663,.0109],[.2653,.03],[.2602,.0401],[.2492,.0492],[.2492,.0572],[.2351,.0793],[.2361,.0975],[.2391,.1015],[.2321,.1025],[.2331,.1116]],[[.063,.2998],[.064,.2826],[.0519,.2716],[.0489,.2615],[.0479,.2289],[.217,.2653],[.2109,.2856],[.2029,.2957],[.2029,.3048],[.1948,.3068],[.1868,.3168],[.1868,.3269],[.1918,.335],[.0943,.335]],[[.0479,.2289],[.0459,.2032],[.2331,.1116],[.2301,.1317],[.222,.1588],[.222,.186],[.224,.188],[.227,.2333],[.217,.2653]]]},govde:{z:2,e:[.0014,.5483],k:[[[-.1937,.8996],[-.1844,.7742],[-.1575,.6531],[-.1454,.6329],[-.1178,.641],[.0082,.7054],[-.0877,.9755],[-.1131,.9819],[-.1151,.978],[-.1302,.979],[-.1272,.975],[-.1272,.9659],[-.1342,.9619],[-.1423,.9619],[-.1513,.9539],[-.1664,.9569],[-.1825,.9559],[-.1836,.9639],[-.1875,.9659]],[[.0963,.7499],[.1133,.7585],[.1822,.7843],[.1965,.8996],[.1892,.9257],[.1828,.9317],[.1807,.9418],[.1767,.9458],[.1787,.9609],[.1747,.975],[.1667,.97],[.1596,.9539],[.1445,.9559],[.1264,.968],[.1254,.983],[.1284,.9852],[.0945,.9727],[.1103,.9639],[.1184,.9549],[.1194,.9498],[.1284,.9438],[.1314,.9388],[.1395,.9388],[.1435,.9357],[.1435,.9277],[.1334,.9237],[.1334,.9196],[.1274,.9116],[.1184,.9116],[.1083,.9196],[.0922,.9207],[.0892,.9237],[.0872,.9579],[.0768,.9662],[.0664,.9624],[.0399,.9609],[.0016,.9624],[.0105,.9364],[.0702,.8214]],[[.0082,.7054],[.0963,.7499],[.0702,.8214],[.0105,.9364],[.0016,.9624],[-.0358,.9624],[-.0877,.9755]],[[-.1454,.6329],[-.1393,.6278],[-.1222,.6218],[-.1191,.6041],[.1643,.6758],[.1822,.7843],[.1133,.7585],[-.1178,.641]],[[-.1191,.6041],[-.1181,.5936],[-.1398,.581],[-.1379,.5734],[-.1403,.5671],[-.1403,.5453],[-.1342,.5362],[-.1342,.5262],[-.1373,.5221],[-.1522,.5213],[-.0729,.4856],[-.0634,.4701],[-.0232,.5682],[.0011,.6354]],[[-.0634,.4701],[-.0265,.4103],[-.0234,.4103],[-.0235,.4185],[-.0215,.4205],[-.0064,.4195],[-.0044,.4175],[.0197,.4205],[.0217,.4127],[.0757,.4856],[.15,.5232],[.1334,.5231],[.1314,.5262],[.1314,.5352],[.1365,.5403],[.1375,.5463],[.1375,.5815],[.1355,.5845],[.1153,.5936],[.1153,.6047],[.1194,.6218],[.1314,.6258],[.1455,.6349],[.1526,.652],[.1611,.6585],[.1643,.6758],[.0011,.6354],[-.0232,.5682]]]},bas:{z:3,e:[-.0033,.8871],k:[[[-.0729,.9247],[-.0451,.8557],[.0346,.8557],[.0157,.9352],[-.0018,.9871],[-.0205,.9891],[-.0225,.9861],[-.0396,.9861],[-.0417,.9901],[-.0447,.9901],[-.0487,.9841],[-.0668,.978]],[[.0346,.8557],[.0386,.8557],[.0711,.9122],[.0621,.9769],[.0409,.9861],[.0409,.9619],[.0308,.9609],[.0268,.971],[.0268,.979],[.0228,.983],[.0107,.983],[.0046,.9871],[-.0018,.9871],[.0157,.9352]]]},ustkolS:{z:4,e:[-.2216,.862],k:[[[-.1602,.8502],[-.1577,.9539],[-.1664,.9569],[-.1825,.9559],[-.1846,.9649],[-.1906,.968],[-.1986,.968],[-.2007,.976],[-.2057,.976],[-.2298,.9609],[-.2459,.9458],[-.251,.9458],[-.251,.9408],[-.256,.9347],[-.248,.9257],[-.247,.9166],[-.2399,.9046],[-.2419,.8945],[-.261,.8895],[-.2671,.8854],[-.2822,.8854],[-.2912,.8925],[-.3003,.9066],[-.3053,.9066],[-.3083,.9116],[-.3114,.9096],[-.3184,.8925],[-.3244,.8573],[-.3305,.8397],[-.2485,.8473]],[[-.333,.6738],[-.2866,.611],[-.2168,.6051],[-.2178,.6137],[-.2278,.6238],[-.2278,.6349],[-.2097,.6469],[-.1926,.6832],[-.1844,.6852],[-.1844,.7242],[-.3305,.7306],[-.3375,.7144],[-.3355,.7053],[-.3371,.6957]],[[-.1844,.7242],[-.1844,.7365],[-.1612,.8118],[-.1602,.8502],[-.2485,.8473],[-.3305,.8397],[-.3415,.8069],[-.3415,.7969],[-.3385,.7888],[-.3325,.7798],[-.3194,.7707],[-.3194,.7627],[-.3254,.7546],[-.3254,.7455],[-.3305,.7306]]]},onkolS:{z:5,e:[-.2866,.6361],k:[[[-.4241,.4801],[-.4241,.4758],[-.4291,.4748],[-.4291,.4638],[-.4251,.4638],[-.419,.4537],[-.412,.4487],[-.412,.4386],[-.415,.4356],[-.415,.4185],[-.41,.3933],[-.408,.344],[-.3929,.3319],[-.3677,.3007],[-.3607,.3007],[-.3526,.2937],[-.3083,.2856],[-.2872,.2947],[-.2701,.3088],[-.261,.3199],[-.261,.3269],[-.2661,.334],[-.2661,.342],[-.249,.343],[-.2409,.347],[-.2359,.3551],[-.2389,.3953],[-.249,.415]],[[-.2773,.6487],[-.333,.724],[-.3375,.7144],[-.3355,.6972],[-.3415,.6892],[-.3506,.6892],[-.3597,.6942],[-.3677,.6952],[-.3838,.6832],[-.3929,.6681],[-.3989,.6429],[-.412,.6107],[-.409,.5614],[-.415,.5503],[-.418,.5232],[-.3384,.533],[-.2248,.5426],[-.2198,.5574],[-.2198,.5795],[-.2168,.5926],[-.2168,.6117],[-.2218,.6198],[-.2278,.6238],[-.2278,.6349],[-.2223,.6394]],[[-.418,.5232],[-.4241,.4801],[-.249,.415],[-.255,.4326],[-.2661,.4467],[-.2661,.4557],[-.256,.4849],[-.255,.496],[-.2319,.5282],[-.2248,.5426],[-.3384,.533]]]},ustkolR:{z:4,e:[.2243,.862],k:[[[.164,.8118],[.1831,.7498],[.2597,.7923],[.3347,.8291],[.3257,.8522],[.3257,.8754],[.3226,.8794],[.3226,.8895],[.3166,.9046],[.3106,.9066],[.3045,.9015],[.2925,.8975],[.2784,.8844],[.2683,.8844],[.2472,.8925],[.222,.9066],[.216,.9066],[.2119,.9156],[.2009,.9227],[.1918,.9227],[.1848,.9287],[.1807,.9418],[.1767,.9458],[.1777,.97],[.1747,.975],[.1707,.974],[.1667,.97],[.1604,.9547]],[[.1831,.7498],[.1872,.7365],[.1872,.6872],[.1968,.6715],[.2663,.7104],[.3337,.7315],[.3317,.7476],[.3226,.7627],[.3226,.7707],[.3357,.7788],[.3448,.7918],[.3448,.8039],[.3377,.8261],[.3347,.8291],[.2597,.7923]],[[.1968,.6715],[.2079,.6479],[.223,.6389],[.227,.6338],[.227,.6238],[.22,.6187],[.216,.6107],[.216,.6048],[.2894,.611],[.3411,.6576],[.3398,.6671],[.3464,.6691],[.3485,.6818],[.3387,.6811],[.3287,.6902],[.3287,.6983],[.3367,.7013],[.3398,.7113],[.3337,.7315],[.2663,.7104]]]},onkolR:{z:5,e:[.2894,.6361],k:[[[.3358,.724],[.2801,.6487],[.222,.6389],[.227,.6338],[.227,.6238],[.22,.6187],[.216,.6107],[.219,.5569],[.3072,.5489],[.4126,.5529],[.4112,.5694],[.4021,.5775],[.3991,.5906],[.3951,.5926],[.3931,.5896],[.385,.5896],[.372,.6016],[.3649,.6167],[.3649,.6228],[.3619,.6258],[.3599,.6449],[.3488,.656],[.3398,.659],[.3418,.6691],[.3619,.6671],[.3639,.6771],[.3589,.6801],[.3579,.6892],[.3478,.6811],[.3387,.6811],[.3287,.6902],[.3287,.6983],[.3367,.7013],[.3398,.7113]],[[.219,.5569],[.228,.5332],[.2522,.496],[.2602,.4628],[.2643,.4577],[.2643,.4487],[.2492,.4285],[.2492,.4195],[.2351,.3933],[.2331,.3781],[.3377,.4189],[.4162,.4428],[.4162,.4497],[.4243,.4597],[.4283,.4597],[.4283,.493],[.4243,.493],[.4223,.496],[.4162,.5473],[.4126,.5529],[.3072,.5489]],[[.2331,.3781],[.2331,.3571],[.2351,.3531],[.2482,.343],[.2653,.342],[.2653,.334],[.2602,.3269],[.2602,.3199],[.2693,.3088],[.2874,.2937],[.3075,.2856],[.3176,.2856],[.3408,.2927],[.3528,.2927],[.3599,.2997],[.3709,.3028],[.3921,.3289],[.3921,.3329],[.4082,.345],[.4132,.4155],[.4162,.4185],[.4162,.4428],[.3377,.4189]]]}}};var Jt=(i,e)=>i+Math.random()*(e-i),hi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ir=(i,e,t)=>i+(e-i)*t,su=i=>1-(1-i)**3,Yn=-8.5,hg=-44,dg=-8,fg=[-6.2,0,6.2],pg=[-10.9,-8.1,-4.35,-2.05,2.05,4.35,8.1,10.9];function Rd({s:i,kam:e,ic:t,ayar:n}){let{HARF:s,butun:r,parcalar:a,tasM:o,kirikM:l,altinlar:c,cevre:u,duzlu:d,GUR:h,U:f,RENK:x,sac:T,bulut:p,yonga:m,halka:S,duzM:E,semse:v,yassi:C,KARA:w,FILDISI:g,DER:A,sarsil:F}=t,I=new Ht;I.visible=!1,i.add(I);let H=new wa,q=(_,k)=>H.load(_,W=>{W.colorSpace=dn,W.anisotropy=4,k?.(W)}),D={kok:I,devler:[],gece:0,geceH:0,hazir:!1,acik:!1,dis:[],kilitli:null},X={tex:{value:null},oranR:{value:16/9},ufuk:{value:.58},ekUfuk:{value:.72},gece:{value:0},z:{value:0},kay:{value:new _e},duz:f.duz,duzZ:f.duzZ,ekran:f.ekran},J=0,re=()=>{++J===2&&(D.hazir=!0,n.kaleHazir?.())};X.tex.value=q("ova.webp?v=1",_=>{X.oranR.value=_.image.width/_.image.height,re()});let $=q("dev.webp?v=1",re),ue=new Ze(new On(2,2),new Tn({uniforms:X,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`uniform sampler2D tex; uniform float oranR,ufuk,ekUfuk,gece,z,duz; uniform vec2 ekran,kay; uniform vec3 duzZ;
    void main(){ vec2 p=gl_FragCoord.xy/ekran; float a=ekran.x/ekran.y, k=min(1.,min(oranR/a,(1.-ufuk)/(1.-ekUfuk)));
      vec2 u=vec2(.5+(p.x-.5)*k*a/oranR, ufuk+(p.y-ekUfuk)*k)+kay; float gk=smoothstep(ufuk+.02,ufuk+.3,u.y); u.x+=gk*(.0035*sin(u.y*17.+z*.16)+.0025*sin(u.y*31.-z*.11)); u.y=clamp(u.y,.003,.997);
      vec3 c=texture2D(tex,u).rgb; float g=exp(-14.*length((u-vec2(.33,ufuk+.035))*vec2(1.7,1.))); c+=vec3(1.,.55,.22)*g*(.20+.05*sin(z*.7))*(1.-gece);
      float l=dot(c,vec3(.3,.55,.15)); c=mix(c,vec3(l)*vec3(.20,.34,.72)*1.05+c*vec3(.05,.06,.12),gece); float y=step(.9975,fract(sin(dot(floor(u*vec2(620.,350.)),vec2(12.9,78.2)))*43758.5))*gk*gece; c+=y*.55;
      vec2 q=p-.5; c*=1.-dot(q,q)*.75; gl_FragColor=vec4(mix(c,duzZ,duz),1.);
      #include <colorspace_fragment>
    }`}));ue.frustumCulled=!1,ue.renderOrder=-9,I.add(ue);let te=(_,k)=>d(new cn({color:_,roughness:.9,envMap:u,envMapIntensity:.22}),"K",{ad:k,puruz:1,bas:h,renk:`vec3 wk=vK+vKay; float ny=${k==="sur"?"vK.y*1.75":"vK.z*.8"}, sr=floor(ny), bx=vK.x*${k==="sur"?"1.05+vK.z*.8":".55"}+mod(sr,2.)*.5+vKay.x*.37+gh(vec3(sr,2.,vKay.x))*.4; vec2 fb=vec2(fract(bx),fract(ny)); float dz=min(min(fb.x,1.-fb.x)*1.1,min(fb.y,1.-fb.y)*.64); float ton=gh(vec3(floor(bx),sr,vKay.x+3.)); diffuseColor.rgb=tasD(wk*.55,diffuseColor.rgb)*mix(.72,1.12,ton); diffuseColor.rgb*=mix(.34,1.,smoothstep(.015,.065,dz)); ${k==="sur"?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.17,.07),.6*smoothstep(.55,.78,gn(wk*1.9+3.))*smoothstep(1.5,.2,vK.y)); diffuseColor.rgb*=mix(.62,1.08,smoothstep(.0,1.9,vK.y));":"diffuseColor.rgb*=.8;"}`}),oe=te("#cfc2ad","sur"),ve=te("#7f776c","yol"),Le=(()=>{let W=new oi([[-.86,0],[.86,0],[.86,1.75],[0,2.25],[-.86,1.75]].map(P=>new _e(...P))),U=new ns(W,{depth:.8,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:2});return U.translate(0,0,-.4),U})(),nt=new Ze(new ai(34,1.1,1.05,1,1,1),oe);nt.position.set(0,.1,-.1),nt.castShadow=nt.receiveShadow=!0,I.add(nt);let ae=new Ze(new On(60,30),ve);ae.geometry.rotateX(-Math.PI/2),ae.position.set(0,0,15),ae.receiveShadow=!0,I.add(ae),pg.forEach(_=>{let k=new Ze(Le,oe);k.position.set(_,.6,-.1),k.castShadow=k.receiveShadow=!0,I.add(k),D.dis.push({m:k,x:_,can:Math.abs(_)<9,t:1})});let Pe=d(new cn({color:"#6e4522",metalness:.9,roughness:.38,envMap:u,envMapIntensity:1.5}),"K",{ad:"tunc",u:{ucuz:f.ucuz},bas:h,renk:"float pas=gn(vK*5.)*.6+gn(vK*17.)*.4; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.17,.13),smoothstep(.52,.8,pas)*.75);"}),Oe=d(new cn({color:"#d8963a",metalness:.9,roughness:.28,envMap:u,envMapIntensity:1.7}),"K"),Je=d(new cn({color:"#54301a",roughness:.75,envMap:u,envMapIntensity:.3}),"K"),De=[[0,1.72],[.16,1.72],[.2,1.6],[.13,1.5],[.3,1.42],[.62,1.34],[.66,1.2],[.62,1.1],[.6,.5],[.66,.46],[.66,.34],[.58,.3],[.53,-.6],[.59,-.64],[.59,-.76],[.52,-.8],[.47,-1.5],[.56,-1.58],[.64,-1.72],[.6,-1.86],[.4,-1.86],[.38,-1.2],[0,-1.2]].map(_=>new _e(..._)).reverse(),$e=new Ma(De,28);$e.rotateX(Math.PI/2);let Ft=new Ta(.585,.085,10,32),it=new ai(.2,.62,2.1),rt=new Oi(.62,.62,.2,18);rt.rotateZ(Math.PI/2);let Mt=fg.map(_=>{let k=new Ht,W=new Ht;k.position.set(_,.95,.95);let U=new Ze($e,Pe);U.castShadow=!0,W.add(U);for(let P of[1.15,.4,-.7]){let le=new Ze(Ft,Oe);le.position.z=P,le.scale.setScalar(P<0?.9:P>1?1.05:1.02),W.add(le)}W.position.y=.42,W.rotation.x=.1,k.add(W);for(let P of[-1,1]){let le=new Ze(it,Je),ce=new Ze(rt,Je);le.position.set(P*.74,.12,.25),ce.position.set(P*.98,-.3,-.1),le.castShadow=ce.castShadow=!0,k.add(le,ce)}return I.add(k),{g:k,n:W,x:_,geri:0,v:0,hy:0,hx:.1}}),fe=(_,k)=>_.n.localToWorld(k.set(0,0,-1.95)),we=Gn.boy,Me={};for(let _ in Gn.parca){let k=Gn.parca[_];Me[_]=k.k.map(W=>{let U=W.map(At=>new _e(...At)),P=U.reduce((At,tn)=>At+tn.x,0)/U.length,le=U.reduce((At,tn)=>At+tn.y,0)/U.length,ce=[],Q=[],ze=[],xe=.02,ge=(At,tn,Hn,Ci)=>{ce.push(At-P,tn-le,Hn),Q.push((At+Gn.sol)/(Gn.oran*we),(tn+Gn.taban)/we),ze.push(Ci)};for(let At of _n.triangulateShape(U,[])){for(let tn of At)ge(U[tn].x,U[tn].y,xe,0);for(let tn of[...At].reverse())ge(U[tn].x,U[tn].y,-xe,.6)}let at=_n.isClockWise(U);U.forEach((At,tn)=>{let Hn=U[(tn+1)%U.length],[Ci,fi]=at?[Hn,At]:[At,Hn];for(let[ps,nn]of[[Ci,-xe],[fi,-xe],[fi,xe],[Ci,-xe],[fi,xe],[Ci,xe]])ge(ps.x,ps.y,nn,1)});let xt=new Qt;return xt.setAttribute("position",new ft(ce,3)),xt.setAttribute("uv",new ft(Q,2)),xt.setAttribute("yan",new ft(ze,1)),{g:xt,x:P-k.e[0],y:le-k.e[1]}})}function Be(){let _={cak:{value:0},pus:{value:0},kizil:{value:0}},k=new qn({map:$,side:An,toneMapped:!1,alphaTest:.45});return k.userData=_,k.onBeforeCompile=W=>{Object.assign(W.uniforms,_,{duz:f.duz,duzK:f.duzK,gece:X.gece,kor:f.vurgu}),W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
attribute float yan; varying float vY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=yan;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying float vY; uniform float cak,pus,duz,gece,kizil; uniform vec3 duzK;`).replace("#include <alphatest_fragment>","if(vY<.5&&diffuseColor.a<alphaTest) discard; diffuseColor.a=1.;").replace("#include <opaque_fragment>",`vec3 c=diffuseColor.rgb; float kr=smoothstep(.12,.45,c.r-c.b)*smoothstep(.35,.7,c.r)*step(vY,.5); if(vY>.8) c=vec3(.15,.135,.125); else if(vY>.5) c=vec3(.10,.08,.07);
          c=pow(c,vec3(1.3)); c=mix(c*vec3(.80,.72,.72),c*vec3(.34,.44,.78),gece*(1.-kr)*step(vY,.5)); c+=kr*vec3(1.,.38,.06)*(.35+.9*kizil); c=mix(c,mix(vec3(.86,.60,.44),vec3(.13,.19,.36),gece),pus); c=mix(c,vec3(1.,.97,.9),cak); if(duz>.5) c=duzK; gl_FragColor=vec4(c,1.);`)},k.customProgramCacheKey=()=>"dev",k}let Ee=new da(1,28);Ee.rotateX(-Math.PI/2);let lt=new Tn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.05,.04,.06,.62*smoothstep(1.,.25,length(v))); }"});function Re(_){let k=new Ht,W={},U=(P,le)=>{let ce=Gn.parca[P],Q=new Ht,ze=le?Gn.parca[le].e:[0,0];Q.position.set(ce.e[0]-ze[0],ce.e[1]-ze[1],(ce.z-(le?Gn.parca[le].z:0))*.012),Q.userData.f=Me[P].map(xe=>{let ge=new Ze(xe.g,_);return ge.position.set(xe.x,xe.y,0),Q.add(ge),ge}),(le?W[le]:k).add(Q),W[P]=Q};for(let[P,le]of[["ustbacakS"],["altbacakS","ustbacakS"],["ustbacakR"],["altbacakR","ustbacakR"],["govde"],["bas","govde"],["ustkolS","govde"],["onkolS","ustkolS"],["ustkolR","govde"],["onkolR","ustkolR"]])U(P,le);return{g:k,P:W}}let je=[];function _t(_,k,W){if(!k.visible)return;k.visible=!1;let U=new Ze(k.geometry,_.m);k.updateWorldMatrix(!0,!1),k.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.renderOrder=2,I.add(U);let P=_.boy,le=(U.position.x-_.g.position.x)/P;je.push({m:U,t:0,vx:le*P*Jt(1.2,3)*W+Jt(-.1,.1)*P,vy:Jt(.15,.75)*P*W,vz:Jt(.1,.6)*P*W,a:[Jt(-4,4)*W,Jt(-5,5)*W,Jt(-3,3)*W],yer:Yn+.2,H:P})}let wt=new Ts(1,16,12),N=E("#1a1216"),Dt=new fa(.8,7,12,1,!0);Dt.rotateX(-Math.PI/2),Dt.translate(0,0,3.5);let dt=Array.from({length:10},()=>{let _=new Ht,k=new Ze(Dt,E("#fff",{transparent:!0,opacity:.9})),W=new Ze(wt,N),U=new Ze(wt,E("#fff",{side:rn}));return U.scale.setScalar(1.28),_.add(k,U,W),_.visible=!1,I.add(_),{g:_,k,h:U,t:9}}),Ct=Array.from({length:6},()=>{let _=new Ht,k=new Ze(v(1.12,.6),E(w)),W=new Ze(v(1,.56),E("#ffb02e")),U=new Ze(v(.6,.5),E("#fffbe8"));return W.position.z=.02,U.position.z=.04,_.add(k,W,U),_.visible=!1,_.renderOrder=5,I.add(_),{g:_,b:W,t:9}});function be(_,k,W,U,P,le=.17){let ce=Ct.find(Q=>Q.t>=1)||Ct[0];ce.t=0,ce.sure=le,ce.R=U,ce.g.position.set(_,k,W),ce.b.material.color.set(P||"#ffb02e"),ce.don=Jt(0,3),ce.g.visible=!0}let Pt=o.clone();Pt.color.set("#fffaf0"),Pt.emissive.set("#fff0d8"),Pt.emissiveIntensity=.2,Pt.onBeforeCompile=o.onBeforeCompile,Pt.customProgramCacheKey=()=>"Htas";let st=E(w),ke=new V,R=new V,y=new Pn;function K(_,k){let U=[..._].map(ze=>s[ze].en),P=U.reduce((ze,xe)=>ze+xe,0)+.09*(_.length-1),le=new Ht,ce=-P/2,Q=[..._].map((ze,xe)=>{let ge=Pt;k&&(ge=c.find(At=>At.userData.bos)||c[xe],ge.userData.bos=!1,ge.userData.sil.value=0,ge.userData.parla.value=-3,ge.opacity=1);let at=new Ze(r(ze),ge),xt=new Ze(C(ze,!0),st);return at.position.x=ce+U[xe]/2,xt.position.set(ce+U[xe]/2,.5,-A*.55),xt.scale.setScalar(1.13),ce+=U[xe]+.09,le.add(at,xt),{c:ze,m:at,k:xt,x:at.position.x,durum:0,at:0}});return le.visible=!1,I.add(le),{g:le,hr:Q,top:P,al:k}}let me=_=>{if(I.remove(_.g),_.al)for(let k of _.hr)k.m.material.userData.bos=!0};D.koy=({h:_,altin:k=!1,sx:W=0,hiz:U=1,olcek:P=1,tip:le="dev",uzak:ce})=>{let Q={h:_,altin:k,sx:W,tip:le,hiz:U,olcek:P,t:0,yol:0,i:0,y:K(_,k),boy:18*P*(e.aspect<.95?1.32:1),adim:Jt(0,6),sars:0,olu:0,vurulan:0,buyuk:1};if(le==="dev"){Q.m=Be(),Q.k=Re(Q.m),Q.g=Q.k.g,Q.g.scale.setScalar(Q.boy),I.add(Q.g),Q.gol=new Ze(Ee,lt),Q.gol.renderOrder=1,I.add(Q.gol);let ze=Q.k.P;Q.sira=[ze.ustkolS,ze.ustkolR,ze.onkolS,ze.govde,ze.onkolR,ze.bas].flatMap(xe=>xe.userData.f.map(ge=>[ge,Math.random()+(xe===ze.bas?1.2:xe===ze.govde?.5:0)])).sort((xe,ge)=>xe[1]-ge[1]).map(xe=>xe[0])}return Q.z=ce??hg,D.devler.push(Q),ye(Q,0),Q};let he=_=>(e.position.z-_)*Math.tan(e.fov*Math.PI/360);function ye(_,k){let W=he(_.z),U=W*e.aspect,P=e.aspect<.95,le=_.sx*U*(P?.9:1);_.g&&(_.g.position.set(le,Yn,_.z),_.gol.position.set(le,Yn+.02,_.z+.3),_.gol.scale.set(_.boy*.36,1,_.boy*.16),_.m.userData.pus.value=hi((e.position.z-_.z-24)/46)*.3);let ce=Math.min(2*W*(P?.05:.092),2*U*(P?.43:.265)/_.y.top)*_.buyuk,Q=e.position.z-_.z,ze=e.position.y+(3.05-e.position.y)*Q/(e.position.z+.1)+ce*.8,xe=_.g?Math.max(ze,Yn+_.boy*.56+(_.bob||0)):Ir(6.2,4.4,hi(_.t/9))+Math.sin(_.t*1.6)*.12;_.y.g.visible=!0,_.o=ce,_.px=le,_.y.g.scale.setScalar(ce),_.y.g.position.set(le,xe-ce*.5,_.z+(_.g?1.6:0)),_.y.g.rotation.z=(_.rz||0)*.6}D.konum=(_,k,W)=>W.set(_.px+_.y.hr[k].x*_.o,_.y.g.position.y+.5*_.o,_.y.g.position.z+.3);let Ae=[];D.at=(_,k,W)=>{D.konum(_,k,R);let U=Mt.slice().sort((le,ce)=>Math.abs(le.x-_.px*.5)+le.geri*5-Math.abs(ce.x-_.px*.5)-ce.geri*5)[0];se(U,R,1),fe(U,ke),U.v=9,be(ke.x,ke.y,ke.z-.2,.95,_.altin?"#ffd257":"#ffb02e"),p(ke.x,ke.y-.1,ke.z-.3,.5,.55),F(.55);let P=dt.find(le=>le.t>=1)||dt[0];P.t=0,P.a=ke.clone(),P.d=_,P.i=k,P.g.visible=!0,P.k.material.color.copy(_.altin?x.altin:x.vurgu),P.h.material.color.copy(P.k.material.color),_.y.hr[k].yolda=!0,Ae.push({t:.125,f:()=>ie(_,k,W)})};function se(_,k,W){_.hy=Math.atan2(-(k.x-_.x),-(k.z-_.g.position.z))*.85,_.hx=hi(Math.atan2(k.y-1.4,_.g.position.z-k.z),-.05,.32)+.06,W&&(_.n.rotation.y=Ir(_.n.rotation.y,_.hy,.8),_.n.rotation.x=Ir(_.n.rotation.x,_.hx,.8),_.n.updateWorldMatrix(!0,!1))}function ie(_,k,W){let U=_.y.hr[k];if(!U||U.durum)return;U.durum=1,D.konum(_,k,ke);let P=_.o;if(_.vurulan++,n.carpti?.(),_.altin){T(ke.x,ke.y,ke.z,7,x.altin,"yaprak",P),W&&(_.olu=1e-4,n.altinTamam?.(_));return}U.m.visible=U.k.visible=!1,be(ke.x,ke.y,ke.z-.4,P*1.15,x.vurgu,.2),T(ke.x,ke.y,ke.z,9,x.oz,"kivilcim",P),m(ke.x,ke.y,ke.z,5,P,1.4);for(let ce of a(U.c)){let Q=new Ze(ce.g,l);Q.scale.setScalar(P),Q.position.set(ke.x+ce.x*P,ke.y+(ce.y-.5)*P,ke.z),I.add(Q),je.push({m:Q,t:.55,vx:(ce.x*5+Jt(-1.5,1.5))*P,vy:Jt(1,5)*P,vz:Jt(0,4)*P,a:[Jt(-7,7),Jt(-6,6),Jt(-7,7)],yer:Yn,H:P*3})}if(!_.g)return;_.m.userData.cak.value=.7,_.sars=1,_.rzH=(k/_.h.length-.5)*.16;let le=_.cok?0:Math.floor(_.sira.length*.62*_.vurulan/_.h.length);for(;(_.kopan||0)<le&&!W;)_t(_,_.sira[_.kopan||0],.8),_.kopan=(_.kopan||0)+1;W&&Se(_)}function Se(_){_.olu=1e-4;let k=_.boy;_.g.traverse(W=>{W.isMesh&&_t(_,W,Jt(.5,1.1))}),_.gol.visible=!1;for(let W=0;W<7;W++)p(_.px+Jt(-.3,.3)*k,Yn+Jt(.05,.55)*k,_.z+1,Jt(.07,.13)*k,Jt(.7,1.1));S(0,_.px,Yn+.1,_.z+.5,.1*k,1.1*k,.7,x.fil),be(_.px,Yn+.6*k,_.z+1,.42*k,x.vurgu,.3),T(_.px,Yn+.55*k,_.z+2,22,x.vurgu,"nokta",k*.22),F(2,!0),n.devYikildi?.(_)}D.yeniYazi=(_,k,W)=>Ae.push({t:W,f:()=>{if(!_.olu){me(_.y),_.h=k,_.i=0,_.vurulan=0,_.y=K(k,!1),_.sars=1.6,be(_.px,Yn+.6*_.boy,_.z+1.2,.3*_.boy,x.vurgu,.3);for(let U=0;U<7&&_.sira[_.kopan||0];U++)_t(_,_.sira[_.kopan||0],1),_.kopan=(_.kopan||0)+1;F(1.8,!0),ye(_,0),_.hazirla?.()}}}),D.yanlis=_=>{_&&(_.sars=.35)},D.disKir=_=>{let k=D.dis.filter(W=>W.can).sort((W,U)=>Math.abs(W.x-_)-Math.abs(U.x-_))[0];if(!k)return 0;k.can=!1,k.t=0;for(let W=0;W<4;W++)p(k.x+Jt(-.7,.7),Jt(.9,2.2),.3,Jt(.35,.6),.9);return m(k.x,1.6,0,26,3.4,1.3),F(3,!0),D.can()},D.can=()=>D.dis.filter(_=>_.can).length,D.onar=()=>{let _=D.dis.find(k=>!k.can&&Math.abs(k.x)<9);return _?(_.can=!0,_.altin=1,T(_.x,1.5,.6,20,x.altin,"yaprak",1.6),!0):!1};function Fe(_,k){let W=_.can||Math.abs(_.x)>9?1:0;_.t=hi(_.t+(W?k*2.2:-k*9)),_.m.scale.y=Math.max(.12,_.can||Math.abs(_.x)>9?su(_.t):_.t)}return D.adim=(_,k,W)=>{if(D.acik){X.z.value=W,D.gece+=(D.geceH-D.gece)*Math.min(1,k*1.5),X.gece.value=D.gece;for(let U of Ae.filter(P=>(P.t-=_)<=0))Ae.splice(Ae.indexOf(U),1),U.f();D.dis.forEach(U=>Fe(U,_));for(let U of Mt)U.v+=(-U.geri*210-U.v*17)*_,U.geri+=U.v*_,U.n.position.z=U.geri*.9,U.n.rotation.x+=(U.hx-U.n.rotation.x)*Math.min(1,_*9),U.n.rotation.y+=(U.hy-U.n.rotation.y)*Math.min(1,_*9),U.g.position.z=.95+U.geri*.35;D.kilitli&&!D.kilitli.olu&&(D.konum(D.kilitli,Math.min(D.kilitli.i,D.kilitli.h.length-1),R),Mt.forEach(U=>se(U,R)));for(let U=D.devler.length-1;U>=0;U--){let P=D.devler[U];P.t+=_;let le=D.kilitli===P;P.buyuk+=((le?1.14:1)-P.buyuk)*Math.min(1,_*12),P.sars*=Math.exp(-_*7);for(let ce of P.y.hr)ce.durum&&P.altin&&(ce.at+=_,ce.m.material.userData.sil.value=hi(ce.at/.16));if(P.olu){if(P.olu+=_,P.altin){let ce=hi(P.olu/.7);ye(P,_),P.y.g.position.y+=-ce*ce*3.2,P.y.g.position.z+=ce*5,P.y.g.scale.multiplyScalar(1-ce*.8);for(let Q of P.y.hr)Q.m.material.opacity=1-hi((ce-.7)/.3);P.y.hr.forEach(Q=>Q.k.visible=!1)}P.olu>.75&&(me(P.y),P.g&&I.remove(P.g,P.gol),D.devler.splice(U,1));continue}if(P.tip==="dev"){let ce=P.k.P;P.vuruyor||(P.yol=hi(P.yol+_*P.hiz*(1-.8*hi(P.sars*2))),P.z=Ir(P.z0??=P.z,dg,P.yol),P.adim+=_*(2.3+1.1*P.hiz*8)*(1-.7*hi(P.sars*2)),P.yol>=1&&(P.vuruyor=1e-4));let Q=Math.sin(P.adim),ze=Math.cos(P.adim),xe=Math.max(0,Q),ge=Math.max(0,-Q);P.rz=Q*.035+(P.rzH||0)*P.sars,ce.ustbacakS.position.y=Gn.parca.ustbacakS.e[1]+xe*.05,ce.altbacakS.scale.y=1-xe*.2,ce.altbacakS.rotation.z=-xe*.06,ce.ustbacakR.position.y=Gn.parca.ustbacakR.e[1]+ge*.05,ce.altbacakR.scale.y=1-ge*.2,ce.altbacakR.rotation.z=ge*.06,ce.govde.position.y=Gn.parca.govde.e[1]+Math.abs(ze)*.014-.01-P.sars*.012,ce.govde.rotation.z=P.rz,ce.govde.position.x=Q*.012,ce.bas.rotation.z=-P.rz*1.6,ce.ustkolS.rotation.z=Q*.09-P.sars*.2,ce.ustkolR.rotation.z=Q*.09+P.sars*.2,ce.onkolS.rotation.z=Q*.07-.03,ce.onkolR.rotation.z=Q*.07+.03,ce.ustkolS.scale.setScalar(1+ge*.035),ce.ustkolR.scale.setScalar(1+xe*.035),P.bob=Math.abs(ze)*.014*P.boy;let at=Math.sign(Q);if(at!==P.ay){P.ay=at;let xt=hi(1-(e.position.z-P.z-20)/45);P.t>.3&&(p(P.px+at*-.13*P.boy,Yn+.2,P.z+.6,.045*P.boy,.6),F(.25+xt*.9),n.adimSesi?.(xt))}if(P.vuruyor){P.vuruyor+=_;let xt=P.vuruyor,At=xt<.5?su(xt/.5):Math.max(0,1-(xt-.5)/.1);ce.ustkolS.rotation.z=-At*2.3,ce.ustkolR.rotation.z=At*2.3,ce.onkolS.rotation.z=-At*.5,ce.onkolR.rotation.z=At*.5,P.g.scale.setScalar(P.boy*(1+At*.06)),xt>.6&&(n.surVuruldu?.(P,D.disKir(P.px*.6)),Se(P))}P.m.userData.cak.value*=Math.exp(-_*15),P.m.userData.kizil.value=.5+.5*Math.sin(P.t*3)+(le?.6:0)}else P.t>P.omur&&(P.olu=.01,P.kacti=!0,n.altinKacti?.(P));ye(P,_)}for(let U of dt)if(U.t<1){U.t+=_/.125;let P=Math.min(1,U.t);D.konum(U.d,U.i,R),U.g.position.lerpVectors(U.a,R,P),U.g.position.y+=Math.sin(P*Math.PI)*.7,ke.copy(R).sub(U.a).normalize(),U.g.quaternion.setFromUnitVectors(R.set(0,0,-1),ke),U.g.scale.setScalar(Ir(.24,.2+U.d.o*.2,P)),U.t>=1&&(U.g.visible=!1)}for(let U of Ct)if(U.t<1){U.t+=_/U.sure;let P=Math.min(1,U.t);U.g.quaternion.copy(e.quaternion),U.g.rotateZ(U.don+P*.3),U.g.scale.setScalar(U.R*(P<.5?Ir(.5,1,su(P*2)):Math.max(.001,1-((P-.5)*2)**2))),U.t>=1&&(U.g.visible=!1)}for(let U=je.length-1;U>=0;U--){let P=je[U];P.t+=_,P.vy-=15*_*(P.H>6?1.3:1),P.m.position.x+=P.vx*_,P.m.position.y+=P.vy*_,P.m.position.z+=P.vz*_,P.m.rotation.x+=P.a[0]*_,P.m.rotation.y+=P.a[1]*_,P.m.rotation.z+=P.a[2]*_,P.m.material.userData.cak&&P.t<.6&&(P.m.material.userData.cak.value*=Math.exp(-_*9)),P.m.position.y<P.yer&&P.vy<0&&(!P.toz&&P.H>6&&(P.toz=1,Math.random()<.3&&p(P.m.position.x,Yn+.2,P.m.position.z+.5,.035*P.H,.6)),P.m.position.y=P.yer,P.vy*=-.25,P.vx*=.5,P.vz*=.5,P.a=P.a.map(le=>le*.4)),P.t>1.1&&P.m.scale.multiplyScalar(Math.max(.01,1-_*6)),P.t>1.6&&(I.remove(P.m),je.splice(U,1))}}},D.temizle=()=>{Ae.length=0;for(let _ of D.devler)me(_.y),_.g&&I.remove(_.g,_.gol);D.devler.length=0;for(let _ of je)I.remove(_.m);je.length=0,D.kilitli=null;for(let _ of dt)_.t=9,_.g.visible=!1;D.dis.forEach(_=>{_.can=Math.abs(_.x)<9,_.t=1})},D.ufuk=_=>{X.ekUfuk.value=_},D.kay=(_,k)=>X.kay.value.set(_,k),D}var Pd=[{x:0,t:"KeyQ Q ls|KeyW W ly|KeyE E lo|KeyR R li|KeyT T li|KeyY Y ri|KeyU U ri|KeyI I ro|KeyO O ry|KeyP P rs|BracketLeft Ğ rs|BracketRight Ü rs"},{x:.3,t:"KeyA A ls|KeyS S ly|KeyD D lo|KeyF F li|KeyG G li|KeyH H ri|KeyJ J ri|KeyK K ro|KeyL L ry|Semicolon Ş rs|Quote İ rs"},{x:.8,t:"KeyZ Z ls|KeyX X ly|KeyC C lo|KeyV V li|KeyB B li|KeyN N ri|KeyM M ri|Comma Ö ro|Period Ç ry"}],mg={s:"serçe",y:"yüzük",o:"orta",i:"işaret",b:"başparmak"},di={},Kn={};Pd.forEach(i=>i.t.split("|").forEach(e=>{let[t,n,s]=e.split(" ");di[n]={kod:t,k:s,parmak:(s[0]==="l"?"sol ":"sağ ")+mg[s[1]]},Kn[t]=n}));di[" "]={kod:"Space",k:"rb",parmak:"başparmak"};Kn.Space=" ";var Dr={bordo:{ad:"Bordo",ic:"#78183a",dis:"#12030a",zemin:"#54112a",vurgu:"#16e0cc",oz:"#f0fffc",kir:"#ff9db0"},lacivert:{ad:"Lâcivert",ic:"#1c3f9c",dis:"#040818",zemin:"#122a6c",vurgu:"#ff8a2b",oz:"#fff6e8",kir:"#9db8ff"},zumrut:{ad:"Zümrüt",ic:"#0f6a54",dis:"#02100c",zemin:"#0a4638",vurgu:"#ff5d79",oz:"#fff0f2",kir:"#a8ffe2"},erguvan:{ad:"Erguvan",ic:"#6a2092",dis:"#0e0316",zemin:"#471464",vurgu:"#5cf2ff",oz:"#f0feff",kir:"#e0a8ff"},siyah:{ad:"Kara",ic:"#3a3532",dis:"#060505",zemin:"#26221f",vurgu:"#ff4a2e",oz:"#fff3ec",kir:"#ffd9c0"}},ht=(i,e)=>i+Math.random()*(e-i),Ls=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),fn=(i,e,t)=>i+(e-i)*t,gg={kup:i=>1-(1-i)**3,dort:i=>1-(1-i)**4,ust:i=>i>=1?1:1-2**(-10*i),geri:(i,e=1.4)=>1+(e+1)*(i-1)**3+e*(i-1)**2},{kup:Pr,dort:_g,ust:Cd,geri:Id}=gg,Ds="#f1e6cf",Lr="#12060a";function Ld(i,e){let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new ll({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.kayit});n.toneMapping=Da,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=ws;let s=Math.min(devicePixelRatio||1,2);n.setPixelRatio(s);let r=new mr,a=new gn(38,1,.1,120),o={ic:{value:new et},dis:{value:new et},vurgu:{value:new et},duz:{value:0},duzZ:{value:new et},duzH:{value:new et(Ds)},duzK:{value:new et(Lr)},ekran:{value:new _e(1,1)},guc:{value:0},nefes:{value:0},sis:{value:0},ucuz:{value:0}},l=`uniform vec3 ic,dis,vurgu,duzZ; uniform float duz,guc,nefes; uniform vec2 ekran;
    vec3 fon(vec2 f){ vec2 u=f/ekran; vec2 q=(u-vec2(.5,.60))*vec2(ekran.x/ekran.y>1.?1.05:.8,1.35); float d=length(q);
      vec3 c=mix(ic*(1.+.30*guc+.05*nefes),dis,smoothstep(.02,.80,d)); c+=vurgu*.055*guc*smoothstep(.5,.0,d);
      float g=fract(sin(dot(floor(f*.75),vec2(12.9898,78.233)))*43758.5453); c*=.965+.07*g; return c; }`,c=new Tn({uniforms:o,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:l+`void main(){ gl_FragColor=vec4(mix(fon(gl_FragCoord.xy),duzZ,duz),1.);
#include <colorspace_fragment>
}`}),u=new Ze(new On(2,2),c);u.frustumCulled=!1,u.renderOrder=-10,r.add(u);let d="float gh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float gn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z); } vec3 tasD(vec3 p,vec3 c){ if(ucuz>.5) return c; float a=gn(p*3.1+gn(p*6.)*1.4), v=abs(gn(p*2.3+vec3(7.))-.5)*2., t=gn(p*38.); c*=mix(.84,1.06,a); c=mix(c*vec3(.62,.52,.47),c,smoothstep(.0,.13,v)*.55+.45); return c*mix(.90,1.05,t); }";function h(L,B,j){return L.onBeforeCompile=ne=>{ne.uniforms.duz=o.duz,ne.uniforms.ucuz=o.ucuz,ne.uniforms.duzR=B==="K"?o.duzK:o.duzH,ne.uniforms.duzK=o.duzK,ne.uniforms.vurguR=o.vurgu,j?.u&&Object.assign(ne.uniforms,j.u),ne.vertexShader=ne.vertexShader.replace("#include <common>",`#include <common>
`+(j?.ic?"attribute float ic; varying float vIc;":"")+"varying vec3 vK,vKay;").replace("#include <begin_vertex>",`#include <begin_vertex>
vK=position; vKay=vec3(floor(modelMatrix[3].x*.4),0.,0.);`+(j?.ic?"vIc=ic;":"")),ne.fragmentShader=ne.fragmentShader.replace("#include <common>",`#include <common>
uniform float duz,ucuz; uniform vec3 duzR,duzK,vurguR; varying vec3 vK,vKay;`+(j?.ic?"varying float vIc;":"")+(j?.bas||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(j?.renk||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(j?.puruz?"if(ucuz<.5){ vec3 gp=vK*26.; float g0=gn(gp); vec3 gg=vec3(gn(gp+vec3(.35,0,0))-g0,gn(gp+vec3(0,.35,0))-g0,gn(gp+vec3(0,0,.35))-g0); normal=normalize(normal-"+(j.puruz===1?"":j.puruz)+".34*gg); }":"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(j?.metal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(j?.isik||"")).replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+(j?.son||"")+"if(duz>.5) gl_FragColor=vec4("+(j?.ic?"mix(duzR,duzK,step(.5,vIc))":"duzR")+",1.);")},L.customProgramCacheKey=()=>B+(j?.ad||""),L}let f=new cn({roughness:.95,metalness:0});f.onBeforeCompile=L=>{Object.assign(L.uniforms,o),L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;`+l).replace("#include <opaque_fragment>",`#include <opaque_fragment>
      float uz=smoothstep(1.5,9.,length(vec2(vD.x*.62,vD.z+2.))); gl_FragColor.rgb=mix(gl_FragColor.rgb,fon(gl_FragCoord.xy),uz); if(duz>.5) gl_FragColor.rgb=duzZ;`)},f.toneMapped=!1;let x=new Ze(new On(90,60),f);x.rotation.x=-Math.PI/2,x.position.z=-8,x.receiveShadow=!0,r.add(x);let T=-2,p=new As("#fffaf2",3.5);p.position.set(-7.5,10,8),p.target.position.set(0,0,T+2),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-10,right:10,top:8,bottom:-7,near:2,far:30}),p.shadow.bias=-8e-4,p.shadow.normalBias=.035,p.shadow.radius=3,r.add(p,p.target);let m=new As("#fff",3.4);m.position.set(7,2.6,-9),r.add(m);let S=new As("#fff",1.6);S.position.set(-9,2,-7),r.add(S);let E=new Ea("#fff","#000",.42);r.add(E);let v=new Ia("#fff",0,13,1.5);r.add(v);let C=(()=>{let L=new mr;L.background=new et("#0b0608");let B=(Te,Ve,G,O,pe,He,tt="#fff")=>{let Qe=new Ze(new On(O,pe),new qn({color:new et(tt).multiplyScalar(He),side:An}));Qe.position.set(Te,Ve,G),Qe.lookAt(0,0,0),L.add(Qe)};B(-5,6,4,7,2,9,"#fff2dd"),B(7,2.5,1,1,8,7),B(-8,1,-3,1,8,5),B(0,3,9,12,1,3.5),B(0,-5,4,12,3,.6);let j=new Er(n),ne=j.fromScene(L,.02).texture;return j.dispose(),ne})(),w=h(new cn({color:"#fdf6e8",roughness:.55,envMap:C,envMapIntensity:.32}),"H",{ad:"tas",u:{sis:o.sis,icS:o.ic},bas:"uniform float sis; uniform vec3 icS;"+d,puruz:1,renk:"diffuseColor.rgb=tasD(vK+vKay,diffuseColor.rgb);diffuseColor.rgb*=mix(vec3(.80,.74,.72),vec3(1.05),smoothstep(-.05,.95,vK.y));",son:"gl_FragColor.rgb=mix(gl_FragColor.rgb,icS*.5,sis*.93);"}),g=new qn({toneMapped:!1}),A=h(new cn({color:"#fdf6e8",roughness:.6,envMap:C,envMapIntensity:.28}),"H",{ad:"kirik",ic:1,u:{kor:{value:1}},bas:"uniform float kor;"+d,puruz:1,renk:"diffuseColor.rgb=tasD(vK+vKay,diffuseColor.rgb); diffuseColor.rgb=mix(diffuseColor.rgb,vurguR*.28,vIc);",isik:"float dm=gn(vK*9.+vKay); totalEmissiveRadiance+=vIc*vurguR*kor*(.35+1.1*smoothstep(-.3,.3,vK.z)*mix(.55,1.25,dm));"}),F=Array.from({length:14},()=>{let L={value:0},B={value:-3},j=h(new cn({color:"#fdf6e8",roughness:.3,envMap:C,envMapIntensity:1.25,transparent:!0}),"H",{ad:"altin",u:{sil:L,parla:B},puruz:"(1.-.8*vA)*",bas:d+"uniform float sil,parla; float vA,vC;",renk:"vC=(vK.x*.82+vK.y*.57)+.45; vA=(1.-smoothstep(sil*2.-.06,sil*2.,vC))*step(.001,sil); diffuseColor.rgb=mix(tasD(vK+vKay,diffuseColor.rgb)*mix(vec3(.80,.74,.72),vec3(1.05),smoothstep(-.05,.95,vK.y)),diffuseColor.rgb,vA); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.60,.12),vA);",metal:"metalnessFactor=vA*.62; roughnessFactor=mix(.6,.24,vA);",isik:"totalEmissiveRadiance+=vA*vec3(.50,.24,.018)+vec3(1.,.95,.8)*1.6*(smoothstep(.10,.0,abs(vC-sil*2.)) * step(.01,sil)*step(sil,.98) + .8*smoothstep(.16,.0,abs(vC-parla)));"});return j.userData={sil:L,parla:B,bos:!0},j}),I=L=>{let[B,...j]=L,ne=new oi(B.map(Te=>new _e(...Te)));return ne.holes=j.map(Te=>new Ss(Te.map(Ve=>new _e(...Ve)))),ne},H=.5,q={},D=(L,B)=>q[L]??=B(),X=L=>D("b"+L,()=>{let B=new ns(Gi[L].b.map(I),{depth:H-.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05,bevelSegments:3,curveSegments:1});return B.translate(-Gi[L].en/2,0,-(H-.1)/2),B}),J=(L,B)=>D((B?"d":"y")+L,()=>{let j=new xr(Gi[L][B?"k":"b"].map(I),1);return j.translate(-Gi[L].en/2,-.5,0),j}),re=L=>D("p"+L,()=>Gi[L].p.map(B=>{let j=[],ne=[],[Te,Ve]=B.m,G=H/2,O=.035,pe=(gt,Vt,Qn,mi)=>{j.push(gt-Te,Vt-Ve,Qn),ne.push(mi)},He=B.h.map(gt=>gt.map(Vt=>new _e(...Vt))),tt=He.flat();for(let gt of _n.triangulateShape(He[0],He.slice(1))){for(let Vt of gt)pe(tt[Vt].x,tt[Vt].y,G,0);for(let Vt of[...gt].reverse())pe(tt[Vt].x,tt[Vt].y,-G,0)}He.forEach((gt,Vt)=>{let Qn=_n.isClockWise(gt)!==Vt>0;gt.forEach((mi,vu)=>{let yu=gt[(vu+1)%gt.length],Hs=B.d[Vt][vu]?0:1,[Ws,Xs]=Qn?[yu,mi]:[mi,yu];pe(Ws.x,Ws.y,-G,Hs),pe(Xs.x,Xs.y,-G,Hs),pe(Xs.x,Xs.y,G,Hs),pe(Ws.x,Ws.y,-G,Hs),pe(Xs.x,Xs.y,G,Hs),pe(Ws.x,Ws.y,G,Hs)})});let Qe=new Qt;return Qe.setAttribute("position",new ft(j,3)),Qe.setAttribute("ic",new ft(ne,1)),Qe.computeVertexNormals(),{g:Qe,x:Te-Gi[L].en/2,y:Ve,a:B.a}})),$=(L,B)=>{let j=new oi;for(let ne=0;ne<L;ne++){let[Te,Ve]=B(ne);ne?j.lineTo(Te,Ve):j.moveTo(Te,Ve)}return new xr(j)},ue=(L,B)=>$(16,j=>{let ne=j*Math.PI/8+Math.PI/8,Te=j%2?L*B:L;return[Math.cos(ne)*Te,Math.sin(ne)*Te]}),te=$(4,L=>[[0,.5],[.5,0],[0,-.5],[-.5,0]][L].map(B=>B*1)),oe=(L,B)=>new qn({color:L,toneMapped:!1,side:An,...B}),ve=.96,Le=new Ht;Le.position.set(0,1,3.15),Le.rotation.x=.26,r.add(Le);function nt(L,B,j,ne,Te=.12,Ve=.05){let G=new oi,O=-L/2,pe=-B/2;G.moveTo(O+ne,pe),G.lineTo(O+L-ne,pe),G.quadraticCurveTo(O+L,pe,O+L,pe+ne),G.lineTo(O+L,pe+B-ne),G.quadraticCurveTo(O+L,pe+B,O+L-ne,pe+B),G.lineTo(O+ne,pe+B),G.quadraticCurveTo(O,pe+B,O,pe+B-ne),G.lineTo(O,pe+ne),G.quadraticCurveTo(O,pe,O+ne,pe);let He=new ns(G,{depth:j,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:4,curveSegments:5});He.rotateX(-Math.PI/2);let tt=He.attributes.position;for(let Qe=0;Qe<tt.count;Qe++){let gt=Ls(tt.getY(Qe)/j),Vt=1-Te*gt;tt.setX(Qe,tt.getX(Qe)*Vt),tt.setZ(Qe,tt.getZ(Qe)*Vt-.03*gt)}if(He.computeVertexNormals(),Ve){let Qe=He.attributes.normal;for(let gt=0;gt<tt.count;gt++)if(Qe.getY(gt)>.95){let Vt=new V(-tt.getX(gt)/L*2*Ve*4,1,-tt.getZ(gt)/B*2*Ve*2).normalize();Qe.setXYZ(gt,Vt.x,Vt.y,Vt.z)}}return He}let ae=h(new cn({color:"#2a1a1f",roughness:.33,metalness:.1,envMap:C,envMapIntensity:.75}),"K"),Pe=h(new cn({color:"#1b0f14",roughness:.6,metalness:0,envMap:C,envMapIntensity:.35}),"K"),Oe=new Ze(nt(12.15,4.5,.1,.22,0,0),Pe);Oe.position.set(0,-.12,1.62),Oe.castShadow=Oe.receiveShadow=!0,Le.add(Oe);let Je=nt(ve*.84,ve*.84,.3,.1),De=nt(5.3,ve*.78,.26,.1,.03),$e=new On(.76,.76);$e.rotateX(-Math.PI/2);let Ft=()=>h(new cn({color:"#2a1a1f",roughness:.33,metalness:.1,envMap:C,envMapIntensity:.75,emissive:"#000"}),"K",{ad:"tus",isik:"float kn=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6); float ph=smoothstep(.20,.33,vK.y)*(1.-smoothstep(.55,.9,abs(normal.y)*1.0)); totalEmissiveRadiance+=vec3(.95,.86,.80)*(kn*.07+ph*.05);"});function it(L){let B=document.createElement("canvas");B.width=B.height=128;let j=B.getContext("2d");j.font='900 92px "Alegreya Sans", sans-serif',j.textAlign="center",j.fillStyle="#fff",j.fillText(L,64,92),(L==="F"||L==="J")&&(j.beginPath(),j.roundRect(44,108,40,8,4),j.fill());let ne=new ca(B);return ne.colorSpace=dn,ne.anisotropy=8,ne}let rt={};function Mt(L,B,j,ne){let Te=new Ht,Ve=Ft(),G=new Ze(ne,Ve);G.castShadow=G.receiveShadow=!0,G.userData.harf=L,Te.add(G);let O=null;L!==" "&&(O=new Ze($e,new qn({map:it(L),color:Ds,transparent:!0,depthWrite:!1,toneMapped:!1})),O.position.set(0,.375,-.02),Te.add(O)),Te.position.set(B,0,j),Le.add(Te),rt[L]={k:Te,m:Ve,kap:G,y:O,x:B,z:j,bas:9,isi:0,yan:0,kilavuz:0}}Pd.forEach((L,B)=>L.t.split("|").forEach((j,ne)=>Mt(j.split(" ")[1],(L.x+ne-5.5)*ve,B*ve,Je))),Mt(" ",(.8+4-5.5)*ve,3*ve-.02,De);{let L=(B,j,ne)=>{let Te=new Ze(nt((j-B)*ve-.16,ve*.84,.26,.1,.08),Pe);Te.position.set(((B+j)/2-6)*ve,0,ne*ve),Te.receiveShadow=!0,Le.add(Te)};L(11.3,12,1),L(0,.8,2),L(9.8,12,2),L(0,2.5,3),L(8.1,12,3)}let fe={},we={ls:"A",ly:"S",lo:"D",li:"F",lb:" ",rb:" ",ri:"J",ro:"K",ry:"L",rs:"Ş"},Me=h(new cn({color:"#8d5526",roughness:.42,envMap:C,envMapIntensity:.5}),"H"),Be=oe("#fff"),Ee=new Oi(.075,.12,2.6,14);Ee.translate(0,2.08,0),Ee.rotateX(Math.PI/2);let lt=new Oi(.078,.012,.8,14);lt.translate(0,.4,0),lt.rotateX(Math.PI/2);for(let L in we){let B=new Ht,j=new Ze(Ee,Me),ne=new Ze(lt,Be);j.castShadow=!0,B.add(j,ne);let Te=rt[we[L]],Ve=L[1]==="b"?L[0]==="l"?-.85:.85:0;B.userData={x:Te.x+Ve,z:3.7},B.position.set(Te.x+Ve,.1,3.7),B.rotation.x=-.06,Le.add(B),fe[L]=B}let Re=new vn,je=new V,_t=new V,wt=new Pn,N={vurgu:new et,oz:new et,altin:new et("#ffc23a"),fil:new et(Ds),kara:new et(Lr)},Dt=oe("#fff"),dt=oe("#fff"),Ct=oe(Lr),be=oe("#ffc23a"),Pt=(L,B,j)=>$(4,ne=>[[-L,0],[L,0],[L*j*.2,-B],[-L*j,-B*.9]][ne]),st=Pt(.36,1.5,.5),ke=Pt(.3,1.4,.45),R=Pt(.13,1.02,.5),y=Array.from({length:9},(L,B)=>{let j=new Ht,ne=new Ht,Te=new Ze(st,Ct),Ve=new Ze(ke,Dt),G=new Ze(R,dt),O=new Ze(te,Ct),pe=new Ze(te,Dt);return Te.position.z=-.03,G.position.z=.01,O.position.z=.04,pe.position.z=.06,ne.add(Te,Ve,G),j.add(ne,O,pe),j.visible=!1,j.renderOrder=6,r.add(j),{g:j,kg:ne,hd:O,hy:pe,t:9}}),K=ue(1.1,.56),me=ue(1,.52),he=ue(.62,.5),ye=Array.from({length:9},()=>{let L=new Ht,B=new Ze(K,Ct),j=new Ze(me,oe("#fff")),ne=new Ze(he,dt);return j.position.z=.02,ne.position.z=.04,L.add(B,j,ne),L.visible=!1,r.add(L),{g:L,b:j,c:ne,t:9}}),Ae=new Sa(.945,1,64),se=Array.from({length:12},()=>{let L=new Ze(Ae,oe("#fff",{transparent:!0,depthWrite:!1}));return L.visible=!1,r.add(L),{m:L,t:9}});function ie(L,B,j,ne,Te,Ve,G,O,pe){let He=se.find(tt=>tt.t>=1)||se[0];(pe?Le:r).add(He.m),He.m.rotation.x=-Math.PI/2,He.m.position.set(B,j,ne),He.R0=Te,He.R1=Ve,He.sure=G,He.t=0,He.m.material.color.copy(O),He.m.visible=!0}let Se=240,Fe=new es(te,oe("#fff"),Se),_=Array.from({length:Se},()=>({o:0})),k=0;Fe.frustumCulled=!1;for(let L=0;L<Se;L++)Fe.setColorAt(L,N.fil);r.add(Fe);function W(L,B,j,ne,Te,Ve,G){t&&(ne=Math.ceil(ne/3));for(let O=0;O<ne;O++){let pe=_[k=(k+1)%Se],He=Ve==="kivilcim"?Math.PI*2*(O+Math.random()*.7)/ne:ht(.15,2.99),tt=(Ve==="kivilcim"?ht(5.5,9):ht(2.5,6.5))*G;Object.assign(pe,{tur:Ve,x:L,y:B,z:j+ht(-.05,.3),vx:Math.cos(He)*tt,vy:Math.sin(He)*tt,vz:Ve==="nokta"?ht(-1,4):ht(0,2),o:1,h:Ve==="kivilcim"?ht(4.2,6):Ve==="yaprak"?ht(1.1,1.6):ht(1.3,2),b:(Ve==="kivilcim"?ht(.2,.34):ht(.05,.11))*G,a:ht(0,6),b2:ht(0,6),w:ht(-9,9),g:Ve==="kivilcim"?4:Ve==="yaprak"?2.2:15}),Ve==="yaprak"&&(pe.vx*=.35,pe.vy*=.5),Fe.setColorAt(k,Te)}Fe.instanceColor.needsUpdate=!0}let U=54,P=new Ts(1,14,10),le=new es(P,oe(Ds),U),ce=new es(P,oe(Lr,{side:rn}),U),Q=Array.from({length:U},()=>({t:9})),ze=0;le.frustumCulled=ce.frustumCulled=!1,r.add(ce,le);function xe(L,B,j,ne,Te=.5){for(let Ve=0;Ve<6;Ve++){let G=Ve*1.05+ht(-.3,.3),O=Q[ze=(ze+1)%U];Object.assign(O,{x:L+Math.cos(G)*ne*.62*(Ve?1:0),y:B+Math.abs(Math.sin(G))*ne*.55,z:j+ht(0,.1),R:ne*ht(.42,.72),t:0,sure:Te*ht(.8,1.15),vx:Math.cos(G)*ne*.8})}}let ge=90,at=(()=>{let L=new ba(1),B=L.attributes.position.count;return L.setAttribute("ic",new ft(Array.from({length:B},(j,ne)=>ne<6?1:0),1)),L.computeVertexNormals(),L})(),xt=new es(at,A,ge),At=Array.from({length:ge},()=>({o:0})),tn=0;xt.frustumCulled=!1,xt.castShadow=!0,r.add(xt);function Hn(L,B,j,ne,Te,Ve=1){for(let G=0;G<ne;G++)Object.assign(At[tn=(tn+1)%ge],{x:L+ht(-.25,.25)*Te,y:B+ht(-.3,.3)*Te,z:j+.2,vx:ht(-3.4,3.4)*Te*Ve,vy:ht(1.5,6)*Te*Ve,vz:ht(-3,2.5)*Te,b:ht(.03,.07)*Te,a:ht(0,6),c:ht(0,6),wa:ht(-12,12),wc:ht(-12,12),o:ht(.5,.8)})}let Ci=new ai(ve*.8,.06,ve*.8),fi=Array.from({length:10},()=>{let L=new Ht,B=new Ze(Je,h(new cn({color:"#2a1a1f",roughness:.33,envMap:C,envMapIntensity:.9,emissive:"#000"}),"K")),j=new Ze($e,new qn({color:"#fff",transparent:!0,depthWrite:!1,toneMapped:!1})),ne=new Ze(Ci,Dt);return j.position.y=.377,ne.position.y=-.04,L.add(B,j,ne),L.visible=!1,Le.add(L),{g:L,k:B,y:j,t:9}}),ps=(()=>{let L=[];for(let j=0;j<46;j++){let ne=j/46*Math.PI*2+ht(-.05,.05),Te=ht(3.2,4.6),Ve=ht(.006,.035),G=ht(9,15);L.push(Math.cos(ne)*Te,Math.sin(ne)*Te*.72,0,Math.cos(ne-Ve)*G,Math.sin(ne-Ve)*G,0,Math.cos(ne+Ve)*G,Math.sin(ne+Ve)*G,0)}let B=new Qt;return B.setAttribute("position",new ft(L,3)),B})(),nn=new Ze(ps,oe(Ds,{depthTest:!1})),En=new Ze(ue(3.3,.74),oe(Ds));nn.visible=En.visible=!1,nn.renderOrder=-2,En.renderOrder=-3,En.material.depthTest=!1,r.add(nn,En);let Sn=new Ht,Br=new Ze(te,oe(Lr)),qi=new Ze(te,Dt);Br.scale.setScalar(.4),qi.scale.setScalar(.27),qi.position.z=.02,Sn.add(Br,qi),Sn.visible=!1,r.add(Sn);let zt=null,yl=[],Rn=[],Gr=10,Gs=2.4,Cn=!1,$n=0,ms=0,Vs=0,Yi=1,b=0,z=9,ee=0,Y=0,Z=0,Ie=-9,Xe=0,Ce=0,Ne=[],Ke=0;function ct(L,B){let ne=[...L].map(He=>Gi[He].en),Te=ne.reduce((He,tt)=>He+tt,0)+.07*(L.length-1),Ve=Math.min(Gs,Gr/Te),G=new Ht,O=-Te/2,pe=[...L].map((He,tt)=>{let Qe=w;B&&(Qe=F.find(Vt=>Vt.userData.bos)||F[tt],Qe.userData.bos=!1,Qe.userData.sil.value=0,Qe.userData.parla.value=-3,Qe.opacity=1);let gt=new Ze(X(He),Qe);return gt.castShadow=gt.receiveShadow=!0,gt.position.x=O+ne[tt]/2,O+=ne[tt]+.07,G.add(gt),{c:He,m:gt,x:gt.position.x,durum:0,at:0,par:null}});return G.scale.setScalar(.001),G.visible=!1,r.add(G),zt={g:G,hr:pe,al:B,o:Ve,t:-(vt?.14:0),en:Te*Ve,z:T,yuk:.26*Ve+.02,vuran:0},vt=!1,zt}let vt=!1;function Ye(L,B,j){let ne=L.hr[B],Te=ne.x*L.o,Ve=L.yuk+.5*L.o,G=L.z+H/2*L.o,O=L.o;if(ne.durum=1,ne.at=0,L.vuran++,Ge.vakur){v.color.copy(N.altin),v.position.set(Te,Ve+.2,G+1.5),v.intensity=16;return}let pe=ye.find(He=>He.t>=1)||ye[0];if(pe.t=0,pe.g.visible=!0,pe.g.position.set(Te,Ve,L.z-.34*O),pe.g.rotation.z=ht(-.2,.2),pe.R=O*(L.al?1.05:1.25+Ke*.1),pe.b.material.color.copy(L.al?N.altin:N.vurgu),v.color.copy(L.al?N.altin:N.vurgu),v.position.set(Te,Ve+.2,G+1.3),v.intensity=34,b=1,L.al){W(Te,Ve,G,7,N.altin,"yaprak",O);return}W(Te,Ve,G+.1,9+Ke*2,Math.random()<.5?N.oz:N.vurgu,"kivilcim",O),Hn(Te,Ve,G,3,O),ne.m.visible=!1,ne.par=re(ne.c).map(He=>{let tt=new Ze(He.g,A);tt.castShadow=tt.receiveShadow=!0;let Qe=ne.x+He.x,gt=He.y;tt.position.set(Qe,gt,0),L.g.add(tt);let Vt=He.x,Qn=He.y-.5,mi=Math.hypot(Vt,Qn)||1;return{m:tt,bx:Qe,by:gt,hx:Vt/mi*ht(.035,.065),hy:Math.max(-.01,Qn/mi*ht(.03,.055)),hz:-ht(.02,.12),hr:[ht(-.1,.05),ht(-.1,.1),ht(-.09,.09)],s:0,v:14}}),qt(ne,L,Te)}let yt=Array.from({length:6},()=>{let L=new Ze(te,oe("#fff"));return L.visible=!1,r.add(L),{m:L,t:9}});function qt(L,B,j){let ne=yt.find(Te=>Te.t>=1)||yt[0];ne.t=0,ne.m.geometry=J(L.c),ne.m.material.color.copy(N.oz),ne.m.position.set(j,B.yuk+.5*B.o,B.z+(H/2+.03)*B.o),ne.o=B.o,ne.m.visible=!0}function kt(L,B){L.al||L.hr.forEach((ne,Te)=>{ne.durum||Ye(L,Te,!0)}),L.bitti=0,Rn.push(L),zt===L&&(zt=null);let j=L.o;if(!Ge.vakur)if(!t&&Ge.parlama!==!1&&$n-Ie>.65&&(Z=L.al?.066:.05,Ie=$n,ms=Z,o.duzZ.value.copy(L.al?o.ic.value:N.fil),nn.material.color.copy(N.vurgu),En.material.color.copy(L.al?N.fil:N.vurgu),o.duzH.value.copy(L.al?N.altin:N.fil),nn.visible=!L.al,En.visible=!0,nn.position.set(0,L.yuk+.5*j,L.z-1),En.position.set(0,L.yuk+.5*j,L.z-1.2),nn.scale.setScalar(j*.62+.3),En.scale.set(Math.max(j,L.en*.2),j*.8,1),nn.rotation.z=ht(0,6)),L.al)Y=.7,W(0,L.yuk+.6*j,L.z+.5,26,N.altin,"yaprak",j*1.4),ie(0,0,.03,L.z,.5*j,5.5*j,.7,N.altin);else{z=0,ee=1+Ke*.12,Y=1,Ce=(Math.random()<.5?1:-1)*.014,Vs=.08,ie(0,0,.03,L.z+.2,.5*j,7*j,.55,N.vurgu),ie(0,0,.035,L.z+.2,.3*j,4.6*j,.7,N.fil);let ne=L.en/2;for(let Te=0;Te<4;Te++)xe(fn(-ne,ne,(Te+.5)/4)+ht(-.3,.3),.12*j,L.z+.5*j,ht(.2,.34)*j,.5);W(0,L.yuk+.5*j,L.z+.6,16+Ke*8,N.vurgu,"nokta",j*1.25),W(0,L.yuk+.5*j,L.z+.6,10,N.fil,"nokta",j*1.25);for(let Te of L.hr)Hn(Te.x*j,L.yuk+.4*j,L.z,3,j,1.3);for(let Te of L.hr)for(let Ve of Te.par||[]){let G=Ve.m.position.x*j/(L.en/2+.1);Object.assign(Ve,{uc:1,vx:G*4+ht(-1.4,1.4),vy:ht(1,4.6),vz:ht(-7,-2.5),wx:ht(-7,7),wy:ht(-5,5),wz:ht(-7,7)})}}}let Ge={tuslar:rt,kelimeKoy:ct,get kelime(){return zt},hedef:null,kalemGoster:!0,kor:!1,sis:0,yavasT:0,vakur:!1,kapakta:!0,kam:a,sahne:r,cizici:n,kendiKir(L){let B=zt;B&&!B.hr[L].durum&&Ye(B,L,!1)},yuru(L){zt&&(zt.z=L,zt.t>.24&&(zt.g.position.z=L))},yerlestir(){zt&&zt.t<.2&&(zt.t=Math.max(zt.t,.2))},yavaslat(L){t||(Ge.yavasT=L)},tusVur(L){let B=rt[L];Vs=0,B.bas=0,B.isi=1;let j=fi.find(ne=>ne.t>=1)||fi.reduce((ne,Te)=>ne.t>Te.t?ne:Te);return j.t=0,j.g.visible=!0,j.y.material.map=B.y?.material.map||null,j.y.visible=!!B.y,j.x=B.x,j.z=B.z,j.yon=B.x>0?1:-1,j.k.material.emissive.copy(N.vurgu),(t||Ge.vakur)&&(j.t=9,j.g.visible=!1),ie(0,B.x,.5,B.z,.2,1.15,.24,N.vurgu,!0),B.k.getWorldPosition(je),je.y+=.5,Ge.vakur||W(je.x,je.y,je.z,5,N.vurgu,"nokta",.8),B},at(L,B,j){let ne=zt;if(!ne)return;Ge.tusVur(L);let Te=y.find(G=>G.t>=1)||y[0],Ve=ne.hr[B];Ve.yolda=!0,Te.t=0,Te.a=je.clone(),Te.b=new V(Ve.x*ne.o,ne.yuk+.5*ne.o,ne.z+.6*ne.o),Te.hd.geometry=J(L,!0),Te.hy.geometry=J(L),Te.H=Math.min(ne.o,2.2)*.56,Te.hy.material=ne.al?be:Dt,Te.kg.children[1].material=Te.hy.material,Te.g.visible=!Ge.vakur,Ne.push({t:.083,f:()=>{Ye(ne,B,j),e.carpti?.(B,ne.al,j),j&&(kt(ne),e.yikildi?.(ne.al,ne))}}),j&&(zt=null,vt=!0,Yt=ne)},patlat(){let L=zt;L&&(zt=null,vt=!0,kt(L))},bosluk(L){let B=rt[" "];B.bas=0,B.isi=1,ie(0,B.x,.45,B.z,.4,2.6,.28,N.vurgu,!0),Ne.push({t:.05,f:()=>{kt(L),e.yikildi?.(L.al,L)}}),zt=null,vt=!0},yanlis(L){let B=rt[L];B&&(B.yan=1,B.bas=.02)},sonraki(L){Ge.hedef=L},temizle(){Ne=[];for(let L of[zt,Yt,...Rn])L&&jn(L);zt=Yt=null,Rn=[],vt=!1,nn.visible=En.visible=!1,o.duz.value=0,Z=ms=0},kademe(L){L>Ke&&!t&&(Y=1.6,ie(0,0,.5,1.4,1,8,.6,N.vurgu,!0)),Ke=L},cilt(L,B){let j=Dr[L]||Dr.bordo;gs={ic:new et(j.ic),dis:new et(j.dis),zemin:new et(j.zemin),vurgu:new et(j.vurgu),oz:new et(j.oz),kir:new et(j.kir)},B&&Et(1)},sakinlik(L){t=L||matchMedia("(prefers-reduced-motion: reduce)").matches},ekranKonum(L,B,j){return je.set(L,B,j).project(a),[(je.x+1)/2,(1-je.y)/2]},HZ:T,tusBul(L,B){let j=i.getBoundingClientRect();return Jn.setFromCamera({x:(L-j.left)/j.width*2-1,y:-(B-j.top)/j.height*2+1},a),Jn.intersectObjects(Object.values(rt).map(ne=>ne.kap),!1)[0]?.object.userData.harf},boyut:n0,adim:rf},ln=new et("#fff4e6"),qe={ana:[p.color.clone(),p.intensity,p.position.clone()],ortam:E.intensity},hn={HARF:Gi,butun:X,parcalar:re,tasM:w,kirikM:A,altinlar:F,cevre:C,duzlu:h,GUR:d,U:o,RENK:N,sac:W,bulut:xe,yonga:Hn,halka:ie,duzM:oe,semse:ue,yassi:J,KARA:Lr,FILDISI:Ds,DER:H,sarsil(L,B){b=Math.max(b,Math.min(1.6,L)),B&&!t&&(z=0,ee=L*.55,Y=Math.max(Y,.5))}};Ge.kale=null,Ge.kaleYukle=()=>Ge.kale??=Rd({s:r,kam:a,ic:hn,ayar:e}),Ge.kaleAc=L=>{let B=Ge.kale;!B||B.acik===L||(B.acik=B.kok.visible=L,u.visible=x.visible=!L,B.temizle(),L?(p.color.set("#ffe0bd"),p.intensity=2.6,E.intensity=.75):(p.color.copy(qe.ana[0]),p.intensity=qe.ana[1],E.intensity=qe.ortam),n0(It,pi))};let It=1,pi=1,Yt=null,gs=null,Jn=new La;function jn(L){r.remove(L.g);for(let B of L.hr)L.al&&(B.m.material.userData.bos=!0)}function Et(L){let B=gs;B&&(o.ic.value.lerp(B.ic,L),o.dis.value.lerp(B.dis,L),o.vurgu.value.lerp(B.vurgu,L),f.color.lerp(B.zemin,L),N.vurgu.copy(o.vurgu.value),N.oz.lerp(B.oz,L),Dt.color.copy(N.vurgu),Be.color.copy(N.vurgu),dt.color.copy(N.oz),m.color.lerp(ln.clone().lerp(B.kir,.38),L),S.color.copy(m.color),E.color.copy(B.kir))}let Bt=12,jt=5,Nt=1.5,Kt=1,In=1,Vr=38;function n0(L,B){It=L,pi=B,n.setSize(L,B,!1),n.getDrawingBufferSize(o.ekran.value),a.aspect=L/B,Cn=L/B<.95,Vr=a.fov=Cn?48:38;let j=Math.tan(a.fov*Math.PI/360),ne=12.7,Te=ne/2/(j*a.aspect),Ve=Math.max(Cn?0:9.4,Te);Bt=6.3+Ve,jt=Cn?6+Ve*.2:5.1,!Cn&&a.aspect<1.5&&(jt+=(1.5-a.aspect)*4);let G=Math.atan((jt-.1)/(Bt-7.35)),O=Qe=>jt-Math.tan(G-Math.atan(Qe*j))*Bt,pe=a.aspect<.62;if(Nt=O(pe?.56:Cn?.8:.95),Kt=O(pe?.3:Cn?.55:1.34)-Nt,Ge.kale?.acik){let Qe=a.aspect<.95?pe?.6:.74:.97;jt=Cn?6.4:5,Nt=jt-Math.tan(Math.atan((jt-.1)/(Bt-7.35))-Math.atan(Qe*j))*Bt,Kt=jt-Math.tan(Math.atan((jt-.1)/(Bt-7.35))-Math.atan((Cn?.62:1.25)*j))*Bt-Nt}let He=Bt-T,tt=2*He*j;Gr=tt*a.aspect*(Cn?.9:.8),Gs=tt*(Cn?.17:.275),a.updateProjectionMatrix()}function rf(L){L=Math.min(Math.max(L,0),.05);let B=L;if(ms>0){let G=Math.min(ms,L);ms-=G,B=L-G}Ge.yavasT>0?(Ge.yavasT-=L,B*=.22):Vs>0&&(Vs-=L,B*=.45),$n+=L,o.sis.value+=(Ge.sis-o.sis.value)*Math.min(1,L*(Ge.sis?3:14)),Yi+=((Ge.kor?0:1)-Yi)*Math.min(1,L*6),Z>0?(o.duz.value=1,Z-=L):o.duz.value&&(o.duz.value=0,nn.visible=En.visible=!1);for(let G of Ne.filter(O=>(O.t-=B)<=0))Ne.splice(Ne.indexOf(G),1),G.f();Et(Math.min(1,L*3)),o.guc.value+=(Ke/4-o.guc.value)*Math.min(1,L*2.5),o.nefes.value=Math.sin($n*1.7),v.intensity*=Math.exp(-L*16),A.userData.kor=1;for(let G in rt){let O=rt[G];O.bas+=B,O.isi=Math.max(0,O.isi-B*2.4),O.yan=Math.max(0,O.yan-B*4.5);let pe=O.bas,He=Ge.hedef===G&&Ge.kalemGoster&&!Ge.kor&&!Ge.sis?1:0;O.kilavuz+=(He-O.kilavuz)*Math.min(1,B*18);let tt=pe<.016?-.14*pe/.016:pe<.09?-.34:pe<.2?fn(-.34,0,Id((pe-.09)/.11,2)):0;(G===" "||t||Ge.vakur)&&(tt=pe<.05?-.13:pe<.16?fn(-.13,0,Pr((pe-.05)/.11)):0),O.k.position.y=tt,O.k.position.x=O.x+(O.yan?Math.sin(O.yan*24)*.045*O.yan:0);let Qe=O.isi*O.isi*1.5+O.kilavuz*(.42+.1*Math.sin($n*7));O.m.emissive.copy(N.vurgu).multiplyScalar(Qe),O.y&&(O.y.material.opacity=Yi,O.y.visible=Yi>.02),O.y&&O.y.material.color.copy(N.fil).multiplyScalar(fn(.8,1.15,Math.min(1,Qe)))}for(let G of fi)if(G.t<1){G.t+=B/.52;let O=G.t;if(O>=1){G.g.visible=!1;continue}G.g.position.set(G.x+G.yon*O*1.1,.1+3.1*O-5.6*O*O*.72,G.z+O*O*2.7),G.g.rotation.set(O*2.5,G.yon*O*.5,-G.yon*O*1.5),G.g.scale.setScalar(1+O*.35),G.k.material.emissiveIntensity=.95*(1-O*.6)}let j=Ge.hedef&&di[Ge.hedef].k;for(let G in fe){let O=fe[G],pe=O.userData,He=G===j&&Ge.kalemGoster&&!Ge.kor&&!Ge.sis,tt=pe.x,Qe=-.2,gt=pe.z+2.4,Vt=-.06;if(He){let mi=rt[Ge.hedef];tt=mi.x+(Ge.hedef===" "?.85:0),Qe=.62+.05*Math.sin($n*7),gt=mi.z+.44,Vt=-.34}let Qn=Math.min(1,B*20);O.position.x+=(tt-O.position.x)*Qn,O.position.y+=(Qe-O.position.y)*Qn,O.position.z+=(gt-O.position.z)*Qn,O.rotation.x+=(Vt-O.rotation.x)*Qn,O.visible=Ge.kalemGoster&&Yi>.5&&O.position.z<pe.z+2.2}for(let G of y)if(G.t<1){G.t+=B/.083;let O=Math.min(1,G.t)**1.45;G.g.position.lerpVectors(G.a,G.b,O),G.g.position.y+=Math.sin(O*Math.PI)*.35,G.g.quaternion.copy(a.quaternion),je.copy(G.a).project(a),_t.copy(G.b).project(a);let pe=Math.atan2(_t.y-je.y,(_t.x-je.x)*a.aspect)-Math.PI/2;G.kg.rotation.z=pe;let He=G.H*fn(.75,1.15,O);G.g.scale.setScalar(He),G.kg.scale.set(1.25,fn(.5,1.5,Math.min(1,O*2)),1),G.hd.rotation.z=G.hy.rotation.z=pe*.35,G.t>=1&&(G.g.visible=!1)}for(let G of ye)if(G.t<1){G.t+=B/.2;let O=G.t;if(O>=1){G.g.visible=!1;continue}let pe=O<.6?Cd(O/.6):1-((O-.6)/.4)**2;G.g.scale.setScalar(G.R*Math.max(.01,O<.6?fn(.45,1,pe):pe)),G.c.visible=O<.5,G.g.quaternion.copy(a.quaternion),G.g.rotateZ(O*.25)}for(let G of yt)G.t<1&&(G.t+=B/.05,G.m.scale.setScalar(G.o*1.07),G.t>=1&&(G.m.visible=!1));for(let G of se)if(G.t<1){G.t+=B/G.sure;let O=_g(Math.min(1,G.t));G.m.scale.setScalar(fn(G.R0,G.R1,O)),G.m.material.opacity=1-G.t**2,G.t>=1&&(G.m.visible=!1)}if(zt){let G=zt;G.t+=B;let O=G.t/(t?.05:.24);if(O>0){G.g.visible=!0;let pe=Math.min(1,O),He=Id(pe,1.3);G.g.scale.setScalar(G.o*fn(.3,1,He)),G.g.position.set(0,fn(G.yuk+2.3*Gs,G.yuk,Pr(pe)),fn(G.z-2.5,G.z,Pr(pe)))}G.t>.24&&!G.indi&&(G.indi=1,t||(xe(-G.en*.36,.05,G.z+.4,.13*G.o,.32),xe(G.en*.36,.05,G.z+.4,.13*G.o,.32),b=Math.max(b,.5)))}{let G=zt,O=G?G.hr.findIndex(He=>!He.durum&&!He.yolda):-1,pe=G&&O>=0&&G.t>.2&&!Ge.sis;if(Sn.visible=!!pe,pe){let He=G.hr[O],tt=He.x*G.o,Qe=/[ĞİÖÜ]/.test(He.c)?1.38:1.1;Sn.userData.k!==G&&(Sn.userData.k=G,Sn.position.x=tt),Sn.position.x+=(tt-Sn.position.x)*Math.min(1,B*26),Sn.position.y=G.yuk+G.o*Qe+.2+.05*Math.sin($n*7),Sn.position.z=G.z+.3,Sn.quaternion.copy(a.quaternion)}}for(let G of[zt,Yt,...Rn])if(G){for(let O of G.hr)if(O.durum){if(O.at+=B,G.al){O.m.material.userData.sil.value=Ls(O.at/.15);let pe=Math.sin(Ls(O.at/.2)*Math.PI);O.m.scale.setScalar(1+.09*pe)}if(O.par)for(let pe of O.par){let He=pe.m;if(!pe.uc){let tt=(1-pe.s)*420-pe.v*22;pe.v+=tt*B,pe.s+=pe.v*B,He.position.set(pe.bx+pe.hx*pe.s,pe.by+pe.hy*pe.s,pe.hz*pe.s),He.rotation.set(pe.hr[0]*pe.s,pe.hr[1]*pe.s,pe.hr[2]*pe.s)}}}}for(let G=Rn.length-1;G>=0;G--){let O=Rn[G];Yt===O&&(Yt=null),O.bitti+=B;let pe=O.bitti;if(O.al){let He=Pr(Ls((pe-.02)/.26)),tt=Ls((pe-.62)/.3);O.g.position.set(fn(0,-Gr*.46,tt*tt),fn(O.yuk,O.yuk+1.15*O.o,He)+tt*tt*1.6,O.z-2.6*He),O.g.scale.setScalar(O.o*fn(fn(1,.62,He),.1,tt*tt));for(let Qe of O.hr)Qe.m.material.userData.parla.value=fn(-.4,1.6,Ls((pe-.2-Qe.x*.02)/.32)),Qe.m.material.opacity=1-Ls((tt-.8)/.2);pe>.92&&(jn(O),Rn.splice(G,1),e.altinVardi?.())}else{let He=.13-O.g.position.y/O.o;for(let tt of O.hr)for(let Qe of tt.par||[]){let gt=Qe.m;Qe.vy-=22*B,gt.position.x+=Qe.vx*B,gt.position.y+=Qe.vy*B,gt.position.z+=Qe.vz*B,gt.position.y<He&&Qe.vy<0&&(gt.position.y=He,Qe.vy*=-.28,Qe.vx*=.7,Qe.vz*=.7),gt.rotation.x+=Qe.wx*B,gt.rotation.y+=Qe.wy*B,gt.rotation.z+=Qe.wz*B,pe>.36&&(gt.position.y-=B*1.2,gt.scale.setScalar(Math.max(.001,1-(pe-.36)/.24)))}pe>.58&&(jn(O),Rn.splice(G,1))}}for(let G=0;G<Se;G++){let O=_[G];if(O.o>0){if(O.o-=B*O.h,O.vy-=O.g*B,O.tur==="kivilcim"){let pe=Math.exp(-B*5);O.vx*=pe,O.vy*=pe}O.x+=O.vx*B,O.y+=O.vy*B,O.z+=O.vz*B,O.tur==="nokta"&&O.y<.04&&O.z<1.5&&(O.y=.04,O.vy*=-.35),Re.position.set(O.x,O.y,O.z),O.tur==="kivilcim"?(Re.quaternion.copy(a.quaternion),Re.rotateZ(Math.atan2(O.vy,O.vx)-Math.PI/2),Re.scale.set(O.b*.2,O.b*(.5+O.o),1)):(O.a+=O.w*B,Re.rotation.set(O.a,O.b2,O.a*.6),Re.scale.setScalar(O.b*2*Math.min(1,O.o*4)))}else Re.scale.setScalar(0),Re.position.set(0,-9,0);Re.updateMatrix(),Fe.setMatrixAt(G,Re.matrix)}Fe.instanceMatrix.needsUpdate=!0,Re.rotation.set(0,0,0);for(let G=0;G<U;G++){let O=Q[G];if(O.t<1){O.t+=B/O.sure;let pe=Math.min(1,O.t),He=O.R*(pe<.35?fn(.3,1,Cd(pe/.35)):1-Pr((pe-.35)/.65));Re.position.set(O.x+O.vx*Pr(pe),O.y+pe*.25,O.z),Re.scale.setScalar(Math.max(1e-4,He)),Re.updateMatrix(),le.setMatrixAt(G,Re.matrix),Re.scale.setScalar(He>.01?He+.045:0)}else Re.scale.setScalar(0);Re.updateMatrix(),O.t>=1&&le.setMatrixAt(G,Re.matrix),ce.setMatrixAt(G,Re.matrix)}le.instanceMatrix.needsUpdate=ce.instanceMatrix.needsUpdate=!0;for(let G=0;G<ge;G++){let O=At[G];O.o>0?(O.o-=B,O.vy-=26*B,O.x+=O.vx*B,O.y+=O.vy*B,O.z+=O.vz*B,O.y<.06&&O.vy<0&&(O.y=.06,O.vy*=-.32,O.vx*=.6,O.vz*=.6),O.a+=O.wa*B,O.c+=O.wc*B,Re.position.set(O.x,O.y,O.z),Re.rotation.set(O.a,O.c,0),Re.scale.setScalar(O.b*Math.min(1,O.o*6))):(Re.scale.setScalar(0),Re.position.set(0,-9,0)),Re.updateMatrix(),xt.setMatrixAt(G,Re.matrix)}xt.instanceMatrix.needsUpdate=!0,Ge.kale?.adim(B,L,$n),b=Math.max(0,b-L/.09),z+=L,Y*=Math.exp(-L*9),Ce*=Math.exp(-L*9),Xe+=(Ce-Xe)*Math.min(1,L*26),In+=((Ge.kapakta?1:0)-In)*Math.min(1,L*4);let ne=t?0:1,Te=Math.exp(-z/.15)*ee*.0046*ne;a.position.set(Math.sin($n*.25)*.14*ne,jt,Bt),a.lookAt(0,Nt+In*Kt,0),a.rotateX(-b*.0036*(1+Ke*.15)*ne+Te*Math.sin(z*50)),a.rotateY(Te*Math.cos(z*50)),a.rotateZ(Xe*ne);let Ve=Vr*(1-.03*Y*ne);if(Math.abs(Ve-a.fov)>.001&&(a.fov=Ve,a.updateProjectionMatrix()),Ge.kale?.acik){let G=new V(0,0,-1).applyQuaternion(a.quaternion);Ge.kale.ufuk(.5-.5*(Math.asin(G.y)>=0,1)*Math.tan(Math.asin(G.y))/Math.tan(a.fov*Math.PI/360)),Ge.kale.kay(a.position.x*.004-G.x*.25,0)}Ge.cizme||n.render(r,a)}let Ml=0,Sl=0,bl=0,af=0;return Ge.hizOlc=(L,B,j)=>{if((af+=L)<2.5||(Ml+=L,++Sl<45))return;let ne=Sl/Ml;if(Ml=Sl=0,ne>=44){bl=0;return}if(!(++bl<3)){if(bl=0,!o.ucuz.value&&ne<36){o.ucuz.value=1;return}s>1?(s=Math.max(1,s*.78),n.setPixelRatio(s),n0(B,j)):p.castShadow&&ne<36?p.castShadow=!1:s>.7&&ne<30&&(s=.7,n.setPixelRatio(s),n0(B,j))}},Ge.cilt("bordo",!0),Ge}var Dd=i=>i.trim().split(/\s+/),xg=Dd(`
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
`),Nd=Dd(`
anne baba dede nine kardeş aile evlat komşu dost arkadaş misafir öğretmen talebe
ekmek kitap kalem defter okul vatan bayrak toprak yuva emek
dua şükür sabır iyilik merhamet sevgi saygı selam niyet edep vefa tevazu bereket ilim gönül huzur yardım
teşekkür güven umut adalet doğruluk dürüstlük çalışkanlık cömertlik hürmet kanaat gayret samimiyet
tebessüm nezaket hoşgörü paylaşmak affetmek öğrenmek güzellik fazilet hikmet marifet hayır
ezan cami oruç bayram ramazan seher rahmet nur
`),Ns=[{h:"FJ",ad:"İşaret parmakları",not:"Çıkıntılı iki tuş. Parmakların yeri burası."},{h:"DK",ad:"Orta parmaklar",not:"Ellerin yerinden kalkmadan."},{h:"SL",ad:"Yüzük parmakları",not:"Bu parmaklar zor alışır, yavaş yaz."},{h:"AŞİ",ad:"Serçe parmaklar",not:"Temel sıra tamam. İlk kelimeler geliyor."},{h:"GH",ad:"İçe uzanış",not:"İşaret parmakları bir tuş içeri."},{h:"EI",ad:"Üst sıraya çıkış",not:"I noktasız, sağ orta parmakta."},{h:"RU",ad:"Üst sıra, işaret",not:"Uzan, bas, yerine dön."},{h:"TY",ad:"Üst sıra, orta",not:"Kelimeler çoğalıyor."},{h:"OP",ad:"Üst sıra, sağ",not:"Sağ yüzük ve serçe."},{h:"ĞÜ",ad:"Serçenin uzağı",not:"Türkçenin en sağdaki harfleri."},{h:"NM",ad:"Alt sıra, sağ",not:"Sağ işaret parmağı aşağı iner."},{h:"BV",ad:"Alt sıra, sol",not:"İkisi de sol işaret parmağının."},{h:"CÖ",ad:"Alt sıra, orta",not:"Orta parmaklar aşağıda."},{h:"ZÇ",ad:"Alt sıra, dış",not:"Alfabe tamam."},{h:"QWX",ad:"Misafir harfler",not:"Türkçede yok ama klavyede var."}],Xa=[{grup:"Âyet-i kerîmeler",alt:"meâlen",liste:[{m:"Oku! Rabbin, en büyük kerem sahibidir. O, kalemle öğretti. İnsana bilmediğini öğretti.",k:"Alak sûresi, 3-5"},{m:"Nûn. Kaleme ve yazdıklarına andolsun.",k:"Kalem sûresi, 1"},{m:"Kim zerre kadar hayır yapmışsa onu görür.",k:"Zilzâl sûresi, 7"},{m:"Elbette zorlukla beraber bir kolaylık vardır.",k:"İnşirâh sûresi, 6"},{m:"İnsan için ancak çalıştığı vardır.",k:"Necm sûresi, 39"},{m:"Rabbim, ilmimi artır.",k:"Tâhâ sûresi, 114"}]},{grup:"Hadîs-i şerîfler",alt:"meâlen",liste:[{m:"Ameller niyetlere göredir.",k:"Buhârî, Bed’ü’l-vahy, 1"},{m:"Amellerin Allahü teâlâya en sevimli olanı, az da olsa devamlı yapılanıdır.",k:"Buhârî, Rikâk, 18; Müslim, Müsâfirîn, 218"},{m:"Kim ilim öğrenmek için bir yola girerse, Allahü teâlâ ona Cennetin yolunu kolaylaştırır.",k:"Müslim, Zikir, 39"},{m:"İki nimet vardır ki, insanların çoğu bunlarda aldanmıştır: Sağlık ve boş vakit.",k:"Buhârî, Rikâk, 1"},{m:"İnsan ölünce, üç ameli dışında bütün amellerinin sevabı kesilir: Sadaka-i câriye, kendisinden istifade edilen ilim, arkasından dua eden hayırlı evlât.",k:"Müslim, Vasıyyet, 14"}]},{grup:"Yunus Emre hazretleri",alt:"şiir",liste:[{m:"İlim ilim bilmektir, ilim kendin bilmektir. Sen kendini bilmezsin, ya nice okumaktır.",k:"Yunus Emre hazretleri"},{m:"Gelin tanış olalım, işi kolay kılalım, sevelim sevilelim, dünya kimseye kalmaz.",k:"Yunus Emre hazretleri"}]},{grup:"Atasözleri",alt:"dilimizin hazinesi",liste:[{m:"Damlaya damlaya göl olur.",k:"Atasözü"},{m:"Emek olmadan yemek olmaz.",k:"Atasözü"},{m:"İşleyen demir ışıldar.",k:"Atasözü"},{m:"Bir elin nesi var, iki elin sesi var.",k:"Atasözü"},{m:"Bugünün işini yarına bırakma.",k:"Atasözü"},{m:"Söz gümüşse sükût altındır.",k:"Atasözü"},{m:"Tatlı dil yılanı deliğinden çıkarır.",k:"Atasözü"},{m:"Ağaç yaşken eğilir.",k:"Atasözü"},{m:"Sabrın sonu selamettir.",k:"Atasözü"}]}],ru=["İlim öğrenmek ve öğretmek için","Ailemin ve işimin yükünü hafifletmek için","Ardımdan okunacak faydalı bir söz bırakmak için","Vaktimi boşa harcamamak için"],vg={Â:"A",Î:"İ",Û:"U"},Vi=i=>i.toLocaleUpperCase("tr").replace(/[ÂÎÛ]/g,e=>vg[e]),yg=/[^ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWX]/g,Mg=i=>Vi(i).replace(yg,"");function au(i){return i.replace(/[-–—/]/g," ").split(/\s+/).map(e=>({y:e,h:Mg(e)})).filter(e=>e.h)}var Sg=new Set(Nd.map(Vi)),qa=[...new Set([...xg,...Nd])].map(i=>{let e=Vi(i);return{h:e,altin:Sg.has(e)}});function kd(i){let e=Ns[i].h,t=new Set(Ns.slice(0,i+1).map(r=>r.h).join("")),n=qa.filter(r=>!r.altin),s=r=>{let a=[...r.h].filter(l=>t.has(l)).length,o=[...r.h].filter(l=>e.includes(l)).length;return a/r.h.length*2+o*.6};return{bilinen:t,sec(r,a){let o=e[r%e.length],l=n.filter(c=>c.h.includes(o)&&!a.includes(c.h));return i===14||!l.length?{h:bg(e)}:(l=l.map(c=>[c,s(c)+Math.random()*.8]).sort((c,u)=>u[1]-c[1]).slice(0,14),l[Math.random()*l.length|0][0])}}}function bg(i){let e="";for(;e.length<4;){let t=i[Math.random()*i.length|0];e.endsWith(t)||(e+=t)}return e}var pt,Nr,fl,pl,ou,dl,Ud=!0,Fd=!0,ml=[1,11/10,32/27,4/3,3/2,33/20,16/9,2],Mn=146.83,Od=i=>10**(i/20),Dn=(i,e)=>i+Math.random()*(e-i);function Tg(){if(pt)return pt.state==="suspended"&&pt.resume(),!0;let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;pt=new i({latencyHint:"interactive"});let e=pt.createDynamicsCompressor();e.threshold.value=-6,e.ratio.value=12,e.attack.value=.002,e.release.value=.08;let t=pt.createBiquadFilter();t.type="highshelf",t.frequency.value=5e3,t.gain.value=-1.5,Nr=pt.createGain(),Nr.gain.value=1,Nr.connect(t).connect(e).connect(pt.destination),fl=pt.createGain(),fl.connect(Nr),pl=pt.createGain(),pl.connect(Nr),ou=pt.createBuffer(1,pt.sampleRate,pt.sampleRate);let n=ou.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=Math.random()*2-1;let s=pt.sampleRate*1.4|0,r=pt.createBuffer(2,s,pt.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*(1-c/s)**3.2}dl=pt.createConvolver(),dl.buffer=r;let a=pt.createGain();return a.gain.value=.16,dl.connect(a).connect(Nr),!0}function zd(i,e,t){let n=pt.createStereoPanner?pt.createStereoPanner():pt.createGain();if(n.pan&&(n.pan.value=e||0),n.connect(i),t){let s=pt.createGain();s.gain.value=t,n.connect(s).connect(dl)}return n}function en(i,e,t,{q:n=1,tip:s="bandpass",dbv:r=-20,son:a,pan:o,yankı:l,hedef:c=fl}={}){let u=pt.createBufferSource(),d=pt.createBiquadFilter(),h=pt.createGain();u.buffer=ou,d.type=s,d.Q.value=n,d.frequency.setValueAtTime(t,i),a&&d.frequency.exponentialRampToValueAtTime(a,i+e),h.gain.setValueAtTime(Od(r+Dn(-1.5,1.5)),i),h.gain.exponentialRampToValueAtTime(5e-4,i+e),u.connect(d).connect(h).connect(zd(c,o,l)),u.start(i,Math.random()*.8,e+.03)}function un(i,e,t,{tip:n="sine",dbv:s=-20,son:r,lp:a,pan:o,yankı:l,hedef:c=fl,gir:u=.003}={}){let d=pt.createOscillator(),h=pt.createGain();d.type=n,d.frequency.setValueAtTime(t,i),r&&d.frequency.exponentialRampToValueAtTime(r,i+e*.8),h.gain.setValueAtTime(0,i),h.gain.linearRampToValueAtTime(Od(s),i+u),h.gain.exponentialRampToValueAtTime(5e-4,i+e);let f=d;if(a){let x=pt.createBiquadFilter();x.type="lowpass",x.frequency.value=a,d.connect(x),f=x}f.connect(h).connect(zd(c,o,l)),d.start(i),d.stop(i+e+.05)}var Vn=(i,e,t,n=.5,s={})=>{un(i,n,e,{tip:"triangle",dbv:t,lp:e*6,yankı:.5,...s}),un(i,n*.35,e*2.01,{dbv:t-9,...s})},Zn=i=>(...e)=>{if(!(!Ud||!Tg()))try{i(...e)}catch{}},hl=(i,e,t=2)=>{let n=i>=e-1?0:[4,3,5,4,2,3,1,2][(i*3+e)%8];return Mn*t*ml[n]},Lt={ayarla(i,e){Ud=i,Fd=e,(!i||!e)&&cs.dur()},hazirla:Zn(()=>{}),vurus:Zn(({i,n:e,pan:t,altin:n,son:s,ara:r,kademe:a})=>{let o=pt.currentTime+.002,l=o+.083,c=r<110;if(cs.dokun(r),en(o,.014,1400*Dn(.95,1.05),{q:1.2,dbv:-16,pan:t}),un(o,.04,170,{tip:"triangle",son:130,dbv:-19,pan:t}),c||en(o+.01,.07,600,{q:2,son:2600,dbv:-25,pan:t*.5}),n){Vn(l,hl(i,e,4),-17,.7,{pan:t*.5}),en(l,.05,5200,{q:3,dbv:-30,pan:t});return}if(un(l,.1,132*Dn(.97,1.03),{son:66,dbv:-12}),en(l,.09,6200,{tip:"lowpass",q:.5,son:1400,dbv:-11,pan:t}),en(l,.03,3400,{tip:"highpass",q:.5,dbv:-19,pan:t}),!c)for(let u=0,d=l;u<3;u++)en(d,.007,Dn(1200,3e3),{q:1.5,dbv:-16,pan:t}),d+=Dn(.008,.025);Vn(l,hl(i,e),-20+a*.8,.24,{pan:t*.4})}),yikim:Zn((i,e)=>{let t=pt.currentTime+.085;if(i){[1,3/2,2,3].forEach((n,s)=>{Vn(t+s*.05,Mn*2*n,-13-s,1.1,{pan:(s-1.5)*.2}),un(t+s*.05,.5,Mn*2*n*2.76,{dbv:-27})}),un(t,.3,80,{son:45,dbv:-14});return}un(t,.42,92,{son:41,dbv:-5}),un(t,.2,184,{tip:"triangle",son:70,dbv:-12}),en(t,.5,7500,{tip:"lowpass",son:260,q:.6,dbv:-3,yankı:.7}),en(t,.16,2600,{tip:"highpass",q:.5,dbv:-11});for(let n=0;n<6;n++)en(t+.06+n*.045+Dn(0,.03),.02,Dn(1400,4200),{q:2,dbv:-13-n,pan:Dn(-.5,.5)});Vn(t,Mn*2,-15,.6),e>2&&Vn(t+.02,Mn*4,-19,.6),cs.kis()}),top:Zn(({pan:i,ara:e,altin:t,i:n,n:s,kademe:r})=>{let a=pt.currentTime+.002,o=a+.125,l=e<110;if(cs.dokun(e),un(a,.3,118*Dn(.95,1.05),{son:38,dbv:-7,pan:i*.5}),en(a,.2,5200,{tip:"lowpass",son:300,q:.6,dbv:-8,pan:i,yankı:.5}),en(a,.02,2600,{tip:"highpass",q:.5,dbv:-17,pan:i}),t){Vn(o,hl(n,s,4),-16,.8,{pan:i*.5});return}if(en(o,.16,4800,{tip:"lowpass",son:500,q:.5,dbv:-11,pan:i,yankı:.35}),!l)for(let c=0,u=o;c<4;c++)en(u,.012,Dn(900,2800),{q:1.6,dbv:-15,pan:i}),u+=Dn(.012,.04);Vn(o,hl(n,s),-21+r*.8,.24,{pan:i*.4})}),devAdim:Zn(i=>{let e=pt.currentTime;un(e,.26,58,{son:34,dbv:-22+i*10}),en(e,.14,380,{tip:"lowpass",son:90,dbv:-26+i*9})}),surVur:Zn(()=>{let i=pt.currentTime;un(i,.7,74,{son:30,dbv:-3}),en(i,.8,3800,{tip:"lowpass",son:120,q:.6,dbv:-4,yankı:.9});for(let e=0;e<9;e++)en(i+.1+e*.06+Dn(0,.03),.03,Dn(500,1900),{q:2,dbv:-14-e,pan:Dn(-.6,.6)});cs.kis()}),kademe:Zn(()=>{let i=pt.currentTime;en(i,.3,400,{son:4200,q:1.4,dbv:-20}),un(i+.28,.8,Mn/2,{tip:"triangle",dbv:-9}),Vn(i+.28,Mn*1.5,-12,.8),Vn(i+.28,Mn*3,-16,.8)}),yanlis:Zn(()=>un(pt.currentTime,.12,196,{son:165,dbv:-21,lp:600})),bitis:Zn(()=>{let i=pt.currentTime;[0,2,4,7].forEach((e,t)=>Vn(i+t*.085,Mn*2*ml[e],-13,1.2)),un(i+.26,1.2,Mn/2,{tip:"triangle",dbv:-12})}),say:Zn(()=>en(pt.currentTime,.008,3200,{q:3,dbv:-28})),sec:Zn(()=>{en(pt.currentTime,.012,1800,{q:1.5,dbv:-18}),Vn(pt.currentTime,Mn*3,-22,.2)}),basla:Zn(()=>cs.ac()),dur(){cs.dur()},kademeYaz(i){cs.k=i}},cs={k:0,bpm:92,hedef:92,adim:0,t:0,son:0,aralar:[],kim:0,desen:0,ac(){Fd&&(this.kim||(this.g=pt.createGain(),this.g.gain.value=0,this.g.connect(pl),this.t=pt.currentTime+.1,this.adim=0,this.kim=setInterval(()=>this.it(),40)))},dur(){if(this.kim){clearInterval(this.kim),this.kim=0;let i=this.g;i.gain.setTargetAtTime(0,pt.currentTime,.2),setTimeout(()=>i.disconnect(),1500)}},dokun(i){if(this.son=pt.currentTime,i>50&&i<1500){this.aralar.push(i),this.aralar.length>16&&this.aralar.shift();let t=6e4/[...this.aralar].sort((n,s)=>n-s)[this.aralar.length>>1];for(;t>132;)t/=2;for(;t<66;)t*=2;this.hedef=t}},kis(){if(this.kim){let i=pl.gain,e=pt.currentTime;i.cancelScheduledValues(e),i.setValueAtTime(.55,e+.08),i.linearRampToValueAtTime(1,e+.4)}},it(){let i=pt.currentTime-this.son>2.2;for(this.g.gain.setTargetAtTime(i?0:1,pt.currentTime,i?.7:.25);this.t<pt.currentTime+.12;){this.bpm+=Math.max(-.35,Math.min(.35,this.hedef-this.bpm));let e=30/this.bpm,t=this.adim%8,n=this.adim>>3,s=this.t,r=this.g,a=n%48>40;if(t===0&&(un(s,e*8.4,Mn/2,{tip:"triangle",lp:300,dbv:-27,hedef:r,gir:.2}),un(s,e*8.4,Mn*.75,{tip:"triangle",lp:420,dbv:-33,hedef:r,gir:.3})),this.k>=1&&!a&&((t===0||t===4)&&un(s,.16,96,{son:58,dbv:-22,hedef:r}),(t===1||t===3||t===6)&&en(s,.035,1800,{q:2.2,dbv:t===6?-27:-30,hedef:r,pan:.15}),this.k>=3&&t%2&&en(s,.015,6200,{q:1,dbv:-34,hedef:r,pan:-.2})),this.k>=2&&[0,3,4,6].includes(t)&&un(s,e*1.3,Mn/2*[1,1,32/27,4/3][n%4]*(t===6?1.5:1),{tip:"triangle",lp:420,dbv:-24,hedef:r}),this.k>=3&&!a){let o=[[0,,2,,4,,3,2],[4,,3,,2,1,0,,],[7,,5,4,,3,4,,],[3,2,1,,0,,4,,]][(n+this.desen)%4][t];o!==void 0&&Vn(s,Mn*2*ml[o],-25,.5,{hedef:r,pan:-.25})}this.k>=4&&t%2===0&&Vn(s+e/2,Mn*4*ml[[4,7,5,4][(t/2+n)%4]],-30,.4,{hedef:r,pan:.3}),this.adim%384===383&&this.desen++,this.adim++,this.t+=e}}};var We=(i,e=document)=>e.querySelector(i),ja=(i,e=document)=>[...e.querySelectorAll(i)],pu=(...i)=>window.sayac?.olay?.(...i),Fr=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Os=(i,e,t)=>Math.min(t,Math.max(e,i)),hs=i=>i[Math.random()*i.length|0],Or=i=>i.toLocaleString("tr-TR"),ds=qa.filter(i=>i.altin).map(i=>i.h),Wi=qa.filter(i=>!i.altin),Ag=Wi.filter(i=>i.h.length>=8),Wd="onkalem-v2",mu=()=>({harf:{},altin:{},enIyi:{},tur:0,gordu:{},wpm:0,cilt:"bordo",ciltler:["bordo"],ders:{},niyet:"",gecmis:[]}),Tt={kim:"Misafir",kisiler:{Misafir:mu()},ses:!0,muzik:!0,kalem:"oto",parlama:!0};try{let i=JSON.parse(localStorage.getItem(Wd));if(i?.kisiler?.[i.kim]){Tt={...Tt,...i};for(let e in Tt.kisiler)Tt.kisiler[e]={...mu(),...Tt.kisiler[e]}}}catch{}var Ei=()=>{try{localStorage.setItem(Wd,JSON.stringify(Tt))}catch{}},Gt=()=>Tt.kisiler[Tt.kim],Us={sade:{ad:"Sade",not:"Yalnız sen ve taşlar."},yuru:{ad:"Yürüyen Taş",not:"Kelime üstüne geliyor. Varmadan kır."},domino:{ad:"Domino",not:"Her kelime, öncekinin son harfiyle başlar."},sis:{ad:"Sis",not:"Kelime sise gömülür. Aklında tut."},kor:{ad:"Kör Klavye",not:"Tuşların yazısı silinir. Parmağına güven."}},kr={gun:{ad:"Gün doğumu",not:"Taş devler ovadan geliyor."},gece:{ad:"Gece hücumu",not:"Yalnız gözleri ve göğüslerindeki kor görünür."}},Ya=[0,12,30,60,100],wg=["","Kalem ısındı","Mürekkep aktı","Söz taştı","Usta eli"],Eg=["ÇAT!","GÜM!","ŞAK!","PAT!","TAK!","KÜT!"],Rg={lacivert:"İlk turunu bitir",zumrut:"Üç ayrı oyun çeşidi dene",erguvan:"Kendi puanını geç",siyah:"35 altın söz topla"},Qa=We("#tuval"),de=null,M=null,gl=0,Hi=0,_l=0,Ri=null,fs=null;async function Cg(){try{await Promise.race([document.fonts.load('900 92px "Alegreya Sans"',"ĞŞİABC"),new Promise(i=>setTimeout(i,3e3))])}catch{}try{de=Ld(Qa,{kayit:/kayit/.test(location.hash),yikildi:Xg,kaleHazir:Pg,...Vg})}catch{document.body.classList.add("sahnesiz");return}de.cilt(Gt().cilt,!0),Bs(),Bd(),addEventListener("resize",Bd),document.addEventListener("visibilitychange",Gd),de.kaleYukle(),await Promise.race([Ig,new Promise(i=>setTimeout(i,3500))]),zs(),document.body.classList.add("hazir"),Gd(),/kayit/.test(location.hash)&&(window.__ok={S:de,K:Tt,adim:i=>{Yd(i),de.adim(i)},dur(){cancelAnimationFrame(Hi),Hi=-1},get M(){return M},basla:wn,bas:Za,evde:zs,bitir:t0,HEPSI:qa,kaleBasla:Xi})}var Bd=()=>de.boyut(innerWidth,innerHeight);function Gd(){Hi!==-1&&(!document.hidden&&!Hi?(gl=performance.now(),Hi=requestAnimationFrame(Xd)):document.hidden&&Hi&&(cancelAnimationFrame(Hi),Hi=0,Lt.dur()))}function Xd(i){Hi=requestAnimationFrame(Xd);let e=Math.min(.1,Math.max(0,(i-gl)/1e3));gl=Math.max(gl,i),Yd(e),de.adim(e),de.hizOlc(e,innerWidth,innerHeight)}var Ka=!1,qd,Ig=new Promise(i=>qd=i);function Pg(){Ka=!0,qd(),de&&!M&&document.body.classList.contains("ev")&&!fs&&zs()}function Lg(){de.temizle(),de.kaleAc(!0);let i=de.kale;i.temizle(),i.geceH=0;let e=i.koy({h:"KALE",sx:e0()?0:.46,hiz:.006});e.yol=.62,i.kilitli=e,de.sonraki("K"),We("#ilk b").textContent="K"}var e0=()=>innerWidth/innerHeight<.95;function zs(){M=null,Ri=null,_l=0,de.temizle(),de.kapakta=!0,de.vakur=!1,de.kor=!1,de.sis=0,de.kademe(0),de.cilt(Gt().cilt),Ka?Lg():(de.kaleAc(!1),de.kelimeKoy("KALEM",!0),de.sonraki("K")),document.body.className="hazir ev"+(Ka?" evkale":""),Lt.dur(),We("#ilk").hidden=!1}var Ur=["METEOR","EMEK","KRİSTAL","GÖKKUŞAĞI","KİTAP","YANARDAĞ","DAVUL","GÖNÜL","ŞİMŞEK"];function Dg(i){let e=de.kale,t=e.devler.filter(a=>!a.olu&&!a.vuruyor);if(t.length<2){let a=Vd[i.n++%Vd.length],o=ds.includes(a),l=t.map(d=>d.sx),c=(e0()?[-.3,.3]:[.5,.02,.28]).find(d=>!l.some(h=>Math.abs(h-d)<.2))??.3,u=e.koy({h:a,altin:o,tip:o?"altin":"dev",sx:c,hiz:.045});u.omur=60,u.yol=.2}let n=e.kilitli&&!e.kilitli.olu?e.kilitli:t.sort((a,o)=>o.yol-a.yol)[0];if(!n){i.s=.3;return}e.kilitli=n;let s=n.h[n.i],r=n.i===n.h.length-1;de.tusVur(s),e.at(n,n.i,r),n.i++,de.sonraki(r?null:n.h[n.i]),r?(e.kilitli=null,i.s=.7):i.s=.17+Math.random()*.07}var Vd=["METEOR","EMEK","ŞİMŞEK","KULE","VATAN","YANARDAĞ","DAVUL"];function Ng(i){let e=Ri;if(e.s-=i,e.s>0)return;if(de.kale?.acik)return Dg(e);let t=Ur[e.n%Ur.length],n=e.i===t.length-1;if(de.at(t[e.i],e.i,n),e.v++,de.kademe(Math.min(3,e.v/22|0)),n){e.n++,e.i=0,e.s=.74;let s=Ur[e.n%Ur.length];de.kelimeKoy(s,ds.includes(s)),de.sonraki(s[0])}else e.i++,e.s=.14+Math.random()*.06,de.sonraki(t[e.i])}function Yd(i){if(!M){if(fs||document.body.classList.contains("panelli"))return;if(_l+=i,Ri?Ng(i):_l>6&&(We("#ilk").hidden=!0,Ri={n:0,i:(de.kale?.acik,0),s:.1,v:0},de.kale?.acik||(de.temizle(),de.kelimeKoy(Ur[0],!1),de.sonraki(Ur[0][0]))),de.kale?.acik&&!Ri){let e=de.kale.devler[0];e&&e.yol>.7&&(e.yol=.7)}return}if(!(M.bitti||M.durdu)){if(M.kelT+=i,M.tur==="kale")return Bg(i);if(M.cesit==="sis"&&M.dalga>0&&(de.sis=M.kelT>M.sisT?1:0),M.cesit==="yuru"&&M.dalga>0&&!M.dev&&de.kelime){let e=M.sira[M.no],t=1.6+e.h.length*12/Os(M.wpm,12,110)*1.75,n=M.kelT/t;de.yuru(-7.5+7.9*n**1.25),n>=1&&(de.patlat(),Lt.yikim(!1,0),M.kacan++,M.temiz=!1,cu(!0))}}}var kg=i=>{let e=Gt().harf[i];return!e||e.n<4?1:1+5*e.y/e.n+Math.max(0,e.t-380)/300};function ks(i,e,t){let n=0,s=[];for(let a=0;a<16;a++){let o=hs(i);if(e.includes(o.h))continue;let l=1;if(t){l=0;for(let c of o.h)l+=kg(c);l=(l/o.h.length)**2.4}s.push([o,l]),n+=l}let r=Math.random()*n;for(let[a,o]of s)if((r-=o)<=0)return a;return s[0]?.[0]||hs(i)}function Ug(){let i=Os(Math.round(M.wpm*.26),4,12),e=[],t=Gt().gecmis.slice(-40),n=M.wpm<22;if(M.tur==="ders"){let a=kd(M.ders);for(let o=0;o<12;o++){let l=a.sec(o,e.map(c=>c.h));e.push({h:l.h,altin:!1,oto:[...l.h].map(c=>!a.bilinen.has(c)),dalga:o/4|0})}return e}let s=ds.filter(a=>!Gt().altin[a]&&(!n||a.length<8)),r=new Set;for(;r.size<3;)r.add(2+Math.random()*(i*3-3)|0);for(let a=0;a<3;a++)for(let o=0;o<i;o++){let l=e.length,c=d=>a===0?d.h.length<=6:n?d.h.length<=7:d.h.length>=4,u;if(M.cesit==="domino"&&l){let d=e[l-1].h.at(-1),h=Wi.filter(f=>f.h[0]===d&&!e.some(x=>x.h===f.h));u=h.length?ks(h,[],a===2):ks(Wi.filter(c),e.map(f=>f.h))}else r.has(l)?u={h:hs(s.length?s:ds),altin:!0}:u=ks(Wi.filter(c),[...t,...e.map(d=>d.h)],a===2);e.some(d=>d.h===u.h)&&(u=ks(Wi.filter(c),e.map(d=>d.h))),e.push({h:u.h,altin:!!u.altin,dalga:a})}return e.push({h:ks(Ag,t).h,altin:!1,dalga:3,dev:!0}),e}function wn(i,e={}){if(!de)return;de.kaleAc(!1),We("#sur").innerHTML="",Lt.hazirla(),Lt.basla(),xl();let t=e.devralKalem;if(t||de.temizle(),Ri=null,de.kapakta=!1,de.kor=!1,de.sis=0,de.vakur=i==="metin",de.kademe(0),Lt.kademeYaz(0),M={tur:i,cesit:"sade",...e,wpm:Gt().wpm||16,no:0,i:0,puan:0,seri:0,kademe:0,enSeri:0,dogru:0,yanlis:0,ms:0,sonT:0,kelT:0,kelMs:0,temiz:!0,sonHata:-99,izler:[],altin:[],once:{},hizlar:{},kacan:0,dalga:0,sisT:1.3,aralar:[],g0:0},i==="metin"){if(M.sira=au(M.metin).map(n=>({h:n.h,y:n.y,altin:!0,dalga:0})),!M.sira.length){zs();return}We("#metin").innerHTML=M.sira.map(n=>`<span>${Fr(n.y)}</span>`).join(" ")}else M.sira=Ug(),t&&M.sira.unshift({h:"KALEM",altin:!0,dalga:0}),Gt().gecmis=[...Gt().gecmis,...M.sira.map(n=>n.h)].slice(-60);document.body.className=`hazir oyunda tur-${i}`,We("#sonuc").hidden=!0,We("#ilk").hidden=!0,We("#puan").textContent="0",zr(),xu(),Kd(t),Qa.focus({preventScroll:!0}),pu("basladi",i==="tur"?M.cesit:i),M.cesit!=="sade"&&M.cesit&&(Gt().gordu[M.cesit]=(Gt().gordu[M.cesit]||0)+1)}function Kd(i){let e=M.sira[M.no];M.i=0,M.kelT=0,M.kelMs=0,M.temiz=!0,M.bosluk=!1,M.dev=!!e.dev,M.vurus=0,i||de.kelimeKoy(e.h,e.altin),M.cesit==="yuru"&&M.dalga>0&&!e.dev&&de.yuru(-7.5),(e.dalga!==M.dalga||!M.acildi)&&(M.acildi=!0,M.dalga=e.dalga,xu(),e.dalga===1&&M.cesit!=="sade"&&M.tur==="tur"?Fs(Us[M.cesit].ad,1):e.dalga===2&&M.tur==="tur"?Fs("Son dalga",0):e.dev&&Fs("Büyük taş",1),de.kor=M.cesit==="kor"&&e.dalga>0),de.sis=0,e.oto?(M.i=-1,Zd(.34)):de.sonraki(e.h[0]),du(),ef()}function Zd(i=.11){let e=M.sira[M.no],t=de.kelime,n=M.i+1,s=[];for(;e.oto?.[n];)s.push(n++);M.i=n,s.forEach((r,a)=>setTimeout(()=>{de.kelime===t&&t&&de.kendiKir(r)},(i+a*.05)*1e3)),de.sonraki(e.h[n]||null)}var Fg=i=>i.oto?i.oto.slice(M.i+1).some(e=>!e):M.i<i.h.length-1;function Za(i,e){if(!M||M.bitti||M.durdu)return;if(M.tur==="kale")return Gg(i,e);let t=M.sira[M.no];if(!t)return;let n=M.bosluk?" ":t.h[M.i],s=i===" "?" ":Vi(i||""),r=s===n||e&&Kn[e]===n,a=performance.now();if(!r&&(!di[s]&&!Kn[e]||s===" "))return;let o=M.sonT?a-M.sonT:0;if(M.sonT=a,o&&(M.ms+=Math.min(o,2e3),M.kelMs+=Math.min(o,2e3)),M.durgun=0,!r)return Jd(n,di[s]?s:Kn[e]);let l=(de.tuslar[n].x||0)/9;if(M.dogru++,M.hataUst=0,n!==" "&&gu(n,0,o&&o<2e3?o:0),M.dogru<16&&o>0&&o<3e3&&M.aralar.push(o),$d(),de.sis&&(de.sis=0,M.sisT=M.kelT+.35),n===" ")return de.bosluk(de.kelime),Lt.vurus({i:0,n:2,pan:0,altin:!0,son:!0,ara:o,kademe:0}),Lt.yikim(!0,0),cu();let c=!Fg(t),u=M.tur==="metin"&&M.no<M.sira.length-1;_u(10*(M.kademe+1)*(t.altin?2:1)),M.vurus++,de.at(n,M.i,c&&!u),Lt.vurus({i:M.i,n:t.h.length,pan:l,altin:t.altin,son:c,ara:o,kademe:M.kademe}),c?u?(M.bosluk=!0,de.sonraki(" "),du()):(Lt.yikim(t.altin,M.kademe),jd(t),cu()):(Zd(),t.dev&&M.i===t.h.length-1&&de.yavaslat(.34),du()),zr()}function $d(){M.seri++,M.enSeri=Math.max(M.enSeri,M.seri);let i=Ya.findLastIndex(e=>M.seri>=e);i>M.kademe&&(M.kademe=i,(M.tur==="tur"||M.tur==="kale")&&(de.kademe(i),Lt.kademe(),Lt.kademeYaz(i),Fs(wg[i],2)))}function Jd(i,e){M.yanlis++,M.temiz=!1,!M.hataUst++&&i!==" "&&gu(i,1);let t=M.dogru-M.sonHata<5&&M.hataUst===1;M.sonHata=M.dogru;let n=Math.max(0,M.kademe-(t?1:0));M.seri=Math.min(M.seri,Ya[n]),n<M.kademe&&(M.kademe=n,de.kademe(n),Lt.kademeYaz(n)),de.yanlis(e),Lt.yanlis(),(M.cesit==="sis"||M.cesit==="kor")&&(de.sis=0,M.sisT=M.kelT+1.1),M.cesit==="kor"&&M.hataUst>1&&(de.kor=!1,clearTimeout(M.korT),M.korT=setTimeout(()=>{M?.cesit==="kor"&&M.dalga>0&&(de.kor=!0)},1400)),zr()}function gu(i,e,t){let n=Gt().harf[i]??={n:0,y:0,t:380};M.once[i]??=n.t,e?n.y++:n.n++,t&&(n.t+=(t-n.t)*.1,(M.hizlar[i]??=[]).push(t)),n.n>80&&(n.n*=.6,n.y*=.6)}function jd(i){let e=M.kademe+1,t=i.h.length,n=M.kelMs?t/5/(M.kelMs/6e4):M.wpm,s=e*(M.temiz?10*t:0)+e*Math.round(Math.min(n,120)*t/5);if(i.altin&&(s*=2),i.dev&&(s*=2),M.tur!=="tur"&&M.tur!=="kale"&&(s=Math.round(s/2)),_u(s),Wg(s,i.altin,M.temiz),i.altin&&(M.tur==="tur"||M.tur==="kale")&&M.temiz){let r=!Gt().altin[i.h];Gt().altin[i.h]=(Gt().altin[i.h]||0)+1,r&&M.altin.push(i.h)}}function _u(i){if(M.tur==="metin")return;M.puan+=i;let e=We("#puan");e.textContent=Or(M.puan),e.classList.remove("zip"),e.offsetWidth,e.classList.add("zip")}function cu(){if(M.izler.push(M.puan),M.no++,M.no>=M.sira.length){M.bitti=!0,de.sonraki(null),de.sis=0,ef(),setTimeout(()=>M?.bitti&&t0(),M.tur==="metin"?1e3:820);return}Kd(),M.no===3&&!Gt().wpm&&M.tur==="tur"&&Og()}function Og(){let i=[...M.aralar].sort((t,n)=>t-n),e=i[i.length>>1]||500;if(M.olculen=e,Tt.kalem==="oto"&&(de.kalemGoster=e>240),e>430){let t=We("#oneri");t.hidden=!1,setTimeout(()=>t.hidden=!0,7e3)}}var uu=()=>M.wpm<22,zg=()=>{let i=de.kale.devler.filter(t=>!t.olu).map(t=>t.sx);return(e0()?[-.36,.36]:[-.58,0,.58]).filter(t=>!i.some(n=>Math.abs(n-t)<.3))};function Xi(i="gun"){if(!Ka)return wn("tur",{cesit:"sade"});Lt.hazirla(),Lt.basla(),xl(),Ri=null,de.temizle(),de.kaleAc(!0),de.kale.temizle(),de.kale.geceH=i==="gece"?1:0,de.kapakta=!1,de.kor=!1,de.sis=0,de.vakur=!1,de.kademe(0),Lt.kademeYaz(0);let e=Gt().wpm||16,t=Os(Math.round(e*.09)+2,3,7);M={tur:"kale",cesit:i,wpm:e,puan:0,seri:0,kademe:0,enSeri:0,dogru:0,yanlis:0,ms:0,sonT:0,kelT:0,kelMs:0,temiz:!0,sonHata:-99,izler:[],altin:[],once:{},hizlar:{},aralar:[],dalga:-1,no:0,sira:[],kilit:null,plan:[t,t,t+1,t+1],kalan:0,bekle:1.2,dev:0,isi:1,kulOnce:[]},document.body.className="hazir oyunda tur-kale",We("#sonuc").hidden=!0,We("#ilk").hidden=!0,We("#puan").textContent="0",zr(),Qd(),Qa.focus({preventScroll:!0}),pu("basladi","kale-"+i)}function Qd(){M.dalga++,xu(),hu(),M.altinSira=1+(Math.random()*2|0),M.dalga<4?(M.kalan=M.plan[M.dalga],M.es=Math.min(e0()?2:3,[1,2,2,3][M.dalga]),M.bekle=1.3,Fs(M.dalga===3?"Son hücum":`${M.dalga+1}. hücum`,1)):(M.kalan=1,M.es=1,M.bekle=1.8,M.dag=!0,Fs("Dağ Devi",1))}function Hd(i){let e=new Set(de.kale.devler.filter(a=>!a.olu).map(a=>a.h[a.i])),t=M.wpm<22,n=a=>!e.has(a[0])&&!M.kulOnce.includes(a),s=i?ds.filter(a=>n(a)&&!Gt().altin[a]&&a.length<9).map(a=>({h:a})):Wi.filter(a=>n(a.h)&&(M.dalga===0?a.h.length<=5:t?a.h.length<=6:a.h.length<=9));s.length||(s=(i?ds.map(a=>({h:a})):Wi).filter(a=>!e.has(a.h[0])));let r=ks(s,[],M.dalga>1);return M.kulOnce.push(r.h),r.h}function Bg(i){let e=de.kale,t=e.devler.filter(s=>!s.olu),n=t.filter(s=>s.tip==="dev");if(M.bekle-=i,M.dag){if(M.kalan&&M.bekle<=0){M.kalan=0;let s=[];for(let o=0;o<3;o++)s.push(ks(M.wpm<22?Wi.filter(l=>l.h.length===5+(o>1)):Wi.filter(l=>l.h.length>=6+o),s.map(l=>l)).h);let r=s.join("").length,a=e.koy({h:s[0],sx:0,olcek:e0()?1.25:1.2,hiz:1/(r*12/M.wpm*(uu()?1.5:1.22)+5)});a.cok=s,a.ci=0,M.dagDev=a}return}if(M.kalan>0&&M.bekle<=0&&n.length<M.es){let s=zg();if(s.length){if(--M.altinSira===0&&!t.some(a=>a.altin)){let a=Hd(!0),o=e.koy({h:a,altin:!0,tip:"altin",sx:hs(s),uzak:-16});o.omur=8+a.length*12/M.wpm*2.4,M.bekle=.8}else{M.kalan--;let a=Hd(!1),o=a.length*12/M.wpm;e.koy({h:a,sx:hs(s),hiz:1/((o*(M.es*.9+.25)+[6,4.8,3.8,3.2][M.dalga])/M.isi*(M.cesit==="gece"?.92:1)*(uu()?1.25:1))}),M.bekle=Math.max(.7,o*.62)}us()}}else!M.kalan&&!t.length&&M.bekle<-.5&&Qd()}function us(){let i=de.kale,e=M.kilit&&!M.kilit.olu&&!M.kilit.vuruyor?M.kilit:null;e||(M.kilit=null),i.kilitli=e;let t=e||i.devler.filter(r=>!r.olu&&!r.vuruyor).sort((r,a)=>(a.altin?.3:a.yol)-(r.altin?.3:r.yol))[0],n=t?.h[t.i]||null;de.sonraki(n);let s=We("#parmak");s.hidden=!(de.kalemGoster&&M.wpm<24&&n),n&&(s.textContent=di[n].parmak)}function Gg(i,e){let t=de.kale,n=Vi(i||""),s=f=>n===f||e&&Kn[e]===f,r=performance.now();if(n===" "||!di[n]&&!Kn[e])return;(!M.kilit||M.kilit.olu||M.kilit.vuruyor)&&(M.kilit=null);let a=M.sonT?r-M.sonT:0,o=M.kilit,l=!1;if(o||(o=t.devler.filter(f=>!f.olu&&!f.vuruyor&&f.i<f.h.length&&s(f.h[f.i])).sort((f,x)=>x.yol-f.yol)[0],l=!!o),o?.bek||!o&&!t.devler.some(f=>!f.olu))return;if(M.sonT=r,a&&(M.ms+=Math.min(a,2e3),M.kelMs+=Math.min(a,2e3)),!o||!s(o.h[o.i])){let f=o?o.h[o.i]:" ";return t.yanlis(o),Jd(f,di[n]?n:Kn[e])}l&&(M.kilit=o,M.temiz=o.temiz??!0,M.kelMs=0);let c=o.h[o.i],u=o.i,d=u===o.h.length-1,h=o.cok&&o.ci<o.cok.length-1;M.dogru++,M.hataUst=0,gu(c,0,a&&a<2e3&&!l?a:0),$d(),_u(10*(M.kademe+1)*(o.altin?2:1)),de.tusVur(c),t.at(o,u,d&&!h),o.i++,Lt.top({i:u,n:o.h.length,pan:(de.tuslar[c].x||0)/9,altin:o.altin,ara:a,kademe:M.kademe}),d&&(jd({h:o.h,altin:o.altin,dev:!!o.cok}),M.izler.push(M.puan),h?(o.ci++,o.temiz=!0,o.bek=!0,o.hazirla=()=>{o.bek=!1,us()},t.yeniYazi(o,o.cok[o.ci],.2),o.i=0,o.h=o.cok[o.ci],M.temiz=!0,M.kelMs=0):(M.kilit=null,M.temiz=!0,M.no++)),us(),zr()}var Vg={devYikildi(i){Lt.yikim(!1,M?M.kademe:0),!(!M||M.tur!=="kale")&&(i.vuruyor||(M.dev++,M.isi=Math.min(1.45,M.isi+(uu()?.02:.035)),$a(hs(["GÜM!","ÇAT!","KÜT!"]),"cat",Os(.5+i.sx*.5+.1,.12,.88),.3,620)),us(),i===M.dagDev&&!i.vuruyor&&lu(!0))},altinTamam(){Lt.yikim(!0,0),M?.tur==="kale"&&(de.kale.onar()&&(hu(),$a("Sur onarıldı","arti altin",.5,.46,1200)),us())},altinKacti(){M?.tur==="kale"&&(M.kilit?.altin&&(M.kilit=null),us())},surVuruldu(i,e){if(Lt.surVur(),!M||M.tur!=="kale")return;M.kilit===i&&(M.kilit=null),M.isi=Math.max(.8,M.isi-.28),hu();let t=Math.max(0,M.kademe-1);t<M.kademe&&(M.kademe=t,M.seri=Ya[t],de.kademe(t),Lt.kademeYaz(t),zr()),e<=0?lu(!1):i===M.dagDev&&lu(!0),us()},adimSesi(i){M?.tur==="kale"&&Lt.devAdim(i)}};function lu(i){M.bitti||(M.bitti=!0,M.zafer=i,Fs(i?"Sur ayakta":"Sur yoruldu",1),setTimeout(()=>M?.tur==="kale"&&M.bitti&&t0(),1700))}function hu(){We("#sur").innerHTML=M?.tur==="kale"?Array.from({length:6},(i,e)=>`<i class="${e<de.kale.can()?"":"yok"}"></i>`).join(""):""}function zr(){let i=We("#kat");i.textContent="×"+(M.kademe+1),i.dataset.k=M.kademe;let e=Ya[M.kademe],t=Ya[M.kademe+1];We("#dolu").style.transform=`scaleX(${t?(M.seri-e)/(t-e):1})`}function xu(){let i=M.tur==="metin"?0:M.tur==="ders"?3:M.tur==="kale"?5:4;We("#dalgalar").innerHTML=Array.from({length:i},(e,t)=>`<i class="${t<M.dalga?"gecti":t===M.dalga?"simdi":""}${i>3&&t===i-1?" dev":""}"></i>`).join("")}function ef(){if(M.tur==="metin"){ja("#metin span").forEach((n,s)=>{n.className=s<M.no?"bitti":s===M.no?"simdi":""});let e=We("#metin .simdi"),t=We("#metin");e&&(t.scrollTop=e.offsetTop-t.clientHeight/2);return}let i=M.sira.slice(M.no+1,M.no+3);We("#kuyruk").innerHTML=i.map(e=>`<span${e.altin?' class="altin"':""}>${e.h}</span>`).join("")}function du(){let i=M.sira[M.no],e=M.bosluk?" ":i.h[M.i],t=We("#parmak");t.hidden=!(de.kalemGoster&&(M.wpm<24||M.tur==="ders"))||de.kor,e&&!t.hidden&&(t.textContent=di[e].parmak)}var Hg=We("#yazilar");function $a(i,e,t,n,s){let r=document.createElement("div");r.className=e,r.textContent=i,r.style.left=t*100+"%",r.style.top=n*100+"%",Hg.append(r),setTimeout(()=>r.remove(),s)}function Fs(i,e){$a(i,"afis t"+e,.5,.5,1300)}function Wg(i,e,t){let n=de.ekranKonum(0,2.8,de.HZ)[1];setTimeout(()=>$a("+"+Or(i),"arti"+(e?" altin":"")+(t?" temiz":""),.5+(Math.random()-.5)*.34,Os(n,.17,.6),900),90)}function Xg(i,e){if(!M||i)return;let[t,n]=de.ekranKonum((Math.random()<.5?-1:1)*(e.en/2+.5),e.yuk+e.o*.7,e.z);$a(hs(Eg),"cat",Os(t,.1,.9),Os(n,.12,.8),620)}function t0(){if(!M)return;if(M.dogru<4)return zs();M.bitti=!0,M.durdu=!0;let i=Gt(),e=M.ms/6e4,t=Math.round(M.dogru/5/e)||0,n=M.tur==="kale",s=n?!!M.zafer:M.no>=M.sira.length,r=M.dogru/(M.dogru+M.yanlis),a=n?"kale-"+M.cesit:M.tur==="tur"?M.cesit:M.tur+(M.ders??""),o=i.enIyi[a];de.sonraki(null),de.sis=0,de.kor=!1,M.dogru>12&&t<260&&(i.wpm=i.wpm?i.wpm*.65+t*.35:t);let l=null,c=v=>{i.ciltler.includes(v)||(i.ciltler.push(v),i.cilt=v,l=v)},u=s&&M.tur!=="metin"&&(!o||M.puan>o.p);s&&(M.tur==="tur"||n)&&(i.tur++,i.tur>=1&&c("lacivert"),Object.keys(i.gordu).length>=3&&c("zumrut"),u&&o&&c("erguvan"),Object.keys(i.altin).length>=35&&c("siyah")),s&&M.tur==="ders"&&(i.ders[M.ders]=1),u&&(i.enIyi[a]={p:M.puan,iz:M.izler,w:t}),Ei(),de.kademe(0),Lt.dur(),Lt.bitis();let d="",h=Object.entries(M.hizlar).filter(([,v])=>v.length>=3).map(([v,C])=>[v,C.reduce((w,g)=>w+g)/C.length/M.once[v]]).sort((v,C)=>v[1]-C[1])[0];h&&h[1]<.9&&i.tur>1?d=`${h[0]} bugün hızlandı.`:M.altin.length?d=`${M.altin.length} yeni söz defterine geçti.`:M.yanlis===0&&(d="Tek harf bile sürçmedi.");let f=We("#sonuc");f.className="tur-"+M.tur,We("#s-ad").textContent=n?"Surlar, "+kr[M.cesit].ad.toLocaleLowerCase("tr"):M.tur==="tur"?Us[M.cesit].ad:M.tur==="ders"?Ns[M.ders].ad:M.kaynak||"Kendi metnin",We("#s-rutbe").textContent=s?r>=.96?"Levha":r>=.9?"Meşk":"Karalama":n&&M.zafer===!1?"Sur yoruldu, sen durdurdun":"Yarım kaldı, olsun",We("#s-rutbe").dataset.r=r>=.96?3:r>=.9?2:1,We("#s-alt").innerHTML=[`<b>${t}</b> kelime/dk`,r>=.9?`<b>%${Math.round(r*100)}</b> doğru`:`<b>${M.dogru}</b> temiz harf`,M.enSeri>11?`<b>${M.enSeri}</b> harflik seri`:""].filter(Boolean).map(v=>`<span>${v}</span>`).join(""),We("#s-cumle").textContent=[n?`${M.dev} taş dev durdurdun.`:"",u&&o?`Kendi puanını ${Or(M.puan-o.p)} geçtin.`:"",d].filter(Boolean).join(" "),We("#s-altin").innerHTML=M.altin.map(v=>`<span>${v}</span>`).join(""),Yg(o?.iz,M.izler);let x=We("#s-cilt");x.hidden=!l,l&&(x.innerHTML=`Yeni cilt: <b>${Dr[l].ad}</b>`,de.cilt(l),vl());let T=We("#s-soz"),p=M.tur==="tur"&&i.tur%4===0;if(T.hidden=!p,p){let v=hs([...Xa[0].liste,...Xa[1].liste].filter(C=>C.m.length<110));T.innerHTML=`${Fr(v.m)}<cite>${Fr(v.k)}</cite><small>${i.niyet?"Niyetin: "+Fr(i.niyet)+". ":""}İyi bir mola yeri.</small>`}let m=Object.keys(Us).filter(v=>v!=="sade").sort((v,C)=>(i.gordu[v]||0)-(i.gordu[C]||0)||Math.random()-.5),S=i.wpm<14?["sade",m[0],m[1]]:[m[0],m[1],"sade"],E=M.cesit==="gece"?"gun":"gece";M.kartlar=n?[{ad:s?kr[E].ad:"Bir daha savun",not:s?kr[E].not:"Devler yine geliyor.",f:()=>Xi(s?E:M.cesit)},{ad:s?"Bir daha savun":kr[E].ad,not:s?"Aynı ova, başka kelimeler.":kr[E].not,f:()=>Xi(s?M.cesit:E)},{ad:"Taş kır",not:"Sur yok, dev yok. Sen ve kelimeler.",f:()=>wn("tur",{cesit:m[0]})}]:M.tur==="tur"?S.map(v=>({ad:Us[v].ad,not:Us[v].not,yeni:v!=="sade"&&!i.gordu[v],f:()=>wn("tur",{cesit:v})})):M.tur==="ders"?[M.ders<Ns.length-1&&{ad:"Sıradaki harfler",not:[...Ns[M.ders+1].h].join(" "),f:()=>wn("ders",{ders:M.ders+1})},{ad:"Bir daha",not:"Aynı harfler, başka taşlar.",f:()=>wn("ders",{ders:M.ders})},{ad:"Suru savun",not:"Bütün harflerle.",f:()=>Xi("gun")}].filter(Boolean):[M.sonraki&&{ad:"Sıradaki söz",not:"",f:()=>tf(...M.sonraki)},{ad:"Bir daha",not:"",f:()=>wn("metin",{metin:M.metin,kaynak:M.kaynak,sonraki:M.sonraki})},{ad:"Suru savun",not:"",f:()=>Xi("gun")}].filter(Boolean),We("#s-kartlar").innerHTML=M.kartlar.map((v,C)=>`<button data-kart="${C}"><kbd>${C?C+1:"↵"}</kbd><b>${v.ad}</b><small>${v.not}</small>${v.yeni?"<em>Denemedin</em>":""}</button>`).join(""),f.hidden=!1,M.acT=performance.now(),document.body.classList.add("sonlu"),qg(We("#s-puan"),M.puan),pu("bitti",a)}function qg(i,e){let t=performance.now(),n=0;(function s(){let r=Math.min(1,(performance.now()-t)/800),a=Math.round(e*(1-(1-r)**3));i.textContent=Or(a),a-n>e/14&&(n=a,Lt.say()),r<1&&!We("#sonuc").hidden?requestAnimationFrame(s):i.textContent=Or(e)})()}function Yg(i,e){let t=We("#s-iz");t.toggleAttribute("hidden",e.length<3||M.tur==="metin");let n=Math.max(...e,...i||[0],1),s=r=>r.map((a,o)=>`${(o/(r.length-1)*300).toFixed(1)},${(60-a/n*54).toFixed(1)}`).join(" ");t.innerHTML=(i?.length>2?`<polyline class="eski" points="${s(i)}"/>`:"")+`<polyline points="${s(e)}"/>`,t.nextElementSibling.hidden=!(i?.length>2)||M.tur==="metin"}function fu(i){!M?.kartlar?.[i]||performance.now()-M.acT<260||(Lt.sec(),M.kartlar[i].f())}function tf(i,e){let t=Xa[i].liste,n=t[e];wn("metin",{metin:n.m,kaynak:n.k,sonraki:t.length>1?[i,(e+1)%t.length]:null})}addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey&&!i.getModifierState("AltGraph"))return;let e=/^(INPUT|TEXTAREA)$/.test(i.target.tagName),t=i.key.length===1?i.key:"";if(i.key==="Escape"){if(fs)return xl();if(M)if(i.preventDefault(),We("#sonuc").hidden){if(M.tur!=="kale"&&M.no>=M.sira.length||M.tur==="kale"&&M.bitti)return;t0()}else zs();return}if(e||!de||fs)return;if(M&&!We("#sonuc").hidden){i.key==="Enter"?(i.preventDefault(),fu(0)):"123".includes(t)&&t&&fu(+t-1);return}if(M){if(i.key==="Enter"&&!We("#oneri").hidden)return We("#oneri").hidden=!0,wn("ders",{ders:0});if(i.key==="Backspace"&&M.tur==="kale"){i.preventDefault(),M.kilit&&(M.kilit.temiz=!1,M.kilit=null,us());return}(t||Kn[i.code])&&(i.preventDefault(),i.repeat||Za(t,i.code));return}if(i.key==="Enter"&&i.target.tagName!=="BUTTON")return Xi();let n=di[Vi(t)]?Vi(t):Kn[i.code];t&&t!==" "&&n&&!i.repeat&&(i.preventDefault(),nf(t,i.code))});function nf(i,e){if(Ka&&de.kale?.acik){let t=Ri?null:de.kale.devler[0];if(Xi("gun"),t&&(Vi(i)==="K"||Kn[e]==="K")){let n=de.kale.koy({h:"KALE",sx:t.sx,hiz:.03});n.yol=.62,M.kulOnce.push("KALE"),M.bekle=2.6,Za(i,e)}return}Ri&&(de.temizle(),Ri=null,de.kelimeKoy("KALEM",!0),de.yerlestir()),wn("tur",{cesit:"sade",devralKalem:!0}),Za(i,e)}Qa.addEventListener("pointerdown",i=>{if(!de)return;Lt.hazirla();let e=de.tusBul(i.clientX,i.clientY);e&&(i.preventDefault(),M?Za(e):fs||nf(e))});function Kg(i){i==="defter"&&sf(),i==="ayar"&&Ja(),fs=i,ja(".pano").forEach(t=>t.hidden=t.id!=="p-"+i),document.body.classList.add("panelli"),M&&(M.durdu=!0);let e=We("#p-"+i);e.scrollTop=0,We(".kapat",e).focus({preventScroll:!0}),Lt.sec()}function xl(){fs&&(fs=null,ja(".pano").forEach(i=>i.hidden=!0),document.body.classList.remove("panelli"),M&&We("#sonuc").hidden&&(M.durdu=!1,M.sonT=0),_l=0,Qa.focus({preventScroll:!0}))}function vl(){let i=Dr[Gt().cilt];document.documentElement.style.cssText=`--v:${i.vurgu};--ic:${i.ic};--dis:${i.dis};--ze:${i.zemin}`}function sf(){let i=Gt(),e=Object.keys(i.altin).length;We("#d-say").textContent=`${e} / ${ds.length}`,We("#d-altin").innerHTML=[...ds].sort((s,r)=>s.localeCompare(r,"tr")).map(s=>i.altin[s]?`<span class="var${i.altin[s]>=3?" uc":""}">${s}</span>`:`<span>${"·".repeat(s.length)}</span>`).join(""),We("#d-cilt").innerHTML=Object.entries(Dr).map(([s,r])=>{let a=i.ciltler.includes(s);return`<button data-cilt="${s}" ${a?"":"disabled"} aria-pressed="${i.cilt===s}" style="--c:${r.ic};--cz:${r.dis};--cv:${r.vurgu}"><i></i><b>${r.ad}</b><small>${a?i.cilt===s?"Açık duran":"":Rg[s]}</small></button>`}).join("");let t={"kale-gun":"Surlar, gün doğumu","kale-gece":"Surlar, gece",...Object.fromEntries(Object.entries(Us).map(([s,r])=>[s,r.ad]))},n=Object.entries(i.enIyi).filter(([s])=>t[s]);We("#d-puan").innerHTML=n.length?n.map(([s,r])=>`<li>${t[s]}<b>${Or(r.p)}</b></li>`).join(""):"<li>İlk turunu bitirince burada görünecek.</li>"}function Ja(){We("#a-ses").checked=Tt.ses,We("#a-muzik").checked=Tt.muzik,We("#a-parlama").checked=Tt.parlama,ja("[name=kalem]").forEach(e=>e.checked=e.value===Tt.kalem),We("#kisiler").innerHTML=Object.keys(Tt.kisiler).map(e=>`<button data-kisi="${Fr(e)}" aria-pressed="${e===Tt.kim}">${Fr(e)}</button>`).join("");let i=Gt().niyet;We("#niyetler").innerHTML=ru.map(e=>`<button data-niyet aria-pressed="${e===i}">${e}</button>`).join(""),We("#niyet-yaz").value=ru.includes(i)?"":i}function Bs(){Lt.ayarla(Tt.ses,Tt.muzik),de&&(de.kalemGoster=Tt.kalem==="ac"||Tt.kalem==="oto"&&(Gt().wpm||0)<45,de.parlama=Tt.parlama),We("#sessiz").textContent=Tt.ses?"Ses":"Sessiz",We("#sessiz").setAttribute("aria-pressed",Tt.ses),We("#kim").textContent=Tt.kim==="Misafir"?"Ayarlar":Tt.kim,vl()}We("#dersler").innerHTML=Ns.map((i,e)=>`<button data-ders="${e}"><b>${[...i.h].map(t=>`<i>${t}</i>`).join("")}</b><small>${i.ad}</small></button>`).join("");We("#cesitler").innerHTML=Object.entries(kr).map(([i,e])=>`<button data-kale="${i}"><b>${e.ad}</b><small>${e.not}</small></button>`).join("")+Object.entries(Us).map(([i,e])=>`<button data-cesit="${i}"><b>${e.ad}</b><small>${e.not}</small></button>`).join("");We("#metinler").innerHTML=Xa.map((i,e)=>`<section><h3>${i.grup}</h3>${i.liste.map((t,n)=>`<button data-g="${e}" data-i="${n}"><q>${t.m}</q>${e<2?`<cite>${t.k}, meâlen</cite>`:""}</button>`).join("")}</section>`).join("");document.addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset;t.pano?Kg(t.pano):e.classList.contains("kapat")?xl():t.ders?wn("ders",{ders:+t.ders}):t.kale?Xi(t.kale):t.cesit?wn("tur",{cesit:t.cesit}):t.g?tf(+t.g,+t.i):t.kart?fu(+t.kart):t.cilt?(Gt().cilt=t.cilt,Ei(),de.cilt(t.cilt),vl(),sf()):t.kisi?(Tt.kim=t.kisi,Ei(),Bs(),Ja(),de.cilt(Gt().cilt)):"niyet"in t?(Gt().niyet=Gt().niyet===e.textContent?"":e.textContent,Ei(),Ja()):e.id==="oyna"?Xi("gun"):e.id==="tas"?wn("tur",{cesit:"sade"}):e.id==="bitir"?t0():e.id==="s-ev"?zs():e.id==="oneri"?(e.hidden=!0,wn("ders",{ders:0})):e.id==="sessiz"&&(Tt.ses=!Tt.ses,Ei(),Bs(),Tt.ses&&M&&Lt.basla(),e.blur())});We("#kisi-form").addEventListener("submit",i=>{i.preventDefault();let e=We("#kisi-ad").value.trim().slice(0,18);e&&(Tt.kisiler[e]||(Tt.kim==="Misafir"?(Tt.kisiler[e]=Tt.kisiler.Misafir,delete Tt.kisiler.Misafir):Tt.kisiler[e]=mu()),Tt.kim=e,We("#kisi-ad").value="",Ei(),Bs(),Ja(),de?.cilt(Gt().cilt))});We("#kendi").addEventListener("submit",i=>{i.preventDefault();let e=We("#kendi-metin").value.trim(),t=au(e),n=We("#kendi-uyari");n.hidden=t.length&&!t.some(s=>s.h.length>16),n.textContent=t.length?"İçinde 16 harften uzun bir kelime var; onu böl.":"Önce bir şeyler yaz.",n.hidden&&wn("metin",{metin:e,kaynak:"Kendi metnin"})});We("#niyet-yaz").addEventListener("change",i=>{Gt().niyet=i.target.value.trim().slice(0,90),Ei(),Ja()});for(let[i,e]of[["a-ses","ses"],["a-muzik","muzik"],["a-parlama","parlama"]])We("#"+i).addEventListener("change",t=>{Tt[e]=t.target.checked,Ei(),Bs()});ja("[name=kalem]").forEach(i=>i.addEventListener("change",()=>{Tt.kalem=i.value,Ei(),Bs()}));addEventListener("pagehide",Ei);vl();Bs();Cg();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
