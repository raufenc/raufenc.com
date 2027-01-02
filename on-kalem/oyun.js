var ih=0,cc=1,sh=2;var ws=1,rh=2,br=3,os=0,ln=1,En=2,Es=0,Tr=1,uc=2,hc=3,dc=4,ah=5;var Rs=100,oh=101,lh=102,ch=103,uh=104,hh=200,dh=201,fh=202,ph=203,fc=204,pc=205,mh=206,gh=207,_h=208,xh=209,vh=210,yh=211,Mh=212,Sh=213,bh=214,Na=0,ka=1,Ua=2,cr=3,Fa=4,Oa=5,za=6,Ba=7,mc=0,Th=1,Ah=2,Ti=0,gc=1,_c=2,xc=3,vc=4,yc=5,Mc=6,D0=7;var Sc=300,Bi=301,ls=302,N0=303,k0=304,Ga=1e3,vi=1001,Va=1002,Qt=1003,xo=1004;var bc=1005;var An=1006,wh=1007;var Cs=1008;var Dn=1009,Tc=1010,Ac=1011,Ar=1012,vo=1013,ui=1014,Vn=1015,hi=1016,yo=1017,Mo=1018,Is=1020,wc=35902,Ec=35899,Rc=1021,Cc=1022,di=1023,Mi=1026,Ai=1027,So=1028,bo=1029,cs=1030,To=1031;var Ao=1033,U0=33776,F0=33777,O0=33778,z0=33779,wo=35840,Eo=35841,Ro=35842,Co=35843,Io=36196,Po=37492,Lo=37496,Do=37488,No=37489,B0=37490,ko=37491,Uo=37808,Fo=37809,Oo=37810,zo=37811,Bo=37812,Go=37813,Vo=37814,Ho=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,Ko=37820,Zo=37821,$o=36492,Jo=36494,jo=36495,Qo=36283,el=36284,G0=36285,tl=36286;var jr=2300,Ha=2301,Pa=2302,$l=2303,Jl=2400,jl=2401,Ql=2402;var Eh=3200;var nl=0,Rh=1,Gi="",mn="srgb",Qr="srgb-linear",e0="linear",zt="srgb";var La=7680;var Ch=519,Ih=512,Ph=513,Lh=514,Ic=515,Dh=516,Nh=517,Pc=518,Lc=519,kh=35044;var Dc="300 es",qn=2e3,ur=2001;function o1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var l1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(l1.Float16Array=Float16Array);function c1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uh(){let i=hr("canvas");return i.style.display="block",i}var yu={},dr=null;function Nc(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function Fh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ht(...i){i=Fh(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=Fh(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yi(...i){let e=i.join(" ");e in yu||(yu[e]=!0,ht(...i))}function Oh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zh={[Na]:Na,[Ua]:za,[Fa]:Fa,[cr]:Oa,[ka]:ka,[za]:Ua,[Ba]:Ba,[Oa]:cr},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,Wa=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function u1(i,e){return(i%e+e)%e}function Tl(i,e,t){return(1-t)*i+t*e}function il(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function h1(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function d1(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Gc=class Gc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gc.prototype.isVector2=!0;var ve=Gc,Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],_=r[a+2],T=r[a+3];if(d!==T||l!==h||c!==f||u!==_){let p=l*h+c*f+u*_+d*T;p<0&&(h=-h,f=-f,_=-_,T=-T,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+h*o,c=c*m+f*o,u=u*m+_*o,d=d*m+T*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+_*o,d=d*m+T*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+u*d+l*f-c*h,e[t+1]=l*_+u*h+c*d-o*f,e[t+2]=c*_+u*f+o*h-l*d,e[t+3]=u*_-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"YXZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"ZXY":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"ZYX":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"YZX":this._x=h*u*d+c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d-h*f*_;break;case"XZY":this._x=h*u*d-c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d+h*f*_;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vc=class Vc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vc.prototype.isVector3=!0;var G=Vc,Al=new G,Mu=new Ln,Hc=class Hc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],_=n[8],T=s[0],p=s[3],m=s[6],M=s[1],E=s[4],x=s[7],R=s[2],w=s[5],g=s[8];return r[0]=a*T+o*M+l*R,r[3]=a*p+o*E+l*w,r[6]=a*m+o*x+l*g,r[1]=c*T+u*M+d*R,r[4]=c*p+u*E+d*w,r[7]=c*m+u*x+d*g,r[2]=h*T+f*M+_*R,r[5]=h*p+f*E+_*w,r[8]=h*m+f*x+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,_=t*d+n*h+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=d*T,e[1]=(s*c-u*n)*T,e[2]=(o*n-s*a)*T,e[3]=h*T,e[4]=(u*t-s*l)*T,e[5]=(s*r-o*t)*T,e[6]=f*T,e[7]=(n*l-c*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hc.prototype.isMatrix3=!0;var gt=Hc,wl=new gt,Su=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f1(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?e0:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:e,whitePoint:n,transfer:e0,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Rt=f1();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=hr("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p1=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(El(s[a].image)):r.push(El(s[a]))}else r=El(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var m1=0,Rl=new G,Mn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,s=vi,r=An,a=Cs,o=di,l=Dn,c=i.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=wr(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ga:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ga:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Sc;Mn.DEFAULT_ANISOTROPY=1;var Wc=class Wc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],_=l[9],T=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-T)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+T)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(f+1)/2,R=(m+1)/2,w=(u+h)/4,g=(d+T)/4,A=(_+p)/4;return E>x&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=g/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-_)*(p-_)+(d-T)*(d-T)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(d-T)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wc.prototype.isVector4=!0;var Yt=Wc,qa=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},t0=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _o=class _o{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,_,T,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,_,T,p)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,_,T,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=_,m[11]=T,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,_=o*u,T=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+_*c,t[5]=h-T*c,t[9]=-o*l,t[2]=T-h*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,_=c*u,T=c*d;t[0]=h+T*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=T+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,_=c*u,T=c*d;t[0]=h-T*o,t[4]=-a*d,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=T-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,_=o*u,T=o*d;t[0]=l*u,t[4]=_*c-f,t[8]=h*c+T,t[1]=l*d,t[5]=T*c+h,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,_=o*l,T=o*c;t[0]=l*u,t[4]=T-h*d,t[8]=_*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+_,t[10]=h-T*d}else if(e.order==="XZY"){let h=a*l,f=a*c,_=o*l,T=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+T,t[5]=a*u,t[9]=f*d-_,t[2]=_*d-f,t[6]=o*u,t[10]=T*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g1,e,_1)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Zi.crossVectors(n,Un),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Zi.crossVectors(n,Un)),Zi.normalize(),ia.crossVectors(Un,Zi),s[0]=Zi.x,s[4]=ia.x,s[8]=Un.x,s[1]=Zi.y,s[5]=ia.y,s[9]=Un.y,s[2]=Zi.z,s[6]=ia.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],_=n[2],T=n[6],p=n[10],m=n[14],M=n[3],E=n[7],x=n[11],R=n[15],w=s[0],g=s[4],A=s[8],U=s[12],I=s[1],W=s[5],Y=s[9],L=s[13],q=s[2],j=s[6],le=s[10],J=s[14],fe=s[3],ne=s[7],ue=s[11],ye=s[15];return r[0]=a*w+o*I+l*q+c*fe,r[4]=a*g+o*W+l*j+c*ne,r[8]=a*A+o*Y+l*le+c*ue,r[12]=a*U+o*L+l*J+c*ye,r[1]=u*w+d*I+h*q+f*fe,r[5]=u*g+d*W+h*j+f*ne,r[9]=u*A+d*Y+h*le+f*ue,r[13]=u*U+d*L+h*J+f*ye,r[2]=_*w+T*I+p*q+m*fe,r[6]=_*g+T*W+p*j+m*ne,r[10]=_*A+T*Y+p*le+m*ue,r[14]=_*U+T*L+p*J+m*ye,r[3]=M*w+E*I+x*q+R*fe,r[7]=M*g+E*W+x*j+R*ne,r[11]=M*A+E*Y+x*le+R*ue,r[15]=M*U+E*L+x*J+R*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],_=e[3],T=e[7],p=e[11],m=e[15],M=l*f-c*h,E=o*f-c*d,x=o*h-l*d,R=a*f-c*u,w=a*h-l*u,g=a*d-o*u;return t*(T*M-p*E+m*x)-n*(_*M-p*R+m*w)+s*(_*E-T*R+m*g)-r*(_*x-T*w+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],_=e[12],T=e[13],p=e[14],m=e[15],M=t*o-n*a,E=t*l-s*a,x=t*c-r*a,R=n*l-s*o,w=n*c-r*o,g=s*c-r*l,A=u*T-d*_,U=u*p-h*_,I=u*m-f*_,W=d*p-h*T,Y=d*m-f*T,L=h*m-f*p,q=M*L-E*Y+x*W+R*I-w*U+g*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/q;return e[0]=(o*L-l*Y+c*W)*j,e[1]=(s*Y-n*L-r*W)*j,e[2]=(T*g-p*w+m*R)*j,e[3]=(h*w-d*g-f*R)*j,e[4]=(l*I-a*L-c*U)*j,e[5]=(t*L-s*I+r*U)*j,e[6]=(p*x-_*g-m*E)*j,e[7]=(u*g-h*x+f*E)*j,e[8]=(a*Y-o*I+c*A)*j,e[9]=(n*I-t*Y-r*A)*j,e[10]=(_*w-T*x+m*M)*j,e[11]=(d*x-u*w-f*M)*j,e[12]=(o*U-a*W-l*A)*j,e[13]=(t*W-n*U+s*A)*j,e[14]=(T*E-_*R-p*M)*j,e[15]=(u*R-d*E+h*M)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,_=r*d,T=a*u,p=a*d,m=o*d,M=l*c,E=l*u,x=l*d,R=n.x,w=n.y,g=n.z;return s[0]=(1-(T+m))*R,s[1]=(f+x)*R,s[2]=(_-E)*R,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(h+m))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(_+E)*g,s[9]=(p-M)*g,s[10]=(1-(h+T))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,u=1/o,d=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,t.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=qn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),_,T;if(l)_=r/(a-r),T=a*r/(a-r);else if(o===qn)_=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===ur)_=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),_,T;if(l)_=1/(a-r),T=a/(a-r);else if(o===qn)_=-2/(a-r),T=-(a+r)/(a-r);else if(o===ur)_=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_o.prototype.isMatrix4=!0;var Gt=_o,Ks=new G,ni=new Gt,g1=new G(0,0,0),_1=new G(1,1,1),Zi=new G,ia=new G,Un=new G,Tu=new Gt,Au=new Ln,Fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x1=0,wu=new G,Zs=new Ln,Pi=new Gt,sa=new G,Hr=new G,v1=new G,y1=new Ln,Eu=new G(1,0,0),Ru=new G(0,1,0),Cu=new G(0,0,1),Iu={type:"added"},M1={type:"removed"},$s={type:"childadded",child:null},Cl={type:"childremoved",child:null},Il=!0,Pl=!0,Sn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Fi,n=new Ln,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new gt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Il,this.matrixWorldAutoUpdate=Pl,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Hr,sa,this.up):Pi.lookAt(sa,Hr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Pi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),$s.child=e,this.dispatchEvent($s),$s.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M1),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,v1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl=e}};Sn.DEFAULT_UP=new G(0,1,0);var qt=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},S1={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let T of e.hand.values()){let p=t.getJointPose(T,n),m=this._getHandJoint(c,T);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&h>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=u1(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ll(a,r,e+1/3),this.g=Ll(a,r,e),this.b=Ll(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=Bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Rt.workingToColorSpace(xn.copy(this),e),Math.round(Tt(xn.r*255,0,255))*65536+Math.round(Tt(xn.g*255,0,255))*256+Math.round(Tt(xn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=mn){Rt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(_s),ii.s===0&&(ii.h=_s.h),_s.s===0&&(_s.h=ii.h);let n=Tl(ii.h,_s.h,t),s=Tl(ii.s,_s.s,t),r=Tl(ii.l,_s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new nt;nt.NAMES=Bh;var gr=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new G,Li=new G,Dl=new G,Di=new G,Js=new G,js=new G,Pu=new G,Nl=new G,kl=new G,Ul=new G,Fl=new Yt,Ol=new Yt,zl=new Yt,n0=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Li.subVectors(n,t),Dl.subVectors(e,t);let a=si.dot(si),o=si.dot(Li),l=si.dot(Dl),c=Li.dot(Li),u=Li.dot(Dl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fl.setScalar(0),Ol.setScalar(0),zl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),zl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(zl,r.z),a}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Li.subVectors(e,t),si.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),si.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,n),js.subVectors(r,n),Nl.subVectors(e,n);let l=Js.dot(Nl),c=js.dot(Nl);if(l<=0&&c<=0)return t.copy(n);kl.subVectors(e,s);let u=Js.dot(kl),d=js.dot(kl);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Js,a);Ul.subVectors(e,r);let f=Js.dot(Ul),_=js.dot(Ul);if(_>=0&&f<=_)return t.copy(r);let T=f*c-l*_;if(T<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(js,o);let p=u*_-f*d;if(p<=0&&d-u>=0&&f-_>=0)return Pu.subVectors(r,s),o=(d-u)/(d-u+(f-_)),t.copy(s).addScaledVector(Pu,o);let m=1/(p+T+h);return a=T*m,o=h*m,t.copy(n).addScaledVector(Js,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Wr),aa.subVectors(this.max,Wr),Qs.subVectors(e.a,Wr),er.subVectors(e.b,Wr),tr.subVectors(e.c,Wr),!Bl(b1,Qs,er,tr,aa)))return!1;$i.subVectors(er,Qs),Ji.subVectors(tr,er),xs.subVectors(Qs,tr);let t=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-xs.z,xs.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,xs.z,0,-xs.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-xs.y,xs.x,0];return Bl(t,Qs,er,tr,aa)?(oa.crossVectors($i,Ji),t=[oa.x,oa.y,oa.z],Bl(t,Qs,er,tr,aa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new G,new G,new G,new G,new G,new G,new G,new G],ri=new G,ra=new bi,Qs=new G,er=new G,tr=new G,$i=new G,Ji=new G,xs=new G,Wr=new G,aa=new G,oa=new G,vs=new G,b1=[1,0,0,0,1,0,0,0,1];function Bl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vs.fromArray(i,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),u=n.dot(vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var on=new G,la=new ve,T1=0,oi=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kh,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):h1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):d1(e,this.array)}};var i0=class extends oi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var s0=class extends oi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends oi{constructor(e,t,n){super(new Float32Array(e),t,n)}},A1=new bi,Xr=new G,Gl=new G,Qi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):A1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(Gl)),this.expandByPoint(Xr.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},w1=0,Xn=new Gt,Vl=new Sn,nr=new G,Fn=new bi,qr=new bi,_i=new G,ca=new G,ua=new G,nn=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(o1(e)?s0:i0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ca.addVectors(this.boundingBox.min,Fn.min),ua.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(ca),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(ca.addVectors(Fn.min,qr.min),ua.addVectors(Fn.max,qr.max),Fn.expandByPoint(ca),Fn.expandByPoint(ua)):(Fn.expandByPoint(qr.min),Fn.expandByPoint(qr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)_i.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_i));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)_i.fromBufferAttribute(o,c),l&&(nr.fromBufferAttribute(e,c),_i.add(nr)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new G,l[U]=new G;let u=new G,d=new G,h=new G,f=new ve,_=new ve,T=new ve,p=new G,m=new G;function M(U,I,W){c[U]=c[I]=c[W]=1,u.fromBufferAttribute(n,U),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,W),f.fromBufferAttribute(r,U),_.fromBufferAttribute(r,I),T.fromBufferAttribute(r,W),d.sub(u),h.sub(u),_.sub(f),T.sub(f);let Y=1/(_.x*T.y-T.x*_.y);isFinite(Y)&&(p.copy(d).multiplyScalar(T.y).addScaledVector(h,-_.y).multiplyScalar(Y),m.copy(h).multiplyScalar(_.x).addScaledVector(d,-T.x).multiplyScalar(Y),o[U].add(p),o[I].add(p),o[W].add(p),l[U].add(m),l[I].add(m),l[W].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,I=E.length;U<I;++U){let W=E[U],Y=W.start,L=W.count;for(let q=Y,j=Math.min(e.count,Y+L);q<j;q+=3)M(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let x=new G,R=new G,w=new G,g=new G;function A(U){w.fromBufferAttribute(s,U),g.copy(w);let I=o[U];x.copy(I),x.sub(w.multiplyScalar(w.dot(I))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),R.crossVectors(g,I);let Y=R.dot(l[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,Y)}for(let U=0,I=n.count;U<I;++U)c[U]&&A(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,d=new G;if(e)for(let h=0,f=e.count;h<f;h+=3){let _=e.getX(h+0),T=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,_=0;for(let T=0,p=l.length;T<p;T++){o.isInterleavedBufferAttribute?f=l[T]*o.data.stride+o.offset:f=l[T]*u;for(let m=0;m<u;m++)h[_++]=c[f++]}return new oi(h,u,d)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hl=new G,E1=new G,R1=new gt,ai=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hl.subVectors(n,t).cross(E1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||R1.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},C1=0,es=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=Tr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ki=new G,Wl=new G,ha=new G,da=new G,r0=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wl.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),da.copy(this.origin).sub(Wl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ha),o=da.dot(this.direction),l=-da.dot(ha),c=da.lengthSq(),u=Math.abs(1-a*a),d,h,f,_;if(u>0)if(d=a*l-o,h=a*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){let T=1/u;d*=T,h*=T,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wl).addScaledVector(ha,h),f}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,_=t.x-a.x,T=t.y-a.y,p=t.z-a.z,m=n.x-a.x,M=n.y-a.y,E=n.z-a.z,x=Math.abs(l),R=Math.abs(c),w=Math.abs(u),g,A,U,I,W,Y,L,q,j,le,J,fe;if(x>=R&&x>=w?(U=l,Y=d,j=_,fe=m,l>=0?(g=c,A=u,I=h,W=f,L=T,q=p,le=M,J=E):(g=u,A=c,I=f,W=h,L=p,q=T,le=E,J=M)):R>=w?(U=c,Y=h,j=T,fe=M,c>=0?(g=u,A=l,I=f,W=d,L=p,q=_,le=E,J=m):(g=l,A=u,I=d,W=f,L=_,q=p,le=m,J=E)):(U=u,Y=f,j=p,fe=E,u>=0?(g=l,A=c,I=d,W=h,L=_,q=T,le=m,J=M):(g=c,A=l,I=h,W=d,L=T,q=_,le=M,J=m)),U===0)return null;let ne=g/U,ue=A/U,ye=1/U,Ne=I-ne*Y,at=W-ue*Y,ce=L-ne*j,Ie=q-ue*j,Be=le-ne*fe,je=J-ue*fe,De=Be*Ie-je*ce,Je=Ne*je-at*Be,Ut=ce*at-Ie*Ne;if(s){if(De<0||Je<0||Ut<0)return null}else if((De<0||Je<0||Ut<0)&&(De>0||Je>0||Ut>0))return null;let st=De+Je+Ut;if(st===0)return null;let ot=ye*(De*Y+Je*j+Ut*fe);return(st>0?ot<0:ot>0)?null:this.at(ot/st,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lu=new Gt,ys=new r0,fa=new Qi,Du=new G,pa=new G,ma=new G,ga=new G,Nu=new G,ku=new G,Uu=new G,_a=new ve,xa=new ve,va=new ve,Xl=new Yt,ya=new Yt,Fu=new G,Ma=new G,$e=class extends Sn{constructor(e=new nn,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ya.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Xl.fromBufferAttribute(a[c],t),o?ya.addScaledVector(Xl,d):ya.addScaledVector(Xl.sub(n),d))}n.add(ya)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(fa.containsPoint(ys.origin)===!1&&(ys.intersectSphere(fa,Du)===null||ys.origin.distanceToSquared(Du)>(e.far-e.near)**2))&&(Lu.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,T=h.length;_<T;_++){let p=h[_],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,R=E;x<R;x+=3){let w=o.getX(x),g=o.getX(x+1),A=o.getX(x+2);s=Sa(this,m,e,n,c,u,d,w,g,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),T=Math.min(o.count,f.start+f.count);for(let p=_,m=T;p<m;p+=3){let M=o.getX(p),E=o.getX(p+1),x=o.getX(p+2);s=Sa(this,a,e,n,c,u,d,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,T=h.length;_<T;_++){let p=h[_],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,R=E;x<R;x+=3){let w=x,g=x+1,A=x+2;s=Sa(this,m,e,n,c,u,d,w,g,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),T=Math.min(l.count,f.start+f.count);for(let p=_,m=T;p<m;p+=3){let M=p,E=p+1,x=p+2;s=Sa(this,a,e,n,c,u,d,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function I1(i,e,t,n,s,r,a,o){let l;if(e.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===os,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ma);return c<t.near||c>t.far?null:{distance:c,point:Ma.clone(),object:i}}function Sa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,pa),i.getVertexAttribute("position",l,ma),i.getVertexAttribute("position",c,ga);let u=I1(i,e,t,n,pa,ma,ga,Fu);if(u){let d=new G;n0.getBarycoord(Fu,pa,ma,ga,d),s&&(i.getVertexAttribute("uv",o,_a),i.getVertexAttribute("uv",l,xa),i.getVertexAttribute("uv",c,va),u.uv=new ve().addScaledVector(_a,d.x).addScaledVector(xa,d.y).addScaledVector(va,d.z)),r&&(i.getVertexAttribute("uv1",o,_a),i.getVertexAttribute("uv1",l,xa),i.getVertexAttribute("uv1",c,va),u.uv1=new ve().addScaledVector(_a,d.x).addScaledVector(xa,d.y).addScaledVector(va,d.z)),a&&(i.getVertexAttribute("normal",o,Nu),i.getVertexAttribute("normal",l,ku),i.getVertexAttribute("normal",c,Uu),u.normal=new G().addScaledVector(Nu,d.x).addScaledVector(ku,d.y).addScaledVector(Uu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new G,materialIndex:0};n0.getNormal(pa,ma,ga,h.normal),u.face=h,u.barycoord=d}return u}var a0=class extends Mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Qt,u=Qt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var o0=class extends oi{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new Gt,Ou=new Gt,ba=[],zu=new bi,P1=new Gt,Yr=new $e,Kr=new Qi,ts=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new o0(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,P1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),zu.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(zu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Kr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Ou.multiplyMatrices(n,ir),Yr.matrixWorld=Ou,Yr.raycast(e,ba);for(let a=0,o=ba.length;a<o;a++){let l=ba[a];l.instanceId=r,l.object=this,t.push(l)}ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new o0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new a0(new Float32Array(s*this.count),s,this.count,So,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new Qi,L1=new ve(.5,.5),Ta=new G,ns=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],_=r[8],T=r[9],p=r[10],m=r[11],M=r[12],E=r[13],x=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,m-_,R-M).normalize(),s[1].setComponents(c+a,f+u,m+_,R+M).normalize(),s[2].setComponents(c+o,f+d,m+T,R+E).normalize(),s[3].setComponents(c-o,f-d,m-T,R-E).normalize(),n)s[4].setComponents(l,h,p,x).normalize(),s[5].setComponents(c-l,f-h,m-p,R-x).normalize();else if(s[4].setComponents(c-l,f-h,m-p,R-x).normalize(),t===qn)s[5].setComponents(c+l,f+h,m+p,R+x).normalize();else if(t===ur)s[5].setComponents(l,h,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=L1.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bu=new Gt,Ka=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var l0=class extends Mn{constructor(e=[],t=Bi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},c0=class extends Mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Mn{constructor(e,t,n=ui,s,r,a,o=Qt,l=Qt,c,u=Mi,d=1){if(u!==Mi&&u!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},u0=class extends Oi{constructor(e,t=ui,n=Bi,s,r,a=Qt,o=Qt,l,c=Mi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},h0=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},li=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function _(T,p,m,M,E,x,R,w,g,A,U){let I=x/g,W=R/A,Y=x/2,L=R/2,q=w/2,j=g+1,le=A+1,J=0,fe=0,ne=new G;for(let ue=0;ue<le;ue++){let ye=ue*W-L;for(let Ne=0;Ne<j;Ne++){let at=Ne*I-Y;ne[T]=at*M,ne[p]=ye*E,ne[m]=q,c.push(ne.x,ne.y,ne.z),ne[T]=0,ne[p]=0,ne[m]=w>0?1:-1,u.push(ne.x,ne.y,ne.z),d.push(Ne/g),d.push(1-ue/A),J+=1}}for(let ue=0;ue<A;ue++)for(let ye=0;ye<g;ye++){let Ne=h+ye+j*ue,at=h+ye+j*(ue+1),ce=h+(ye+1)+j*(ue+1),Ie=h+(ye+1)+j*ue;l.push(Ne,at,Ie),l.push(at,ce,Ie),fe+=6}o.addGroup(f,fe,U),f+=fe,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var d0=class i extends nn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new G,u=new ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zi=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],_=0,T=[],p=n/2,m=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function M(){let x=new G,R=new G,w=0,g=(t-e)/n;for(let A=0;A<=r;A++){let U=[],I=A/r,W=I*(t-e)+e;for(let Y=0;Y<=s;Y++){let L=Y/s,q=L*l+o,j=Math.sin(q),le=Math.cos(q);R.x=W*j,R.y=-I*n+p,R.z=W*le,d.push(R.x,R.y,R.z),x.set(j,g,le).normalize(),h.push(x.x,x.y,x.z),f.push(L,1-I),U.push(_++)}T.push(U)}for(let A=0;A<s;A++)for(let U=0;U<r;U++){let I=T[U][A],W=T[U+1][A],Y=T[U+1][A+1],L=T[U][A+1];(e>0||U!==0)&&(u.push(I,W,L),w+=3),(t>0||U!==r-1)&&(u.push(W,Y,L),w+=3)}c.addGroup(m,w,0),m+=w}function E(x){let R=_,w=new ve,g=new G,A=0,U=x===!0?e:t,I=x===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,p*I,0),h.push(0,I,0),f.push(.5,.5),_++;let W=_;for(let Y=0;Y<=s;Y++){let q=Y/s*l+o,j=Math.cos(q),le=Math.sin(q);g.x=U*le,g.y=p*I,g.z=U*j,d.push(g.x,g.y,g.z),h.push(0,I,0),w.x=j*.5+.5,w.y=le*.5*I+.5,f.push(w.x,w.y),_++}for(let Y=0;Y<s;Y++){let L=R+Y,q=W+Y;x===!0?u.push(q,q+1,L):u.push(q+1,q,L),A+=3}c.addGroup(m,A,x===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},f0=class i extends zi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Za=class i extends nn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new G,x=new G,R=new G;for(let w=0;w<t.length;w+=3)f(t[w+0],E),f(t[w+1],x),f(t[w+2],R),l(E,x,R,M)}function l(M,E,x,R){let w=R+1,g=[];for(let A=0;A<=w;A++){g[A]=[];let U=M.clone().lerp(x,A/w),I=E.clone().lerp(x,A/w),W=w-A;for(let Y=0;Y<=W;Y++)Y===0&&A===w?g[A][Y]=U:g[A][Y]=U.clone().lerp(I,Y/W)}for(let A=0;A<w;A++)for(let U=0;U<2*(w-A)-1;U++){let I=Math.floor(U/2);U%2===0?(h(g[A][I+1]),h(g[A+1][I]),h(g[A][I])):(h(g[A][I+1]),h(g[A+1][I+1]),h(g[A+1][I]))}}function c(M){let E=new G;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(M),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function u(){let M=new G;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let x=p(M)/2/Math.PI+.5,R=m(M)/Math.PI+.5;a.push(x,1-R)}_(),d()}function d(){for(let M=0;M<a.length;M+=6){let E=a[M+0],x=a[M+2],R=a[M+4],w=Math.max(E,x,R),g=Math.min(E,x,R);w>.9&&g<.1&&(E<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,E){let x=M*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function _(){let M=new G,E=new G,x=new G,R=new G,w=new ve,g=new ve,A=new ve;for(let U=0,I=0;U<r.length;U+=9,I+=6){M.set(r[U+0],r[U+1],r[U+2]),E.set(r[U+3],r[U+4],r[U+5]),x.set(r[U+6],r[U+7],r[U+8]),w.set(a[I+0],a[I+1]),g.set(a[I+2],a[I+3]),A.set(a[I+4],a[I+5]),R.copy(M).add(E).add(x).divideScalar(3);let W=p(R);T(w,I+0,M,W),T(g,I+2,E,W),T(A,I+4,x,W)}}function T(M,E,x,R){R<0&&M.x===1&&(a[E]=M.x-1),x.x===0&&x.z===0&&(a[E]=R/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new Gt;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Tt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Tt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends _r{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Gu=new G,Vu=new G,ql=new Uc,Yl=new Uc,Kl=new Uc,Ja=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Vu.subVectors(s[0],s[1]).add(s[0]),c=Vu);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Gu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Gu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),T=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);T<1e-4&&(T=1),_<1e-4&&(_=T),p<1e-4&&(p=T),ql.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,_,T,p),Yl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,_,T,p),Kl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,_,T,p)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Yl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Kl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(ql.calc(l),Yl.calc(l),Kl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function D1(i,e){let t=1-i;return t*t*e}function N1(i,e){return 2*(1-i)*i*e}function k1(i,e){return i*i*e}function $r(i,e,t,n){return D1(i,e)+N1(i,t)+k1(i,n)}function U1(i,e){let t=1-i;return t*t*t*e}function F1(i,e){let t=1-i;return 3*t*t*i*e}function O1(i,e){return 3*(1-i)*i*i*e}function z1(i,e){return i*i*i*e}function Jr(i,e,t,n,s){return U1(i,e)+F1(i,t)+O1(i,n)+z1(i,s)}var p0=class extends zn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends zn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y),Jr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},m0=class extends zn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends zn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},g0=class extends zn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends zn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_0=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Hu(o,l.x,c.x,u.x,d.x),Hu(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},ec=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Ja,CubicBezierCurve:p0,CubicBezierCurve3:ja,EllipseCurve:_r,LineCurve:m0,LineCurve3:Qa,QuadraticBezierCurve:g0,QuadraticBezierCurve3:eo,SplineCurve:_0}),to=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ss=class extends to{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new m0(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new g0(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new p0(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new _r(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ci=class extends Ss{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ss().fromJSON(s))}return this}};function B1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Gh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=X1(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=i[h],_=i[h+1];f<o&&(o=f),_<l&&(l=_),f>u&&(u=f),_>d&&(d=_)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return x0(r,a,t,o,l,c,0),a}function Gh(i,e,t,n,s){let r;if(s===nf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Wu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Wu(a/n|0,i[a],i[a+1],r);return r&&xr(r,r.next)&&(y0(r),r=r.next),r}function bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xr(t,t.next)||jt(t.prev,t,t.next)===0)){if(y0(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function x0(i,e,t,n,s,r,a){if(!i)return;!a&&r&&$1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?V1(i,n,s,r):G1(i)){e.push(l.i,i.i,c.i),y0(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=H1(bs(i),e),x0(i,e,t,n,s,r,2)):a===2&&W1(i,e,t,n,s,r):x0(bs(i),e,t,n,s,r,1);break}}}function G1(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=u&&_.x<=h&&_.y>=d&&_.y<=f&&Zr(s,o,r,l,a,c,_.x,_.y)&&jt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function V1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(jt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),_=Math.min(u,d,h),T=Math.max(o,l,c),p=Math.max(u,d,h),m=tc(f,_,e,t,n),M=tc(T,p,e,t,n),E=i.prevZ,x=i.nextZ;for(;E&&E.z>=m&&x&&x.z<=M;){if(E.x>=f&&E.x<=T&&E.y>=_&&E.y<=p&&E!==s&&E!==a&&Zr(o,u,l,d,c,h,E.x,E.y)&&jt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=f&&x.x<=T&&x.y>=_&&x.y<=p&&x!==s&&x!==a&&Zr(o,u,l,d,c,h,x.x,x.y)&&jt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=T&&E.y>=_&&E.y<=p&&E!==s&&E!==a&&Zr(o,u,l,d,c,h,E.x,E.y)&&jt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=T&&x.y>=_&&x.y<=p&&x!==s&&x!==a&&Zr(o,u,l,d,c,h,x.x,x.y)&&jt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function H1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!xr(n,s)&&Hh(n,t,t.next,s)&&v0(n,s)&&v0(s,n)&&(e.push(n.i,t.i,s.i),y0(t),y0(t.next),t=i=s),t=t.next}while(t!==i);return bs(t)}function W1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q1(a,o)){let l=Wh(a,o);a=bs(a,a.next),l=bs(l,l.next),x0(a,e,t,n,s,r,0),x0(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function X1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Gh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(j1(c))}s.sort(q1);for(let r=0;r<s.length;r++)t=Y1(s[r],t);return t}function q1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Y1(i,e){let t=K1(i,e);if(!t)return e;let n=Wh(t,i);return bs(n,n.next),bs(t,t.next)}function K1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(xr(i,t))return t;do{if(xr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Vh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);v0(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Z1(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Z1(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function $1(i,e,t,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,J1(s)}function J1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function tc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function j1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Zr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Vh(i,e,t,n,s,r,a,o)}function Q1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ef(i,e)&&(v0(i,e)&&v0(e,i)&&tf(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||xr(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xr(i,e){return i.x===e.x&&i.y===e.y}function Hh(i,e,t,n){let s=wa(jt(i,e,t)),r=wa(jt(i,e,n)),a=wa(jt(t,n,i)),o=wa(jt(t,n,e));return!!(s!==r&&a!==o||s===0&&Aa(i,t,e)||r===0&&Aa(i,n,e)||a===0&&Aa(t,i,n)||o===0&&Aa(t,e,n))}function Aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wa(i){return i>0?1:i<0?-1:0}function ef(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Hh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function v0(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function tf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wh(i,e){let t=nc(i.i,i.x,i.y),n=nc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wu(i,e,t,n){let s=nc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function y0(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ic=class{static triangulate(e,t,n=2){return B1(e,t,n)}},yn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xu(e),qu(n,e);let a=e.length;t.forEach(Xu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,qu(n,t[l]);let o=ic.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var is=class i extends nn{constructor(e=new ci([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:sf,E,x=!1,R,w,g,A;if(m){E=m.getSpacedPoints(u),x=!0,h=!1;let pe=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(u,pe),w=new G,g=new G,A=new G}h||(p=0,f=0,_=0,T=0);let U=o.extractPoints(c),I=U.shape,W=U.holes;!yn.isClockWise(I)&&(I=I.reverse());for(let pe=0,Re=W.length;pe<Re;pe++){let Te=W[pe];yn.isClockWise(Te)&&(W[pe]=Te.reverse())}function L(pe){let Te=10000000000000001e-36,Ge=pe[0];for(let Ce=1;Ce<=pe.length;Ce++){let ct=Ce%pe.length,Me=pe[ct],rt=Me.x-Ge.x,xt=Me.y-Ge.y,Ct=rt*rt+xt*xt,D=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(Ge.x),Math.abs(Ge.y)),Lt=Te*D*D;if(Ct<=Lt){pe.splice(ct,1),Ce--;continue}Ge=Me}}L(I),W.forEach(L);let q=W.length,j=I;for(let pe=0;pe<q;pe++){let Re=W[pe];I=I.concat(Re)}function le(pe,Re,Te){return Re||lt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Re,Te)}let J=I.length;function fe(pe,Re,Te){let Ge,Ce,ct,Me=pe.x-Re.x,rt=pe.y-Re.y,xt=Te.x-pe.x,Ct=Te.y-pe.y,D=Me*Me+rt*rt,Lt=Me*Ct-rt*xt;if(Math.abs(Lt)>Number.EPSILON){let mt=Math.sqrt(D),wt=Math.sqrt(xt*xt+Ct*Ct),Se=Re.x-rt/mt,Vt=Re.y+Me/mt,ke=Te.x-Ct/wt,Qe=Te.y+xt/wt,C=((ke-Se)*Ct-(Qe-Vt)*xt)/(Me*Ct-rt*xt);Ge=Se+Me*C-pe.x,Ce=Vt+rt*C-pe.y;let v=Ge*Ge+Ce*Ce;if(v<=2)return new ve(Ge,Ce);ct=Math.sqrt(v/2)}else{let mt=!1;Me>Number.EPSILON?xt>Number.EPSILON&&(mt=!0):Me<-Number.EPSILON?xt<-Number.EPSILON&&(mt=!0):Math.sign(rt)===Math.sign(Ct)&&(mt=!0),mt?(Ge=-rt,Ce=Me,ct=Math.sqrt(D)):(Ge=Me,Ce=rt,ct=Math.sqrt(D/2))}return new ve(Ge/ct,Ce/ct)}let ne=[];for(let pe=0,Re=j.length,Te=Re-1,Ge=pe+1;pe<Re;pe++,Te++,Ge++)Te===Re&&(Te=0),Ge===Re&&(Ge=0),ne[pe]=fe(j[pe],j[Te],j[Ge]);let ue=[],ye,Ne=ne.concat();for(let pe=0,Re=q;pe<Re;pe++){let Te=W[pe];ye=[];for(let Ge=0,Ce=Te.length,ct=Ce-1,Me=Ge+1;Ge<Ce;Ge++,ct++,Me++)ct===Ce&&(ct=0),Me===Ce&&(Me=0),ye[Ge]=fe(Te[Ge],Te[ct],Te[Me]);ue.push(ye),Ne=Ne.concat(ye)}let at;if(p===0)at=yn.triangulateShape(j,W);else{let pe=[],Re=[];for(let Te=0;Te<p;Te++){let Ge=Te/p,Ce=f*Math.cos(Ge*Math.PI/2),ct=_*Math.sin(Ge*Math.PI/2)+T;for(let Me=0,rt=j.length;Me<rt;Me++){let xt=le(j[Me],ne[Me],ct);Je(xt.x,xt.y,-Ce),Ge===0&&pe.push(xt)}for(let Me=0,rt=q;Me<rt;Me++){let xt=W[Me];ye=ue[Me];let Ct=[];for(let D=0,Lt=xt.length;D<Lt;D++){let mt=le(xt[D],ye[D],ct);Je(mt.x,mt.y,-Ce),Ge===0&&Ct.push(mt)}Ge===0&&Re.push(Ct)}}at=yn.triangulateShape(pe,Re)}let ce=at.length,Ie=_+T;for(let pe=0;pe<J;pe++){let Re=h?le(I[pe],Ne[pe],Ie):I[pe];x?(g.copy(R.normals[0]).multiplyScalar(Re.x),w.copy(R.binormals[0]).multiplyScalar(Re.y),A.copy(E[0]).add(g).add(w),Je(A.x,A.y,A.z)):Je(Re.x,Re.y,0)}for(let pe=1;pe<=u;pe++)for(let Re=0;Re<J;Re++){let Te=h?le(I[Re],Ne[Re],Ie):I[Re];x?(g.copy(R.normals[pe]).multiplyScalar(Te.x),w.copy(R.binormals[pe]).multiplyScalar(Te.y),A.copy(E[pe]).add(g).add(w),Je(A.x,A.y,A.z)):Je(Te.x,Te.y,d/u*pe)}for(let pe=p-1;pe>=0;pe--){let Re=pe/p,Te=f*Math.cos(Re*Math.PI/2),Ge=_*Math.sin(Re*Math.PI/2)+T;for(let Ce=0,ct=j.length;Ce<ct;Ce++){let Me=le(j[Ce],ne[Ce],Ge);Je(Me.x,Me.y,d+Te)}for(let Ce=0,ct=W.length;Ce<ct;Ce++){let Me=W[Ce];ye=ue[Ce];for(let rt=0,xt=Me.length;rt<xt;rt++){let Ct=le(Me[rt],ye[rt],Ge);x?Je(Ct.x,Ct.y+E[u-1].y,E[u-1].x+Te):Je(Ct.x,Ct.y,d+Te)}}}Be(),je();function Be(){let pe=s.length/3;if(h){let Re=0,Te=J*Re;for(let Ge=0;Ge<ce;Ge++){let Ce=at[Ge];Ut(Ce[2]+Te,Ce[1]+Te,Ce[0]+Te)}Re=u+p*2,Te=J*Re;for(let Ge=0;Ge<ce;Ge++){let Ce=at[Ge];Ut(Ce[0]+Te,Ce[1]+Te,Ce[2]+Te)}}else{for(let Re=0;Re<ce;Re++){let Te=at[Re];Ut(Te[2],Te[1],Te[0])}for(let Re=0;Re<ce;Re++){let Te=at[Re];Ut(Te[0]+J*u,Te[1]+J*u,Te[2]+J*u)}}n.addGroup(pe,s.length/3-pe,0)}function je(){let pe=s.length/3,Re=0;De(j,Re),Re+=j.length;for(let Te=0,Ge=W.length;Te<Ge;Te++){let Ce=W[Te];De(Ce,Re),Re+=Ce.length}n.addGroup(pe,s.length/3-pe,1)}function De(pe,Re){let Te=pe.length;for(;--Te>=0;){let Ge=Te,Ce=Te-1;Ce<0&&(Ce=pe.length-1);for(let ct=0,Me=u+p*2;ct<Me;ct++){let rt=J*ct,xt=J*(ct+1),Ct=Re+Ge+rt,D=Re+Ce+rt,Lt=Re+Ce+xt,mt=Re+Ge+xt;st(Ct,D,Lt,mt)}}}function Je(pe,Re,Te){l.push(pe),l.push(Re),l.push(Te)}function Ut(pe,Re,Te){ot(pe),ot(Re),ot(Te);let Ge=s.length/3,Ce=M.generateTopUV(n,s,Ge-3,Ge-2,Ge-1);Mt(Ce[0]),Mt(Ce[1]),Mt(Ce[2])}function st(pe,Re,Te,Ge){ot(pe),ot(Re),ot(Ge),ot(Re),ot(Te),ot(Ge);let Ce=s.length/3,ct=M.generateSideWallUV(n,s,Ce-6,Ce-3,Ce-2,Ce-1);Mt(ct[0]),Mt(ct[1]),Mt(ct[3]),Mt(ct[1]),Mt(ct[2]),Mt(ct[3])}function ot(pe){s.push(l[pe*3+0]),s.push(l[pe*3+1]),s.push(l[pe*3+2])}function Mt(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ec[s.type]().fromJSON(s)),new i(n,e.options)}},sf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],_=e[s*3+2],T=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-d),new ve(h,1-_),new ve(T,1-m)]:[new ve(o,1-l),new ve(u,1-d),new ve(f,1-_),new ve(p,1-m)]}};function rf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var M0=class i extends nn{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Tt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new G,h=new ve,f=new G,_=new G,T=new G,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,T.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=T.x,f.y+=T.y,f.z+=T.z,f.normalize(),l.push(f.x,f.y,f.z),T.copy(_)}for(let M=0;M<=t;M++){let E=n+M*u*s,x=Math.sin(E),R=Math.cos(E);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*x,d.y=e[w].y,d.z=e[w].x*R,a.push(d.x,d.y,d.z),h.x=M/t,h.y=w/(e.length-1),o.push(h.x,h.y);let g=l[3*w+0]*x,A=l[3*w+1],U=l[3*w+0]*R;c.push(g,A,U)}}for(let M=0;M<t;M++)for(let E=0;E<e.length-1;E++){let x=E+M*e.length,R=x,w=x+e.length,g=x+e.length+1,A=x+1;r.push(R,w,A),r.push(g,A,w)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bn=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],_=[],T=[],p=[];for(let m=0;m<u;m++){let M=m*h-a;for(let E=0;E<c;E++){let x=E*d-r;_.push(x,-M,0),T.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,x=M+c*(m+1),R=M+1+c*(m+1),w=M+1+c*m;f.push(E,x,w),f.push(x,R,w)}this.setIndex(f),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(T,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},S0=class i extends nn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new G,_=new ve;for(let T=0;T<=s;T++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}d+=h}for(let T=0;T<s;T++){let p=T*(n+1);for(let m=0;m<n;m++){let M=m+p,E=M,x=M+n+1,R=M+n+2,w=M+1;o.push(E,x,w),o.push(x,R,w)}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},vr=class i extends nn{constructor(e=new ci([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,_=h.holes;yn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=_.length;p<m;p++){let M=_[p];yn.isClockWise(M)===!0&&(_[p]=M.reverse())}let T=yn.triangulateShape(f,_);for(let p=0,m=_.length;p<m;p++){let M=_[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=T.length;p<m;p++){let M=T[p],E=M[0]+d,x=M[1]+d,R=M[2]+d;n.push(E,x,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return af(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function af(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ts=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new G,h=new G,f=[],_=[],T=[],p=[];for(let m=0;m<=n;m++){let M=[],E=m/n,x=a+E*o,R=e*Math.cos(x),w=Math.sqrt(e*e-R*R),g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let A=0;A<=t;A++){let U=A/t,I=s+U*r;d.x=-w*Math.cos(I),d.y=R,d.z=w*Math.sin(I),_.push(d.x,d.y,d.z),h.copy(d).normalize(),T.push(h.x,h.y,h.z),p.push(U+g,1-E),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let E=u[m][M+1],x=u[m][M],R=u[m+1][M],w=u[m+1][M+1];(m!==0||a>0)&&f.push(E,x,w),(m!==n-1||l<Math.PI)&&f.push(x,R,w)}this.setIndex(f),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(T,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},b0=class i extends Za{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},T0=class i extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new G,f=new G,_=new G;for(let T=0;T<=n;T++){let p=a+T/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),_.subVectors(f,h).normalize(),u.push(_.x,_.y,_.z),d.push(m/s),d.push(T/n)}}for(let T=1;T<=n;T++)for(let p=1;p<=s;p++){let m=(s+1)*T+p-1,M=(s+1)*(T-1)+p-1,E=(s+1)*(T-1)+p,x=(s+1)*T+p;l.push(m,M,x),l.push(M,E,x)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yu(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function of(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Xh={clone:Ps,merge:bn},lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},no=class extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var io=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},so=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jl:r=e,o=2*t-n;break;case Ql:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jl:a=e,l=2*n-t;break;case Ql:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),T=_*_,p=T*_,m=-h*p+2*h*T-h*_,M=(1+h)*p+(-1.5-2*h)*T+(-.5+h)*_+1,E=(-1-f)*p+(1.5+f)*T+.5*_,x=f*p-f*T;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+M*a[c+R]+E*a[l+R]+x*a[d+R];return r}},ao=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},oo=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lo=class extends ss{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(n-t)/(s-t),T=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*T+a[l+p]*_;return r}let h=o*2,f=e-1;for(let _=0;_!==o;++_){let T=a[c+_],p=a[l+_],m=f*h+_*2,M=d[m],E=d[m+1],x=e*h+_*2,R=u[x],w=u[x+1],g=hf(n,t,M,R,s);r[_]=qh(g,T,E,w,p)}return r}};function qh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function uf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function hf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=qh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=uf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ea(e.settings)&&(n.settings={inTangents:sr(e.settings.inTangents,Array),outTangents:sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break;case $l:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ea(this.settings)&&(Ku(this.settings.inTangents,e),Ku(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ea(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){lt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&c1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let _=0;_!==n;++_){let T=t[d+_];if(T!==t[h+_]||T!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Ha;var rs=class extends Gn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=jr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};co.prototype.ValueTypeName="color";var uo=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="number";var ho=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},A0=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}};A0.prototype.ValueTypeName="quaternion";A0.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Gn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=jr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};fo.prototype.ValueTypeName="vector";var Da={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($u(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$u(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $u(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var po=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yh=new po,yr=class{constructor(e){this.manager=e!==void 0?e:Yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,mo=class extends yr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Da.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=rr.get(a);d===void 0&&(d=[],rr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=hr("img");function l(){u(),t&&t(this);let d=rr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}rr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Da.remove(`image:${e}`);let h=rr.get(this)||[];for(let f=0;f<h.length;f++){let _=h[f];_.onError&&_.onError(d)}rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Da.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var w0=class extends yr{constructor(e){super(e)}load(e,t,n,s){let r=new Mn,a=new mo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Mr=class extends Sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},E0=class extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zl=new Gt,Ju=new G,ju=new G,R0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ur||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ra=new G,Ca=new Ln,xi=new G,C0=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ra,Ca,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ra,Ca,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new G,Qu=new ve,eh=new ve,vn=class extends C0{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,eh),t.subVectors(eh,Qu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sc=class extends R0{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},I0=class extends Mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},P0=class extends C0{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rc=class extends R0{constructor(){super(new P0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new rc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ar=-90,or=1,Sr=class extends Sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(ar,or,e,t);s.layers=this.layers,this.add(s);let r=new vn(ar,or,e,t);r.layers=this.layers,this.add(r);let a=new vn(ar,or,e,t);a.layers=this.layers,this.add(a);let o=new vn(ar,or,e,t);o.layers=this.layers,this.add(o);let l=new vn(ar,or,e,t);l.layers=this.layers,this.add(l);let c=new vn(ar,or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},go=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oc="\\[\\]\\.:\\/",df=new RegExp("["+Oc+"]","g"),zc="[^"+Oc+"]",ff="[^"+Oc.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",zc),mf=/(WCOD+)?/.source.replace("WCOD",ff),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),_f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),xf=new RegExp("^"+pf+mf+gf+_f+"$"),vf=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],ac=class{constructor(e,t,n){let s=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(df,"")}static parseTrackName(e){let t=xf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(n)||Ia.includes(t.objectIndex)||Ia.includes(s)||Ia.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=ac;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jg=new Float32Array(1);var th=new Gt,L0=class{constructor(e,t,n=0,s=1/0){this.ray=new r0(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return th.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(th),this}intersectObject(e,t=!0,n=[]){return oc(e,this,n,t),n.sort(nh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)oc(e[s],this,n,t);return n.sort(nh),n}};function nh(i,e){return i.distance-e.distance}function oc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)oc(r[a],e,t,!0)}}var Xc=class Xc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Xc.prototype.isMatrix2=!0;var lc=Xc;function Bc(i,e,t,n){let s=yf(n);switch(t){case Rc:return i*e;case So:return i*e/s.components*s.byteLength;case bo:return i*e/s.components*s.byteLength;case cs:return i*e*2/s.components*s.byteLength;case To:return i*e*2/s.components*s.byteLength;case Cc:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case Ao:return i*e*4/s.components*s.byteLength;case U0:case F0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case O0:case z0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Co:return Math.max(i,16)*Math.max(e,8)/4;case wo:case Ro:return Math.max(i,8)*Math.max(e,8)/2;case Io:case Po:case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case B0:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $o:case Jo:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case G0:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yf(i){switch(i){case Dn:case Tc:return{byteLength:1,components:1};case Ar:case Ac:case hi:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case ui:case vo:case Vn:return{byteLength:4,components:1};case wc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function md(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sf(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let _=1;_<h.length;_++){let T=h[f],p=h[_];p.start<=T.start+T.count+1?T.count=Math.max(T.count,p.start+p.count-T.start):(++f,h[f]=p)}h.length=f+1;for(let _=0,T=h.length;_<T;_++){let p=h[_];i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pf=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pp=`#ifdef USE_ANISOTROPY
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform float backgroundBlurriness;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,Zm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,e3=`uniform float rotation;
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
}`,t3=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:bf,alphahash_pars_fragment:Tf,alphamap_fragment:Af,alphamap_pars_fragment:wf,alphatest_fragment:Ef,alphatest_pars_fragment:Rf,aomap_fragment:Cf,aomap_pars_fragment:If,batching_pars_vertex:Pf,batching_vertex:Lf,begin_vertex:Df,beginnormal_vertex:Nf,bsdfs:kf,iridescence_fragment:Uf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:Gf,color_fragment:Vf,color_pars_fragment:Hf,color_pars_vertex:Wf,color_vertex:Xf,common:qf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Kf,displacementmap_vertex:Zf,emissivemap_fragment:$f,emissivemap_pars_fragment:Jf,colorspace_fragment:jf,colorspace_pars_fragment:Qf,envmap_fragment:ep,envmap_common_pars_fragment:tp,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:up,lights_lambert_fragment:hp,lights_lambert_pars_fragment:dp,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:_p,lights_phong_pars_fragment:xp,lights_physical_fragment:vp,lights_physical_pars_fragment:yp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:bp,lightprobes_pars_fragment:Tp,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:Ip,map_particle_fragment:Pp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Np,morphinstance_vertex:kp,morphcolor_vertex:Up,morphnormal_vertex:Fp,morphtarget_pars_vertex:Op,morphtarget_vertex:zp,normal_fragment_begin:Bp,normal_fragment_maps:Gp,normal_pars_fragment:Vp,normal_pars_vertex:Hp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:Zp,opaque_fragment:$p,packing:Jp,premultiplied_alpha_fragment:jp,project_vertex:Qp,dithering_fragment:em,dithering_pars_fragment:tm,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:am,shadowmask_pars_fragment:om,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:um,skinnormal_vertex:hm,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:_m,uv_pars_fragment:xm,uv_pars_vertex:vm,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:bm,backgroundCube_vert:Tm,backgroundCube_frag:Am,cube_vert:wm,cube_frag:Em,depth_vert:Rm,depth_frag:Cm,distance_vert:Im,distance_frag:Pm,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Nm,linedashed_frag:km,meshbasic_vert:Um,meshbasic_frag:Fm,meshlambert_vert:Om,meshlambert_frag:zm,meshmatcap_vert:Bm,meshmatcap_frag:Gm,meshnormal_vert:Vm,meshnormal_frag:Hm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Km,meshtoon_frag:Zm,points_vert:$m,points_frag:Jm,shadow_vert:jm,shadow_frag:Qm,sprite_vert:e3,sprite_frag:t3},W0=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new l0(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Es});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===Cs&&(t.minFilter=An),new Sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},al=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new $e(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Bi||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ol(i,e,t){return new W0(i,{minFilter:Cs,generateMipmaps:e,type:hi,colorSpace:Qr,depthBuffer:t})}function Cr(i,e,t){return new wn({name:i,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:ln,blending:Es,depthTest:!1,depthWrite:!1})}function Kh(i){return Cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zh(i){return Cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n3=256,$h=256,i3=512,Kc=class{constructor(e){this._cubeMapGenerator=new al(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(il(6/r),16),n3),o=Math.min(2*a,$h),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ol(a,!1,!1),n.texture.minFilter=An);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s3());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Bi||e.mapping===ls?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(il(s),$h),i3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function s3(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Ei={basic:{uniforms:bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:bn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:bn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new nt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:bn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:bn([Fe.points,Fe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:bn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:bn([Fe.common,Fe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:bn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:bn([Fe.sprite,Fe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:bn([Fe.common,Fe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:bn([Fe.lights,Fe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Ei.physical={uniforms:bn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var sl={r:0,b:0,g:0},r3=new Gt,gd=new gt;gd.set(-1,0,0,0,1,0,0,0,1);function a3(i,e,t,n,s,r){let a=new nt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,_=null;function T(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let g=w.mapping;(g===Bi||g===ls||g===N0||g===k0)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(R):w=e.get(w)}return w}function p(R){let w=R.background,g=f.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(R,g));let A=R.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==A){let U=w.image;if(!(U&&(w.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;_===null&&(_=new Kc(i)),g.renderTarget=_.fromTexture(w,A,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=A}return g.renderTarget.texture}function m(R){let w=!1,g=T(R);g===null?E(a,o):g&&g.isColor&&(E(g,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,w){let g=T(w);g&&g.isCubeTexture?(c===void 0&&(c=new $e(new li(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Ps(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r3.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gd),c.material.toneMapped=Rt.getTransfer(g.colorSpace)!==zt,(u!==g||d!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new $e(new Bn(2,2),new wn({name:"BackgroundMaterial",uniforms:Ps(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(g.colorSpace)!==zt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,w){R.getRGB(sl,Fc(i)),t.buffers.color.setClear(sl.r,sl.g,sl.b,w,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:m,addToRenderList:M,dispose:x}}function o3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(W,Y,L,q,j){let le=!1,J=d(W,q,L,Y);r!==J&&(r=J,c(r.object)),le=f(W,q,L,j),le&&_(W,q,L,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(le||a)&&(a=!1,x(W,Y,L,q),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function u(W){return i.deleteVertexArray(W)}function d(W,Y,L,q){let j=q.wireframe===!0,le=n[Y.id];le===void 0&&(le={},n[Y.id]=le);let J=W.isInstancedMesh===!0?W.id:0,fe=le[J];fe===void 0&&(fe={},le[J]=fe);let ne=fe[L.id];ne===void 0&&(ne={},fe[L.id]=ne);let ue=ne[j];return ue===void 0&&(ue=h(l()),ne[j]=ue),ue}function h(W){let Y=[],L=[],q=[];for(let j=0;j<t;j++)Y[j]=0,L[j]=0,q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:L,attributeDivisors:q,object:W,attributes:{},index:null}}function f(W,Y,L,q){let j=r.attributes,le=Y.attributes,J=0,fe=L.getAttributes();for(let ne in fe)if(fe[ne].location>=0){let ye=j[ne],Ne=le[ne];if(Ne===void 0&&(ne==="instanceMatrix"&&W.instanceMatrix&&(Ne=W.instanceMatrix),ne==="instanceColor"&&W.instanceColor&&(Ne=W.instanceColor)),ye===void 0||ye.attribute!==Ne||Ne&&ye.data!==Ne.data)return!0;J++}return r.attributesNum!==J||r.index!==q}function _(W,Y,L,q){let j={},le=Y.attributes,J=0,fe=L.getAttributes();for(let ne in fe)if(fe[ne].location>=0){let ye=le[ne];ye===void 0&&(ne==="instanceMatrix"&&W.instanceMatrix&&(ye=W.instanceMatrix),ne==="instanceColor"&&W.instanceColor&&(ye=W.instanceColor));let Ne={};Ne.attribute=ye,ye&&ye.data&&(Ne.data=ye.data),j[ne]=Ne,J++}r.attributes=j,r.attributesNum=J,r.index=q}function T(){let W=r.newAttributes;for(let Y=0,L=W.length;Y<L;Y++)W[Y]=0}function p(W){m(W,0)}function m(W,Y){let L=r.newAttributes,q=r.enabledAttributes,j=r.attributeDivisors;L[W]=1,q[W]===0&&(i.enableVertexAttribArray(W),q[W]=1),j[W]!==Y&&(i.vertexAttribDivisor(W,Y),j[W]=Y)}function M(){let W=r.newAttributes,Y=r.enabledAttributes;for(let L=0,q=Y.length;L<q;L++)Y[L]!==W[L]&&(i.disableVertexAttribArray(L),Y[L]=0)}function E(W,Y,L,q,j,le,J){J===!0?i.vertexAttribIPointer(W,Y,L,j,le):i.vertexAttribPointer(W,Y,L,q,j,le)}function x(W,Y,L,q){T();let j=q.attributes,le=L.getAttributes(),J=Y.defaultAttributeValues;for(let fe in le){let ne=le[fe];if(ne.location>=0){let ue=j[fe];if(ue===void 0&&(fe==="instanceMatrix"&&W.instanceMatrix&&(ue=W.instanceMatrix),fe==="instanceColor"&&W.instanceColor&&(ue=W.instanceColor)),ue!==void 0){let ye=ue.normalized,Ne=ue.itemSize,at=e.get(ue);if(at===void 0)continue;let ce=at.buffer,Ie=at.type,Be=at.bytesPerElement,je=Ie===i.INT||Ie===i.UNSIGNED_INT||ue.gpuType===vo;if(ue.isInterleavedBufferAttribute){let De=ue.data,Je=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Ut=ue.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let st=0;st<ne.locationSize;st++)m(ne.location+st,De.meshPerAttribute);W.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let st=0;st<ne.locationSize;st++)p(ne.location+st);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let st=0;st<ne.locationSize;st++)E(ne.location+st,Ne/ne.locationSize,Ie,ye,Je*Be,(Ut+Ne/ne.locationSize*st)*Be,je)}else{if(ue.isInstancedBufferAttribute){for(let De=0;De<ne.locationSize;De++)m(ne.location+De,ue.meshPerAttribute);W.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let De=0;De<ne.locationSize;De++)p(ne.location+De);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let De=0;De<ne.locationSize;De++)E(ne.location+De,Ne/ne.locationSize,Ie,ye,Ne*Be,Ne/ne.locationSize*De*Be,je)}}else if(J!==void 0){let ye=J[fe];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(ne.location,ye);break;case 3:i.vertexAttrib3fv(ne.location,ye);break;case 4:i.vertexAttrib4fv(ne.location,ye);break;default:i.vertexAttrib1fv(ne.location,ye)}}}}M()}function R(){U();for(let W in n){let Y=n[W];for(let L in Y){let q=Y[L];for(let j in q){let le=q[j];for(let J in le)u(le[J].object),delete le[J];delete q[j]}}delete n[W]}}function w(W){if(n[W.id]===void 0)return;let Y=n[W.id];for(let L in Y){let q=Y[L];for(let j in q){let le=q[j];for(let J in le)u(le[J].object),delete le[J];delete q[j]}}delete n[W.id]}function g(W){for(let Y in n){let L=n[Y];for(let q in L){let j=L[q];if(j[W.id]===void 0)continue;let le=j[W.id];for(let J in le)u(le[J].object),delete le[J];delete j[W.id]}}}function A(W){for(let Y in n){let L=n[Y],q=W.isInstancedMesh===!0?W.id:0,j=L[q];if(j!==void 0){for(let le in j){let J=j[le];for(let fe in J)u(J[fe].object),delete J[fe];delete j[le]}delete L[q],Object.keys(L).length===0&&delete n[Y]}}}function U(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:T,enableAttribute:p,disableUnusedAttributes:M}}function l3(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==di&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let A=g===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Dn&&g!==Vn&&!A&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:x,maxSamples:R,samples:w}}function u3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ai,o=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let _=d.clippingPlanes,T=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{let M=r?0:n,E=M*4,x=m.clippingState||null;l.value=x,x=u(_,h,E,f);for(let R=0;R!==E;++R)x[R]=t[R];m.clippingState=x,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,_){let T=d!==null?d.length:0,p=null;if(T!==0){if(p=l.value,_!==!0||p===null){let m=f+T*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,x=f;E!==T;++E,x+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,p}}var Jh=256,h3=3,d3=20,_d=256,xd=16,f3=3,p3=new G,m3=new nt,Rr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=p3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(m3));let p=new Sr(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=_,e.background=T,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jh,il(e))}_fromTexture(e,t){e.mapping===Bi||e.mapping===ls?this._setSize(e.image.length===0?Jh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ol(e,!1,!1),n=Math.log2(e)-h3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ol(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=g3(),this._integrationMaterial=_3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-f3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_d*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=x3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function g3(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_d}u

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
	`)}function _3(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xd}},`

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
	`)}function x3(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d3}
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
	`)}function v3(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===N0||f===k0)if(e.has(h)){let _=e.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let T=new W0(_.height);return T.fromEquirectangularTexture(i,h),e.set(h,T),h.addEventListener("dispose",c),o(T.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,_=f===N0||f===k0,T=f===Bi||f===ls;if(_||T){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Rr(i)),p=_?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let M=h.image;return _&&M&&M.height>0||T&&M&&l(M)?(n===null&&(n=new Rr(i)),p=_?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===N0?h.mapping=Bi:f===k0&&(h.mapping=ls),h}function l(h){let f=0,_=6;for(let T=0;T<_;T++)h[T]!==void 0&&f++;return f===_}function c(h){let f=h.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function y3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yi("WebGLRenderer: "+n+" extension not supported."),s}}}function M3(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let T=r.get(_);T&&(e.remove(T),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function u(_){let T=_.attributes;for(let p in T)e.update(T[p],i.ARRAY_BUFFER)}function d(_){let T=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let M=T!==null?T.count:p.count-1,E=p.count>=65535?s0:i0,x=new E(Math.ceil(M/3)*6,1),R=x.array;if(T!==null){let g=T.array;m=T.version;for(let A=0,U=0;A<M;A+=3){let I=g[A+0],W=g[A+1],Y=g[A+2];R[U++]=I,R[U++]=W,R[U++]=W,R[U++]=Y,R[U++]=Y,R[U++]=I}}else{m=p.version;for(let g=0,A=0;g<M;g+=3){let U=g+0,I=g+1,W=g+2;R[A++]=U,R[A++]=I,R[A++]=I,R[A++]=W,R[A++]=W,R[A++]=U}}x.version=m;let w=r.get(_);w&&e.remove(w),r.set(_,x)}function h(_){let T=r.get(_);if(T){let p=_.index;p!==null&&T.version<p.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let T=s[_].deref();T!==void 0&&l(T)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function S3(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let T=0;for(let p=0;p<f;p++)T+=h[p];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function b3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function T3(i,e,t){let n=new WeakMap,s=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),_===!0&&(E=2),T===!0&&(E=3);let x=o.attributes.position.count*E,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*R*4*d),g=new t0(w,x,R,d);g.type=Vn,g.needsUpdate=!0;let A=E*4;for(let I=0;I<d;I++){let W=p[I],Y=m[I],L=M[I],q=x*R*4*I;for(let j=0;j<W.count;j++){let le=j*A;f===!0&&(s.fromBufferAttribute(W,j),w[q+le+0]=s.x,w[q+le+1]=s.y,w[q+le+2]=s.z,w[q+le+3]=0),_===!0&&(s.fromBufferAttribute(Y,j),w[q+le+4]=s.x,w[q+le+5]=s.y,w[q+le+6]=s.z,w[q+le+7]=0),T===!0&&(s.fromBufferAttribute(L,j),w[q+le+8]=s.x,w[q+le+9]=s.y,w[q+le+10]=s.z,w[q+le+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new ve(x,R)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let T=0;T<c.length;T++)f+=c[T];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function A3(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var w3={[gc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[Mc]:"AGX_TONE_MAPPING",[D0]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function E3(i,e,t,n,s,r){let a=new On(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new nn;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let d=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new $e(u,d),f=new P0(-1,1,1,-1,0,1),_=null,T=null,p=!1,m,M=null,E=[],x=!1,R=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let A=0;A<E.length;A++){let U=E[A];U.setSize&&U.setSize(w,g)}},this.setEffects=function(w){E=w,x=E.length>0&&E[0].isRenderPass===!0;let g=a.width,A=a.height;E.length>0&&o===null&&(o=new On(g,A,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new On(g,A,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&E.some(I=>I.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Oi(g,A),r===!0&&(c.format=Ai,c.type=Is)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let I=0;I<E.length;I++){let W=E[I];W.setSize&&W.setSize(g,A),U&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(w,g){if(p||w.toneMapping===Ti&&E.length===0)return!1;if(M=g,g!==null){let A=g.width,U=g.height;(a.width!==A||a.height!==U)&&this.setSize(A,U)}return x===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ti,!0},this.hasRenderPass=function(){return x},this.end=function(w){w.toneMapping=m,p=!0;let g=performance.now(),A=(g-R)/1e3;R=g;let U=a,I=o;for(let W=0;W<E.length;W++){let Y=E[W];Y.enabled!==!1&&(Y.render(w,I,U,A),Y.needsSwap!==!1&&(U=I,I=I===o?l:o))}if(_!==w.outputColorSpace||T!==w.toneMapping){_=w.outputColorSpace,T=w.toneMapping,d.defines={},Rt.getTransfer(_)===zt&&(d.defines.SRGB_TRANSFER="");let W=w3[T];W&&(d.defines[W]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(M),w.render(h,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var vd=new Mn,yd=new Oi(1,1),Md=new u0(1),Sd=new t0,bd=new Ya,Td=new l0,jh=[],Qh=[],ed=new Float32Array(16),td=new Float32Array(9),nd=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jh[s];if(r===void 0&&(r=new Float32Array(s),jh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cl(i,e){let t=Qh[e];t===void 0&&(t=new Int32Array(e),Qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function I3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function P3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function L3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),un(t,n)}}function D3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),un(t,n)}}function N3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),un(t,n)}}function k3(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function F3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function O3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function z3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function B3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function G3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function V3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function ul(i){return i.version===0&&(i.compareFunction=Lc,i.needsUpdate=!0),i}function H3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(yd):r=vd,t.setTexture2D(e||r,s)}function W3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bd,s)}function X3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(Md):r=Td,t.setTextureCube(e||r,s)}function q3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sd,s)}function Y3(i){switch(i){case 5126:return R3;case 35664:return C3;case 35665:return I3;case 35666:return P3;case 35674:return L3;case 35675:return D3;case 35676:return N3;case 5124:case 35670:return k3;case 35667:case 35671:return U3;case 35668:case 35672:return F3;case 35669:case 35673:return O3;case 5125:return z3;case 36294:return B3;case 36295:return G3;case 36296:return V3;case 35678:case 36198:case 36298:case 36306:case 35682:return H3;case 35679:case 36299:case 36307:return W3;case 35680:case 36300:case 36308:case 36293:return X3;case 36289:case 36303:case 36311:case 36292:return q3}}function K3(i,e){i.uniform1fv(this.addr,e)}function Z3(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function $3(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function J3(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function j3(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q3(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e2(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t2(i,e){i.uniform1iv(this.addr,e)}function n2(i,e){i.uniform2iv(this.addr,e)}function i2(i,e){i.uniform3iv(this.addr,e)}function s2(i,e){i.uniform4iv(this.addr,e)}function r2(i,e){i.uniform1uiv(this.addr,e)}function a2(i,e){i.uniform2uiv(this.addr,e)}function o2(i,e){i.uniform3uiv(this.addr,e)}function l2(i,e){i.uniform4uiv(this.addr,e)}function c2(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul(yd):a=vd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function u2(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bd,r[a])}function h2(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ul(Md):a=Td;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function d2(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sd,r[a])}function f2(i){switch(i){case 5126:return K3;case 35664:return Z3;case 35665:return $3;case 35666:return J3;case 35674:return j3;case 35675:return Q3;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return a2;case 36295:return o2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return d2}}var Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y3(t.type)}},$c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f2(t.type)}},Jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function id(i,e){i.seq.push(e),i.map[e.id]=e}function p2(i,e,t){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),a=qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){id(t,c===void 0?new Zc(o,i,e):new $c(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Jc(o),id(t,d)),t=d}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);p2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var m2=37297,g2=0;function _2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var rd=new gt;function x2(i){Rt._getMatrix(rd,Rt.workingColorSpace,i);let e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case e0:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ad(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_2(i.getShaderSource(e),o)}else return r}function v2(i,e){let t=x2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y2={[gc]:"Linear",[_c]:"Reinhard",[xc]:"Cineon",[vc]:"ACESFilmic",[Mc]:"AgX",[D0]:"Neutral",[yc]:"Custom"};function M2(i,e){let t=y2[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new G;function S2(){Rt.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(H0).join(`
`)}function T2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function H0(i){return i!==""}function od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ld(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w2=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(w2,E2)}function E2(i,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jc(t)}var R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(R2,C2)}function C2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var I2={[ws]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function P2(i){return I2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L2={[ls]:"ENVMAP_MODE_REFRACTION"};function D2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N2={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[Ah]:"ENVMAP_BLENDING_ADD"};function k2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N2[i.combine]||"ENVMAP_BLENDING_NONE"}function U2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=P2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=D2(t),d=k2(t),h=b2(t),f=T2(r),_=s.createProgram(),T,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(H0).join(`
`),T.length>0&&(T+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(H0).join(`
`),p.length>0&&(p+=`
`)):(T=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(H0).join(`
`),p=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?St.tonemapping_pars_fragment:"",t.toneMapping!==Ti?M2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,v2("linearToOutputTexel",t.outputColorSpace),S2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(H0).join(`
`)),a=jc(a),a=od(a,t),a=ld(a,t),o=jc(o),o=od(o,t),o=ld(o,t),a=cd(a),o=cd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,T=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,p=["#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+T+a,E=m+p+o,x=sd(s,s.VERTEX_SHADER,M),R=sd(s,s.FRAGMENT_SHADER,E);s.attachShader(_,x),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(I){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(R)||"",q=W.trim(),j=Y.trim(),le=L.trim(),J=!0,fe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,R);else{let ne=ad(s,x,"vertex"),ue=ad(s,R,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+ne+`
`+ue)}else q!==""?ht("WebGLProgram: Program Info Log:",q):(j===""||le==="")&&(fe=!1);fe&&(I.diagnostics={runnable:J,programLog:q,vertexShader:{log:j,prefix:T},fragmentShader:{log:le,prefix:p}})}s.deleteShader(x),s.deleteShader(R),g=new Er(s,_),A=A2(s,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,m2)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=R,this}var F2=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eu(e),t.set(e,n)),n}},eu=class{constructor(e){this.id=F2++,this.code=e,this.usedTimes=0}};function O2(i){return i===cs||i===B0||i===G0}function z2(i,e,t,n,s,r){let a=new pr,o=new Qc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,A,U,I,W,Y){let L=I.fog,q=W.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,le=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=e.get(g.envMap||j,le),fe=h[g.type],ne=n.precision;g.precision!==null&&(ne=n.getMaxPrecision(g.precision),ne!==g.precision&&ht("WebGLProgram.getParameters:",g.precision,"not supported, using",ne,"instead."));let ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=ue!==void 0?ue.length:0,Ne=0;q.morphAttributes.position!==void 0&&(Ne=1),q.morphAttributes.normal!==void 0&&(Ne=2),q.morphAttributes.color!==void 0&&(Ne=3);let at,ce,Ie,Be;if(fe){let ae=Ei[fe];at=ae.vertexShader,ce=ae.fragmentShader}else{at=g.vertexShader,ce=g.fragmentShader;let ae=o.getVertexShaderStage(g),ze=o.getFragmentShaderStage(g);o.update(g,ae,ze),Ie=ae.id,Be=ze.id}let je=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Je=W.isInstancedMesh===!0,Ut=W.isBatchedMesh===!0,st=!!g.map,ot=!!g.matcap,Mt=!!J,pe=Mt&&J.isPMREMTexture===!0,Re=!!g.aoMap,Te=!!g.lightMap,Ge=!!g.bumpMap&&g.wireframe===!1,Ce=!!g.normalMap,ct=!!g.displacementMap,Me=!!g.emissiveMap,rt=!!g.metalnessMap,xt=!!g.roughnessMap,Ct=g.anisotropy>0,D=g.clearcoat>0,Lt=g.diffuseRoughness>0,mt=g.dispersion>0,wt=g.retroreflectivity>0,Se=g.iridescence>0,Vt=g.sheen>0,ke=g.transmission>0,Qe=Ct&&!!g.anisotropyMap,C=D&&!!g.clearcoatMap,v=D&&!!g.clearcoatNormalMap,Z=D&&!!g.clearcoatRoughnessMap,xe=Lt&&!!g.diffuseRoughnessMap,he=Se&&!!g.iridescenceMap,we=Se&&!!g.iridescenceThicknessMap,Ee=Vt&&!!g.sheenColorMap,oe=Vt&&!!g.sheenRoughnessMap,se=!!g.specularMap,be=!!g.specularColorMap,Oe=!!g.specularIntensityMap,k=ke&&!!g.transmissionMap,re=ke&&!!g.thicknessMap,b=!!g.gradientMap,B=!!g.alphaMap,X=g.alphaTest>0,z=!!g.alphaHash,N=!!g.extensions,ee=Ti;g.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(ee=i.toneMapping);let me=pe?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,_e={shaderID:fe,shaderType:g.type,shaderName:g.name,vertexShader:at,fragmentShader:ce,defines:g.defines,customVertexShaderID:Ie,customFragmentShaderID:Be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ne,batching:Ut,batchingColor:Ut&&W._colorsTexture!==null,instancing:Je,instancingColor:Je&&W.instanceColor!==null,instancingMorph:Je&&W.morphTexture!==null,outputColorSpace:je===null?i.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:st,matcap:ot,envMap:Mt,envMapMode:Mt&&J.mapping,envMapPMREM:pe,envMapMaxLod:pe?me.length-1:null,envMapSize:pe?me[0].width:null,aoMap:Re,lightMap:Te,bumpMap:Ge,normalMap:Ce,displacementMap:ct,emissiveMap:Me,normalMapObjectSpace:Ce&&g.normalMapType===Rh,normalMapTangentSpace:Ce&&g.normalMapType===nl,packedNormalMap:Ce&&g.normalMapType===nl&&O2(g.normalMap.format),metalnessMap:rt,roughnessMap:xt,anisotropy:Ct,anisotropyMap:Qe,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:v,clearcoatRoughnessMap:Z,diffuseRoughness:Lt,diffuseRoughnessMap:xe,dispersion:mt,retroreflection:wt,iridescence:Se,iridescenceMap:he,iridescenceThicknessMap:we,sheen:Vt,sheenColorMap:Ee,sheenRoughnessMap:oe,specularMap:se,specularColorMap:be,specularIntensityMap:Oe,transmission:ke,transmissionMap:k,thicknessMap:re,gradientMap:b,opaque:g.transparent===!1&&g.blending===Tr&&g.alphaToCoverage===!1,alphaMap:B,alphaTest:X,alphaHash:z,combine:g.combine,mapUv:st&&f(g.map.channel),aoMapUv:Re&&f(g.aoMap.channel),lightMapUv:Te&&f(g.lightMap.channel),bumpMapUv:Ge&&f(g.bumpMap.channel),normalMapUv:Ce&&f(g.normalMap.channel),displacementMapUv:ct&&f(g.displacementMap.channel),emissiveMapUv:Me&&f(g.emissiveMap.channel),metalnessMapUv:rt&&f(g.metalnessMap.channel),roughnessMapUv:xt&&f(g.roughnessMap.channel),anisotropyMapUv:Qe&&f(g.anisotropyMap.channel),clearcoatMapUv:C&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(g.sheenRoughnessMap.channel),specularMapUv:se&&f(g.specularMap.channel),specularColorMapUv:be&&f(g.specularColorMap.channel),specularIntensityMapUv:Oe&&f(g.specularIntensityMap.channel),transmissionMapUv:k&&f(g.transmissionMap.channel),thicknessMapUv:re&&f(g.thicknessMap.channel),alphaMapUv:B&&f(g.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ce||Ct),vertexNormals:!!q.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!q.attributes.uv&&(st||B),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||q.attributes.normal===void 0&&Ce===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:De,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ne,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(ae=>ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:st&&g.map.isVideoTexture===!0&&Rt.getTransfer(g.map.colorSpace)===zt,decodeVideoTextureEmissive:Me&&g.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(g.emissiveMap.colorSpace)===zt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===En,flipSided:g.side===ln,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:N&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(N&&g.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function T(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)A.push(U),A.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(p(A,g),m(A,g)),A.push(g.customProgramCacheKey),A.join()}function p(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function m(g,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let A=h[g.type],U;if(A){let I=Ei[A];U=Xh.clone(I.uniforms)}else U=g.uniforms;return U}function E(g,A){let U=u.get(A);return U!==void 0?++U.usedTimes:(U=new U2(i,A,g,s),c.push(U),u.set(A,U)),U}function x(g){if(--g.usedTimes===0){let A=c.indexOf(g);c[A]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:M,acquireProgram:E,releaseProgram:x,releaseShaderCache:R,programs:c,dispose:w}}function B2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function G2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,_,T,p,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:_,materialVariant:a(h),groupOrder:T,renderOrder:h.renderOrder,z:p,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=_,M.materialVariant=a(h),M.groupOrder=T,M.renderOrder=h.renderOrder,M.z=p,M.group=m),e++,M}function l(h,f,_,T,p,m,M){M.reversedDepth===!0&&(p=-p);let E=o(h,f,_,T,p,m);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):t.push(E)}function c(h,f,_,T,p,m){let M=o(h,f,_,T,p,m);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||G2),n.length>1&&n.sort(f||hd),s.length>1&&s.sort(f||hd)}function d(){for(let h=e,f=i.length;h<f;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function V2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dd,i.set(n,[a])):s>=r.length?(a=new dd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function H2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new nt};break;case"SpotLight":t={position:new G,direction:new G,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function W2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X2=0;function q2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Y2(i){let e=new H2,t=W2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Gt,a=new Gt;function o(c){let u=0,d=0,h=0,f=0,_=0,T=0,p=0,m=0,M=0,E=0,x=0,R=0,w=0,g=0,A=0,U=0;c.sort(q2);for(let W=0,Y=c.length;W<Y;W++){let L=c[W],q=L.color,j=L.intensity,le=L.distance,J=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===cs?J=L.shadow.map.texture:J=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=q.r*j,d+=q.g*j,h+=q.b*j;else if(L.isSunLight){let fe=e.get(L);if(fe.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ne=L.shadow,ue=t.get(L);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[_]=ue,n.sunShadowMap[_]=J;let ye=ne.getViewportCount();for(let Ne=0;Ne<ye;Ne++)n.sunShadowMatrix[T+Ne]=ne.getMatrix(Ne),n.sunShadowCascade[T+Ne]=ne._cascadeData[Ne];T+=ye,_++}n.sun[f]=fe,f++}else if(L.isDirectionalLight){let fe=e.get(L);if(fe.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ne=L.shadow,ue=t.get(L);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,n.directionalShadow[p]=ue,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=L.shadow.matrix,R++}n.directional[p]=fe,p++}else if(L.isSpotLight){let fe=e.get(L);fe.position.setFromMatrixPosition(L.matrixWorld),fe.color.copy(q).multiplyScalar(j),fe.distance=le,fe.coneCos=Math.cos(L.angle),fe.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),fe.decay=L.decay,n.spot[M]=fe;let ne=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,ne.updateMatrices(L),L.castShadow&&U++),n.spotLightMatrix[M]=ne.matrix,L.castShadow){let ue=t.get(L);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,n.spotShadow[M]=ue,n.spotShadowMap[M]=J,g++}M++}else if(L.isRectAreaLight){let fe=e.get(L);fe.color.copy(q).multiplyScalar(j),fe.halfWidth.set(L.width*.5,0,0),fe.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=fe,E++}else if(L.isPointLight){let fe=e.get(L);if(fe.color.copy(L.color).multiplyScalar(L.intensity),fe.distance=L.distance,fe.decay=L.decay,L.castShadow){let ne=L.shadow,ue=t.get(L);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,ue.shadowCameraNear=ne.camera.near,ue.shadowCameraFar=ne.camera.far,n.pointShadow[m]=ue,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=fe,m++}else if(L.isHemisphereLight){let fe=e.get(L);fe.skyColor.copy(L.color).multiplyScalar(j),fe.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[x]=fe,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==E||I.hemiLength!==x||I.numSunShadows!==_||I.numDirectionalShadows!==R||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+A-U,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=U,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=M,I.rectAreaLength=E,I.hemiLength=x,I.numSunShadows=_,I.numDirectionalShadows=R,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=A,n.version=X2++)}function l(c,u){let d=0,h=0,f=0,_=0,T=0,p=0,m=u.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let x=c[M];if(x.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(m),d++}else if(x.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),h++}else if(x.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),_++}else if(x.isRectAreaLight){let R=n.rectArea[T];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(x.width*.5,0,0),R.halfHeight.set(0,x.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),T++}else if(x.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function fd(i){let e=new Y2(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function K2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new fd(i),e.set(s,[o])):r>=a.length?(o=new fd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$2=`uniform sampler2D shadow_pass;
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
}`,J2=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],j2=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],pd=new Gt,V0=new G,Yc=new G;function Q2(i,e,t){let n=new ns,s=new ve,r=new ve,a=new Yt,o=new io,l=new so,c={},u=t.maxTextureSize,d={[os]:ln,[ln]:os,[En]:En},h=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Z2,fragmentShader:$2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let _=new nn;_.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new $e(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let m=this.type;this.render=function(w,g,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===rh&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let U=i.getRenderTarget(),I=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Es),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let L=m!==this.type;L&&g.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(j=>j.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,j=w.length;q<j;q++){let le=w[q],J=le.shadow;if(J===void 0){ht("WebGLShadowMap:",le,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let fe=J.getFrameExtents();s.multiply(fe),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,J.mapSize.y=r.y));let ne=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ne,J.map===null||L===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===br){if(le.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new On(s.x,s.y,{format:cs,type:hi,minFilter:An,magFilter:An,generateMipmaps:!1}),J.map.texture.name=le.name+".shadowMap",J.map.depthTexture=new Oi(s.x,s.y,Vn),J.map.depthTexture.name=le.name+".shadowMapDepth",J.map.depthTexture.format=Mi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Qt,J.map.depthTexture.magFilter=Qt}else le.isPointLight?(J.map=new W0(s.x),J.map.depthTexture=new u0(s.x,ui)):(J.map=new On(s.x,s.y),J.map.depthTexture=new Oi(s.x,s.y,ui)),J.map.depthTexture.name=le.name+".shadowMap",J.map.depthTexture.format=Mi,this.type===ws?(J.map.depthTexture.compareFunction=ne?Pc:Ic,J.map.depthTexture.minFilter=An,J.map.depthTexture.magFilter=An):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Qt,J.map.depthTexture.magFilter=Qt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ue=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();le.isPointLight!==!0&&J.updateMatrices(le,A);let ye=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:A.layers;for(let Ne=0;Ne<ue;Ne++){let at=J.getCamera(Ne);if(le.isPointLight){let ce=J.camera,Ie=J.matrix,Be=le.distance||ce.far;Be!==ce.far&&(ce.far=Be,ce.updateProjectionMatrix()),V0.setFromMatrixPosition(le.matrixWorld),ce.position.copy(V0),Yc.copy(ce.position),Yc.add(J2[Ne]),ce.up.copy(j2[Ne]),ce.lookAt(Yc),ce.updateMatrixWorld(),Ie.makeTranslation(-V0.x,-V0.y,-V0.z),pd.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),J._frustum.setFromProjectionMatrix(pd,ce.coordinateSystem,ce.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ne),i.clear();else{Ne===0&&(i.setRenderTarget(J.map),i.clear());let ce=J.getViewport(Ne);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),Y.viewport(a)}n=J.getFrustum(Ne),x(g,A,at,le,ye,this.type)}J.isPointLightShadow!==!0&&this.type===br&&M(J,A),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(U,I,W)};function M(w,g){let A=e.update(T);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new On(s.x,s.y,{format:cs,type:hi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,A,h,T,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,A,f,T,null)}function E(w,g,A,U){let I=null,W=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(W!==void 0)I=W;else if(I=A.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Y=I.uuid,L=g.uuid,q=c[Y];q===void 0&&(q={},c[Y]=q);let j=q[L];j===void 0&&(j=I.clone(),q[L]=j,g.addEventListener("dispose",R)),I=j}if(I.visible=g.visible,I.wireframe=g.wireframe,U===br?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:d[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let Y=i.properties.get(I);Y.light=A}return I}function x(w,g,A,U,I,W){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&W===br)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let q=e.update(w),j=w.material;if(Array.isArray(j)){let le=q.groups;for(let J=0,fe=le.length;J<fe;J++){let ne=le[J],ue=j[ne.materialIndex];if(ue&&ue.visible){let ye=E(w,ue,U,W);w.onBeforeShadow(i,w,g,A,q,ye,ne),i.renderBufferDirect(A,null,q,ye,w,ne),w.onAfterShadow(i,w,g,A,q,ye,ne)}}}else if(j.visible){let le=E(w,j,U,W);w.onBeforeShadow(i,w,g,A,q,le,null),i.renderBufferDirect(A,null,q,le,w,null),w.onAfterShadow(i,w,g,A,q,le,null)}}let L=w.children;for(let q=0,j=L.length;q<j;q++)x(L[q],g,A,U,I,W)}function R(w){w.target.removeEventListener("dispose",R);for(let A in c){let U=c[A],I=w.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function eg(i,e){function t(){let k=!1,re=new Yt,b=null,B=new Yt(0,0,0,0);return{setMask:function(X){b!==X&&!k&&(i.colorMask(X,X,X,X),b=X)},setLocked:function(X){k=X},setClear:function(X,z,N,ee,me){me===!0&&(X*=ee,z*=ee,N*=ee),re.set(X,z,N,ee),B.equals(re)===!1&&(i.clearColor(X,z,N,ee),B.copy(re))},reset:function(){k=!1,b=null,B.set(-1,0,0,0)}}}function n(){let k=!1,re=!1,b=null,B=null,X=null;return{setReversed:function(z){if(re!==z){let N=e.get("EXT_clip_control");z?N.clipControlEXT(N.LOWER_LEFT_EXT,N.ZERO_TO_ONE_EXT):N.clipControlEXT(N.LOWER_LEFT_EXT,N.NEGATIVE_ONE_TO_ONE_EXT),re=z;let ee=X;X=null,this.setClear(ee)}},getReversed:function(){return re},setTest:function(z){z?De(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(z){b!==z&&!k&&(i.depthMask(z),b=z)},setFunc:function(z){if(re&&(z=zh[z]),B!==z){switch(z){case Na:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}B=z}},setLocked:function(z){k=z},setClear:function(z){X!==z&&(X=z,re&&(z=1-z),i.clearDepth(z))},reset:function(){k=!1,b=null,B=null,X=null,re=!1}}}function s(){let k=!1,re=null,b=null,B=null,X=null,z=null,N=null,ee=null,me=null;return{setTest:function(_e){k||(_e?De(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(_e){re!==_e&&!k&&(i.stencilMask(_e),re=_e)},setFunc:function(_e,ae,ze){(b!==_e||B!==ae||X!==ze)&&(i.stencilFunc(_e,ae,ze),b=_e,B=ae,X=ze)},setOp:function(_e,ae,ze){(z!==_e||N!==ae||ee!==ze)&&(i.stencilOp(_e,ae,ze),z=_e,N=ae,ee=ze)},setLocked:function(_e){k=_e},setClear:function(_e){me!==_e&&(i.clearStencil(_e),me=_e)},reset:function(){k=!1,re=null,b=null,B=null,X=null,z=null,N=null,ee=null,me=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,_=[],T=null,p=!1,m=null,M=null,E=null,x=null,R=null,w=null,g=null,A=new nt(0,0,0),U=0,I=!1,W=null,Y=null,L=null,q=null,j=null,le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,fe=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(ne)[1]),J=fe>=1):ne.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),J=fe>=2);let ue=null,ye={},Ne=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),ce=new Yt().fromArray(Ne),Ie=new Yt().fromArray(at);function Be(k,re,b,B){let X=new Uint8Array(4),z=i.createTexture();i.bindTexture(k,z),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let N=0;N<b;N++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,B,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(re+N,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return z}let je={};je[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),je[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),je[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(i.DEPTH_TEST),a.setFunc(cr),Ce(!1),ct(cc),De(i.CULL_FACE),Te(Es);function De(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Je(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ut(k,re){return k===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===re&&h[i.READ_FRAMEBUFFER]===re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,re),h[i.DRAW_FRAMEBUFFER]=re,h[i.READ_FRAMEBUFFER]=re,!0):h[k]===re?!1:(i.bindFramebuffer(k,re),h[k]=re,!0)}function st(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),h[k]||null}function ot(k,re){let b=_,B=!1;if(k){b=f.get(re),b===void 0&&(b=[],f.set(re,b));let X=k.textures;if(b.length!==X.length||b[0]!==i.COLOR_ATTACHMENT0){for(let z=0,N=X.length;z<N;z++)b[z]=i.COLOR_ATTACHMENT0+z;b.length=X.length,B=!0}}else b[0]!==i.BACK&&(b[0]=i.BACK,B=!0);B&&i.drawBuffers(b)}function Mt(k){return T!==k?(i.useProgram(k),T=k,!0):!1}let pe={[Rs]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};pe[ch]=i.MIN,pe[uh]=i.MAX;let Re={[hh]:i.ZERO,[dh]:i.ONE,[fh]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[vh]:i.SRC_ALPHA_SATURATE,[_h]:i.DST_COLOR,[mh]:i.DST_ALPHA,[ph]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[xh]:i.ONE_MINUS_DST_COLOR,[gh]:i.ONE_MINUS_DST_ALPHA,[yh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[bh]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(k,re,b,B,X,z,N,ee,me,_e){if(k===Es){p===!0&&(Je(i.BLEND),p=!1);return}if(p===!1&&(De(i.BLEND),p=!0),k!==ah){if(k!==m||_e!==I){if((M!==Rs||R!==Rs)&&(i.blendEquation(i.FUNC_ADD),M=Rs,R=Rs),_e)switch(k){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",k);break}else switch(k){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hc:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",k);break}E=null,x=null,w=null,g=null,A.set(0,0,0),U=0,m=k,I=_e}return}X=X||re,z=z||b,N=N||B,(re!==M||X!==R)&&(i.blendEquationSeparate(pe[re],pe[X]),M=re,R=X),(b!==E||B!==x||z!==w||N!==g)&&(i.blendFuncSeparate(Re[b],Re[B],Re[z],Re[N]),E=b,x=B,w=z,g=N),(ee.equals(A)===!1||me!==U)&&(i.blendColor(ee.r,ee.g,ee.b,me),A.copy(ee),U=me),m=k,I=!1}function Ge(k,re){k.side===En?Je(i.CULL_FACE):De(i.CULL_FACE);let b=k.side===ln;re&&(b=!b),Ce(b),k.blending===Tr&&k.transparent===!1?Te(Es):Te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let B=k.stencilWrite;o.setTest(B),B&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),rt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(k){W!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),W=k)}function ct(k){k!==ih?(De(i.CULL_FACE),k!==Y&&(k===cc?i.cullFace(i.BACK):k===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),Y=k}function Me(k){k!==L&&(J&&i.lineWidth(k),L=k)}function rt(k,re,b){k?(De(i.POLYGON_OFFSET_FILL),(q!==re||j!==b)&&(q=re,j=b,a.getReversed()&&(re=-re,b=-b),i.polygonOffset(re,b))):Je(i.POLYGON_OFFSET_FILL)}function xt(k){k?De(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function Ct(k){k===void 0&&(k=i.TEXTURE0+le-1),ue!==k&&(i.activeTexture(k),ue=k)}function D(k,re,b){b===void 0&&(ue===null?b=i.TEXTURE0+le-1:b=ue);let B=ye[b];B===void 0&&(B={type:void 0,texture:void 0},ye[b]=B),(B.type!==k||B.texture!==re)&&(ue!==b&&(i.activeTexture(b),ue=b),i.bindTexture(k,re||je[k]),B.type=k,B.texture=re)}function Lt(){let k=ye[ue];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function Se(){try{i.texSubImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function C(){try{i.texStorage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function v(){try{i.texStorage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function Z(){try{i.texImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function xe(){try{i.texImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function he(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function we(k,re){d[k]!==re&&(i.pixelStorei(k,re),d[k]=re)}function Ee(k){ce.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ce.copy(k))}function oe(k){Ie.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Ie.copy(k))}function se(k,re){let b=c.get(re);b===void 0&&(b=new WeakMap,c.set(re,b));let B=b.get(k);B===void 0&&(B=i.getUniformBlockIndex(re,k.name),i.uniformBlockBinding(re,B,B),b.set(k,B))}function be(k,re,b){let X=c.get(re).get(k);l[X]!==b&&(i.bindBufferBase(i.UNIFORM_BUFFER,X,b),l[X]=b)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ue=null,ye={},h={},l={},f=new WeakMap,_=[],T=null,p=!1,m=null,M=null,E=null,x=null,R=null,w=null,g=null,A=new nt(0,0,0),U=0,I=!1,W=null,Y=null,L=null,q=null,j=null,ce.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:De,disable:Je,bindFramebuffer:Ut,getBoundFramebuffer:st,drawBuffers:ot,useProgram:Mt,setBlending:Te,setMaterial:Ge,setFlipSided:Ce,setCullFace:ct,setLineWidth:Me,setPolygonOffset:rt,setScissorTest:xt,activeTexture:Ct,bindTexture:D,unbindTexture:Lt,compressedTexImage2D:mt,compressedTexImage3D:wt,texImage2D:Z,texImage3D:xe,pixelStorei:we,getParameter:he,updateUBOMapping:se,uniformBlockBinding:be,texStorage2D:C,texStorage3D:v,texSubImage2D:Se,texSubImage3D:Vt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Qe,scissor:Ee,viewport:oe,reset:Oe}}function tg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,d=new Set,h,f=new WeakMap,_=new Set,T=new FinalizationRegistry(C=>_.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,v){return p?new OffscreenCanvas(C,v):hr("canvas")}function M(C,v,Z){let xe=1,he=Qe(C);if((he.width>Z||he.height>Z)&&(xe=Z/Math.max(he.width,he.height)),xe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let we=Math.floor(xe*he.width),Ee=Math.floor(xe*he.height);h===void 0&&(h=m(we,Ee));let oe=v?m(we,Ee):h;return oe.width=we,oe.height=Ee,oe.getContext("2d").drawImage(C,0,0,we,Ee),ht("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+we+"x"+Ee+")."),oe}else return"data"in C&&ht("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),C;return C}function E(C){return C.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function x(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,v,Z,xe,he,we=!1){if(C!==null){if(i[C]!==void 0)return i[C];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ee;xe&&(Ee=e.get("EXT_texture_norm16"),Ee||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=v;if(v===i.RED&&(Z===i.FLOAT&&(oe=i.R32F),Z===i.HALF_FLOAT&&(oe=i.R16F),Z===i.UNSIGNED_BYTE&&(oe=i.R8),Z===i.UNSIGNED_SHORT&&Ee&&(oe=Ee.R16_EXT),Z===i.SHORT&&Ee&&(oe=Ee.R16_SNORM_EXT)),v===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.R8UI),Z===i.UNSIGNED_SHORT&&(oe=i.R16UI),Z===i.UNSIGNED_INT&&(oe=i.R32UI),Z===i.BYTE&&(oe=i.R8I),Z===i.SHORT&&(oe=i.R16I),Z===i.INT&&(oe=i.R32I)),v===i.RG&&(Z===i.FLOAT&&(oe=i.RG32F),Z===i.HALF_FLOAT&&(oe=i.RG16F),Z===i.UNSIGNED_BYTE&&(oe=i.RG8),Z===i.UNSIGNED_SHORT&&Ee&&(oe=Ee.RG16_EXT),Z===i.SHORT&&Ee&&(oe=Ee.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Z===i.UNSIGNED_INT&&(oe=i.RG32UI),Z===i.BYTE&&(oe=i.RG8I),Z===i.SHORT&&(oe=i.RG16I),Z===i.INT&&(oe=i.RG32I)),v===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Z===i.UNSIGNED_INT&&(oe=i.RGB32UI),Z===i.BYTE&&(oe=i.RGB8I),Z===i.SHORT&&(oe=i.RGB16I),Z===i.INT&&(oe=i.RGB32I)),v===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Z===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Z===i.BYTE&&(oe=i.RGBA8I),Z===i.SHORT&&(oe=i.RGBA16I),Z===i.INT&&(oe=i.RGBA32I)),v===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ee&&(oe=Ee.RGB16_EXT),Z===i.SHORT&&Ee&&(oe=Ee.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),v===i.RGBA){let se=we?e0:Rt.getTransfer(he);Z===i.FLOAT&&(oe=i.RGBA32F),Z===i.HALF_FLOAT&&(oe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(oe=se===zt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ee&&(oe=Ee.RGBA16_EXT),Z===i.SHORT&&Ee&&(oe=Ee.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function g(C,v){let Z;return C?v===null||v===ui||v===Is?Z=i.DEPTH24_STENCIL8:v===Vn?Z=i.DEPTH32F_STENCIL8:v===Ar&&(Z=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ui||v===Is?Z=i.DEPTH_COMPONENT24:v===Vn?Z=i.DEPTH_COMPONENT32F:v===Ar&&(Z=i.DEPTH_COMPONENT16),Z}function A(C,v){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==An?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function U(C){let v=new WeakRef(C);n.get(C).__ref=v,_.add(v),T.register(C,v,v)}function I(C){let v=n.get(C).__ref;v!==void 0&&(_.delete(v),T.unregister(v))}function W(C){L(C.target)}function Y(C){q(C.target)}function L(C){C.removeEventListener("dispose",W),I(C),le(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function q(C){C.removeEventListener("dispose",Y),I(C),fe(C)}function j(){for(let C of _){let v=C.deref();v!==void 0&&(v.isRenderTarget===!0?q(v):L(v))}_.clear(),d.clear()}function le(C){let v=n.get(C);if(v.__webglInit===void 0)return;let Z=C.source,xe=f.get(Z);if(xe){let he=xe[v.__cacheKey];he.usedTimes--,he.usedTimes===0&&J(C),Object.keys(xe).length===0&&f.delete(Z)}n.remove(C)}function J(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let Z=C.source,xe=f.get(Z);delete xe[v.__cacheKey],a.memory.textures--}function fe(C){let v=n.get(C);v.__depthDisposeCallback&&v.__depthDisposeCallback();let Z=C.depthTexture;if(Z&&Z.renderTarget===C&&L(Z),C.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(v.__webglFramebuffer[he]))for(let we=0;we<v.__webglFramebuffer[he].length;we++)i.deleteFramebuffer(v.__webglFramebuffer[he][we]);else i.deleteFramebuffer(v.__webglFramebuffer[he]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[he])}else{if(Array.isArray(v.__webglFramebuffer))for(let he=0;he<v.__webglFramebuffer.length;he++)i.deleteFramebuffer(v.__webglFramebuffer[he]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let he=0;he<v.__webglColorRenderbuffer.length;he++)v.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[he]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let xe=C.textures;for(let he=0,we=xe.length;he<we;he++){let Ee=n.get(xe[he]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(xe[he])}n.remove(C)}let ne=0;function ue(){ne=0}function ye(){return ne}function Ne(C){ne=C}function at(){let C=ne;return C>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,C}function ce(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.mipmapsAutoUpdate),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function Ie(C,v){let Z=n.get(C);if(C.isVideoTexture&&Vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){let xe=C.image;if(xe===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Z,C,v);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+v)}function Be(C,v){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){Te(Z,C,v);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+v)}function je(C,v){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){Te(Z,C,v);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+v)}function De(C,v){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){Ge(Z,C,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+v)}let Je={[Ga]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},Ut={[Qt]:i.NEAREST,[xo]:i.NEAREST_MIPMAP_NEAREST,[bc]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[wh]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},st={[Ih]:i.NEVER,[Lc]:i.ALWAYS,[Ph]:i.LESS,[Ic]:i.LEQUAL,[Lh]:i.EQUAL,[Pc]:i.GEQUAL,[Dh]:i.GREATER,[Nh]:i.NOTEQUAL};function ot(C,v){let Z=v.magFilter,xe=v.minFilter;if(v.type===Vn&&v.format!==Mi&&v.format!==Ai&&e.has("OES_texture_float_linear")===!1&&((Z!==Qt||xe!==Qt&&xe!==xo)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Qt,xe=xe!==Qt&&xe!==An&&v.mipmaps.length>0?xo:Qt),i.texParameteri(C,i.TEXTURE_WRAP_S,Je[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Je[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Je[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ut[Z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ut[xe]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,st[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Qt||v.minFilter!==bc&&v.minFilter!==Cs||v.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Mt(C,v){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",W),U(v));let xe=v.source,he=f.get(xe);he===void 0&&(he={},f.set(xe,he));let we=ce(v);if(we!==C.__cacheKey){he[we]===void 0&&(he[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),he[we].usedTimes++;let Ee=he[C.__cacheKey];Ee!==void 0&&(he[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&J(v)),C.__cacheKey=we,C.__webglTexture=he[we].texture}return Z}function pe(C,v,Z){return Math.floor(Math.floor(C/Z)/v)}function Re(C,v,Z,xe){let we=C.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Z,xe,v.data);else{we.sort((Oe,k)=>Oe.start-k.start);let Ee=0;for(let Oe=1;Oe<we.length;Oe++){let k=we[Ee],re=we[Oe],b=k.start+k.count,B=pe(re.start,v.width,4),X=pe(k.start,v.width,4);re.start<=b+1&&B===X&&pe(re.start+re.count-1,v.width,4)===B?k.count=Math.max(k.count,re.start+re.count-k.start):(++Ee,we[Ee]=re)}we.length=Ee+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Oe=0,k=we.length;Oe<k;Oe++){let re=we[Oe],b=Math.floor(re.start/4),B=Math.ceil(re.count/4),X=b%v.width,z=Math.floor(b/v.width),N=B,ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,X,z,N,ee,Z,xe,v.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Te(C,v,Z){let xe=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(xe=i.TEXTURE_3D);let he=Mt(C,v),we=v.source;t.bindTexture(xe,C.__webglTexture,i.TEXTURE0+Z);let Ee=n.get(we);if(we.version!==Ee.__version||he===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ee=Rt.getPrimaries(Rt.workingColorSpace),me=v.colorSpace===Gi?null:Rt.getPrimaries(v.colorSpace),_e=v.colorSpace===Gi||ee===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let se=M(v.image,!1,s.maxTextureSize);se=ke(v,se);let be=r.convert(v.format,v.colorSpace),Oe=r.convert(v.type),k=w(v.internalFormat,be,Oe,v.normalized,v.colorSpace,v.isVideoTexture);ot(xe,v);let re,b=v.mipmaps,B=v.isVideoTexture!==!0,X=Ee.__version===void 0||he===!0,z=we.dataReady,N=A(v,se);if(v.isDepthTexture)k=g(v.format===Ai,v.type),X&&(B?t.texStorage2D(i.TEXTURE_2D,1,k,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,k,se.width,se.height,0,be,Oe,null));else if(v.isDataTexture)if(b.length>0){B&&X&&t.texStorage2D(i.TEXTURE_2D,N,k,b[0].width,b[0].height);for(let ee=0,me=b.length;ee<me;ee++)re=b[ee],B?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,re.width,re.height,be,Oe,re.data):t.texImage2D(i.TEXTURE_2D,ee,k,re.width,re.height,0,be,Oe,re.data);v.generateMipmaps=!1}else B?(X&&t.texStorage2D(i.TEXTURE_2D,N,k,se.width,se.height),z&&Re(v,se,be,Oe)):t.texImage2D(i.TEXTURE_2D,0,k,se.width,se.height,0,be,Oe,se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){B&&X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,N,k,b[0].width,b[0].height,se.depth);for(let ee=0,me=b.length;ee<me;ee++)if(re=b[ee],v.format!==di)if(be!==null)if(B){if(z)if(v.layerUpdates.size>0){let _e=Bc(re.width,re.height,v.format,v.type);for(let ae of v.layerUpdates){let ze=re.data.subarray(ae*_e/re.data.BYTES_PER_ELEMENT,(ae+1)*_e/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ae,re.width,re.height,1,be,ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,re.width,re.height,se.depth,be,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,k,re.width,re.height,se.depth,0,re.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,re.width,re.height,se.depth,be,Oe,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,k,re.width,re.height,se.depth,0,be,Oe,re.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{B&&X&&t.texStorage2D(i.TEXTURE_2D,N,k,b[0].width,b[0].height);for(let ee=0,me=b.length;ee<me;ee++)re=b[ee],v.format!==di?be!==null?B?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,re.width,re.height,be,re.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,k,re.width,re.height,0,re.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,re.width,re.height,be,Oe,re.data):t.texImage2D(i.TEXTURE_2D,ee,k,re.width,re.height,0,be,Oe,re.data)}else if(v.isDataArrayTexture)if(B){if(X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,N,k,se.width,se.height,se.depth),z)if(v.layerUpdates.size>0){let ee=Bc(se.width,se.height,v.format,v.type);for(let me of v.layerUpdates){let _e=se.data.subarray(me*ee/se.data.BYTES_PER_ELEMENT,(me+1)*ee/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,se.width,se.height,1,be,Oe,_e)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,Oe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,se.width,se.height,se.depth,0,be,Oe,se.data);else if(v.isData3DTexture)B?(X&&t.texStorage3D(i.TEXTURE_3D,N,k,se.width,se.height,se.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,Oe,se.data)):t.texImage3D(i.TEXTURE_3D,0,k,se.width,se.height,se.depth,0,be,Oe,se.data);else if(v.isFramebufferTexture){if(X)if(B)t.texStorage2D(i.TEXTURE_2D,N,k,se.width,se.height);else{let ee=se.width,me=se.height;for(let _e=0;_e<N;_e++)t.texImage2D(i.TEXTURE_2D,_e,k,ee,me,0,be,Oe,null),ee>>=1,me>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ee=i.canvas;if(ee.getAttribute("content")!=="drawable"&&ee.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==ee){ee.appendChild(se),d.add(v),ee.onpaint=ze=>{let et=ze.changedElements;for(let bt of d)et.includes(bt.image)&&(bt.needsUpdate=!0)},ee.requestPaint();return}let me;try{me=ee.getElementImageDefaultSize(se)}catch(ze){if(ze.name!=="InvalidStateError")throw ze;ee.requestPaint();return}let _e=Math.ceil(me.width),ae=Math.ceil(me.height);if(_e===0||ae===0)return;(X||C.__width!==_e||C.__height!==ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,_e,ae,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=_e,C.__height=ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:_e,height:ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(b.length>0){if(B&&X){let ee=Qe(b[0]);t.texStorage2D(i.TEXTURE_2D,N,k,ee.width,ee.height)}for(let ee=0,me=b.length;ee<me;ee++)re=b[ee],B?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,be,Oe,re):t.texImage2D(i.TEXTURE_2D,ee,k,be,Oe,re);v.generateMipmaps=!1}else if(B){if(X){let ee=Qe(se);t.texStorage2D(i.TEXTURE_2D,N,k,ee.width,ee.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Oe,se)}else t.texImage2D(i.TEXTURE_2D,0,k,be,Oe,se);E(v)&&v.mipmapsAutoUpdate===!0&&x(xe),Ee.__version=we.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ge(C,v,Z){if(v.image.length!==6)return;let xe=Mt(C,v),he=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);let we=n.get(he);if(he.version!==we.__version||xe===!0){t.activeTexture(i.TEXTURE0+Z);let Ee=Rt.getPrimaries(Rt.workingColorSpace),oe=v.colorSpace===Gi?null:Rt.getPrimaries(v.colorSpace),se=v.colorSpace===Gi||Ee===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let be=v.isCompressedTexture||v.image[0].isCompressedTexture,Oe=v.image[0]&&v.image[0].isDataTexture,k=[];for(let ae=0;ae<6;ae++)!be&&!Oe?k[ae]=M(v.image[ae],!0,s.maxCubemapSize):k[ae]=Oe?v.image[ae].image:v.image[ae],k[ae]=ke(v,k[ae]);let re=k[0],b=r.convert(v.format,v.colorSpace),B=r.convert(v.type),X=w(v.internalFormat,b,B,v.normalized,v.colorSpace),z=v.isVideoTexture!==!0,N=we.__version===void 0||xe===!0,ee=he.dataReady,me=A(v,re);ot(i.TEXTURE_CUBE_MAP,v);let _e;if(v.isDepthTexture){if(X=g(v.format===Ai,v.type),N)if(z)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,re.width,re.height);else for(let ae=0;ae<6;ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,X,re.width,re.height,0,b,B,null)}else if(be){z&&N&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,X,re.width,re.height);for(let ae=0;ae<6;ae++){_e=k[ae].mipmaps;for(let ze=0;ze<_e.length;ze++){let et=_e[ze];v.format!==di?b!==null?z?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,0,0,et.width,et.height,b,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,X,et.width,et.height,0,et.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,0,0,et.width,et.height,b,B,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,X,et.width,et.height,0,b,B,et.data)}}}else{if(_e=v.mipmaps,z&&N){_e.length>0&&me++;let ae=Qe(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,X,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Oe){z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,k[ae].width,k[ae].height,b,B,k[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,X,k[ae].width,k[ae].height,0,b,B,k[ae].data);for(let ze=0;ze<_e.length;ze++){let bt=_e[ze].image[ae].image;z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,0,0,bt.width,bt.height,b,B,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,X,bt.width,bt.height,0,b,B,bt.data)}}else{z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,b,B,k[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,X,b,B,k[ae]);for(let ze=0;ze<_e.length;ze++){let et=_e[ze];z?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,0,0,b,B,et.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,X,b,B,et.image[ae])}}}E(v)&&v.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),we.__version=he.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ce(C,v,Z,xe,he,we){let Ee=r.convert(Z.format,Z.colorSpace),oe=r.convert(Z.type),se=w(Z.internalFormat,Ee,oe,Z.normalized,Z.colorSpace),be=n.get(v),Oe=n.get(Z);if(Oe.__renderTarget=v,!be.__hasExternalTextures){let k=Math.max(1,v.width>>we),re=Math.max(1,v.height>>we);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,we,se,k,re,v.depth,0,Ee,oe,null):t.texImage2D(he,we,se,k,re,0,Ee,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,he,Oe.__webglTexture,0,wt(v)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,he,Oe.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,v,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let xe=v.depthTexture,he=xe&&xe.isDepthTexture?xe.type:null,we=g(v.stencilBuffer,he),Ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(v),we,v.width,v.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(v),we,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,we,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,C)}else{let xe=v.textures;for(let he=0;he<xe.length;he++){let we=xe[he],Ee=r.convert(we.format,we.colorSpace),oe=r.convert(we.type),se=w(we.internalFormat,Ee,oe,we.normalized,we.colorSpace);Se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(v),se,v.width,v.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(v),se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(C,v,Z){let xe=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(v.depthTexture);he.__renderTarget=v;let we=xe?v.depthTexture.image[0]:v.depthTexture.image;(!he.__webglTexture||we.width!==v.width||we.height!==v.height)&&(we.width=v.width,we.height=v.height,v.depthTexture.needsUpdate=!0),xe?De(v.depthTexture,0):Ie(v.depthTexture,0);let Ee=he.__webglTexture,oe=wt(v),se=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,be=v.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Mi)Se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,se,Ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,be,se,Ee,0);else if(v.depthTexture.format===Ai)Se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,se,Ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,be,se,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){let v=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let xe=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),xe){let he=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,xe.removeEventListener("dispose",he)};xe.addEventListener("dispose",he),v.__depthDisposeCallback=he}v.__boundDepthTexture=xe}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(Z)for(let xe=0;xe<6;xe++)Me(v.__webglFramebuffer[xe],C,xe);else C.texture.mipmaps.length>0?Me(v.__webglFramebuffer[0],C,0):Me(v.__webglFramebuffer,C,0);else if(Z){v.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[xe]),v.__webglDepthbuffer[xe]===void 0)v.__webglDepthbuffer[xe]=i.createRenderbuffer(),ct(v.__webglDepthbuffer[xe],C,!1);else{let he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=v.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,we)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ct(v.__webglDepthbuffer,C,!1);else{let he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,v,Z){let xe=n.get(C);v!==void 0&&Ce(xe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&rt(C)}function Ct(C){let v=C.texture,Z=n.get(C),xe=n.get(v);C.addEventListener("dispose",Y),U(C);let he=C.textures,we=C.isWebGLCubeRenderTarget===!0,Ee=he.length>1;if(Ee||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=v.version,a.memory.textures++),we){Z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(v.mipmaps.length>0){Z.__webglFramebuffer[oe]=[];for(let se=0;se<v.mipmaps.length;se++)Z.__webglFramebuffer[oe][se]=i.createFramebuffer()}else Z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(v.mipmaps.length>0){Z.__webglFramebuffer=[];for(let oe=0;oe<v.mipmaps.length;oe++)Z.__webglFramebuffer[oe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let oe=0,se=he.length;oe<se;oe++){let be=n.get(he[oe]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Se(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let oe=0;oe<he.length;oe++){let se=he[oe];Z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe]);let be=r.convert(se.format,se.colorSpace),Oe=r.convert(se.type),k=w(se.internalFormat,be,Oe,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),re=wt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,k,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),ot(i.TEXTURE_CUBE_MAP,v);for(let oe=0;oe<6;oe++)if(v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)Ce(Z.__webglFramebuffer[oe][se],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,se);else Ce(Z.__webglFramebuffer[oe],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);E(v)?x(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let oe=0,se=he.length;oe<se;oe++){let be=he[oe],Oe=n.get(be),k=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Oe.__webglTexture),ot(k,be),Ce(Z.__webglFramebuffer,C,be,i.COLOR_ATTACHMENT0+oe,k,0),E(be)&&x(k)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,xe.__webglTexture),ot(oe,v),v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)Ce(Z.__webglFramebuffer[se],C,v,i.COLOR_ATTACHMENT0,oe,se);else Ce(Z.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,oe,0);E(v)?x(oe):v.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&rt(C)}function D(C){let v=C.textures;for(let Z=0,xe=v.length;Z<xe;Z++){let he=v[Z];if(E(he)&&he.mipmapsAutoUpdate===!0){let we=R(C),Ee=n.get(he).__webglTexture;t.bindTexture(we,Ee),x(we),t.unbindTexture()}}}let Lt=[];function mt(C){if(C.samples>0){if(Se(C)===!1){let v=C.textures,Z=C.width,xe=C.height,he=i.COLOR_BUFFER_BIT,we=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(C),oe=v.length>1;if(oe)for(let be=0;be<v.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let be=0;be<v.length;be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let Oe=n.get(v[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,Z,xe,0,0,Z,xe,he,i.NEAREST),l===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+be),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Lt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<v.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let Oe=n.get(v[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function wt(C){return Math.min(s.maxSamples,C.samples)}function Se(C){let v=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Vt(C){let v=a.render.frame;u.get(C)!==v&&(u.set(C,v),C.update())}function ke(C,v){let Z=C.colorSpace,xe=C.format,he=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==Qr&&Z!==Gi&&(Rt.getTransfer(Z)===zt?(xe!==di||he!==Dn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",Z)),v}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=ue,this.getTextureUnits=ye,this.setTextureUnits=Ne,this.setTexture2D=Ie,this.setTexture2DArray=Be,this.setTexture3D=je,this.setTextureCube=De,this.rebindTextures=xt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Se,this.dispose=j}function ng(i,e){function t(n,s=Gi){let r,a=Rt.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===Ac)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===di)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===So)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===U0||n===F0||n===O0||n===z0)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===U0)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===F0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===O0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===z0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===U0)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===F0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===O0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===z0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Eo||n===Ro||n===Co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Po||n===Lo||n===Do||n===No||n===B0||n===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Po)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Do)return r.COMPRESSED_R11_EAC;if(n===No)return r.COMPRESSED_SIGNED_R11_EAC;if(n===B0)return r.COMPRESSED_RG11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Fo||n===Oo||n===zo||n===Bo||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===Zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===Jo||n===jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===el||n===G0||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===G0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new h0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wn({vertexShader:ig,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,_=null,T=typeof XRWebGLBinding<"u",p=new tu,m={},M=t.getContextAttributes(),E=null,x=null,R=[],w=[],g=new ve,A=null,U=null,I=new vn;I.viewport=new Yt;let W=new vn;W.viewport=new Yt;let Y=[I,W],L=new go,q=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Ie=R[ce];return Ie===void 0&&(Ie=new mr,R[ce]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(ce){let Ie=R[ce];return Ie===void 0&&(Ie=new mr,R[ce]=Ie),Ie.getGripSpace()},this.getHand=function(ce){let Ie=R[ce];return Ie===void 0&&(Ie=new mr,R[ce]=Ie),Ie.getHandSpace()};function le(ce){let Ie=w.indexOf(ce.inputSource);if(Ie===-1)return;let Be=R[Ie];Be!==void 0&&(Be.update(ce.inputSource,ce.frame,c||a),Be.dispatchEvent({type:ce.type,data:ce.inputSource}))}function J(){s.removeEventListener("select",le),s.removeEventListener("selectstart",le),s.removeEventListener("selectend",le),s.removeEventListener("squeeze",le),s.removeEventListener("squeezestart",le),s.removeEventListener("squeezeend",le),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",fe);for(let ce=0;ce<R.length;ce++){let Ie=w[ce];Ie!==null&&(w[ce]=null,R[ce].disconnect(Ie))}q=null,j=null,p.reset();for(let ce in m)delete m[ce];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,x=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(g.width,g.height,!1),U!==null){let ce=U.camera;ce.fov=U.fov,ce.zoom=U.zoom,ce.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){o=ce,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&T&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",le),s.addEventListener("selectstart",le),s.addEventListener("selectend",le),s.addEventListener("squeeze",le),s.addEventListener("squeezestart",le),s.addEventListener("squeezeend",le),s.addEventListener("end",J),s.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(g),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,je=null,De=null;M.depth&&(De=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=M.stencil?Ai:Mi,je=M.stencil?Is:ui);let Je={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Je),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new On(h.textureWidth,h.textureHeight,{format:di,type:Dn,depthTexture:new Oi(h.textureWidth,h.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new On(f.framebufferWidth,f.framebufferHeight,{format:di,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function fe(ce){for(let Ie=0;Ie<ce.removed.length;Ie++){let Be=ce.removed[Ie],je=w.indexOf(Be);je>=0&&(w[je]=null,R[je].disconnect(Be))}for(let Ie=0;Ie<ce.added.length;Ie++){let Be=ce.added[Ie],je=w.indexOf(Be);if(je===-1){for(let Je=0;Je<R.length;Je++)if(Je>=w.length){w.push(Be),je=Je;break}else if(w[Je]===null){w[Je]=Be,je=Je;break}if(je===-1)break}let De=R[je];De&&De.connect(Be)}}function ne(ce,Ie){Ie===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Ie.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let Ie=ce.near,Be=ce.far;p.texture!==null&&(p.depthNear>0&&(Ie=p.depthNear),p.depthFar>0&&(Be=p.depthFar)),L.near=W.near=I.near=Ie,L.far=W.far=I.far=Be,(q!==L.near||j!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),q=L.near,j=L.far),L.layers.mask=ce.layers.mask|6,I.layers.mask=L.layers.mask&-5,W.layers.mask=L.layers.mask&-3;let je=ce.parent,De=L.cameras;ne(L,je);for(let Je=0;Je<De.length;Je++)ne(De[Je],je);L.projectionMatrix.copy(I.projectionMatrix),L.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&ce.isPerspectiveCamera&&(U={camera:ce,fov:ce.fov,zoom:ce.zoom}),ue(ce,L,je)};function ue(ce,Ie,Be){Be===null?ce.matrix.copy(Ie.matrixWorld):(ce.matrix.copy(Be.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Ie.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Ie.projectionMatrix),ce.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Wa*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(ce){l=ce,h!==null&&(h.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(ce){return m[ce]};let ye=null;function Ne(ce,Ie){if(u=Ie.getViewerPose(c||a),_=Ie,u!==null){let Be=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let je=!1;Be.length!==L.cameras.length&&(L.cameras.length=0,je=!0);for(let st=0;st<Be.length;st++){let ot=Be[st],Mt=null;if(f!==null)Mt=f.getViewport(ot);else{let Re=d.getViewSubImage(h,ot);Mt=Re.viewport,st===0&&(e.setRenderTargetTextures(x,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(x))}let pe=Y[st];pe===void 0&&(pe=new vn,pe.layers.enable(st),pe.viewport=new Yt,Y[st]=pe),pe.matrix.fromArray(ot.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(ot.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),st===0&&(L.matrix.copy(pe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),je===!0&&L.cameras.push(pe)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){d=n.getBinding();let st=d.getDepthInformation(Be[0]);st&&st.isValid&&st.texture&&p.init(st,s.renderState)}if(De&&De.includes("camera-access")&&T){e.state.unbindTexture(),d=n.getBinding();for(let st=0;st<Be.length;st++){let ot=Be[st].camera;if(ot){let Mt=m[ot];Mt||(Mt=new h0,m[ot]=Mt);let pe=d.getCameraImage(ot);Mt.sourceTexture=pe}}}}for(let Be=0;Be<R.length;Be++){let je=w[Be],De=R[Be];je!==null&&De!==void 0&&De.update(je,Ie,c||a)}ye&&ye(ce,Ie),Ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ie}),_=null}let at=new md;at.setAnimationLoop(Ne),this.setAnimationLoop=function(ce){ye=ce},this.dispose=function(){}}},rg=new Gt,Ad=new gt;Ad.set(-1,0,0,0,1,0,0,0,1);function ag(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Fc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),T(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),E=M.envMap,x=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ad),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function T(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function og(i,e,t,n){let s={},r={};function a(M,E){let x=E.program;n.uniformBlockBinding(M,x,s[M.id])}function o(M,E){let x=s[M.id];x===void 0&&(_(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",p));let R=E.program;n.updateUBOMapping(M,R);let w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let E=i.createBuffer(),x=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],x=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,g=x.length;w<g;w++){let A=x[w];if(Array.isArray(A))for(let U=0,I=A.length;U<I;U++)u(A[U],w,U,R);else u(A,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,E,x,R){if(h(M,E,x,R)===!0){let w=M.__offset,g=M.value;if(Array.isArray(g)){let A=0;for(let U=0;U<g.length;U++){let I=g[U],W=T(I,!0);d(I,M.__data,A),A+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function d(M,E,x){typeof M=="number"||typeof M=="boolean"?E[x]=M:M.isMatrix3?(E[x]=M.elements[0],E[x+1]=M.elements[1],E[x+2]=M.elements[2],E[x+3]=0,E[x+4]=M.elements[3],E[x+5]=M.elements[4],E[x+6]=M.elements[5],E[x+7]=0,E[x+8]=M.elements[6],E[x+9]=M.elements[7],E[x+10]=M.elements[8],E[x+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-x),x):M.toArray(E,x)}function h(M,E,x,R){let w=M.value,g=E+"_"+x;if(Array.isArray(w)){R[g]===void 0&&(R[g]=[]);let A=R[g],U=!1;for(let I=0;I<w.length;I++)f(w[I],A,I)===!0&&(U=!0);return U}return f(w,R,g)}function f(M,E,x){if(E[x]===void 0)return typeof M=="number"||typeof M=="boolean"?E[x]=M:ArrayBuffer.isView(M)?E[x]=M.slice():E[x]=M.clone(),!0;{let R=E[x];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return E[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function _(M){let E=M.uniforms,x=0,R=16;for(let g=0,A=E.length;g<A;g++){let U=Array.isArray(E[g])?E[g]:[E[g]];for(let I=0,W=U.length;I<W;I++){let Y=U[I],L=Array.isArray(Y.value)?Y.value:[Y.value],q=Array.isArray(E[g])||Array.isArray(Y.value),j=x;for(let J=0,fe=L.length;J<fe;J++){let ne=L[J],ue=T(ne,q),ye=x%R,Ne=ye%ue.boundary,at=ye+Ne;x+=Ne,at!==0&&R-at<ue.storage&&(x+=R-at),J===0&&(j=x),x+=ue.storage}let le=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new le((x-j)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=j}}let w=x%R;return w>0&&(x+=R-w),M.__size=x,M.__cache={},this}function T(M,E){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(M){let E=M.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var lg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function cg(){return wi===null&&(wi=new a0(lg,16,16,cs,hi),wi.name="DFG_LUT",wi.minFilter=An,wi.magFilter=An,wi.wrapS=vi,wi.wrapT=vi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var ll=class{constructor(e={}){let{canvas:t=Uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Dn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let T=f,p=new Set([Ao,To,bo]),m=new Set([Dn,ui,Ar,Is,yo,Mo]),M=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,g=[],A=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,W=!1,Y=null,L=null,q=null,j=null;this._outputColorSpace=mn;let le=0,J=0,fe=null,ne=-1,ue=null,ye=new Yt,Ne=new Yt,at=null,ce=new nt(0),Ie=0,Be=t.width,je=t.height,De=1,Je=null,Ut=null,st=new Yt(0,0,Be,je),ot=new Yt(0,0,Be,je),Mt=!1,pe=new ns,Re=new Ka,Te=!1,Ge=!1,Ce=new Gt,ct=new G,Me=new Yt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Ct(){return fe===null?De:1}let D=n;function Lt(S,O){return t.getContext(S,O)}let mt,wt,Se,Vt,ke,Qe,C,v,Z,xe,he,we,Ee,oe,se,be,Oe,k,re,b,B,X,z;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ae,!1),D===null){let O="webgl2";if(D=Lt(O,S),D===null)throw Lt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}N()}catch(S){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),lt("WebGLRenderer: "+S.message),S}function N(){mt=new y3(D),mt.init(),B=new ng(D,mt),wt=new c3(D,mt,e,B),Se=new eg(D,mt),wt.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),L=D.createFramebuffer(),q=D.createFramebuffer(),j=D.createFramebuffer(),Vt=new b3(D),ke=new B2,Qe=new tg(D,mt,Se,ke,wt,B,Vt),C=new v3(I),v=new Sf(D),X=new o3(D,v),Z=new M3(D,v,Vt,X),xe=new A3(D,Z,v,X,Vt),k=new T3(D,wt,Qe),se=new u3(ke),he=new z2(I,C,mt,wt,X,se),we=new ag(I,ke),Ee=new V2,oe=new K2(mt),Oe=new a3(I,C,Se,xe,_,l),be=new Q2(I,xe,wt),z=new og(D,Vt,wt,Se),re=new l3(D,mt,Vt),b=new S3(D,mt,Vt),Vt.programs=he.programs,I.capabilities=wt,I.extensions=mt,I.properties=ke,I.renderLists=Ee,I.shadowMap=be,I.state=Se,I.info=Vt}T!==Dn&&(U=new E3(T,t.width,t.height,o,s,r));let ee=new nu(I,D);this.xr=ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(S){S===void 0||S===De||(De=S,this.setSize(Be,je,!1))},this.getSize=function(S){return S.set(Be,je)},this.setSize=function(S,O,te=!0){if(ee.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=S,je=O,t.width=Math.floor(S*De),t.height=Math.floor(O*De),te===!0&&(t.style.width=S+"px",t.style.height=O+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Be*De,je*De).floor()},this.setDrawingBufferSize=function(S,O,te){Be=S,je=O,De=te,t.width=Math.floor(S*te),t.height=Math.floor(O*te),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(T===Dn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ye)},this.getViewport=function(S){return S.copy(st)},this.setViewport=function(S,O,te,K){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,O,te,K),Se.viewport(ye.copy(st).multiplyScalar(Ct()).round())},this.getScissor=function(S){return S.copy(ot)},this.setScissor=function(S,O,te,K){S.isVector4?ot.set(S.x,S.y,S.z,S.w):ot.set(S,O,te,K),Se.scissor(Ne.copy(ot).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(S){Se.setScissorTest(Mt=S)},this.setOpaqueSort=function(S){Je=S},this.setTransparentSort=function(S){Ut=S},this.getClearColor=function(S){return S.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,te=!0){let K=0;if(S){let $=!1;if(fe!==null){let Le=fe.texture.format;$=p.has(Le)}if($){let Le=fe.texture.type,qe=m.has(Le),Pe=Oe.getClearColor(),Ue=Oe.getClearAlpha(),Ze=Pe.r,ut=Pe.g,vt=Pe.b;qe?(M[0]=Ze,M[1]=ut,M[2]=vt,M[3]=Ue,D.clearBufferuiv(D.COLOR,0,M)):(E[0]=Ze,E[1]=ut,E[2]=vt,E[3]=Ue,D.clearBufferiv(D.COLOR,0,E))}else K|=D.COLOR_BUFFER_BIT}O&&(K|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),Y=S},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),U!==null&&U.dispose(),Oe.dispose(),Ee.dispose(),oe.dispose(),Qe.dispose(),ke.dispose(),C.dispose(),xe.dispose(),Z.dispose(),X.dispose(),z.dispose(),he.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Yi),ee.removeEventListener("sessionend",Ii),Pt.stop()};function me(S){S.preventDefault(),Nc("WebGLRenderer: Context Lost."),W=!0}function _e(){Nc("WebGLRenderer: Context Restored."),W=!1;let S=Vt.autoReset,O=be.enabled,te=be.autoUpdate,K=be.needsUpdate,$=be.type;N(),Vt.autoReset=S,be.enabled=O,be.autoUpdate=te,be.needsUpdate=K,be.type=$}function ae(S){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ze(S){let O=S.target;O.removeEventListener("dispose",ze),et(O)}function et(S){bt(S),ke.remove(S)}function bt(S){let O=ke.get(S).programs;O!==void 0&&(O.forEach(function(te){he.releaseProgram(te)}),(S.isShaderMaterial||S.isNodeMaterial)&&he.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,te,K,$,Le){O===null&&(O=rt);let qe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Pe=jn(S,O,te,K,$);Se.setMaterial(K,qe);let Ue=te.index,Ze=1;if(K.wireframe===!0){if(Ue=Z.getWireframeAttribute(te),Ue===void 0)return;Ze=2}let ut=te.drawRange,vt=te.attributes.position,Ke=ut.start*Ze,yt=(ut.start+ut.count)*Ze;Le!==null&&(Ke=Math.max(Ke,Le.start*Ze),yt=Math.min(yt,(Le.start+Le.count)*Ze)),Ue!==null?(Ke=Math.max(Ke,0),yt=Math.min(yt,Ue.count)):vt!=null&&(Ke=Math.max(Ke,0),yt=Math.min(yt,vt.count));let Zt=yt-Ke;if(Zt<0||Zt===1/0)return;X.setup($,K,Pe,te,Ue);let Ot,Ve=re;if(Ue!==null&&(Ot=v.get(Ue),Ve=b,Ve.setIndex(Ot)),$.isMesh)K.wireframe===!0?(Se.setLineWidth(K.wireframeLinewidth*Ct()),Ve.setMode(D.LINES)):Ve.setMode(D.TRIANGLES);else if($.isLine){let hn=K.linewidth;hn===void 0&&(hn=1),Se.setLineWidth(hn*Ct()),$.isLineSegments?Ve.setMode(D.LINES):$.isLineLoop?Ve.setMode(D.LINE_LOOP):Ve.setMode(D.LINE_STRIP)}else $.isPoints?Ve.setMode(D.POINTS):$.isSprite&&Ve.setMode(D.TRIANGLES);if($.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Ve.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let hn=$._multiDrawStarts,Ye=$._multiDrawCounts,pn=$._multiDrawCount,It=Ue?v.get(Ue).bytesPerElement:1,mi=ke.get(K).currentProgram.getUniforms();for(let $t=0;$t<pn;$t++)mi.setValue(D,"_gl_DrawID",$t),Ve.render(hn[$t]/It,Ye[$t])}else if($.isInstancedMesh)Ve.renderInstances(Ke,Zt,$.count);else if(te.isInstancedBufferGeometry){let hn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ye=Math.min(te.instanceCount,hn);Ve.renderInstances(Ke,Zt,Ye)}else Ve.render(Ke,Zt)};function sn(S,O,te,K){Y!==null&&S.isNodeMaterial&&Y.setObject(K,S),Te===!0&&se.setState(S,te,!1),S.transparent===!0&&S.side===En&&S.forceSinglePass===!1?(S.side=ln,S.needsUpdate=!0,Cn(S,O,K),S.side=os,S.needsUpdate=!0,Cn(S,O,K),S.side=En):Cn(S,O,K)}this.compile=function(S,O,te=null){te===null&&(te=S),Y!==null&&Y.renderStart(S,O,te),w=oe.get(te),w.init(O),A.push(w),te.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),S!==te&&S.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),Y!==null&&Y.updateLights(w.state.lightsArray),Ge=this.localClippingEnabled,Te=se.init(this.clippingPlanes,Ge),Te===!0&&se.setGlobalState(this.clippingPlanes,O),Y!==null&&be.render(w.state.shadowsArray,te,O);let K=new Set;return S.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Le=$.material;if(Le)if(Array.isArray(Le))for(let qe=0;qe<Le.length;qe++){let Pe=Le[qe];sn(Pe,te,O,$),K.add(Pe)}else sn(Le,te,O,$),K.add(Le)}),w=A.pop(),Y!==null&&Y.renderEnd(),K},this.compileAsync=function(S,O,te=null){let K=this.compile(S,O,te);return new Promise($=>{function Le(){if(K.forEach(function(qe){let Ue=ke.get(qe).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(qe)}),K.size===0){$(S);return}setTimeout(Le,10)}mt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ft=null;function kn(S){Ft&&Ft(S)}function Yi(){Pt.stop()}function Ii(){Pt.start()}let Pt=new md;Pt.setAnimationLoop(kn),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(S){Ft=S,ee.setAnimationLoop(S),S===null?Pt.stop():Pt.start()},ee.addEventListener("sessionstart",Yi),ee.addEventListener("sessionend",Ii),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Y!==null&&Y.renderStart(S,O);let te=ee.enabled===!0&&ee.isPresenting===!0,K=U!==null&&(fe===null||te)&&U.begin(I,fe);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(O),O=ee.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,O,fe),w=oe.get(S,A.length),w.init(O),w.state.textureUnits=Qe.getTextureUnits(),A.push(w),Ce.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Re.setFromArrayCamera(O):pe.setFromProjectionMatrix(Ce,qn,O.reversedDepth),Ge=this.localClippingEnabled,Te=se.init(this.clippingPlanes,Ge),R=Ee.get(S,g.length),R.init(),g.push(R),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){let qe=I.xr.getDepthSensingMesh();qe!==null&&Bt(qe,O,-1/0,I.sortObjects)}Bt(S,O,0,I.sortObjects),R.finish(),Y!==null&&Y.updateLights(w.state.lightsArray),I.sortObjects===!0&&R.sort(Je,Ut),xt=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,xt&&Oe.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),Te===!0&&se.beginShadows();let $=w.state.shadowsArray;if(be.render($,S,O),Te===!0&&se.endShadows(),(K&&U.hasRenderPass())===!1){let qe=R.opaque,Pe=R.transmissive;if(w.setupLights(),O.isArrayCamera){let Ue=O.cameras;if(Pe.length>0)for(let Ze=0,ut=Ue.length;Ze<ut;Ze++){let vt=Ue[Ze];Jn(qe,Pe,S,vt)}xt&&Oe.render(S);for(let Ze=0,ut=Ue.length;Ze<ut;Ze++){let vt=Ue[Ze];an(R,S,vt,vt.viewport)}}else Pe.length>0&&Jn(qe,Pe,S,O),xt&&Oe.render(S),an(R,S,O)}fe!==null&&J===0&&(Qe.updateMultisampleRenderTarget(fe),Qe.updateRenderTargetMipmap(fe)),K&&U.end(I),S.isScene===!0&&S.onAfterRender(I,S,O),X.resetDefaultState(),ne=-1,ue=null,A.pop(),A.length>0?(w=A[A.length-1],Qe.setTextureUnits(w.state.textureUnits),Te===!0&&se.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,Y!==null&&Y.renderEnd()};function Bt(S,O,te,K){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)te=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let qe=O.isArrayCamera?Re:pe;if(!S.frustumCulled||S.intersectsFrustum(qe)){K&&Me.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ce);let Pe=xe.update(S),Ue=S.material;Ue.visible&&R.push(S,Pe,Ue,te,Me.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let qe=O.isArrayCamera?Re:pe;if(!S.frustumCulled||S.intersectsFrustum(qe)){let Pe=xe.update(S),Ue=S.material;if(K&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Me.copy(S.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Me.copy(Pe.boundingSphere.center)),Me.applyMatrix4(S.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ue)){let Ze=Pe.groups;for(let ut=0,vt=Ze.length;ut<vt;ut++){let Ke=Ze[ut],yt=Ue[Ke.materialIndex];yt&&yt.visible&&R.push(S,Pe,yt,te,Me.z,Ke,O)}}else Ue.visible&&R.push(S,Pe,Ue,te,Me.z,null,O)}}}let Le=S.children;for(let qe=0,Pe=Le.length;qe<Pe;qe++)Bt(Le[qe],O,te,K)}function an(S,O,te,K){let{opaque:$,transmissive:Le,transparent:qe}=S;w.setupLightsView(te),Te===!0&&se.setGlobalState(I.clippingPlanes,te),K&&Se.viewport(ye.copy(K)),$.length>0&&Wn($,O,te),Le.length>0&&Wn(Le,O,te),qe.length>0&&Wn(qe,O,te),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Jn(S,O,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){let Ke=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new On(1,1,{generateMipmaps:!0,type:Ke?hi:Dn,minFilter:Cs,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Le=w.state.transmissionRenderTarget[K.id],qe=K.viewport||ye;Le.setSize(qe.z*I.transmissionResolutionScale,qe.w*I.transmissionResolutionScale);let Pe=I.getRenderTarget(),Ue=I.getActiveCubeFace(),Ze=I.getActiveMipmapLevel();I.setRenderTarget(Le),I.getClearColor(ce),Ie=I.getClearAlpha(),Ie<1&&I.setClearColor(16777215,.5),I.clear(),xt&&Oe.render(te);let ut=I.toneMapping;I.toneMapping=Ti;let vt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),Te===!0&&se.setGlobalState(I.clippingPlanes,K),Wn(S,te,K),Qe.updateMultisampleRenderTarget(Le),Qe.updateRenderTargetMipmap(Le),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let yt=0,Zt=O.length;yt<Zt;yt++){let Ot=O[yt],{object:Ve,geometry:hn,material:Ye,group:pn}=Ot;if(Ye.side===En&&Ve.layers.test(K.layers)){let It=Ye.side;Ye.side=ln,Ye.needsUpdate=!0,Nt(Ve,te,K,hn,Ye,pn),Ye.side=It,Ye.needsUpdate=!0,Ke=!0}}Ke===!0&&(Qe.updateMultisampleRenderTarget(Le),Qe.updateRenderTargetMipmap(Le))}I.setRenderTarget(Pe,Ue,Ze),I.setClearColor(ce,Ie),vt!==void 0&&(K.viewport=vt),I.toneMapping=ut}function Wn(S,O,te){let K=O.isScene===!0?O.overrideMaterial:null;for(let $=0,Le=S.length;$<Le;$++){let qe=S[$],{object:Pe,geometry:Ue,group:Ze}=qe,ut=qe.material;ut.allowOverride===!0&&K!==null&&(ut=K),Pe.layers.test(te.layers)&&Nt(Pe,O,te,Ue,ut,Ze)}}function Nt(S,O,te,K,$,Le){Y!==null&&$.isNodeMaterial&&Y.setObject(S,$),S.onBeforeRender(I,O,te,K,$,Le),S.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.onBeforeRender(I,O,te,K,S,Le),$.transparent===!0&&$.side===En&&$.forceSinglePass===!1?($.side=ln,$.needsUpdate=!0,I.renderBufferDirect(te,O,K,$,S,Le),$.side=os,$.needsUpdate=!0,I.renderBufferDirect(te,O,K,$,S,Le),$.side=En):I.renderBufferDirect(te,O,K,$,S,Le),S.onAfterRender(I,O,te,K,$,Le)}function Br(S){let O=0;for(let te of S)te.texture!==null&&O++;return O}function Cn(S,O,te){O.isScene!==!0&&(O=rt);let K=ke.get(S),$=w.state.lights,Le=w.state.shadowsArray,qe=$.state.version,Pe=he.getParameters(S,$.state,Le,O,te,w.state.lightProbeGridArray),Ue=he.getProgramCacheKey(Pe),Ze=K.programs;K.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let ut=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;K.envMap=C.get(S.envMap||K.environment,ut),K.envMapRotation=K.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ze===void 0&&(S.addEventListener("dispose",ze),Ze=new Map,K.programs=Ze,K.programVariants=new Map);let vt=Ze.get(Ue);if(vt!==void 0){if(K.currentProgram===vt&&K.lightsStateVersion===qe)return In(S,Pe),vt}else Pe.uniforms=he.getUniforms(S),Y!==null&&S.isNodeMaterial&&Y.build(S,te,Pe),S.onBeforeCompile(Pe,I),vt=he.acquireProgram(Pe,Ue),Ze.set(Ue,vt),K.uniforms=Pe.uniforms;let Ke=K.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ke.clippingPlanes=se.uniform),In(S,Pe),K.needsLights=Hs(S),K.lightsStateVersion=qe,K.needsLights&&(Ke.ambientLightColor.value=$.state.ambient,Ke.sunLights.value=$.state.sun,Ke.sunLightShadows.value=$.state.sunShadow,Ke.directionalLights.value=$.state.directional,Ke.directionalLightShadows.value=$.state.directionalShadow,Ke.spotLights.value=$.state.spot,Ke.spotLightShadows.value=$.state.spotShadow,Ke.rectAreaLights.value=$.state.rectArea,Ke.ltc_1.value=$.state.rectAreaLTC1,Ke.ltc_2.value=$.state.rectAreaLTC2,Ke.pointLights.value=$.state.point,Ke.pointLightShadows.value=$.state.pointShadow,Ke.hemisphereLights.value=$.state.hemi,Ke.sunShadowMatrix.value=$.state.sunShadowMatrix,Ke.sunShadowCascade.value=$.state.sunShadowCascade,Ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ke.spotLightMatrix.value=$.state.spotLightMatrix,Ke.spotLightMap.value=$.state.spotLightMap,Ke.pointShadowMatrix.value=$.state.pointShadowMatrix),K.numLightProbeGrids=Br(w.state.lightProbeGridArray),K.currentProgram=vt,K.uniformsList=null,vt}function Gr(S,O,te,K,$){let Le=ke.get(S),qe=Le.currentProgram.id+","+K+","+$,Pe=Le.programVariants.get(qe);return Pe===void 0?(Pe=Cn(S,O,te),Le.programVariants.set(qe,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=K,Le.toneMapping=$),Pe}function Vs(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Er.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function In(S,O){let te=ke.get(S);te.outputColorSpace=O.outputColorSpace,te.batching=O.batching,te.batchingColor=O.batchingColor,te.instancing=O.instancing,te.instancingColor=O.instancingColor,te.instancingMorph=O.instancingMorph,te.skinning=O.skinning,te.morphTargets=O.morphTargets,te.morphNormals=O.morphNormals,te.morphColors=O.morphColors,te.morphTargetsCount=O.morphTargetsCount,te.numClippingPlanes=O.numClippingPlanes,te.numIntersection=O.numClipIntersection,te.vertexAlphas=O.vertexAlphas,te.vertexTangents=O.vertexTangents,te.toneMapping=O.toneMapping}function jn(S,O,te,K,$){O.isScene!==!0&&(O=rt),Qe.resetTextureUnits();let Le=O.fog,qe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,Pe=fe===null?I.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Rt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ze=C.get(K.envMap||qe,Ue),ut=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,vt=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ke=!!te.morphAttributes.position,yt=!!te.morphAttributes.normal,Zt=!!te.morphAttributes.color,Ot=Ti;K.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ot=I.toneMapping);let Ve=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,hn=Ve!==void 0?Ve.length:0,Ye=ke.get(K),pn=w.state.lights;if(Te===!0&&(Ge===!0||S!==ue)){let kt=S===ue&&K.id===ne;se.setState(K,S,kt)}let It=!1,mi=!1;K.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==pn.state.version||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==Ze||K.fog===!0&&Ye.fog!==Le||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==se.numPlanes||Ye.numIntersection!==se.numIntersection)||Ye.vertexAlphas!==ut||Ye.vertexTangents!==vt||Ye.morphTargets!==Ke||Ye.morphNormals!==yt||Ye.morphColors!==Zt||Ye.morphTargetsCount!==hn||Ye.numLightProbeGrids!==Br(w.state.lightProbeGridArray)?It=!0:(Ye.outputColorSpace!==Pe||Ye.toneMapping!==Ot)&&(mi=!0):(It=!0,Ye.__version=K.version);let $t=Ye.currentProgram;(It===!0||mi===!0)&&($t=mi===!0?Gr(K,O,$,Pe,Ot):Cn(K,O,$),Y&&K.isNodeMaterial&&Y.onUpdateProgram(K,$t,Ye));let gs=!1,Qn=!1,ei=!1,Et=$t.getUniforms(),Ht=Ye.uniforms;if(Se.useProgram($t.program)&&(gs=!0,Qn=!0,ei=!0),K.id!==ne&&(ne=K.id,Qn=!0),gs||ue!==S){Se.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Et.setValue(D,"projectionMatrix",S.projectionMatrix),Et.setValue(D,"viewMatrix",S.matrixWorldInverse);let Jt=Et.map.cameraPosition;Jt!==void 0&&Jt.setValue(D,ct.setFromMatrixPosition(S.matrixWorld)),wt.logarithmicDepthBuffer&&Et.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Et.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),ue!==S&&(ue=S,Qn=!0,ei=!0)}if(Ye.needsLights&&(pn.state.sunShadowMap.length>0&&Et.setValue(D,"sunShadowMap",pn.state.sunShadowMap,Qe),pn.state.directionalShadowMap.length>0&&Et.setValue(D,"directionalShadowMap",pn.state.directionalShadowMap,Qe),pn.state.spotShadowMap.length>0&&Et.setValue(D,"spotShadowMap",pn.state.spotShadowMap,Qe),pn.state.pointShadowMap.length>0&&Et.setValue(D,"pointShadowMap",pn.state.pointShadowMap,Qe)),$.isSkinnedMesh){Et.setOptional(D,$,"bindMatrix"),Et.setOptional(D,$,"bindMatrixInverse");let kt=$.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Et.setValue(D,"boneTexture",kt.boneTexture,Qe))}$.isBatchedMesh&&(Et.setOptional(D,$,"batchingTexture"),Et.setValue(D,"batchingTexture",$._matricesTexture,Qe),Et.setOptional(D,$,"batchingIdTexture"),Et.setValue(D,"batchingIdTexture",$._indirectTexture,Qe),Et.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&Et.setValue(D,"batchingColorTexture",$._colorsTexture,Qe));let tn=te.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&k.update($,te,$t),(Qn||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,Et.setValue(D,"receiveShadow",$.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(Ht.envMapIntensity.value=O.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=cg()),Qn){if(Et.setValue(D,"toneMappingExposure",I.toneMappingExposure),Ye.needsLights&&ms(Ht,ei),Le&&K.fog===!0&&we.refreshFogUniforms(Ht,Le),we.refreshMaterialUniforms(Ht,K,De,je,w.state.transmissionRenderTarget[S.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let kt=x,Jt=0;for(let Pn of w.state.lightProbeGridArray)Pn.texture!==null&&(kt.textures[Jt]=Pn.texture,kt.min[Jt]=Pn.boundingBox.min,kt.max[Jt]=Pn.boundingBox.max,kt.resolution[Jt]=Pn.resolution,kt.intensity[Jt]=Pn.intensity,Jt++);for(let Pn in kt)kt[Pn].length=Jt;Ht.probesSH.value=kt.textures,Ht.probesMin.value=kt.min,Ht.probesMax.value=kt.max,Ht.probesResolution.value=kt.resolution,Ht.probesIntensity.value=kt.intensity}Er.upload(D,Vs(Ye),Ht,Qe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Er.upload(D,Vs(Ye),Ht,Qe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Et.setValue(D,"center",$.center),Et.setValue(D,"modelViewMatrix",$.modelViewMatrix),Et.setValue(D,"normalMatrix",$.normalMatrix),Et.setValue(D,"modelMatrix",$.matrixWorld),K.uniformsGroups!==void 0){let kt=K.uniformsGroups;for(let Jt=0,Pn=kt.length;Jt<Pn;Jt++){let Vr=kt[Jt];z.update(Vr,$t),z.bind(Vr,$t)}}return $t}function ms(S,O){S.ambientLightColor.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Hs(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(S,O,te){let K=ke.get(S);K.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ke.get(S.texture).__webglTexture=O,ke.get(S.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let te=ke.get(S);te.__webglFramebuffer=O,te.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,te=0){fe=S,le=O,J=te;let K=null,$=!1,Le=!1;if(S){let Pe=ke.get(S);if(Pe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(D.FRAMEBUFFER,Pe.__webglFramebuffer),ye.copy(S.viewport),Ne.copy(S.scissor),at=S.scissorTest,Se.viewport(ye),Se.scissor(Ne),Se.setScissorTest(at),ne=-1;return}else if(Pe.__webglFramebuffer===void 0)Qe.setupRenderTarget(S);else if(Pe.__hasExternalTextures)Qe.rebindTextures(S,ke.get(S.texture).__webglTexture,ke.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ut=S.depthTexture;if(Pe.__boundDepthTexture!==ut){if(ut!==null&&ke.has(ut)&&(S.width!==ut.image.width||S.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(S)}}let Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Le=!0);let Ze=ke.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ze[O])?K=Ze[O][te]:K=Ze[O],$=!0):S.samples>0&&Qe.useMultisampledRTT(S)===!1?K=ke.get(S).__webglMultisampledFramebuffer:Array.isArray(Ze)?K=Ze[te]:K=Ze,ye.copy(S.viewport),Ne.copy(S.scissor),at=S.scissorTest}else ye.copy(st).multiplyScalar(De).round(),Ne.copy(ot).multiplyScalar(De).round(),at=Mt;if(te!==0&&(K=L),Se.bindFramebuffer(D.FRAMEBUFFER,K)&&Se.drawBuffers(S,K),Se.viewport(ye),Se.scissor(Ne),Se.setScissorTest(at),$){let Pe=ke.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pe.__webglTexture,te)}else if(Le){let Pe=O;for(let Ue=0;Ue<S.textures.length;Ue++){let Ze=ke.get(S.textures[Ue]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ue,Ze.__webglTexture,te,Pe)}}else if(S!==null&&te!==0){let Pe=ke.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pe.__webglTexture,te)}ne=-1};function Ki(S){let O=ke.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=wt.textureFormatReadable(S.format),O.__typeReadable=wt.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,te,K,$,Le,qe,Pe=0){if(!(S&&S.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&qe!==void 0&&(Ue=Ue[qe]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ze=Se.getBoundFramebuffer(D.READ_FRAMEBUFFER);Se.bindFramebuffer(D.READ_FRAMEBUFFER,Ue);try{let ut=S.textures[Pe],vt=ut.format,Ke=ut.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Pe);let yt=Ki(ut);if(yt.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-K&&te>=0&&te<=S.height-$&&D.readPixels(O,te,K,$,B.convert(vt),B.convert(Ke),Le)}finally{Se.bindFramebuffer(D.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(S,O,te,K,$,Le,qe,Pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&qe!==void 0&&(Ue=Ue[qe]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(O>=0&&O<=S.width-K&&te>=0&&te<=S.height-$){let Ze=Se.getBoundFramebuffer(D.READ_FRAMEBUFFER);Se.bindFramebuffer(D.READ_FRAMEBUFFER,Ue);let ut=S.textures[Pe],vt=ut.format,Ke=ut.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Pe);let yt=Ki(ut);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.bufferData(D.PIXEL_PACK_BUFFER,Le.byteLength,D.STREAM_READ),D.readPixels(O,te,K,$,B.convert(vt),B.convert(Ke),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(D.READ_FRAMEBUFFER,Ze);let Ot=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Oh(D,Ot,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Le),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Zt),D.deleteSync(Ot),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,te=0){let K=Math.pow(2,-te),$=Math.floor(S.image.width*K),Le=Math.floor(S.image.height*K),qe=O!==null?O.x:0,Pe=O!==null?O.y:0;Qe.setTexture2D(S,0),Se.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,qe,Pe,$,Le),Se.unbindTexture()},this.copyTextureToTexture=function(S,O,te=null,K=null,$=0,Le=0){let qe,Pe,Ue,Ze,ut,vt,Ke,yt,Zt,Ot=S.isCompressedTexture?S.mipmaps[Le]:S.image;if(te!==null)qe=te.max.x-te.min.x,Pe=te.max.y-te.min.y,Ue=te.isBox3?te.max.z-te.min.z:1,Ze=te.min.x,ut=te.min.y,vt=te.isBox3?te.min.z:0;else{let Et=Math.pow(2,-$);qe=Math.floor(S.width*Et),Pe=Math.floor(S.height*Et),S.isDataArrayTexture?Ue=Ot.depth:S.isData3DTexture?Ue=Math.floor(Ot.depth*Et):Ue=1,Ze=0,ut=0,vt=0}K!==null?(Ke=K.x,yt=K.y,Zt=K.z):(Ke=0,yt=0,Zt=0);let Ve=B.convert(O.format),hn=B.convert(O.type),Ye;O.isData3DTexture?(Qe.setTexture3D(O,0),Ye=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Qe.setTexture2DArray(O,0),Ye=D.TEXTURE_2D_ARRAY):(Qe.setTexture2D(O,0),Ye=D.TEXTURE_2D),Se.activeTexture(D.TEXTURE0),Se.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),Se.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Se.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let pn=Se.getParameter(D.UNPACK_ROW_LENGTH),It=Se.getParameter(D.UNPACK_IMAGE_HEIGHT),mi=Se.getParameter(D.UNPACK_SKIP_PIXELS),$t=Se.getParameter(D.UNPACK_SKIP_ROWS),gs=Se.getParameter(D.UNPACK_SKIP_IMAGES);Se.pixelStorei(D.UNPACK_ROW_LENGTH,Ot.width),Se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ot.height),Se.pixelStorei(D.UNPACK_SKIP_PIXELS,Ze),Se.pixelStorei(D.UNPACK_SKIP_ROWS,ut),Se.pixelStorei(D.UNPACK_SKIP_IMAGES,vt);let Qn=S.isDataArrayTexture||S.isData3DTexture,ei=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let Et=ke.get(S),Ht=ke.get(O),tn=ke.get(Et.__renderTarget),kt=ke.get(Ht.__renderTarget);Se.bindFramebuffer(D.READ_FRAMEBUFFER,tn.__webglFramebuffer),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Jt=0;Jt<Ue;Jt++)Qn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.get(S).__webglTexture,$,vt+Jt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.get(O).__webglTexture,Le,Zt+Jt)),D.blitFramebuffer(Ze,ut,Ze+qe,ut+Pe,Ke,yt,Ke+qe,yt+Pe,D.DEPTH_BUFFER_BIT,D.NEAREST);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if($!==0||S.isRenderTargetTexture||ke.has(S)){let Et=ke.get(S),Ht=ke.get(O);Se.bindFramebuffer(D.READ_FRAMEBUFFER,q),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,j);for(let tn=0;tn<Ue;tn++)Qn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.__webglTexture,$,vt+tn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,$),ei?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,Le,Zt+tn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ht.__webglTexture,Le),$!==0?D.blitFramebuffer(Ze,ut,Ze+qe,ut+Pe,Ke,yt,Ke+qe,yt+Pe,D.COLOR_BUFFER_BIT,D.NEAREST):ei?D.copyTexSubImage3D(Ye,Le,Ke,yt,Zt+tn,Ze,ut,qe,Pe):D.copyTexSubImage2D(Ye,Le,Ke,yt,Ze,ut,qe,Pe);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ei?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Ye,Le,Ke,yt,Zt,qe,Pe,Ue,Ve,hn,Ot.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ye,Le,Ke,yt,Zt,Ot.width,Ot.height,Ue,Ve,Ot.data):D.texSubImage3D(Ye,Le,Ke,yt,Zt,qe,Pe,Ue,Ve,hn,Ot):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Le,Ke,yt,qe,Pe,Ve,hn,Ot.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Le,Ke,yt,Ot.width,Ot.height,Ve,Ot.data):D.texSubImage2D(D.TEXTURE_2D,Le,Ke,yt,qe,Pe,Ve,hn,Ot);Se.pixelStorei(D.UNPACK_ROW_LENGTH,pn),Se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It),Se.pixelStorei(D.UNPACK_SKIP_PIXELS,mi),Se.pixelStorei(D.UNPACK_SKIP_ROWS,$t),Se.pixelStorei(D.UNPACK_SKIP_IMAGES,gs),Le===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&D.generateMipmap(Ye),Se.unbindTexture()},this.initRenderTarget=function(S){ke.get(S).__webglFramebuffer===void 0&&Qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Qe.setTextureCube(S,0):S.isData3DTexture?Qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Qe.setTexture2DArray(S,0):Qe.setTexture2D(S,0),Se.unbindTexture()},this.resetState=function(){le=0,J=0,fe=null,Se.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var Vi={A:{en:.969,k:[[[[.64,-.055],[.596,-.033],[.564,.116],[.38,.114],[.351,-.032],[.306,-.055],[.003,-.055],[-.022,-.049],[-.051,-.009],[.253,1.016],[.273,1.044],[.306,1.055],[.68,1.055],[.713,1.044],[.733,1.015],[1.008,-.011],[.978,-.049],[.954,-.055]]]],b:[[[[.64,0],[.611,.17],[.459,.173],[.332,.167],[.306,0],[.003,0],[.306,1],[.68,1],[.954,0]],[[.496,.723],[.478,.723],[.391,.396],[.478,.394],[.564,.396]]]],p:[{h:[[[.042,.13],[.236,.77],[.275,.696],[.32,.573],[.36,.437],[.286,.364],[.138,.216]]],d:[[1,0,0,0,0,0,0]],m:[.215,.449],a:.075},{h:[[[.003,0],[.003,0],[.042,.13],[.042,.13],[.042,.13],[.138,.216],[.138,.216],[.286,.364],[.36,.437],[.36,.437],[.36,.437],[.372,.396],[.372,.396],[.421,.27],[.421,.27],[.421,.27],[.459,.215],[.489,.172],[.489,.172],[.489,.172],[.459,.173],[.459,.173],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.332,.167],[.306,0],[.306,0],[.306,0],[.003,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.242,.171],a:.099},{h:[[[.64,0],[.611,.17],[.489,.172],[.459,.215],[.477,.221],[.688,.323],[.837,.427],[.954,0]]],d:[[1,1,0,0,0,0,1,1]],m:[.748,.176],a:.113},{h:[[[.715,.874],[.837,.427],[.688,.323],[.477,.221],[.459,.215],[.421,.27],[.372,.396],[.36,.437],[.414,.49],[.418,.498],[.391,.396],[.478,.394],[.564,.396],[.51,.657],[.511,.659],[.66,.798]]],d:[[1,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0]],m:[.629,.505],a:.141},{h:[[[.236,.77],[.306,1],[.68,1],[.715,.874],[.66,.798],[.511,.659],[.51,.657],[.496,.723],[.478,.723],[.418,.498],[.414,.49],[.36,.437],[.32,.573],[.275,.696]]],d:[[1,1,1,0,0,1,1,1,1,1,0,0,0,0]],m:[.451,.804],a:.15}]},B:{en:.972,k:[[[[.863,.525],[.947,.446],[.983,.353],[.988,.287],[.976,.19],[.951,.13],[.914,.077],[.86,.03],[.731,-.029],[.524,-.063],[.09,-.055],[.044,-.025],[.053,.295],[.038,.999],[.065,1.047],[.61,1.054],[.732,1.031],[.833,.984],[.883,.942],[.925,.883],[.946,.826],[.956,.749],[.938,.637]],[[.562,.315],[.521,.34],[.436,.339],[.438,.251],[.543,.26],[.56,.278]],[[.446,.74],[.443,.645],[.493,.643],[.517,.656],[.53,.688],[.525,.723]]]],b:[[[[.928,.23],[.922,.203],[.913,.178],[.902,.154],[.888,.132],[.871,.112],[.852,.093],[.83,.076],[.806,.061],[.75,.035],[.718,.024],[.647,.007],[.608,.001],[.521,-.008],[.474,-.01],[.304,-.009],[.093,0],[.108,.294],[.093,1],[.539,1.002],[.604,.999],[.635,.996],[.691,.985],[.717,.978],[.764,.96],[.805,.936],[.84,.907],[.867,.874],[.877,.855],[.892,.815],[.897,.793],[.901,.745],[.9,.715],[.895,.686],[.887,.659],[.876,.633],[.862,.608],[.845,.585],[.825,.565],[.802,.546],[.776,.529],[.748,.515],[.802,.496],[.846,.472],[.87,.453],[.898,.421],[.918,.383],[.93,.339],[.934,.289],[.932,.259]],[[.619,.315],[.615,.333],[.61,.344],[.594,.363],[.572,.379],[.532,.396],[.382,.393],[.38,.325],[.385,.199],[.458,.194],[.496,.193],[.519,.196],[.54,.2],[.568,.211],[.583,.221],[.597,.233],[.611,.255],[.618,.281]],[[.393,.796],[.386,.592],[.502,.587],[.526,.597],[.552,.613],[.566,.628],[.576,.645],[.581,.659],[.585,.682],[.585,.711],[.582,.73],[.576,.746],[.567,.76],[.555,.771],[.54,.779],[.507,.788],[.463,.794]]]],p:[{h:[[[.093,0],[.093,0],[.098,.102],[.102,.17],[.102,.17],[.102,.17],[.168,.174],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.208,.176],[.377,.312],[.377,.312],[.377,.312],[.381,.312],[.381,.312],[.381,.312],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.385,.199],[.458,.194],[.458,.194],[.496,.193],[.496,.193],[.519,.196],[.519,.196],[.54,.2],[.54,.2],[.54,.2],[.557,.207],[.557,.207],[.557,.207],[.61,.114],[.61,.114],[.61,.114],[.624,.003],[.624,.003],[.624,.003],[.608,.001],[.608,.001],[.521,-.008],[.521,-.008],[.474,-.01],[.474,-.01],[.304,-.009],[.304,-.009],[.093,-0]]],d:[[1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.355,.102],a:.109},{h:[[[.928,.23],[.922,.203],[.913,.178],[.902,.154],[.888,.132],[.871,.112],[.852,.093],[.83,.076],[.806,.061],[.75,.035],[.718,.024],[.647,.007],[.624,.003],[.61,.114],[.557,.207],[.568,.211],[.583,.221],[.597,.233],[.611,.255],[.618,.281],[.619,.315],[.615,.333],[.61,.344],[.594,.363],[.579,.374],[.632,.399],[.808,.432],[.876,.445],[.898,.421],[.918,.383],[.93,.339],[.934,.289],[.932,.259]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1]],m:[.754,.236],a:.117},{h:[[[.579,.374],[.572,.379],[.532,.396],[.4,.393],[.396,.397],[.366,.477],[.509,.55],[.625,.655],[.727,.803],[.847,.899],[.867,.874],[.877,.855],[.892,.815],[.897,.793],[.901,.745],[.9,.715],[.895,.686],[.887,.659],[.876,.633],[.862,.608],[.845,.585],[.825,.565],[.802,.546],[.776,.529],[.748,.515],[.802,.496],[.846,.472],[.87,.453],[.876,.445],[.808,.432],[.632,.399]]],d:[[1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.686,.587],a:.131},{h:[[[.093,1],[.093,1],[.139,1],[.139,1],[.139,1],[.188,.894],[.188,.894],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.269,.695],[.374,.624],[.374,.624],[.374,.624],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.36,.493],[.366,.477],[.396,.397],[.396,.397],[.396,.397],[.396,.397],[.396,.397],[.4,.393],[.4,.393],[.4,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.393],[.382,.392],[.382,.392],[.38,.325],[.38,.325],[.381,.312],[.381,.312],[.381,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.377,.312],[.208,.176],[.208,.176],[.208,.176],[.168,.174],[.102,.17],[.102,.17],[.102,.17],[.108,.294],[.108,.294],[.093,1]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1]],m:[.214,.525],a:.159},{h:[[[.139,1],[.539,1.002],[.604,.999],[.635,.996],[.691,.985],[.717,.978],[.764,.96],[.805,.936],[.84,.907],[.847,.899],[.727,.803],[.625,.655],[.509,.55],[.366,.477],[.36,.493],[.374,.624],[.269,.695],[.188,.894]],[[.393,.796],[.386,.592],[.502,.587],[.526,.597],[.552,.613],[.566,.628],[.576,.645],[.581,.659],[.585,.682],[.585,.711],[.582,.73],[.576,.746],[.567,.76],[.555,.771],[.54,.779],[.507,.788],[.463,.794]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.473,.838],a:.169}]},C:{en:.794,k:[[[[.811,1.028],[.847,.991],[.848,.964],[.787,.698],[.725,.662],[.588,.704],[.471,.7],[.425,.65],[.409,.527],[.424,.392],[.469,.318],[.507,.3],[.576,.295],[.749,.327],[.816,.281],[.797,.007],[.784,-.023],[.757,-.041],[.67,-.061],[.477,-.071],[.332,-.049],[.21,-0],[.141,.048],[.062,.137],[.02,.216],[-.016,.341],[-.029,.49],[-.023,.595],[.007,.73],[.046,.815],[.095,.888],[.187,.973],[.348,1.047],[.445,1.066],[.598,1.07]]]],b:[[[[.794,.975],[.742,.73],[.722,.717],[.688,.733],[.65,.746],[.598,.759],[.559,.764],[.532,.765],[.496,.763],[.48,.76],[.451,.751],[.425,.738],[.414,.73],[.396,.71],[.388,.698],[.374,.671],[.369,.655],[.361,.618],[.356,.575],[.354,.527],[.356,.47],[.362,.42],[.371,.376],[.385,.339],[.393,.323],[.412,.295],[.435,.273],[.463,.257],[.479,.251],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.598,-.014],[.527,-.017],[.479,-.016],[.432,-.012],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.128,.14],[.107,.17],[.088,.201],[.072,.236],[.058,.272],[.046,.311],[.038,.353],[.031,.397],[.028,.443],[.026,.491],[.028,.54],[.032,.587],[.038,.632],[.048,.674],[.06,.714],[.075,.751],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.22,.929],[.253,.95],[.288,.967],[.325,.983],[.364,.995],[.406,1.005],[.45,1.011],[.496,1.016],[.544,1.017],[.597,1.015],[.648,1.01],[.698,1.002],[.747,.99]]]],p:[{h:[[[.529,-.017],[.527,-.017],[.479,-.016],[.432,-.012],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.14,.126],[.24,.204],[.355,.267],[.388,.27],[.385,.187],[.462,.097],[.526,-.014]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.334,.109],a:.057},{h:[[[.434,.275],[.435,.273],[.463,.257],[.479,.251],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.598,-.014],[.529,-.017],[.526,-.014],[.462,.097],[.385,.187],[.388,.27]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.592,.137],a:.082},{h:[[[.794,.975],[.742,.73],[.722,.717],[.688,.733],[.65,.746],[.598,.759],[.559,.764],[.532,.765],[.496,.763],[.48,.76],[.451,.751],[.425,.738],[.414,.73],[.396,.71],[.388,.698],[.374,.671],[.369,.655],[.361,.618],[.356,.575],[.354,.527],[.356,.47],[.362,.42],[.371,.376],[.385,.339],[.393,.323],[.412,.295],[.434,.275],[.388,.27],[.39,.322],[.298,.486],[.216,.59],[.234,.613],[.306,.709],[.375,.795],[.556,.933],[.706,1],[.747,.99]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1]],m:[.523,.766],a:.102},{h:[[[.078,.757],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.22,.929],[.253,.95],[.288,.967],[.325,.983],[.364,.995],[.406,1.005],[.45,1.011],[.496,1.016],[.544,1.017],[.597,1.015],[.648,1.01],[.698,1.002],[.706,1],[.556,.933],[.375,.795],[.306,.709],[.234,.613],[.216,.59],[.15,.672]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0]],m:[.323,.849],a:.102},{h:[[[.078,.757],[.078,.757],[.15,.672],[.15,.672],[.216,.59],[.298,.486],[.298,.486],[.298,.486],[.39,.322],[.39,.322],[.39,.322],[.388,.27],[.388,.27],[.388,.27],[.355,.267],[.355,.267],[.355,.267],[.355,.267],[.355,.267],[.24,.204],[.24,.204],[.24,.204],[.14,.126],[.14,.126],[.14,.126],[.128,.14],[.128,.14],[.107,.17],[.107,.17],[.088,.201],[.088,.201],[.072,.236],[.072,.236],[.058,.272],[.058,.272],[.046,.311],[.046,.311],[.038,.353],[.038,.353],[.031,.397],[.031,.397],[.028,.431],[.028,.443],[.028,.443],[.026,.491],[.026,.492],[.028,.54],[.028,.54],[.032,.587],[.032,.587],[.038,.632],[.038,.632],[.048,.674],[.048,.674],[.06,.714],[.06,.714],[.075,.751],[.075,.751],[.078,.757]]],d:[[1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.173,.413],a:.13}]},Ç:{en:.794,k:[[[[.349,-.117],[.359,-.055],[.248,-.019],[.141,.048],[.062,.137],[.006,.253],[-.023,.389],[-.027,.542],[-.015,.644],[.024,.772],[.069,.853],[.152,.946],[.223,.996],[.308,1.035],[.441,1.066],[.546,1.072],[.679,1.061],[.811,1.028],[.847,.991],[.848,.964],[.787,.698],[.726,.662],[.588,.705],[.49,.706],[.435,.67],[.412,.59],[.416,.429],[.435,.362],[.467,.318],[.509,.299],[.576,.295],[.749,.327],[.816,.281],[.797,.007],[.784,-.023],[.757,-.041],[.65,-.064],[.687,-.1],[.714,-.159],[.705,-.258],[.642,-.335],[.566,-.368],[.471,-.376],[.358,-.349],[.302,-.31],[.296,-.276],[.313,-.16]]]],b:[[[[.742,.73],[.722,.717],[.669,.74],[.639,.749],[.598,.759],[.569,.763],[.532,.765],[.48,.76],[.451,.751],[.437,.745],[.425,.738],[.405,.721],[.388,.698],[.374,.671],[.369,.655],[.358,.597],[.354,.552],[.356,.47],[.362,.42],[.371,.376],[.385,.339],[.402,.308],[.423,.284],[.435,.273],[.463,.257],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.62,-.012],[.551,-.017],[.543,-.065],[.602,-.098],[.621,-.111],[.641,-.129],[.655,-.153],[.662,-.175],[.663,-.203],[.656,-.234],[.647,-.253],[.626,-.278],[.608,-.292],[.576,-.308],[.551,-.316],[.523,-.32],[.478,-.321],[.434,-.316],[.406,-.308],[.378,-.298],[.351,-.284],[.368,-.168],[.38,-.164],[.399,-.179],[.419,-.191],[.44,-.2],[.462,-.206],[.473,-.207],[.486,-.205],[.494,-.199],[.497,-.19],[.496,-.178],[.486,-.166],[.402,-.121],[.423,-.01],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.128,.14],[.107,.17],[.088,.201],[.072,.236],[.058,.272],[.046,.311],[.038,.353],[.031,.397],[.028,.443],[.026,.491],[.028,.54],[.032,.587],[.038,.632],[.048,.674],[.06,.714],[.075,.751],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.22,.929],[.253,.95],[.288,.967],[.325,.983],[.364,.995],[.406,1.005],[.45,1.011],[.496,1.016],[.544,1.017],[.597,1.015],[.673,1.007],[.747,.99],[.794,.975]]]],p:[{h:[[[.464,.257],[.495,.246],[.532,.24],[.579,.24],[.638,.246],[.698,.258],[.742,.272],[.767,.257],[.742,.012],[.704,.002],[.663,-.006],[.62,-.012],[.551,-.017],[.543,-.065],[.602,-.098],[.621,-.111],[.641,-.129],[.655,-.153],[.662,-.175],[.663,-.203],[.656,-.234],[.647,-.253],[.626,-.278],[.608,-.292],[.605,-.294],[.6,-.269],[.544,-.101],[.507,.041],[.477,.237]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.621,.071],a:.082},{h:[[[.032,.395],[.031,.397],[.028,.443],[.026,.491],[.028,.54],[.032,.587],[.038,.632],[.048,.674],[.06,.714],[.075,.751],[.093,.787],[.113,.82],[.136,.851],[.162,.879],[.19,.906],[.192,.907],[.287,.755],[.328,.64],[.221,.531],[.093,.451]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.16,.655],a:.085},{h:[[[.032,.395],[.032,.395],[.093,.451],[.093,.451],[.093,.451],[.221,.531],[.221,.531],[.221,.531],[.328,.64],[.378,.691],[.378,.691],[.378,.691],[.385,.693],[.385,.693],[.385,.693],[.374,.671],[.374,.671],[.369,.655],[.369,.655],[.358,.597],[.358,.597],[.355,.565],[.354,.552],[.354,.552],[.356,.47],[.356,.47],[.362,.42],[.362,.42],[.371,.376],[.371,.376],[.385,.339],[.385,.339],[.385,.339],[.385,.338],[.385,.338],[.385,.338],[.375,.321],[.375,.321],[.375,.321],[.227,.214],[.227,.214],[.135,.133],[.135,.133],[.135,.133],[.128,.14],[.128,.14],[.107,.17],[.107,.17],[.088,.201],[.088,.201],[.072,.236],[.072,.236],[.058,.272],[.058,.272],[.046,.311],[.046,.311],[.038,.353],[.038,.353],[.032,.395]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.217,.38],a:.1},{h:[[[.385,.338],[.402,.308],[.423,.284],[.435,.273],[.463,.257],[.464,.257],[.477,.237],[.507,.041],[.544,-.101],[.6,-.269],[.605,-.294],[.576,-.308],[.551,-.316],[.523,-.32],[.478,-.321],[.434,-.316],[.406,-.308],[.378,-.298],[.351,-.284],[.368,-.168],[.38,-.164],[.399,-.179],[.419,-.191],[.44,-.2],[.462,-.206],[.473,-.207],[.486,-.205],[.494,-.199],[.497,-.19],[.496,-.178],[.486,-.166],[.402,-.121],[.423,-.01],[.389,-.005],[.348,.004],[.309,.015],[.273,.03],[.239,.047],[.208,.066],[.179,.088],[.152,.113],[.135,.133],[.227,.214],[.375,.321]]],d:[[1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.401,.014],a:.128},{h:[[[.192,.907],[.192,.907],[.22,.929],[.22,.929],[.253,.95],[.253,.95],[.288,.967],[.288,.967],[.325,.983],[.325,.983],[.364,.995],[.364,.995],[.406,1.005],[.406,1.005],[.45,1.011],[.45,1.011],[.496,1.016],[.496,1.016],[.544,1.017],[.544,1.017],[.597,1.015],[.597,1.015],[.673,1.007],[.673,1.007],[.747,.99],[.747,.99],[.794,.975],[.794,.975],[.794,.975],[.78,.907],[.742,.73],[.742,.73],[.742,.73],[.722,.717],[.722,.717],[.722,.717],[.669,.74],[.669,.74],[.639,.749],[.639,.749],[.598,.759],[.598,.759],[.594,.759],[.569,.763],[.569,.763],[.532,.765],[.532,.765],[.532,.765],[.48,.76],[.48,.76],[.48,.76],[.451,.751],[.451,.751],[.437,.745],[.437,.745],[.425,.738],[.425,.738],[.425,.738],[.405,.721],[.405,.721],[.405,.721],[.388,.699],[.388,.698],[.388,.698],[.385,.693],[.385,.693],[.385,.693],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.378,.691],[.328,.64],[.328,.64],[.328,.64],[.287,.755],[.287,.755],[.287,.755],[.192,.907]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.503,.869],a:.141}]},D:{en:1.028,k:[[[[1.055,.487],[1.032,.331],[.981,.199],[.902,.09],[.796,.008],[.673,-.043],[.525,-.067],[.33,-.067],[.063,-.046],[.038,.003],[.053,.295],[.045,1.027],[.092,1.055],[.589,1.06],[.717,1.041],[.828,.997],[.924,.923],[1.008,.798],[1.045,.675]],[[.622,.486],[.613,.606],[.59,.678],[.548,.707],[.456,.707],[.448,.278],[.545,.273],[.588,.298],[.61,.346]]]],b:[[[[1,.489],[.996,.439],[.989,.392],[.98,.347],[.967,.304],[.952,.265],[.934,.227],[.914,.192],[.89,.16],[.864,.13],[.835,.103],[.804,.078],[.771,.057],[.735,.038],[.697,.022],[.656,.009],[.613,-.001],[.568,-.008],[.52,-.012],[.47,-.014],[.332,-.012],[.093,0],[.108,.294],[.093,1],[.544,1.006],[.587,1.005],[.628,1.001],[.667,.995],[.704,.987],[.739,.976],[.772,.963],[.803,.947],[.832,.93],[.859,.909],[.883,.886],[.906,.861],[.926,.834],[.944,.805],[.959,.774],[.972,.74],[.983,.705],[.991,.667],[.997,.627],[1,.585],[1.002,.541]],[[.677,.487],[.673,.566],[.667,.615],[.662,.643],[.646,.689],[.636,.708],[.619,.73],[.605,.742],[.589,.751],[.562,.76],[.541,.764],[.483,.765],[.402,.759],[.391,.325],[.394,.229],[.487,.218],[.543,.217],[.556,.219],[.581,.226],[.593,.231],[.613,.245],[.631,.263],[.646,.287],[.653,.301],[.663,.333],[.674,.392],[.677,.439]]]],p:[{h:[[[.655,.308],[.663,.333],[.674,.392],[.677,.439],[.677,.487],[.673,.566],[.667,.615],[.662,.643],[.646,.689],[.64,.701],[.786,.803],[.872,.897],[.883,.886],[.906,.861],[.926,.834],[.944,.805],[.959,.774],[.972,.74],[.983,.705],[.991,.667],[.993,.654],[.874,.542],[.73,.397]]],d:[[1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.806,.643],a:.1},{h:[[[.238,1.002],[.544,1.006],[.587,1.005],[.628,1.001],[.667,.995],[.704,.987],[.739,.976],[.772,.963],[.803,.947],[.832,.93],[.859,.909],[.872,.897],[.786,.803],[.64,.701],[.636,.708],[.619,.73],[.605,.742],[.589,.751],[.562,.76],[.541,.764],[.483,.765],[.402,.759],[.398,.615],[.297,.818]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0]],m:[.536,.873],a:.136},{h:[[[.093,0],[.093,0],[.107,.273],[.107,.273],[.107,.273],[.223,.35],[.223,.35],[.223,.35],[.336,.457],[.336,.457],[.396,.505],[.396,.505],[.396,.505],[.391,.325],[.391,.325],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.394,.229],[.487,.218],[.487,.218],[.491,.218],[.491,.218],[.491,.218],[.503,.152],[.523,.039],[.523,.039],[.523,.039],[.523,.039],[.55,-.01],[.55,-.01],[.55,-.01],[.52,-.012],[.52,-.012],[.47,-.014],[.47,-.014],[.344,-.012],[.332,-.012],[.332,-.012],[.093,-0]]],d:[[1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.301,.172],a:.141},{h:[[[.107,.273],[.108,.294],[.093,1],[.238,1.002],[.297,.818],[.398,.615],[.396,.505],[.336,.457],[.223,.35]]],d:[[1,1,1,0,0,1,0,0,0]],m:[.216,.651],a:.15},{h:[[[.491,.218],[.491,.218],[.543,.217],[.543,.217],[.543,.217],[.556,.219],[.556,.219],[.581,.226],[.581,.226],[.581,.226],[.582,.226],[.593,.231],[.593,.231],[.593,.231],[.613,.245],[.613,.245],[.613,.245],[.631,.263],[.631,.263],[.631,.263],[.646,.287],[.646,.287],[.653,.301],[.653,.301],[.655,.308],[.655,.308],[.655,.308],[.73,.397],[.73,.397],[.874,.542],[.874,.542],[.993,.654],[.993,.654],[.993,.654],[.997,.627],[.997,.627],[1,.585],[1,.585],[1.002,.541],[1.002,.541],[1,.489],[1,.489],[.996,.439],[.996,.439],[.989,.392],[.989,.392],[.98,.347],[.98,.347],[.967,.304],[.967,.304],[.952,.265],[.952,.265],[.934,.227],[.934,.227],[.914,.192],[.914,.192],[.89,.16],[.89,.16],[.864,.13],[.864,.13],[.835,.103],[.835,.103],[.804,.078],[.804,.078],[.771,.057],[.771,.057],[.735,.038],[.735,.038],[.697,.022],[.697,.022],[.656,.009],[.656,.009],[.613,-.001],[.613,-.001],[.568,-.008],[.568,-.008],[.55,-.01],[.55,-.01],[.55,-.01],[.523,.039],[.523,.039],[.523,.039],[.503,.152],[.491,.218]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.775,.269],a:.159}]},E:{en:.836,k:[[[[.797,.302],[.842,.281],[.871,.221],[.852,-.005],[.824,-.048],[.064,-.047],[.038,.003],[.053,.295],[.038,.999],[.065,1.047],[.81,1.055],[.853,1.034],[.882,.973],[.862,.748],[.832,.704],[.456,.707],[.455,.676],[.736,.676],[.773,.638],[.784,.6],[.757,.348],[.71,.324],[.446,.328],[.447,.293]]]],b:[[[[.799,.247],[.816,.226],[.798,0],[.093,0],[.108,.294],[.093,1],[.81,1],[.827,.978],[.807,.753],[.561,.762],[.402,.762],[.399,.621],[.552,.621],[.713,.626],[.73,.604],[.711,.379],[.532,.383],[.393,.383],[.391,.325],[.394,.238],[.543,.238]]]],p:[{h:[[[.441,.621],[.441,.621],[.552,.621],[.552,.621],[.713,.626],[.713,.626],[.713,.626],[.73,.604],[.73,.604],[.73,.604],[.728,.584],[.711,.379],[.711,.379],[.711,.379],[.571,.382],[.571,.382],[.571,.382],[.561,.417],[.561,.417],[.561,.417],[.561,.417],[.526,.472],[.465,.569],[.465,.569],[.441,.621]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.611,.517],a:.052},{h:[[[.1,.131],[.1,.131],[.108,.294],[.108,.294],[.108,.323],[.108,.323],[.108,.323],[.215,.384],[.215,.384],[.215,.384],[.29,.454],[.29,.454],[.29,.454],[.29,.454],[.29,.454],[.363,.607],[.363,.607],[.363,.607],[.399,.632],[.399,.632],[.399,.632],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.399,.621],[.441,.621],[.441,.621],[.441,.621],[.465,.569],[.465,.569],[.526,.472],[.561,.417],[.561,.417],[.561,.417],[.571,.382],[.571,.382],[.571,.382],[.532,.383],[.532,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.393,.383],[.391,.329],[.391,.329],[.391,.329],[.336,.244],[.336,.244],[.336,.244],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.119,.181],[.118,.181],[.118,.181],[.118,.181],[.118,.181],[.1,.131]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.327,.39],a:.09},{h:[[[.169,1],[.169,1],[.81,1],[.81,1],[.81,1],[.827,.978],[.827,.978],[.827,.978],[.818,.875],[.807,.753],[.807,.753],[.807,.753],[.6,.761],[.561,.762],[.561,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.401,.712],[.401,.712],[.401,.712],[.374,.772],[.374,.772],[.374,.772],[.374,.772],[.276,.886],[.276,.886],[.169,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.545,.888],a:.13},{h:[[[.108,.323],[.093,1],[.169,1],[.276,.886],[.374,.772],[.401,.712],[.399,.632],[.363,.607],[.29,.454],[.215,.384]]],d:[[1,1,0,0,0,1,0,0,0,0]],m:[.216,.675],a:.137},{h:[[[.093,0],[.093,0],[.1,.131],[.1,.131],[.1,.131],[.118,.181],[.119,.181],[.119,.181],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.336,.244],[.391,.329],[.391,.329],[.391,.329],[.391,.325],[.391,.325],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.394,.238],[.543,.238],[.543,.238],[.659,.242],[.799,.247],[.799,.247],[.799,.247],[.816,.226],[.816,.226],[.816,.226],[.803,.069],[.798,0],[.798,0],[.798,0],[.093,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.465,.119],a:.166}]},F:{en:.743,k:[[[[.455,.707],[.454,.638],[.68,.642],[.705,.637],[.742,.6],[.753,.561],[.726,.31],[.679,.285],[.448,.29],[.458,.002],[.431,-.047],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.76,1.055],[.804,1.034],[.832,.973],[.803,.722],[.755,.698]]]],b:[[[[.402,.762],[.397,.583],[.502,.583],[.682,.587],[.699,.566],[.68,.34],[.481,.345],[.391,.345],[.403,0],[.093,0],[.108,.294],[.093,1],[.76,1],[.777,.978],[.757,.753],[.51,.762]]]],p:[{h:[[[.434,.583],[.434,.583],[.502,.583],[.502,.583],[.682,.587],[.682,.587],[.682,.587],[.699,.566],[.699,.566],[.699,.566],[.698,.557],[.68,.34],[.68,.34],[.68,.34],[.511,.344],[.511,.344],[.511,.344],[.497,.376],[.497,.376],[.49,.402],[.448,.537],[.434,.583]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.58,.472],a:.053},{h:[[[.393,.295],[.403,0],[.093,0],[.098,.108],[.209,.233]]],d:[[1,1,1,0,0]],m:[.266,.12],a:.069},{h:[[[.098,.108],[.098,.108],[.108,.294],[.108,.294],[.107,.355],[.107,.355],[.107,.355],[.141,.396],[.141,.396],[.141,.396],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.263,.435],[.361,.575],[.361,.575],[.361,.575],[.397,.593],[.397,.593],[.397,.593],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.434,.583],[.434,.583],[.434,.583],[.448,.537],[.448,.537],[.49,.402],[.497,.376],[.497,.376],[.511,.344],[.511,.344],[.511,.344],[.481,.345],[.481,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.391,.345],[.393,.295],[.393,.295],[.393,.295],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.209,.233],[.098,.108]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.295,.371],a:.084},{h:[[[.368,1],[.368,1],[.76,1],[.76,1],[.76,1],[.777,.978],[.777,.978],[.777,.978],[.76,.787],[.757,.753],[.757,.753],[.757,.753],[.712,.754],[.51,.762],[.51,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.402,.762],[.4,.695],[.4,.695],[.4,.695],[.387,.738],[.387,.738],[.387,.738],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.437,.901],[.368,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.589,.88],a:.087},{h:[[[.4,.695],[.397,.593],[.361,.575],[.263,.435],[.141,.396],[.107,.355],[.093,1],[.368,1],[.437,.901],[.387,.738]]],d:[[1,0,0,0,0,1,1,0,0,0]],m:[.241,.73],a:.164}]},G:{en:.921,k:[[[[.544,.27],[.54,.438],[.565,.485],[.874,.514],[.904,.508],[.926,.487],[.933,.457],[.928,.049],[.918,.017],[.891,-.003],[.706,-.055],[.467,-.072],[.287,-.039],[.142,.043],[.04,.17],[-.017,.337],[-.029,.478],[-.023,.584],[.03,.775],[.077,.854],[.167,.947],[.248,.999],[.378,1.048],[.482,1.066],[.627,1.071],[.782,1.055],[.897,1.023],[.919,1.008],[.933,.958],[.866,.684],[.837,.647],[.765,.647],[.629,.703],[.555,.714],[.48,.71],[.433,.678],[.407,.554],[.407,.435],[.424,.329],[.46,.283]]]],b:[[[[.879,.971],[.813,.697],[.788,.697],[.744,.718],[.69,.741],[.643,.756],[.608,.764],[.558,.769],[.518,.769],[.469,.764],[.439,.755],[.415,.742],[.402,.729],[.385,.706],[.371,.676],[.365,.652],[.357,.609],[.352,.557],[.351,.495],[.352,.432],[.359,.363],[.371,.311],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.515,.216],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.802,.025],[.73,.006],[.694,-.002],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.176,.086],[.15,.111],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.046,.305],[.037,.345],[.031,.388],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.236,.929],[.271,.95],[.309,.967],[.35,.983],[.393,.995],[.439,1.005],[.487,1.011],[.537,1.016],[.623,1.017],[.687,1.013],[.775,1],[.829,.987]]]],p:[{h:[[[.351,.479],[.352,.432],[.359,.363],[.371,.311],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.494,.218],[.43,.174],[.278,.137],[.196,.07],[.176,.086],[.15,.111],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.047,.301],[.057,.323],[.267,.399]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,0,0,0]],m:[.246,.255],a:.085},{h:[[[.595,.439],[.595,.439],[.868,.458],[.878,.459],[.878,.459],[.878,.459],[.873,.323],[.873,.323],[.873,.049],[.873,.049],[.873,.049],[.806,.026],[.806,.026],[.806,.026],[.771,.071],[.771,.071],[.771,.071],[.617,.215],[.617,.215],[.617,.215],[.599,.271],[.599,.271],[.599,.271],[.598,.283],[.595,.439]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.753,.275],a:.093},{h:[[[.494,.218],[.515,.216],[.553,.215],[.6,.221],[.599,.271],[.617,.215],[.771,.071],[.806,.026],[.802,.025],[.73,.006],[.694,-.002],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.196,.07],[.278,.137],[.43,.174]]],d:[[1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.509,.087],a:.094},{h:[[[.375,.683],[.371,.676],[.365,.652],[.357,.609],[.352,.557],[.351,.495],[.351,.479],[.267,.399],[.057,.323],[.047,.301],[.046,.305],[.037,.345],[.031,.388],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.204,.906],[.31,.785],[.369,.693]]],d:[[1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1]],m:[.189,.597],a:.139},{h:[[[.204,.906],[.204,.906],[.236,.929],[.236,.929],[.271,.95],[.271,.95],[.309,.967],[.309,.967],[.35,.983],[.35,.983],[.393,.995],[.393,.995],[.439,1.005],[.439,1.005],[.487,1.011],[.487,1.011],[.537,1.016],[.537,1.016],[.623,1.017],[.623,1.017],[.687,1.013],[.687,1.013],[.775,1],[.775,1],[.829,.987],[.829,.987],[.857,.978],[.879,.971],[.879,.971],[.879,.971],[.813,.697],[.813,.697],[.813,.697],[.788,.697],[.788,.697],[.788,.697],[.744,.718],[.744,.718],[.69,.741],[.69,.741],[.643,.756],[.643,.756],[.623,.76],[.608,.764],[.608,.764],[.558,.769],[.558,.769],[.518,.769],[.518,.769],[.469,.764],[.469,.764],[.469,.764],[.439,.755],[.439,.755],[.439,.755],[.415,.742],[.415,.742],[.415,.742],[.402,.729],[.402,.729],[.402,.729],[.385,.706],[.385,.706],[.385,.706],[.375,.683],[.375,.683],[.375,.683],[.369,.693],[.369,.693],[.31,.784],[.31,.785],[.204,.906]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[.566,.875],a:.152}]},Ğ:{en:.921,k:[[[[.429,1.059],[.361,1.079],[.299,1.115],[.254,1.155],[.206,1.224],[.179,1.303],[.249,1.422],[.269,1.44],[.337,1.446],[.36,1.441],[.425,1.387],[.514,1.369],[.595,1.387],[.656,1.441],[.748,1.44],[.829,1.329],[.834,1.276],[.758,1.154],[.703,1.108],[.627,1.071],[.787,1.054],[.919,1.008],[.933,.958],[.866,.684],[.837,.647],[.788,.642],[.599,.709],[.521,.714],[.448,.697],[.423,.657],[.412,.602],[.414,.372],[.445,.293],[.486,.275],[.544,.27],[.54,.438],[.565,.485],[.874,.514],[.904,.508],[.926,.487],[.933,.457],[.928,.049],[.918,.017],[.891,-.003],[.741,-.048],[.593,-.071],[.464,-.072],[.329,-.052],[.243,-.021],[.142,.043],[.082,.105],[.021,.208],[-.016,.334],[-.029,.481],[-.014,.638],[.03,.775],[.102,.885],[.171,.95],[.29,1.019]]]],b:[[[[.879,.971],[.813,.697],[.788,.697],[.744,.718],[.69,.741],[.643,.756],[.608,.764],[.558,.769],[.518,.769],[.469,.764],[.439,.755],[.415,.742],[.402,.729],[.385,.706],[.371,.676],[.365,.652],[.357,.609],[.352,.557],[.351,.495],[.352,.432],[.359,.363],[.371,.311],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.515,.216],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.802,.025],[.73,.006],[.694,-.002],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.176,.086],[.15,.111],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.046,.305],[.037,.345],[.031,.388],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.236,.929],[.271,.95],[.309,.967],[.35,.983],[.393,.995],[.439,1.005],[.487,1.011],[.537,1.016],[.623,1.017],[.687,1.013],[.775,1],[.829,.987]]],[[[.784,1.298],[.768,1.263],[.739,1.216],[.716,1.19],[.676,1.156],[.631,1.131],[.597,1.119],[.543,1.109],[.504,1.107],[.447,1.111],[.412,1.119],[.38,1.131],[.335,1.156],[.297,1.19],[.275,1.216],[.256,1.247],[.233,1.298],[.295,1.391],[.337,1.391],[.354,1.37],[.375,1.353],[.4,1.338],[.428,1.327],[.469,1.317],[.515,1.314],[.556,1.317],[.594,1.327],[.621,1.338],[.644,1.353],[.664,1.37],[.68,1.391],[.722,1.391]]]],p:[{h:[[[.365,.654],[.365,.652],[.359,.62],[.347,.619],[.202,.565],[.029,.411],[.028,.432],[.026,.479],[.028,.53],[.032,.579],[.039,.626],[.05,.669],[.063,.711],[.079,.749],[.098,.786],[.12,.819],[.145,.851],[.172,.879],[.203,.906],[.205,.907],[.299,.756],[.359,.667]]],d:[[1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1]],m:[.172,.669],a:.083},{h:[[[.372,.31],[.385,.28],[.397,.264],[.41,.25],[.434,.234],[.454,.227],[.476,.221],[.515,.216],[.551,.215],[.574,.142],[.658,.032],[.654,-.008],[.623,-.012],[.587,-.016],[.516,-.019],[.469,-.017],[.424,-.013],[.381,-.007],[.341,.002],[.303,.014],[.268,.028],[.235,.045],[.204,.064],[.176,.086],[.15,.111],[.132,.131],[.254,.219]]],d:[[1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0]],m:[.403,.114],a:.099},{h:[[[.359,.62],[.357,.609],[.352,.557],[.351,.495],[.352,.432],[.359,.363],[.371,.311],[.372,.31],[.254,.219],[.132,.131],[.126,.137],[.105,.167],[.087,.198],[.071,.231],[.057,.267],[.046,.305],[.037,.345],[.031,.388],[.029,.411],[.202,.565],[.347,.619]]],d:[[1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.208,.378],a:.105},{h:[[[.551,.215],[.553,.215],[.6,.221],[.595,.439],[.878,.459],[.873,.323],[.873,.049],[.802,.025],[.73,.006],[.694,-.002],[.654,-.008],[.658,.032],[.574,.142]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.734,.237],a:.119},{h:[[[.205,.907],[.205,.907],[.236,.929],[.236,.929],[.271,.95],[.271,.95],[.309,.967],[.309,.967],[.35,.983],[.35,.983],[.393,.995],[.393,.995],[.439,1.005],[.439,1.005],[.487,1.011],[.487,1.011],[.537,1.016],[.537,1.016],[.623,1.017],[.623,1.017],[.687,1.013],[.687,1.013],[.775,1],[.775,1],[.829,.987],[.829,.987],[.879,.971],[.879,.971],[.879,.971],[.844,.823],[.813,.697],[.813,.697],[.813,.697],[.788,.697],[.788,.697],[.788,.697],[.744,.718],[.744,.718],[.732,.723],[.69,.741],[.69,.741],[.643,.756],[.643,.756],[.608,.764],[.608,.764],[.558,.769],[.558,.769],[.518,.769],[.518,.769],[.469,.764],[.469,.764],[.469,.764],[.439,.755],[.439,.755],[.439,.755],[.415,.742],[.415,.742],[.415,.742],[.402,.729],[.402,.729],[.402,.729],[.385,.706],[.385,.706],[.385,.706],[.371,.676],[.371,.676],[.365,.654],[.365,.654],[.365,.654],[.359,.667],[.359,.667],[.299,.756],[.299,.756],[.205,.907]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[.558,.871],a:.157},{h:[[[.784,1.298],[.768,1.263],[.739,1.216],[.716,1.19],[.676,1.156],[.631,1.131],[.597,1.119],[.543,1.109],[.504,1.107],[.447,1.111],[.412,1.119],[.38,1.131],[.335,1.156],[.297,1.19],[.275,1.216],[.256,1.247],[.233,1.298],[.295,1.391],[.337,1.391],[.354,1.37],[.375,1.353],[.4,1.338],[.428,1.327],[.469,1.317],[.515,1.314],[.556,1.317],[.594,1.327],[.621,1.338],[.644,1.353],[.664,1.37],[.68,1.391],[.722,1.391]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.507,1.247],a:.104}]},H:{en:1.099,k:[[[[.46,.316],[.472,.002],[.445,-.047],[.107,-.055],[.058,-.026],[.067,.295],[.059,1.027],[.107,1.055],[.45,1.047],[.477,.999],[.469,.675],[.569,.673],[.655,.675],[.648,.999],[.675,1.047],[1.046,1.047],[1.074,.999],[1.057,.325],[1.062,-.026],[1.014,-.055],[.675,-.047],[.648,.003],[.663,.317]]]],b:[[[[1.002,.325],[1.014,0],[.703,0],[.719,.294],[.717,.371],[.55,.374],[.406,.369],[.405,.325],[.417,0],[.107,0],[.122,.294],[.107,1],[.422,1],[.413,.621],[.569,.618],[.711,.621],[.703,1],[1.019,1]]]],p:[{h:[[[.703,0],[.703,0],[.703,0],[.703,0],[.717,.262],[.719,.294],[.719,.294],[.719,.294],[.719,.294],[.718,.345],[.718,.345],[.718,.345],[.718,.345],[.718,.345],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.773,.306],[.893,.395],[.893,.395],[.893,.395],[1.004,.41],[1.004,.41],[1.004,.41],[1.002,.325],[1.002,.325],[1.008,.159],[1.008,.159],[1.008,.159],[1.008,.159],[1.014,0],[1.014,0],[1.014,0],[1.014,0],[1.014,0],[.703,0]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.867,.182],a:.108},{h:[[[.121,.276],[.122,.294],[.11,.836],[.251,.72],[.382,.585],[.504,.551],[.441,.435],[.263,.353]]],d:[[1,1,0,0,0,0,0,0]],m:[.25,.533],a:.112},{h:[[[.107,0],[.107,0],[.121,.276],[.121,.276],[.121,.276],[.263,.353],[.263,.353],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.441,.435],[.504,.551],[.504,.551],[.504,.551],[.603,.524],[.603,.524],[.603,.524],[.699,.371],[.699,.371],[.699,.371],[.55,.374],[.55,.374],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.407,.369],[.406,.369],[.406,.369],[.406,.369],[.406,.369],[.406,.369],[.405,.325],[.405,.325],[.413,.114],[.417,0],[.417,0],[.417,0],[.107,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.338,.239],a:.136},{h:[[[.773,.306],[.718,.345],[.717,.371],[.699,.371],[.603,.524],[.504,.551],[.517,.576],[.709,.618],[.793,.735],[.913,.772],[1.013,.864],[1.015,.864],[1.004,.41],[.893,.395]]],d:[[0,1,1,0,0,0,0,0,0,0,1,1,0,0]],m:[.83,.558],a:.138},{h:[[[.11,.836],[.107,1],[.422,1],[.413,.621],[.569,.618],[.711,.621],[.703,1],[1.019,1],[1.015,.864],[1.013,.864],[.913,.772],[.793,.735],[.709,.618],[.517,.576],[.504,.551],[.382,.585],[.251,.72]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0]],m:[.537,.84],a:.178}]},I:{en:.505,k:[[[[.446,.325],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047],[.408,1.055],[.456,1.027]]]],b:[[[[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1]]]],p:[{h:[[[.103,.524],[.093,1],[.182,1],[.152,.897],[.212,.723],[.274,.644],[.109,.526]]],d:[[1,1,0,0,0,0,1]],m:[.152,.748],a:.044},{h:[[[.391,.325],[.396,.181],[.303,.334],[.308,.502],[.285,.63],[.274,.644],[.277,.646],[.351,.751],[.402,.777]]],d:[[1,0,0,0,0,0,0,0,1]],m:[.352,.509],a:.046},{h:[[[.182,1],[.408,1],[.402,.777],[.351,.751],[.277,.646],[.274,.644],[.212,.723],[.152,.897]]],d:[[1,1,0,0,0,0,0,0]],m:[.286,.858],a:.066},{h:[[[.396,.181],[.403,0],[.093,0],[.108,.294],[.103,.524],[.109,.526],[.274,.644],[.285,.63],[.308,.502],[.303,.334]]],d:[[1,1,1,1,1,0,0,0,0,0]],m:[.23,.264],a:.142}]},İ:{en:.505,k:[[[[.142,1.055],[.082,1.106],[.049,1.182],[.047,1.274],[.074,1.355],[.132,1.415],[.198,1.444],[.3,1.447],[.371,1.42],[.407,1.389],[.439,1.337],[.454,1.217],[.422,1.123],[.345,1.055],[.436,1.047],[.463,.999],[.446,.325],[.458,.002],[.432,-.047],[.403,-.055],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047]]]],b:[[[[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1]]],[[[.4,1.249],[.399,1.22],[.394,1.194],[.385,1.171],[.374,1.15],[.35,1.123],[.331,1.109],[.309,1.099],[.285,1.092],[.258,1.089],[.217,1.09],[.193,1.094],[.161,1.107],[.144,1.119],[.123,1.142],[.108,1.172],[.102,1.195],[.099,1.235],[.101,1.263],[.106,1.289],[.12,1.324],[.133,1.343],[.16,1.368],[.18,1.38],[.216,1.392],[.257,1.396],[.295,1.392],[.317,1.386],[.346,1.371],[.37,1.349],[.387,1.321],[.397,1.288]]]],p:[{h:[[[.104,.497],[.093,1],[.123,1],[.178,.834],[.241,.706],[.237,.553],[.239,.544],[.231,.539]]],d:[[1,1,0,0,0,0,0,0]],m:[.156,.712],a:.049},{h:[[[.391,.325],[.403,0],[.38,0],[.335,.212],[.279,.364],[.239,.544],[.377,.634],[.399,.641]]],d:[[1,1,0,0,0,0,0,1]],m:[.342,.383],a:.054},{h:[[[.123,1],[.408,1],[.399,.641],[.377,.634],[.239,.544],[.237,.553],[.241,.706],[.178,.834]]],d:[[1,1,0,0,0,0,0,0]],m:[.292,.82],a:.085},{h:[[[.38,0],[.093,0],[.108,.294],[.104,.497],[.231,.539],[.239,.544],[.279,.364],[.335,.212]]],d:[[1,1,1,0,0,0,0,0]],m:[.213,.228],a:.11},{h:[[[.4,1.249],[.399,1.22],[.394,1.194],[.385,1.171],[.374,1.15],[.35,1.123],[.331,1.109],[.309,1.099],[.285,1.092],[.258,1.089],[.217,1.09],[.193,1.094],[.161,1.107],[.144,1.119],[.123,1.142],[.108,1.172],[.102,1.195],[.099,1.235],[.101,1.263],[.106,1.289],[.12,1.324],[.133,1.343],[.16,1.368],[.18,1.38],[.216,1.392],[.257,1.396],[.295,1.392],[.317,1.386],[.346,1.371],[.37,1.349],[.387,1.321],[.397,1.288]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.25,1.242],a:.075}]},J:{en:.56,k:[[[[.518,1.027],[.51,.152],[.498,.075],[.471,.001],[.424,-.068],[.36,-.123],[.249,-.182],[.125,-.226],[.076,-.217],[-.027,-.014],[-.019,.039],[.098,.13],[.115,.203],[.105,.725],[.006,.727],[-.031,.762],[-.044,.801],[-.032,1.003],[-.003,1.048],[.47,1.055]]]],b:[[[[.453,.329],[.456,.192],[.455,.154],[.451,.119],[.444,.086],[.435,.056],[.423,.028],[.409,.002],[.38,-.034],[.357,-.056],[.331,-.077],[.301,-.096],[.266,-.114],[.227,-.132],[.159,-.157],[.108,-.173],[.028,-.014],[.028,.011],[.057,.026],[.095,.05],[.115,.066],[.132,.083],[.144,.1],[.154,.119],[.162,.139],[.167,.162],[.17,.201],[.17,.298],[.159,.782],[.028,.777],[.011,.798],[.023,1],[.47,1]]]],p:[{h:[[[.453,.329],[.456,.192],[.455,.154],[.451,.119],[.449,.108],[.438,.215],[.383,.324],[.36,.513],[.321,.568],[.328,.575],[.418,.68],[.463,.729]]],d:[[1,1,1,1,0,0,0,0,0,0,0,1]],m:[.414,.475],a:.039},{h:[[[.167,.418],[.159,.782],[.028,.777],[.011,.798],[.023,1],[.155,1],[.17,.976],[.256,.763],[.285,.62],[.321,.568],[.168,.419]]],d:[[1,1,1,1,1,0,0,0,0,0,1]],m:[.163,.757],a:.077},{h:[[[.155,1],[.47,1],[.463,.729],[.418,.68],[.328,.575],[.321,.568],[.285,.62],[.256,.763],[.17,.976]]],d:[[1,1,0,0,0,0,0,0,0]],m:[.34,.834],a:.086},{h:[[[.449,.108],[.444,.086],[.435,.056],[.423,.028],[.409,.002],[.38,-.034],[.357,-.056],[.331,-.077],[.301,-.096],[.266,-.114],[.227,-.132],[.159,-.157],[.108,-.173],[.028,-.014],[.028,.011],[.057,.026],[.095,.05],[.115,.066],[.132,.083],[.144,.1],[.154,.119],[.162,.139],[.167,.162],[.17,.201],[.17,.298],[.167,.418],[.168,.419],[.321,.568],[.36,.513],[.383,.324],[.438,.215]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.262,.156],a:.169}]},K:{en:.971,k:[[[[.449,.245],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.045,1.027],[.093,1.055],[.436,1.047],[.463,.999],[.457,.784],[.612,1.047],[.641,1.055],[.997,1.047],[1.017,1.027],[1.016,.971],[.741,.528],[1.044,.098],[1.054,.057],[1.035,-.007],[1.006,-.023],[.815,-.058],[.693,-.073],[.66,-.067],[.605,-.027]]]],b:[[[[1,.065],[.995,.031],[.899,.012],[.806,-.004],[.686,-.019],[.652,0],[.509,.25],[.394,.459],[.391,.325],[.403,0],[.093,0],[.108,.294],[.093,1],[.408,1],[.397,.583],[.589,.892],[.641,1],[.969,1],[.675,.527],[.764,.392],[.828,.3],[.894,.207]]]],p:[{h:[[[.104,.491],[.104,.491],[.198,.614],[.198,.614],[.302,.735],[.302,.735],[.302,.735],[.365,.767],[.402,.786],[.402,.786],[.402,.786],[.397,.586],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.397,.583],[.399,.585],[.399,.585],[.399,.585],[.507,.47],[.507,.47],[.507,.47],[.444,.424],[.444,.424],[.444,.424],[.416,.418],[.416,.418],[.416,.418],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.394,.459],[.393,.414],[.393,.414],[.393,.414],[.206,.374],[.206,.374],[.206,.374],[.206,.374],[.11,.322],[.11,.322],[.11,.322],[.108,.321],[.108,.321],[.108,.321],[.104,.491]]],d:[[1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1]],m:[.288,.53],a:.094},{h:[[[.093,1],[.093,1],[.408,1],[.408,1],[.408,1],[.402,.786],[.402,.786],[.402,.786],[.365,.767],[.302,.735],[.302,.735],[.302,.735],[.302,.735],[.302,.735],[.198,.614],[.198,.614],[.104,.491],[.104,.491],[.104,.491],[.093,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1]],m:[.228,.821],a:.103},{h:[[[.393,.414],[.391,.325],[.403,0],[.093,0],[.108,.294],[.108,.321],[.11,.322],[.206,.374]]],d:[[1,1,1,1,1,1,0,0]],m:[.254,.187],a:.111},{h:[[[.399,.585],[.399,.585],[.589,.892],[.589,.892],[.631,.978],[.641,1],[.641,1],[.641,1],[.969,1],[.969,1],[.969,1],[.714,.589],[.714,.589],[.714,.589],[.631,.561],[.631,.561],[.631,.561],[.631,.561],[.507,.47],[.507,.47],[.507,.47],[.399,.585]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.667,.767],a:.146},{h:[[[.416,.418],[.416,.418],[.444,.424],[.444,.424],[.444,.424],[.444,.424],[.444,.424],[.507,.47],[.631,.561],[.631,.561],[.631,.561],[.714,.589],[.714,.589],[.714,.589],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.675,.527],[.764,.392],[.764,.392],[.828,.3],[.828,.3],[.894,.207],[.894,.207],[1,.065],[1,.065],[1,.065],[.995,.031],[.995,.031],[.995,.031],[.899,.012],[.899,.012],[.806,-.004],[.806,-.004],[.705,-.016],[.686,-.019],[.686,-.019],[.686,-.019],[.652,-0],[.652,0],[.652,0],[.509,.25],[.509,.25],[.416,.418]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.697,.245],a:.174}]},L:{en:.699,k:[[[[.742,.266],[.753,.227],[.735,-.004],[.706,-.048],[.085,-.055],[.036,-.026],[.045,.295],[.03,.999],[.057,1.047],[.4,1.055],[.448,1.027],[.439,.308],[.682,.308],[.706,.303]]]],b:[[[[.699,.232],[.68,0],[.085,0],[.1,.294],[.085,1],[.4,1],[.383,.325],[.386,.253],[.682,.253]]]],p:[{h:[[[.699,.232],[.68,0],[.449,0],[.458,.103],[.426,.248],[.423,.253],[.682,.253]]],d:[[1,1,0,0,1,1,1]],m:[.568,.13],a:.062},{h:[[[.171,1],[.4,1],[.39,.577],[.314,.555],[.299,.542],[.29,.689],[.225,.824],[.175,.972]]],d:[[1,1,0,0,0,0,0,0]],m:[.312,.82],a:.066},{h:[[[.085,0],[.085,0],[.089,.085],[.089,.085],[.089,.085],[.126,.122],[.126,.122],[.126,.122],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.254,.128],[.316,.269],[.316,.269],[.316,.269],[.371,.321],[.384,.333],[.384,.333],[.384,.333],[.383,.325],[.383,.325],[.384,.304],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.254],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.386,.253],[.423,.253],[.423,.253],[.423,.253],[.426,.248],[.426,.248],[.426,.248],[.458,.103],[.458,.103],[.458,.103],[.449,0],[.449,0],[.449,0],[.085,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.303,.108],a:.069},{h:[[[.089,.085],[.089,.085],[.1,.294],[.1,.294],[.098,.384],[.098,.384],[.098,.384],[.137,.397],[.137,.397],[.137,.397],[.137,.397],[.137,.397],[.299,.542],[.314,.555],[.314,.555],[.314,.555],[.39,.577],[.39,.577],[.39,.577],[.384,.333],[.384,.333],[.384,.333],[.371,.321],[.316,.269],[.316,.269],[.316,.269],[.316,.269],[.316,.269],[.254,.128],[.254,.128],[.254,.128],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.126,.122],[.089,.085]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.24,.331],a:.088},{h:[[[.098,.384],[.085,1],[.171,1],[.175,.972],[.225,.824],[.29,.689],[.299,.542],[.137,.397]]],d:[[1,1,0,0,0,0,0,0]],m:[.172,.686],a:.089}]},M:{en:1.246,k:[[[[.368,.309],[.345,-.029],[.298,-.055],[.011,-.047],[-.009,-.024],[-.015,.005],[.092,1.031],[.138,1.055],[.519,1.049],[.548,1.011],[.624,.678],[.71,1.012],[.74,1.05],[1.116,1.055],[1.162,1.03],[1.251,.004],[1.245,-.025],[1.225,-.047],[.924,-.055],[.877,-.028],[.86,.327],[.772,.076],[.752,.049],[.72,.039],[.487,.039],[.454,.05],[.434,.079]]]],b:[[[[1.196,0],[.924,0],[.917,.303],[.9,.555],[.881,.555],[.72,.094],[.487,.094],[.354,.555],[.335,.555],[.314,.332],[.298,0],[.04,0],[.138,1],[.495,1],[.524,.858],[.612,.495],[.631,.495],[.728,.847],[.764,1],[1.116,1]]]],p:[{h:[[[.831,.413],[.72,.094],[.487,.094],[.463,.177],[.492,.197],[.573,.31],[.724,.479],[.75,.489],[.783,.478]]],d:[[1,1,1,0,0,0,0,0,0]],m:[.662,.261],a:.082},{h:[[[.085,.465],[.085,.465],[.138,1],[.138,1],[.138,1],[.495,1],[.495,1],[.495,1],[.524,.858],[.524,.858],[.535,.812],[.535,.812],[.535,.812],[.504,.783],[.433,.716],[.433,.716],[.433,.716],[.297,.639],[.297,.639],[.297,.639],[.134,.498],[.134,.498],[.086,.465]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1]],m:[.286,.8],a:.146},{h:[[[.9,.553],[.9,.553],[1.089,.667],[1.089,.667],[1.14,.7],[1.14,.7],[1.14,.7],[1.196,0],[1.196,0],[1.196,0],[.924,0],[.924,0],[.924,0],[.917,.299],[.917,.303],[.917,.303],[.9,.553]]],d:[[1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[1.047,.31],a:.162},{h:[[[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.728,.847],[.728,.847],[.728,.847],[.728,.847],[.756,.966],[.764,1],[.764,1],[.764,1],[.764,1],[.764,1],[1.116,1],[1.116,1],[1.116,1],[1.116,1],[1.116,1],[1.14,.7],[1.14,.7],[1.14,.7],[1.14,.7],[1.14,.7],[1.089,.667],[1.089,.667],[1.089,.667],[1.089,.667],[.9,.553],[.9,.553],[.9,.553],[.9,.553],[.9,.553],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.9,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.899,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.881,.555],[.876,.54],[.876,.54],[.876,.54],[.876,.54],[.831,.413],[.831,.413],[.831,.413],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.783,.478],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.639,.526]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.894,.758],a:.188},{h:[[[.04,0],[.04,0],[.085,.465],[.085,.465],[.085,.465],[.085,.465],[.086,.465],[.134,.498],[.134,.498],[.134,.498],[.134,.498],[.297,.639],[.297,.639],[.297,.639],[.297,.639],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.433,.716],[.504,.783],[.535,.812],[.535,.812],[.535,.812],[.535,.812],[.535,.812],[.588,.592],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.612,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.631,.495],[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.639,.526],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.75,.489],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.724,.479],[.573,.31],[.573,.31],[.573,.31],[.573,.31],[.492,.197],[.492,.197],[.492,.197],[.492,.197],[.492,.197],[.463,.177],[.463,.177],[.463,.177],[.463,.177],[.463,.177],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.354,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.335,.555],[.314,.332],[.314,.332],[.314,.332],[.314,.332],[.302,.07],[.302,.07],[.302,.07],[.302,.07],[.298,0],[.298,0],[.298,0],[.158,0],[.158,-0],[.158,0],[.158,0],[.04,0],[.04,0],[.04,0]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.336,.382],a:.256}]},N:{en:1.097,k:[[[[.417,.349],[.422,-.026],[.374,-.055],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.458,1.047],[.671,.659],[.672,1.015],[.717,1.044],[1.031,1.055],[1.052,1.034],[1.06,1.005],[1.043,.326],[1.048,-.026],[1,-.055],[.635,-.047]]]],b:[[[[.988,.326],[1,0],[.663,0],[.382,.535],[.363,.535],[.362,.362],[.374,0],[.093,0],[.108,.294],[.093,1],[.43,1],[.711,.465],[.73,.465],[.72,.989],[1.005,1.006]]]],p:[{h:[[[.547,.22],[.504,.301],[.533,.318],[.693,.45],[.717,.465],[.73,.465],[.729,.473],[.847,.547],[.937,.637],[.996,.677],[.991,.447],[.967,.431],[.866,.394],[.666,.296]]],d:[[1,0,0,0,1,1,0,0,0,1,0,0,0,0]],m:[.79,.435],a:.073},{h:[[[.729,.473],[.72,.989],[1.005,1.006],[.996,.677],[.937,.637],[.847,.547]]],d:[[1,1,1,0,0,0]],m:[.852,.782],a:.118},{h:[[[.988,.326],[1,0],[.663,0],[.547,.22],[.666,.296],[.866,.394],[.967,.431],[.991,.447]]],d:[[1,1,1,0,0,0,0,1]],m:[.813,.185],a:.14},{h:[[[.504,.301],[.382,.535],[.38,.535],[.33,.639],[.242,.74],[.156,.924],[.121,1],[.43,1],[.711,.465],[.717,.465],[.693,.45],[.533,.318]]],d:[[1,1,0,0,0,0,1,1,1,0,0,0]],m:[.431,.694],a:.189},{h:[[[.093,1],[.093,1],[.093,1],[.093,1],[.121,1],[.121,1],[.121,1],[.121,1],[.121,1],[.156,.924],[.156,.924],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.242,.74],[.33,.639],[.33,.639],[.33,.639],[.33,.639],[.33,.639],[.38,.535],[.38,.535],[.38,.535],[.38,.535],[.38,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.363,.535],[.362,.362],[.362,.362],[.362,.362],[.362,.362],[.366,.224],[.37,.123],[.37,.123],[.37,.123],[.37,.123],[.374,0],[.374,0],[.374,0],[.093,0],[.093,0],[.093,0],[.094,.018],[.094,.018],[.094,.018],[.094,.018],[.097,.079],[.108,.294],[.108,.294],[.108,.294],[.108,.294],[.093,1]]],d:[[1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.221,.404],a:.208}]},O:{en:1.009,k:[[[[1.037,.473],[1.016,.325],[.986,.233],[.922,.122],[.86,.054],[.757,-.016],[.67,-.049],[.534,-.072],[.394,-.068],[.306,-.05],[.199,-.003],[.131,.048],[.057,.137],[.017,.215],[-.017,.337],[-.028,.434],[-.023,.585],[-.006,.684],[.04,.808],[.09,.885],[.179,.972],[.257,1.019],[.38,1.059],[.479,1.072],[.615,1.068],[.703,1.05],[.81,1.004],[.932,.894],[.975,.826],[1.017,.712],[1.033,.62]],[[.416,.655],[.412,.381],[.438,.288],[.482,.267],[.567,.275],[.596,.337],[.603,.506],[.588,.652],[.561,.703],[.499,.716],[.432,.697]]]],b:[[[[.982,.475],[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.616,-.006],[.574,-.013],[.529,-.017],[.482,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.983,.526]],[[.351,.499],[.354,.411],[.358,.375],[.365,.329],[.375,.293],[.384,.273],[.394,.256],[.405,.242],[.419,.231],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.657,.403],[.658,.507],[.652,.607],[.642,.665],[.634,.689],[.626,.709],[.616,.726],[.604,.739],[.59,.75],[.566,.762],[.535,.769],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.361,.666],[.353,.597]]]],p:[{h:[[[.982,.475],[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.631,-.002],[.548,.078],[.521,.109],[.561,.157],[.761,.248],[.787,.404],[.891,.456],[.982,.567],[.983,.526]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1]],m:[.788,.23],a:.099},{h:[[[.094,.184],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.093,.788],[.095,.771],[.22,.636],[.339,.505],[.332,.501],[.244,.409],[.171,.266]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0]],m:[.142,.486],a:.1},{h:[[[.094,.184],[.094,.184],[.094,.184],[.094,.184],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.171,.266],[.244,.409],[.244,.409],[.244,.409],[.244,.409],[.244,.409],[.332,.501],[.332,.501],[.332,.501],[.332,.501],[.332,.501],[.339,.505],[.351,.51],[.351,.51],[.351,.51],[.351,.51],[.351,.51],[.351,.499],[.351,.499],[.351,.499],[.351,.499],[.351,.492],[.354,.411],[.354,.411],[.354,.411],[.354,.411],[.358,.375],[.358,.375],[.358,.375],[.358,.375],[.365,.329],[.365,.329],[.365,.329],[.365,.329],[.375,.293],[.375,.293],[.375,.293],[.375,.293],[.383,.273],[.383,.273],[.384,.273],[.384,.273],[.394,.256],[.394,.256],[.394,.256],[.394,.256],[.394,.256],[.394,.256],[.405,.242],[.405,.242],[.405,.242],[.405,.242],[.405,.242],[.405,.242],[.419,.231],[.419,.231],[.419,.231],[.419,.231],[.419,.231],[.419,.231],[.423,.23],[.423,.23],[.423,.23],[.423,.23],[.423,.23],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.425,.219],[.521,.109],[.521,.109],[.521,.109],[.548,.078],[.548,.078],[.631,-.002],[.631,-.002],[.631,-.002],[.616,-.006],[.616,-.006],[.574,-.013],[.574,-.013],[.529,-.017],[.529,-.017],[.482,-.019],[.482,-.019],[.44,-.017],[.44,-.017],[.428,-.016],[.428,-.016],[.428,-.016],[.428,-.016],[.399,-.013],[.399,-.013],[.399,-.013],[.399,-.013],[.36,-.007],[.36,-.007],[.36,-.007],[.36,-.007],[.324,.002],[.324,.002],[.324,.002],[.324,.002],[.289,.014],[.289,.014],[.289,.014],[.289,.014],[.256,.028],[.256,.028],[.256,.028],[.256,.028],[.226,.045],[.226,.045],[.226,.045],[.226,.045],[.197,.065],[.197,.065],[.197,.065],[.197,.065],[.17,.087],[.17,.087],[.17,.087],[.17,.087],[.145,.112],[.145,.112],[.145,.112],[.145,.112],[.123,.139],[.123,.139],[.123,.139],[.123,.139],[.102,.169],[.102,.169],[.102,.169],[.102,.169],[.094,.184]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.33,.176],a:.122},{h:[[[.521,.109],[.425,.219],[.423,.23],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.657,.403],[.658,.507],[.652,.607],[.642,.665],[.634,.689],[.626,.709],[.616,.726],[.614,.727],[.71,.769],[.764,.926],[.789,.951],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.982,.567],[.891,.456],[.787,.404],[.761,.248],[.561,.157]]],d:[[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.769,.564],a:.167},{h:[[[.093,.788],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.789,.951],[.764,.926],[.71,.769],[.614,.727],[.604,.739],[.59,.75],[.566,.762],[.535,.769],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.361,.666],[.353,.597],[.351,.51],[.339,.505],[.22,.636],[.095,.771]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.421,.834],a:.176}]},Ö:{en:1.009,k:[[[[.372,1.058],[.272,1.071],[.221,1.103],[.19,1.145],[.172,1.2],[.172,1.277],[.184,1.323],[.226,1.384],[.279,1.418],[.358,1.434],[.439,1.419],[.508,1.366],[.55,1.404],[.623,1.431],[.695,1.431],[.763,1.406],[.805,1.368],[.832,1.314],[.834,1.199],[.783,1.106],[.735,1.073],[.673,1.058],[.81,1.004],[.903,.929],[.972,.83],[1.017,.712],[1.033,.62],[1.037,.47],[1.016,.325],[.986,.233],[.922,.122],[.86,.054],[.757,-.016],[.67,-.049],[.579,-.068],[.434,-.072],[.31,-.051],[.23,-.02],[.162,.023],[.08,.104],[.035,.177],[-.008,.293],[-.027,.431],[-.023,.585],[-.006,.684],[.04,.808],[.09,.885],[.179,.972],[.257,1.019]],[[.406,.477],[.421,.329],[.444,.282],[.51,.265],[.575,.281],[.596,.337],[.603,.506],[.588,.652],[.561,.703],[.499,.716],[.432,.697],[.414,.645]]]],b:[[[[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.616,-.006],[.574,-.013],[.529,-.017],[.482,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.983,.526],[.982,.475]],[[.351,.475],[.358,.375],[.368,.316],[.375,.293],[.384,.273],[.394,.256],[.405,.242],[.419,.231],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.657,.403],[.658,.507],[.652,.607],[.642,.665],[.634,.689],[.626,.709],[.616,.726],[.604,.739],[.59,.75],[.566,.762],[.535,.769],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.367,.687],[.359,.654],[.352,.58]]],[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]]],p:[{h:[[[.106,.163],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.036,.355],[.103,.381],[.161,.513],[.316,.677],[.37,.696],[.367,.687],[.359,.654],[.352,.58],[.351,.475],[.358,.375],[.359,.369],[.231,.191],[.107,.163]]],d:[[1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,0,0,1]],m:[.221,.397],a:.096},{h:[[[.978,.426],[.971,.38],[.962,.337],[.95,.295],[.936,.256],[.919,.22],[.899,.185],[.877,.153],[.852,.124],[.825,.097],[.808,.082],[.806,.132],[.761,.251],[.652,.346],[.657,.403],[.658,.507],[.655,.56],[.78,.603],[.97,.67],[.972,.657],[.978,.615],[.982,.571],[.983,.526],[.982,.475]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,0,0,1,1,1,1,1,1]],m:[.829,.414],a:.125},{h:[[[.456,1.015],[.456,1.015],[.48,1.017],[.48,1.017],[.527,1.019],[.527,1.019],[.57,1.017],[.57,1.017],[.61,1.013],[.61,1.013],[.649,1.007],[.649,1.007],[.686,.998],[.686,.998],[.72,.986],[.72,.986],[.75,.974],[.753,.972],[.753,.972],[.784,.955],[.784,.955],[.812,.936],[.812,.936],[.839,.914],[.839,.914],[.864,.889],[.864,.889],[.887,.863],[.887,.863],[.907,.834],[.907,.834],[.925,.803],[.925,.803],[.94,.769],[.94,.769],[.953,.734],[.953,.734],[.964,.697],[.964,.697],[.97,.67],[.97,.67],[.97,.67],[.78,.603],[.655,.56],[.655,.56],[.655,.56],[.652,.607],[.652,.607],[.642,.665],[.642,.665],[.634,.688],[.634,.689],[.626,.709],[.626,.709],[.616,.726],[.616,.726],[.616,.726],[.604,.739],[.604,.739],[.604,.739],[.59,.75],[.59,.75],[.59,.75],[.566,.762],[.566,.762],[.566,.762],[.535,.769],[.535,.769],[.535,.769],[.501,.771],[.499,.771],[.499,.771],[.499,.771],[.499,.771],[.499,.771],[.505,.893],[.505,.893],[.505,.893],[.505,.893],[.505,.893],[.456,1.015]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.712,.807],a:.138},{h:[[[.036,.355],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.456,1.015],[.505,.893],[.499,.771],[.466,.769],[.437,.764],[.415,.754],[.396,.741],[.386,.729],[.373,.706],[.37,.696],[.316,.677],[.161,.513],[.103,.381]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,0,0,0,0]],m:[.243,.741],a:.151},{h:[[[.808,.082],[.796,.072],[.764,.051],[.73,.033],[.695,.017],[.656,.004],[.616,-.006],[.574,-.013],[.529,-.017],[.482,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.106,.163],[.107,.163],[.231,.191],[.359,.369],[.368,.316],[.375,.293],[.384,.273],[.394,.256],[.405,.242],[.419,.231],[.444,.22],[.474,.213],[.51,.21],[.544,.212],[.572,.218],[.595,.227],[.613,.241],[.623,.253],[.636,.276],[.642,.295],[.65,.328],[.652,.346],[.761,.251],[.806,.132]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.486,.134],a:.153},{h:[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.355,1.245],a:.057},{h:[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.654,1.245],a:.057}]},P:{en:.917,k:[[[[.971,.66],[.939,.507],[.893,.422],[.828,.35],[.747,.294],[.658,.256],[.528,.23],[.45,.229],[.458,.002],[.432,-.047],[.093,-.055],[.044,-.026],[.053,.295],[.038,.999],[.065,1.047],[.6,1.056],[.764,1.022],[.844,.975],[.922,.887],[.961,.784]],[[.537,.663],[.514,.717],[.456,.731],[.452,.557],[.497,.555],[.513,.569],[.532,.604]]]],b:[[[[.916,.66],[.912,.614],[.903,.571],[.889,.531],[.871,.492],[.849,.456],[.823,.423],[.794,.393],[.76,.367],[.723,.344],[.683,.324],[.639,.307],[.594,.295],[.52,.285],[.393,.283],[.403,0],[.093,0],[.108,.294],[.093,1],[.6,1.001],[.661,.994],[.716,.981],[.741,.972],[.765,.961],[.807,.935],[.843,.902],[.872,.863],[.894,.819],[.908,.769],[.916,.713]],[[.592,.665],[.587,.701],[.576,.73],[.566,.745],[.545,.763],[.518,.776],[.484,.784],[.457,.787],[.402,.782],[.396,.505],[.512,.499],[.535,.514],[.554,.532],[.564,.545],[.58,.574],[.585,.591],[.59,.62]]]],p:[{h:[[[.589,.613],[.589,.613],[.59,.62],[.59,.62],[.59,.62],[.591,.651],[.591,.651],[.591,.651],[.678,.702],[.678,.702],[.678,.702],[.678,.702],[.784,.807],[.784,.807],[.867,.87],[.867,.87],[.867,.87],[.872,.863],[.872,.863],[.872,.863],[.894,.819],[.894,.819],[.894,.819],[.908,.769],[.908,.769],[.908,.769],[.916,.713],[.916,.713],[.916,.66],[.916,.66],[.912,.614],[.912,.614],[.903,.571],[.903,.571],[.889,.531],[.889,.531],[.871,.492],[.871,.492],[.871,.492],[.852,.46],[.852,.46],[.852,.46],[.85,.461],[.815,.491],[.815,.491],[.815,.491],[.815,.491],[.621,.57],[.621,.57],[.621,.57],[.589,.613]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.786,.653],a:.076},{h:[[[.852,.46],[.849,.456],[.823,.423],[.794,.393],[.76,.367],[.723,.344],[.683,.324],[.639,.307],[.594,.295],[.52,.285],[.393,.283],[.403,0],[.093,0],[.1,.133],[.195,.208],[.312,.253],[.508,.374],[.636,.409],[.832,.435],[.85,.461]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1]],m:[.374,.191],a:.099},{h:[[[.85,.461],[.832,.435],[.636,.409],[.508,.374],[.312,.253],[.195,.208],[.1,.133],[.108,.294],[.107,.343],[.121,.361],[.317,.451],[.396,.523],[.396,.505],[.512,.499],[.535,.514],[.554,.532],[.564,.545],[.58,.574],[.585,.591],[.589,.613],[.621,.57],[.815,.491]]],d:[[1,0,0,0,0,0,1,1,0,0,0,1,1,1,1,1,1,1,1,0,0,0]],m:[.42,.393],a:.117},{h:[[[.107,.343],[.093,.979],[.207,.895],[.355,.79],[.401,.766],[.396,.523],[.317,.451],[.121,.361]]],d:[[1,0,0,0,1,0,0,0]],m:[.228,.651],a:.132},{h:[[[.591,.651],[.592,.665],[.587,.701],[.576,.73],[.566,.745],[.545,.763],[.518,.776],[.484,.784],[.457,.787],[.402,.782],[.401,.766],[.355,.79],[.207,.895],[.093,.979],[.093,1],[.6,1.001],[.661,.994],[.716,.981],[.741,.972],[.765,.961],[.807,.935],[.843,.902],[.867,.87],[.784,.807],[.678,.702]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.517,.881],a:.142}]},R:{en:.975,k:[[[[.825,.383],[1.018,.105],[1.024,.031],[1.011,.003],[.984,-.014],[.821,-.054],[.642,-.071],[.579,-.017],[.46,.243],[.45,.243],[.458,.002],[.431,-.047],[.064,-.047],[.038,.003],[.053,.295],[.045,1.027],[.093,1.055],[.634,1.053],[.758,1.025],[.859,.966],[.917,.902],[.947,.843],[.969,.755],[.972,.669],[.959,.59],[.93,.515],[.886,.446]],[[.456,.731],[.452,.576],[.496,.574],[.53,.612],[.535,.685],[.513,.72]]]],b:[[[[.969,.039],[.906,.021],[.813,0],[.751,-.01],[.658,-.019],[.629,.006],[.547,.181],[.496,.298],[.393,.298],[.403,0],[.093,0],[.108,.294],[.093,1],[.567,1.002],[.632,.998],[.69,.989],[.742,.973],[.787,.951],[.827,.922],[.844,.905],[.873,.868],[.895,.825],[.903,.801],[.914,.75],[.917,.722],[.918,.675],[.914,.641],[.907,.607],[.896,.574],[.882,.543],[.865,.512],[.844,.483],[.809,.442],[.781,.417],[.751,.394],[.862,.227],[.974,.073]],[[.402,.782],[.396,.524],[.509,.518],[.532,.531],[.558,.553],[.572,.572],[.582,.594],[.59,.63],[.592,.662],[.589,.696],[.581,.724],[.566,.747],[.554,.759],[.538,.769],[.519,.777],[.497,.782],[.457,.787]]]],p:[{h:[[[.108,.32],[.099,.694],[.192,.672],[.26,.699],[.347,.544],[.437,.464],[.426,.46],[.25,.347]]],d:[[1,0,0,0,0,0,0,0]],m:[.225,.507],a:.082},{h:[[[.093,1],[.093,1],[.106,1],[.567,1.002],[.567,1.002],[.632,.998],[.632,.998],[.69,.989],[.69,.989],[.742,.973],[.742,.973],[.742,.973],[.766,.961],[.766,.961],[.766,.961],[.726,.958],[.726,.958],[.726,.958],[.726,.958],[.576,.899],[.576,.899],[.576,.899],[.576,.899],[.576,.899],[.482,.804],[.482,.804],[.482,.804],[.445,.786],[.445,.786],[.445,.786],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.402,.782],[.401,.765],[.401,.765],[.401,.765],[.292,.711],[.292,.711],[.26,.699],[.192,.672],[.192,.672],[.192,.672],[.099,.694],[.099,.694],[.099,.694],[.093,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1]],m:[.329,.874],a:.131},{h:[[[.752,-.009],[.751,-.01],[.658,-.019],[.629,.006],[.547,.181],[.496,.298],[.393,.298],[.403,0],[.093,0],[.108,.294],[.108,.32],[.25,.347],[.426,.46],[.437,.464],[.451,.452],[.506,.314],[.57,.192],[.7,.062]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0]],m:[.324,.187],a:.14},{h:[[[.766,.961],[.787,.951],[.827,.922],[.844,.905],[.873,.868],[.895,.825],[.903,.801],[.914,.75],[.917,.722],[.918,.675],[.916,.66],[.807,.615],[.618,.572],[.536,.503],[.437,.464],[.347,.544],[.26,.699],[.292,.711],[.401,.765],[.396,.524],[.509,.518],[.532,.531],[.558,.553],[.572,.572],[.582,.594],[.59,.63],[.592,.662],[.589,.696],[.581,.724],[.566,.747],[.554,.759],[.538,.769],[.519,.777],[.497,.782],[.457,.787],[.445,.786],[.482,.804],[.576,.899],[.726,.958]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]],m:[.654,.737],a:.14},{h:[[[.969,.039],[.906,.021],[.813,0],[.752,-.009],[.7,.062],[.57,.192],[.506,.314],[.451,.452],[.437,.464],[.536,.503],[.618,.572],[.807,.615],[.916,.66],[.914,.641],[.907,.607],[.896,.574],[.882,.543],[.865,.512],[.844,.483],[.809,.442],[.781,.417],[.751,.394],[.862,.227],[.974,.073]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.715,.317],a:.181}]},S:{en:.816,k:[[[[.413,.267],[.148,.405],[.044,.513],[.018,.57],[.002,.671],[.011,.76],[.04,.841],[.079,.902],[.14,.965],[.215,1.014],[.303,1.05],[.422,1.072],[.562,1.069],[.78,1.017],[.815,.98],[.816,.954],[.755,.678],[.666,.639],[.534,.701],[.427,.724],[.686,.59],[.745,.54],[.796,.473],[.83,.381],[.833,.278],[.811,.188],[.76,.097],[.699,.035],[.623,-.014],[.534,-.05],[.436,-.069],[.322,-.073],[.12,-.044],[.012,-.013],[-.024,.023],[.018,.318],[.027,.34],[.075,.375],[.105,.383],[.134,.373],[.304,.283]]]],b:[[[[.762,.964],[.713,.713],[.669,.694],[.618,.723],[.554,.753],[.494,.772],[.447,.78],[.413,.778],[.387,.769],[.375,.761],[.369,.754],[.364,.743],[.362,.734],[.363,.718],[.367,.707],[.373,.697],[.387,.684],[.436,.655],[.578,.587],[.652,.546],[.684,.522],[.703,.504],[.73,.473],[.747,.449],[.766,.411],[.777,.367],[.781,.318],[.778,.281],[.772,.246],[.762,.212],[.739,.163],[.718,.133],[.694,.105],[.666,.079],[.635,.056],[.6,.036],[.562,.018],[.521,.003],[.478,-.007],[.432,-.015],[.384,-.018],[.327,-.018],[.23,-.009],[.13,.01],[.028,.04],[.073,.309],[.104,.328],[.162,.288],[.224,.255],[.287,.23],[.343,.215],[.391,.21],[.415,.212],[.434,.215],[.45,.222],[.461,.231],[.468,.241],[.473,.257],[.472,.274],[.468,.286],[.461,.297],[.446,.311],[.396,.341],[.255,.407],[.182,.448],[.151,.472],[.132,.49],[.106,.521],[.09,.544],[.072,.583],[.061,.627],[.057,.675],[.059,.714],[.066,.75],[.076,.785],[.091,.819],[.121,.866],[.145,.895],[.173,.921],[.204,.944],[.238,.964],[.276,.982],[.316,.997],[.379,1.011],[.424,1.017],[.471,1.019],[.559,1.014],[.646,.999],[.704,.984]]]],p:[{h:[[[.626,.56],[.652,.546],[.684,.522],[.703,.504],[.73,.473],[.747,.449],[.766,.411],[.777,.367],[.781,.318],[.778,.281],[.772,.246],[.762,.212],[.739,.163],[.718,.133],[.694,.105],[.666,.079],[.635,.056],[.626,.051],[.618,.182],[.564,.34],[.556,.503],[.587,.546]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0]],m:[.666,.33],a:.075},{h:[[[.351,1.005],[.351,1.005],[.379,1.011],[.379,1.011],[.424,1.017],[.424,1.017],[.471,1.019],[.471,1.019],[.559,1.014],[.559,1.014],[.562,1.013],[.646,.999],[.646,.999],[.704,.984],[.704,.984],[.762,.964],[.762,.964],[.762,.964],[.713,.713],[.713,.713],[.713,.713],[.669,.694],[.669,.694],[.669,.694],[.618,.723],[.618,.723],[.554,.753],[.554,.753],[.494,.772],[.494,.772],[.494,.772],[.447,.78],[.447,.78],[.447,.78],[.413,.778],[.413,.778],[.413,.778],[.413,.778],[.4,.774],[.4,.774],[.4,.774],[.402,.786],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.417,.942],[.351,1.005]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.575,.877],a:.089},{h:[[[.136,.486],[.136,.486],[.195,.53],[.195,.53],[.195,.53],[.195,.53],[.195,.53],[.255,.636],[.255,.636],[.255,.636],[.368,.752],[.368,.752],[.368,.752],[.364,.743],[.364,.743],[.364,.743],[.364,.743],[.362,.734],[.362,.734],[.362,.734],[.362,.734],[.363,.718],[.363,.718],[.363,.718],[.363,.718],[.367,.707],[.367,.707],[.367,.707],[.373,.697],[.373,.697],[.373,.697],[.387,.684],[.387,.684],[.387,.684],[.425,.662],[.436,.655],[.436,.655],[.578,.587],[.578,.587],[.626,.56],[.626,.56],[.626,.56],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.587,.546],[.556,.503],[.491,.41],[.491,.41],[.491,.41],[.392,.343],[.392,.343],[.392,.343],[.255,.407],[.255,.407],[.182,.448],[.182,.448],[.151,.472],[.151,.472],[.136,.486]]],d:[[1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1]],m:[.373,.525],a:.096},{h:[[[.136,.486],[.136,.486],[.132,.49],[.132,.49],[.106,.521],[.106,.521],[.09,.544],[.09,.544],[.09,.544],[.072,.583],[.072,.583],[.072,.583],[.061,.627],[.061,.627],[.061,.627],[.057,.675],[.057,.675],[.059,.714],[.059,.714],[.066,.75],[.066,.75],[.076,.785],[.076,.785],[.091,.819],[.091,.819],[.091,.819],[.121,.866],[.121,.866],[.145,.895],[.145,.895],[.173,.921],[.173,.921],[.204,.944],[.204,.944],[.238,.964],[.238,.964],[.276,.982],[.276,.982],[.315,.997],[.316,.997],[.351,1.005],[.351,1.005],[.351,1.005],[.417,.942],[.417,.942],[.417,.942],[.402,.786],[.4,.774],[.4,.774],[.4,.774],[.387,.769],[.387,.769],[.387,.769],[.387,.769],[.381,.765],[.375,.761],[.375,.761],[.375,.761],[.369,.754],[.369,.754],[.369,.754],[.369,.754],[.368,.752],[.368,.752],[.368,.752],[.255,.636],[.255,.636],[.254,.636],[.254,.636],[.195,.53],[.195,.53],[.195,.53],[.136,.486]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.226,.769],a:.11},{h:[[[.028,.04],[.028,.04],[.039,.106],[.073,.309],[.073,.309],[.073,.309],[.104,.328],[.104,.328],[.104,.328],[.162,.288],[.162,.288],[.224,.255],[.224,.255],[.241,.249],[.287,.23],[.287,.23],[.343,.215],[.343,.215],[.343,.215],[.391,.21],[.391,.21],[.391,.21],[.415,.212],[.415,.212],[.434,.215],[.434,.215],[.434,.215],[.45,.222],[.45,.222],[.45,.222],[.45,.222],[.461,.231],[.461,.231],[.461,.231],[.461,.231],[.468,.241],[.468,.241],[.468,.241],[.468,.241],[.468,.241],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.468,.286],[.468,.286],[.468,.286],[.461,.297],[.461,.297],[.461,.297],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.396,.341],[.396,.341],[.392,.343],[.392,.343],[.392,.343],[.491,.41],[.491,.41],[.491,.41],[.491,.41],[.491,.41],[.556,.503],[.556,.503],[.556,.503],[.564,.34],[.564,.34],[.564,.34],[.564,.34],[.618,.182],[.618,.182],[.618,.182],[.626,.051],[.626,.051],[.626,.051],[.6,.036],[.6,.036],[.562,.018],[.562,.018],[.521,.003],[.521,.003],[.478,-.007],[.478,-.007],[.432,-.015],[.432,-.015],[.384,-.018],[.384,-.018],[.327,-.018],[.327,-.018],[.23,-.009],[.23,-.009],[.13,.01],[.13,.01],[.028,.04]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.346,.157],a:.167}]},Ş:{en:.816,k:[[[[.25,-.117],[.257,-.067],[.012,-.012],[-.024,.023],[.027,.34],[.105,.383],[.261,.299],[.354,.269],[.413,.267],[.155,.4],[.059,.492],[.021,.562],[.004,.641],[.007,.738],[.035,.829],[.089,.914],[.153,.975],[.251,1.031],[.325,1.056],[.506,1.073],[.599,1.064],[.779,1.017],[.815,.98],[.816,.954],[.755,.678],[.666,.639],[.533,.701],[.427,.724],[.711,.571],[.79,.483],[.828,.391],[.827,.238],[.784,.132],[.721,.054],[.668,.013],[.531,-.051],[.589,-.101],[.61,-.141],[.619,-.199],[.598,-.274],[.536,-.34],[.46,-.37],[.344,-.373],[.254,-.347],[.203,-.31],[.198,-.276],[.215,-.16]]]],b:[[[[.713,.713],[.669,.694],[.618,.723],[.554,.753],[.505,.769],[.455,.78],[.425,.78],[.396,.774],[.375,.761],[.365,.747],[.362,.73],[.365,.713],[.373,.697],[.387,.684],[.436,.655],[.564,.594],[.63,.559],[.674,.53],[.713,.494],[.747,.449],[.766,.411],[.774,.382],[.779,.351],[.78,.3],[.772,.246],[.755,.195],[.739,.163],[.718,.133],[.68,.091],[.635,.056],[.581,.026],[.521,.003],[.453,-.012],[.444,-.065],[.503,-.098],[.528,-.115],[.549,-.138],[.56,-.164],[.564,-.192],[.56,-.224],[.548,-.253],[.535,-.27],[.509,-.292],[.488,-.304],[.452,-.316],[.424,-.32],[.379,-.321],[.35,-.318],[.307,-.308],[.279,-.298],[.252,-.284],[.269,-.168],[.281,-.164],[.305,-.182],[.326,-.193],[.35,-.203],[.371,-.207],[.383,-.206],[.393,-.202],[.398,-.193],[.398,-.18],[.392,-.17],[.384,-.164],[.303,-.121],[.323,-.018],[.23,-.009],[.164,.003],[.096,.019],[.028,.04],[.073,.309],[.104,.328],[.147,.297],[.177,.279],[.24,.248],[.302,.226],[.343,.215],[.368,.211],[.391,.21],[.415,.212],[.434,.215],[.45,.222],[.461,.231],[.47,.245],[.473,.257],[.472,.274],[.465,.291],[.457,.302],[.446,.311],[.425,.325],[.373,.352],[.255,.407],[.182,.448],[.141,.481],[.106,.521],[.083,.557],[.072,.583],[.064,.612],[.059,.643],[.058,.695],[.062,.732],[.07,.768],[.083,.802],[.11,.851],[.132,.881],[.158,.908],[.188,.933],[.221,.954],[.276,.982],[.336,1.002],[.379,1.011],[.424,1.017],[.501,1.018],[.588,1.01],[.675,.992],[.762,.964]]]],p:[{h:[[[.028,.04],[.028,.04],[.049,.17],[.073,.309],[.073,.309],[.073,.309],[.104,.328],[.104,.328],[.104,.328],[.147,.297],[.147,.297],[.177,.279],[.177,.279],[.229,.254],[.24,.248],[.24,.248],[.285,.232],[.285,.232],[.285,.232],[.194,.056],[.194,.056],[.194,.056],[.143,.008],[.143,.008],[.143,.008],[.096,.019],[.096,.019],[.028,.04]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1]],m:[.139,.163],a:.05},{h:[[[.232,.96],[.232,.96],[.253,.934],[.253,.934],[.253,.934],[.276,.693],[.276,.693],[.276,.693],[.276,.692],[.347,.52],[.347,.52],[.391,.416],[.391,.416],[.394,.408],[.412,.364],[.412,.364],[.412,.364],[.394,.342],[.394,.342],[.394,.342],[.373,.352],[.373,.352],[.361,.358],[.255,.407],[.255,.407],[.182,.448],[.182,.448],[.182,.448],[.141,.481],[.141,.481],[.141,.481],[.106,.521],[.106,.521],[.106,.521],[.083,.557],[.083,.557],[.083,.557],[.072,.583],[.072,.583],[.064,.612],[.064,.612],[.059,.643],[.059,.643],[.058,.695],[.058,.695],[.062,.732],[.062,.732],[.07,.768],[.07,.768],[.083,.802],[.083,.802],[.083,.802],[.11,.851],[.11,.851],[.132,.881],[.132,.881],[.158,.908],[.158,.908],[.188,.933],[.188,.933],[.221,.954],[.221,.954],[.232,.96]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.21,.638],a:.11},{h:[[[.539,.01],[.521,.003],[.453,-.012],[.444,-.065],[.503,-.098],[.528,-.115],[.549,-.138],[.56,-.164],[.564,-.192],[.56,-.224],[.548,-.253],[.535,-.27],[.509,-.292],[.488,-.304],[.452,-.316],[.424,-.32],[.379,-.321],[.35,-.318],[.307,-.308],[.279,-.298],[.252,-.284],[.269,-.168],[.281,-.164],[.305,-.182],[.326,-.193],[.35,-.203],[.371,-.207],[.383,-.206],[.393,-.202],[.398,-.193],[.398,-.18],[.392,-.17],[.384,-.164],[.303,-.121],[.323,-.018],[.23,-.009],[.164,.003],[.143,.008],[.194,.056],[.285,.232],[.302,.226],[.343,.215],[.368,.211],[.391,.21],[.415,.212],[.434,.215],[.45,.222],[.461,.231],[.463,.235],[.477,.2]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0]],m:[.384,-.044],a:.131},{h:[[[.394,.342],[.394,.342],[.394,.342],[.394,.342],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.412,.364],[.394,.408],[.394,.408],[.394,.408],[.491,.567],[.491,.567],[.491,.567],[.534,.608],[.534,.608],[.534,.608],[.564,.594],[.564,.594],[.629,.56],[.629,.56],[.629,.56],[.629,.56],[.63,.559],[.63,.559],[.63,.559],[.63,.559],[.674,.53],[.674,.53],[.674,.53],[.674,.53],[.713,.494],[.713,.494],[.713,.494],[.713,.494],[.747,.45],[.747,.449],[.747,.449],[.747,.449],[.766,.411],[.766,.411],[.766,.411],[.766,.411],[.774,.382],[.774,.382],[.774,.382],[.774,.382],[.779,.351],[.779,.351],[.779,.351],[.779,.351],[.78,.3],[.78,.3],[.78,.3],[.78,.3],[.772,.246],[.772,.246],[.772,.246],[.772,.246],[.755,.195],[.755,.195],[.755,.195],[.755,.195],[.739,.163],[.739,.163],[.739,.163],[.739,.163],[.718,.133],[.718,.133],[.718,.133],[.718,.133],[.68,.091],[.68,.091],[.68,.091],[.68,.091],[.635,.056],[.635,.056],[.635,.056],[.635,.056],[.581,.026],[.581,.026],[.581,.026],[.581,.026],[.539,.01],[.539,.01],[.539,.01],[.539,.01],[.539,.01],[.477,.2],[.477,.2],[.477,.2],[.477,.2],[.463,.235],[.463,.235],[.463,.235],[.463,.235],[.463,.235],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.47,.245],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.473,.257],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.472,.274],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.465,.291],[.457,.302],[.457,.302],[.457,.302],[.457,.302],[.457,.302],[.457,.302],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.446,.311],[.428,.323],[.425,.325],[.425,.325],[.425,.325],[.425,.325],[.394,.342]]],d:[[1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.596,.322],a:.147},{h:[[[.232,.96],[.232,.96],[.276,.982],[.276,.982],[.336,1.002],[.336,1.002],[.379,1.011],[.379,1.011],[.424,1.017],[.424,1.017],[.501,1.018],[.501,1.018],[.588,1.01],[.588,1.01],[.675,.992],[.675,.992],[.762,.964],[.762,.964],[.762,.964],[.719,.745],[.719,.745],[.719,.745],[.719,.745],[.718,.741],[.713,.713],[.713,.713],[.713,.713],[.713,.713],[.713,.713],[.692,.704],[.669,.694],[.669,.694],[.669,.694],[.669,.694],[.669,.694],[.64,.711],[.64,.711],[.64,.711],[.64,.711],[.618,.723],[.618,.723],[.554,.753],[.554,.753],[.505,.769],[.505,.769],[.455,.78],[.455,.78],[.455,.78],[.425,.78],[.425,.78],[.425,.78],[.396,.774],[.396,.774],[.396,.774],[.396,.774],[.375,.761],[.375,.761],[.375,.761],[.375,.761],[.375,.761],[.365,.747],[.365,.747],[.365,.747],[.365,.747],[.365,.747],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.362,.73],[.365,.713],[.365,.713],[.365,.713],[.365,.713],[.373,.697],[.373,.697],[.373,.697],[.373,.697],[.387,.684],[.387,.684],[.387,.684],[.436,.655],[.436,.655],[.534,.608],[.534,.608],[.534,.608],[.491,.567],[.491,.567],[.491,.567],[.491,.567],[.394,.408],[.394,.408],[.394,.408],[.391,.416],[.391,.416],[.347,.52],[.276,.693],[.276,.693],[.276,.693],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.253,.934],[.232,.96]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]],m:[.478,.81],a:.163}]},T:{en:.802,k:[[[[.836,1.012],[.848,.974],[.822,.722],[.774,.698],[.607,.705],[.606,-.026],[.558,-.055],[.221,-.047],[.194,.003],[.209,.295],[.203,.705],[.033,.698],[.009,.702],[-.029,.739],[-.042,.778],[-.017,1.03],[.029,1.055],[.776,1.055],[.8,1.049]]]],b:[[[[.793,.978],[.776,.753],[.553,.762],[.546,.325],[.558,0],[.249,0],[.264,.294],[.257,.762],[.031,.753],[.012,.774],[.029,1],[.776,1]]]],p:[{h:[[[.237,.761],[.031,.753],[.012,.774],[.029,1],[.194,1],[.196,.988],[.223,.867],[.234,.764]]],d:[[1,1,1,1,0,0,0,1]],m:[.119,.872],a:.048},{h:[[[.249,0],[.249,0],[.255,.124],[.255,.124],[.255,.124],[.442,.19],[.442,.19],[.442,.19],[.442,.19],[.442,.19],[.515,.255],[.531,.27],[.531,.27],[.531,.27],[.547,.281],[.547,.281],[.547,.281],[.558,0],[.558,0],[.558,0],[.249,0]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1]],m:[.423,.098],a:.056},{h:[[[.255,.124],[.264,.294],[.257,.736],[.257,.736],[.344,.631],[.344,.506],[.468,.363],[.515,.255],[.442,.19]]],d:[[1,1,1,0,0,0,0,0,0]],m:[.347,.366],a:.08},{h:[[[.194,1],[.194,1],[.776,1],[.776,1],[.776,1],[.793,.978],[.793,.978],[.793,.978],[.791,.953],[.791,.953],[.791,.953],[.718,.91],[.718,.91],[.718,.91],[.595,.808],[.595,.808],[.595,.808],[.415,.785],[.415,.785],[.415,.785],[.257,.736],[.257,.736],[.257,.736],[.257,.736],[.257,.737],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.257,.762],[.256,.762],[.256,.762],[.256,.762],[.256,.762],[.237,.761],[.237,.761],[.237,.761],[.234,.764],[.234,.764],[.234,.764],[.223,.867],[.223,.867],[.196,.988],[.196,.988],[.194,1]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1]],m:[.454,.9],a:.106},{h:[[[.791,.953],[.776,.753],[.553,.762],[.546,.325],[.547,.281],[.531,.27],[.515,.255],[.468,.363],[.344,.506],[.344,.631],[.257,.736],[.415,.785],[.595,.808],[.718,.91]]],d:[[1,1,1,1,0,0,0,0,0,0,0,0,0,0]],m:[.506,.639],a:.116}]},U:{en:1.009,k:[[[[.623,1.055],[.966,1.047],[.993,.999],[.979,.3],[.958,.191],[.913,.101],[.848,.031],[.787,-.009],[.611,-.065],[.449,-.073],[.333,-.058],[.23,-.025],[.167,.012],[.076,.107],[.047,.166],[.024,.261],[.023,1.027],[.071,1.055],[.382,1.055],[.43,1.027],[.423,.351],[.449,.291],[.522,.282],[.566,.3],[.581,.351],[.575,1.027]]]],b:[[[[.938,1],[.924,.301],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.762,.04],[.735,.026],[.674,.004],[.606,-.01],[.529,-.018],[.449,-.018],[.411,-.015],[.342,-.004],[.28,.014],[.252,.026],[.225,.04],[.201,.055],[.179,.073],[.158,.092],[.14,.112],[.124,.134],[.111,.158],[.099,.184],[.09,.21],[.083,.239],[.078,.269],[.076,.301],[.08,.493],[.071,1],[.382,1],[.368,.376],[.369,.346],[.375,.308],[.387,.277],[.398,.261],[.421,.243],[.45,.231],[.487,.226],[.528,.227],[.563,.235],[.583,.243],[.606,.261],[.617,.277],[.63,.308],[.636,.346],[.637,.376],[.623,1]]]],p:[{h:[[[.071,1],[.071,1],[.382,1],[.382,1],[.382,1],[.376,.749],[.376,.749],[.376,.749],[.333,.721],[.333,.721],[.327,.718],[.242,.669],[.242,.669],[.079,.586],[.079,.586],[.079,.586],[.071,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.215,.83],a:.102},{h:[[[.93,.597],[.924,.301],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.788,.055],[.751,.107],[.68,.271],[.635,.338],[.636,.346],[.637,.376],[.635,.473],[.707,.496],[.897,.58]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,0,0,0]],m:[.798,.341],a:.106},{h:[[[.079,.586],[.079,.586],[.242,.669],[.242,.669],[.327,.718],[.333,.721],[.333,.721],[.376,.749],[.376,.749],[.376,.749],[.374,.63],[.368,.376],[.368,.376],[.368,.363],[.368,.363],[.368,.363],[.35,.354],[.35,.354],[.35,.354],[.35,.354],[.35,.354],[.256,.247],[.256,.247],[.256,.247],[.099,.183],[.099,.183],[.099,.183],[.099,.184],[.099,.184],[.09,.21],[.09,.21],[.083,.239],[.083,.239],[.078,.269],[.078,.269],[.076,.301],[.076,.301],[.08,.493],[.08,.493],[.079,.586]]],d:[[1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.224,.458],a:.12},{h:[[[.623,1],[.623,1],[.938,1],[.938,1],[.938,1],[.93,.597],[.93,.597],[.93,.597],[.897,.58],[.897,.58],[.707,.496],[.707,.496],[.635,.473],[.635,.473],[.635,.473],[.625,.893],[.623,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1]],m:[.774,.766],a:.143},{h:[[[.788,.055],[.762,.04],[.735,.026],[.674,.004],[.606,-.01],[.529,-.018],[.449,-.018],[.411,-.015],[.342,-.004],[.28,.014],[.252,.026],[.225,.04],[.201,.055],[.179,.073],[.158,.092],[.14,.112],[.124,.134],[.111,.158],[.099,.183],[.256,.247],[.35,.354],[.368,.363],[.369,.346],[.375,.308],[.387,.277],[.398,.261],[.421,.243],[.45,.231],[.487,.226],[.528,.227],[.563,.235],[.583,.243],[.606,.261],[.617,.277],[.63,.308],[.635,.338],[.68,.271],[.751,.107]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0]],m:[.451,.133],a:.152}]},Ü:{en:1.009,k:[[[[.981,.333],[.96,.195],[.916,.105],[.844,.028],[.726,-.037],[.577,-.069],[.409,-.07],[.264,-.038],[.167,.012],[.076,.107],[.047,.166],[.024,.261],[.023,1.027],[.071,1.055],[.382,1.055],[.43,1.027],[.425,.339],[.442,.296],[.501,.281],[.562,.296],[.58,.339],[.575,1.027],[.623,1.055],[.966,1.047],[.993,.999]]],[[[.501,1.125],[.447,1.079],[.379,1.058],[.282,1.066],[.221,1.103],[.182,1.163],[.169,1.243],[.184,1.323],[.219,1.377],[.279,1.418],[.358,1.434],[.439,1.419],[.508,1.366],[.578,1.418],[.657,1.434],[.737,1.419],[.795,1.379],[.832,1.314],[.839,1.233],[.82,1.157],[.772,1.096],[.707,1.063],[.61,1.059],[.544,1.083]]]],b:[[[[.926,.334],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.762,.04],[.735,.026],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.252,.026],[.225,.04],[.201,.055],[.179,.073],[.158,.092],[.14,.112],[.124,.134],[.111,.158],[.099,.184],[.09,.21],[.083,.239],[.078,.269],[.076,.334],[.08,.493],[.071,1],[.382,1],[.368,.376],[.37,.332],[.375,.308],[.382,.286],[.392,.269],[.405,.254],[.421,.243],[.44,.235],[.462,.229],[.501,.226],[.541,.229],[.563,.235],[.583,.243],[.599,.254],[.612,.269],[.622,.286],[.63,.308],[.635,.332],[.637,.376],[.623,1],[.938,1],[.927,.493]]],[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]]],p:[{h:[[[.761,.039],[.735,.026],[.706,.014],[.641,-.004],[.569,-.015],[.488,-.019],[.411,-.015],[.342,-.004],[.28,.014],[.258,.023],[.378,.188],[.538,.219],[.563,.234],[.563,.235],[.576,.24],[.705,.142]]],d:[[1,1,1,1,1,1,1,1,1,0,0,1,1,1,0,0]],m:[.515,.091],a:.085},{h:[[[.926,.334],[.921,.269],[.915,.239],[.907,.21],[.896,.184],[.884,.158],[.869,.134],[.852,.112],[.833,.092],[.811,.073],[.788,.055],[.762,.04],[.761,.039],[.705,.142],[.576,.24],[.583,.243],[.599,.254],[.604,.26],[.67,.301],[.818,.458],[.929,.562],[.927,.493]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,0,0,0,1,1]],m:[.798,.277],a:.087},{h:[[[.071,1],[.071,1],[.382,1],[.382,1],[.382,1],[.377,.777],[.377,.777],[.377,.777],[.345,.74],[.345,.74],[.345,.74],[.217,.689],[.141,.659],[.141,.659],[.078,.639],[.078,.639],[.078,.639],[.075,.803],[.071,1]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.216,.846],a:.093},{h:[[[.604,.26],[.604,.26],[.612,.269],[.612,.269],[.612,.269],[.622,.286],[.622,.286],[.622,.286],[.63,.308],[.63,.308],[.63,.308],[.635,.332],[.635,.332],[.637,.376],[.637,.376],[.626,.876],[.623,1],[.623,1],[.623,1],[.938,1],[.938,1],[.938,1],[.929,.562],[.929,.562],[.929,.562],[.818,.458],[.818,.458],[.67,.301],[.67,.301],[.67,.301],[.604,.26]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1]],m:[.768,.706],a:.177},{h:[[[.078,.639],[.078,.639],[.141,.659],[.141,.659],[.217,.689],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.345,.74],[.377,.777],[.377,.777],[.377,.777],[.37,.46],[.368,.376],[.368,.376],[.37,.332],[.37,.332],[.375,.308],[.375,.308],[.382,.286],[.382,.286],[.382,.286],[.392,.269],[.392,.269],[.392,.269],[.405,.254],[.405,.254],[.405,.254],[.421,.243],[.421,.243],[.421,.243],[.44,.235],[.44,.235],[.44,.235],[.462,.229],[.462,.229],[.462,.229],[.501,.226],[.501,.226],[.501,.226],[.541,.229],[.541,.229],[.541,.229],[.563,.234],[.563,.234],[.563,.234],[.538,.219],[.538,.219],[.538,.219],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.378,.188],[.258,.024],[.258,.024],[.258,.024],[.252,.026],[.252,.026],[.225,.04],[.225,.04],[.201,.055],[.201,.055],[.179,.073],[.179,.073],[.158,.092],[.158,.092],[.14,.112],[.14,.112],[.124,.134],[.124,.134],[.111,.158],[.111,.158],[.099,.184],[.099,.184],[.09,.21],[.09,.21],[.083,.239],[.083,.239],[.078,.269],[.078,.269],[.076,.334],[.076,.334],[.08,.493],[.08,.493],[.078,.639]]],d:[[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.239,.39],a:.181},{h:[[[.486,1.239],[.484,1.215],[.474,1.184],[.464,1.165],[.443,1.142],[.417,1.125],[.397,1.117],[.375,1.113],[.351,1.111],[.316,1.114],[.296,1.12],[.271,1.133],[.257,1.145],[.24,1.167],[.232,1.185],[.227,1.205],[.224,1.24],[.226,1.264],[.233,1.298],[.248,1.326],[.261,1.342],[.277,1.355],[.305,1.369],[.337,1.377],[.362,1.379],[.384,1.377],[.414,1.37],[.439,1.357],[.46,1.339],[.475,1.315],[.482,1.296],[.487,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.355,1.245],a:.057},{h:[[[.785,1.239],[.782,1.215],[.772,1.184],[.762,1.165],[.741,1.142],[.715,1.125],[.696,1.117],[.673,1.113],[.649,1.111],[.615,1.114],[.595,1.12],[.569,1.133],[.555,1.145],[.538,1.167],[.531,1.185],[.525,1.205],[.522,1.24],[.526,1.276],[.532,1.298],[.546,1.326],[.56,1.342],[.575,1.355],[.603,1.369],[.636,1.377],[.66,1.379],[.682,1.377],[.712,1.37],[.738,1.357],[.758,1.339],[.773,1.315],[.78,1.296],[.785,1.264]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.654,1.245],a:.057}]},V:{en:.951,k:[[[[.478,.477],[.571,.827],[.609,1.032],[.654,1.055],[.957,1.055],[1.001,1.033],[1.009,.984],[.706,-.016],[.687,-.044],[.654,-.055],[.28,-.055],[.246,-.044],[.227,-.015],[-.047,.985],[-.038,1.033],[.006,1.055],[.32,1.055],[.364,1.033]]]],b:[[[[.654,0],[.28,0],[.006,1],[.32,1],[.348,.835],[.464,.277],[.482,.277],[.624,.816],[.654,1],[.957,1]]]],p:[{h:[[[.36,.14],[.358,.223],[.414,.301],[.448,.354],[.464,.277],[.482,.277],[.533,.468],[.623,.552],[.795,.698],[.877,.736],[.791,.454],[.74,.423],[.627,.317],[.47,.221],[.376,.158]]],d:[[0,0,0,1,1,1,0,0,0,1,0,0,0,0,0]],m:[.636,.445],a:.089},{h:[[[.269,.04],[.269,.04],[.283,.051],[.283,.051],[.283,.051],[.36,.14],[.376,.158],[.376,.158],[.376,.158],[.47,.221],[.47,.221],[.627,.317],[.627,.317],[.627,.317],[.74,.423],[.74,.423],[.74,.423],[.791,.454],[.791,.454],[.791,.454],[.654,0],[.654,0],[.654,0],[.448,0],[.28,0],[.28,0],[.28,0],[.269,.04]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.552,.155],a:.103},{h:[[[.006,1],[.006,1],[.078,1],[.078,1],[.078,1],[.078,1],[.078,1],[.12,.866],[.12,.866],[.12,.866],[.12,.866],[.185,.762],[.185,.762],[.185,.762],[.24,.588],[.24,.588],[.295,.397],[.295,.397],[.295,.397],[.295,.397],[.356,.303],[.356,.303],[.356,.303],[.358,.223],[.36,.14],[.36,.14],[.36,.14],[.283,.051],[.283,.051],[.283,.051],[.269,.04],[.269,.04],[.269,.04],[.244,.131],[.006,1]]],d:[[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1]],m:[.202,.501],a:.106},{h:[[[.533,.468],[.624,.816],[.654,1],[.957,1],[.877,.736],[.795,.698],[.623,.552]]],d:[[1,1,1,1,0,0,0]],m:[.741,.805],a:.107},{h:[[[.078,1],[.32,1],[.348,.835],[.448,.354],[.414,.301],[.358,.223],[.356,.303],[.295,.397],[.24,.588],[.185,.762],[.12,.866],[.078,1]]],d:[[1,1,1,0,0,0,0,0,0,0,0,1]],m:[.288,.687],a:.123}]},Y:{en:.918,k:[[[[.463,.737],[.602,1.045],[.634,1.055],[.949,1.055],[.996,1.028],[.998,.974],[.648,.307],[.651,-.026],[.603,-.055],[.294,-.055],[.265,-.047],[.239,.003],[.253,.298],[-.062,.977],[-.059,1.03],[-.012,1.055],[.312,1.055],[.345,1.044],[.365,1.016]]]],b:[[[[.59,.263],[.603,0],[.294,0],[.309,.263],[.308,.311],[-.012,1],[.312,1],[.337,.917],[.45,.615],[.468,.615],[.598,.906],[.634,1],[.949,1],[.594,.321]]]],p:[{h:[[[.308,.306],[.308,.311],[.197,.549],[.261,.568],[.424,.611],[.447,.622],[.45,.615],[.454,.615],[.485,.492],[.509,.457],[.434,.392]]],d:[[1,1,0,0,0,1,1,0,0,0,0]],m:[.357,.479],a:.055},{h:[[[.454,.615],[.454,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.468,.615],[.478,.638],[.478,.638],[.478,.638],[.533,.664],[.533,.664],[.654,.713],[.654,.713],[.796,.755],[.809,.758],[.809,.758],[.825,.764],[.825,.764],[.825,.764],[.598,.33],[.598,.33],[.598,.33],[.509,.457],[.485,.492],[.485,.492],[.485,.492],[.454,.615]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,1]],m:[.618,.571],a:.073},{h:[[[.478,.638],[.478,.638],[.598,.906],[.598,.906],[.634,1],[.634,1],[.634,1],[.949,1],[.949,1],[.949,1],[.832,.776],[.825,.764],[.825,.764],[.825,.764],[.809,.758],[.809,.758],[.796,.755],[.654,.713],[.654,.713],[.533,.664],[.533,.664],[.478,.638]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1]],m:[.714,.854],a:.087},{h:[[[.59,.263],[.603,0],[.294,0],[.309,.263],[.308,.306],[.434,.392],[.509,.457],[.598,.33],[.594,.321]]],d:[[1,1,1,1,0,0,0,1,1]],m:[.455,.191],a:.112},{h:[[[-.012,1],[-.012,1],[.312,1],[.312,1],[.312,1],[.337,.917],[.337,.917],[.347,.889],[.383,.795],[.447,.622],[.447,.622],[.447,.622],[.424,.611],[.424,.611],[.424,.611],[.261,.568],[.261,.568],[.197,.549],[.197,.549],[.197,.549],[-.012,1]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1]],m:[.229,.796],a:.125}]},Z:{en:.881,k:[[[[.887,.779],[.875,.745],[.518,.284],[.841,.298],[.891,.273],[.909,.223],[.875,-.039],[.828,-.063],[.201,-.055],[.047,-.064],[-.004,-.038],[-.012,.212],[-0,.245],[.364,.716],[.052,.701],[.007,.72],[-.018,.773],[.013,1.035],[.06,1.06],[.859,1.049],[.887,1.002]]]],b:[[[[.832,.779],[.406,.229],[.655,.229],[.845,.243],[.855,.229],[.83,-.008],[.555,0],[.199,0],[.043,-.009],[.043,.212],[.476,.771],[.233,.771],[.048,.756],[.037,.768],[.059,1.005],[.291,1],[.714,1],[.832,1.002]]]],p:[{h:[[[.7,.608],[.433,.263],[.396,.316],[.305,.424],[.473,.57]]],d:[[1,0,0,0,0]],m:[.483,.456],a:.056},{h:[[[.458,.229],[.655,.229],[.845,.243],[.855,.229],[.83,-.008],[.555,0],[.486,0],[.494,.179]]],d:[[1,1,1,1,1,1,0,0]],m:[.668,.117],a:.084},{h:[[[.037,.768],[.037,.768],[.055,.96],[.059,1.005],[.059,1.005],[.059,1.005],[.291,1],[.291,1],[.703,1],[.703,1],[.703,1],[.569,.895],[.569,.895],[.446,.814],[.446,.814],[.393,.771],[.393,.771],[.393,.771],[.233,.771],[.233,.771],[.15,.764],[.048,.756],[.048,.756],[.048,.756],[.037,.768]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1]],m:[.304,.896],a:.117},{h:[[[.832,.779],[.7,.608],[.473,.57],[.305,.424],[.277,.457],[.271,.506],[.476,.771],[.393,.771],[.446,.814],[.569,.895],[.703,1],[.714,1],[.832,1.002]]],d:[[1,0,0,0,0,1,1,0,0,0,1,1,1]],m:[.594,.742],a:.146},{h:[[[.043,.212],[.043,.212],[.083,.263],[.271,.506],[.271,.506],[.271,.506],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.277,.457],[.305,.424],[.396,.316],[.396,.316],[.433,.263],[.433,.263],[.433,.263],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.407,.229],[.458,.229],[.458,.229],[.458,.229],[.494,.179],[.494,.179],[.494,.179],[.486,0],[.486,0],[.486,0],[.199,0],[.199,-0],[.043,-.009],[.043,-.009],[.043,-.009],[.043,.212]]],d:[[1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1]],m:[.261,.182],a:.154}]},Q:{en:1.022,k:[[[[.878,.072],[1.152,-.041],[1.196,-.098],[1.194,-.146],[1.136,-.243],[1.036,-.356],[1,-.377],[.95,-.376],[.794,-.291],[.487,-.073],[.351,-.061],[.23,-.02],[.162,.023],[.08,.104],[.035,.177],[-.009,.297],[-.028,.434],[-.023,.588],[.006,.725],[.043,.812],[.09,.885],[.179,.972],[.257,1.019],[.38,1.059],[.479,1.072],[.615,1.068],[.779,1.02],[.847,.978],[.929,.898],[.975,.826],[1.017,.712],[1.037,.49],[1.024,.366],[.993,.252],[.942,.151]],[[.52,.266],[.571,.277],[.587,.303],[.602,.406],[.6,.567],[.588,.651],[.569,.696],[.543,.711],[.48,.715],[.437,.703],[.42,.671],[.406,.56],[.411,.397],[.441,.285]]]],b:[[[[1.133,-.144],[1.093,-.209],[1.047,-.267],[.997,-.317],[.975,-.328],[.923,-.3],[.821,-.243],[.725,-.183],[.634,-.12],[.59,-.087],[.507,-.019],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.907,.834],[.925,.803],[.94,.769],[.953,.734],[.964,.697],[.972,.657],[.978,.615],[.982,.571],[.982,.493],[.978,.432],[.97,.374],[.957,.32],[.94,.269],[.919,.222],[.895,.179],[.866,.14],[.833,.105],[.816,.089],[.777,.06],[.885,.007],[.957,-.025],[1.028,-.054],[1.133,-.093],[1.145,-.121]],[[.522,.21],[.563,.215],[.58,.22],[.601,.231],[.613,.241],[.623,.253],[.632,.268],[.639,.285],[.65,.328],[.657,.403],[.658,.484],[.655,.571],[.65,.623],[.642,.665],[.63,.699],[.621,.718],[.61,.733],[.59,.75],[.575,.758],[.556,.765],[.524,.77],[.476,.77],[.446,.766],[.429,.761],[.415,.754],[.402,.746],[.391,.735],[.382,.722],[.367,.687],[.357,.641],[.351,.562],[.351,.475],[.356,.392],[.362,.343],[.371,.304],[.384,.273],[.399,.249],[.419,.231],[.444,.22],[.474,.213]]]],p:[{h:[[[.642,.661],[.642,.661],[.711,.695],[.711,.695],[.711,.695],[.711,.695],[.838,.825],[.838,.825],[.838,.825],[.903,.84],[.903,.84],[.903,.84],[.907,.834],[.907,.834],[.925,.803],[.925,.803],[.94,.769],[.94,.769],[.953,.734],[.953,.734],[.964,.697],[.964,.697],[.972,.657],[.972,.657],[.978,.615],[.978,.615],[.982,.571],[.982,.571],[.982,.493],[.982,.493],[.98,.462],[.978,.432],[.978,.432],[.97,.374],[.97,.374],[.957,.32],[.957,.32],[.941,.27],[.941,.27],[.941,.27],[.92,.292],[.92,.292],[.872,.332],[.745,.437],[.745,.437],[.658,.5],[.658,.5],[.658,.5],[.655,.571],[.655,.571],[.65,.623],[.65,.623],[.642,.661]]],d:[[1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1]],m:[.839,.571],a:.122},{h:[[[.069,.233],[.069,.234],[.056,.27],[.045,.308],[.037,.348],[.031,.391],[.027,.435],[.026,.482],[.028,.532],[.031,.58],[.038,.626],[.047,.669],[.059,.71],[.073,.748],[.09,.784],[.11,.818],[.132,.85],[.144,.864],[.253,.791],[.366,.684],[.357,.641],[.351,.562],[.351,.475],[.354,.422],[.315,.373],[.184,.316]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,0,0,0]],m:[.183,.551],a:.149},{h:[[[.144,.864],[.157,.879],[.184,.905],[.213,.929],[.245,.95],[.279,.968],[.315,.984],[.353,.996],[.393,1.006],[.436,1.013],[.48,1.017],[.527,1.019],[.57,1.017],[.61,1.013],[.649,1.007],[.686,.998],[.72,.986],[.753,.972],[.784,.955],[.812,.936],[.839,.914],[.864,.889],[.887,.863],[.903,.84],[.838,.825],[.711,.695],[.642,.661],[.642,.665],[.63,.699],[.621,.718],[.61,.733],[.59,.75],[.575,.758],[.556,.765],[.524,.77],[.476,.77],[.446,.766],[.429,.761],[.415,.754],[.402,.746],[.391,.735],[.382,.722],[.367,.687],[.366,.684],[.253,.791]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0]],m:[.527,.866],a:.16},{h:[[[1.133,-.144],[1.093,-.209],[1.047,-.267],[.997,-.317],[.975,-.328],[.923,-.3],[.821,-.243],[.725,-.183],[.634,-.12],[.59,-.087],[.507,-.019],[.495,-.018],[.526,.039],[.706,.13],[.85,.295],[.872,.332],[.92,.292],[.941,.27],[.94,.269],[.919,.222],[.895,.179],[.866,.14],[.833,.105],[.816,.089],[.777,.06],[.885,.007],[.957,-.025],[1.028,-.054],[1.133,-.093],[1.145,-.121]]],d:[[1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.83,-.049],a:.17},{h:[[[.495,-.018],[.44,-.017],[.399,-.013],[.36,-.007],[.324,.002],[.289,.014],[.256,.028],[.226,.045],[.197,.065],[.17,.087],[.145,.112],[.123,.139],[.102,.169],[.085,.2],[.069,.233],[.184,.316],[.315,.373],[.354,.422],[.356,.392],[.362,.343],[.371,.304],[.384,.273],[.399,.249],[.419,.231],[.444,.22],[.474,.213],[.522,.21],[.563,.215],[.58,.22],[.601,.231],[.613,.241],[.623,.253],[.632,.268],[.639,.285],[.65,.328],[.657,.403],[.658,.484],[.658,.5],[.745,.437],[.872,.332],[.85,.295],[.706,.13],[.526,.039]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0]],m:[.457,.201],a:.184}]},W:{en:1.413,k:[[[[.456,.526],[.517,.767],[.467,.988],[.47,1.02],[.49,1.045],[.521,1.055],[.833,1.055],[.878,1.031],[.972,.522],[1.084,1.032],[1.128,1.055],[1.413,1.055],[1.457,1.033],[1.465,.984],[1.17,-.016],[1.15,-.044],[1.117,-.055],[.766,-.05],[.737,-.014],[.688,.172],[.644,-.013],[.614,-.05],[.261,-.055],[.218,-.034],[-.027,.987],[-.025,1.02],[-.005,1.045],[.026,1.055],[.326,1.055],[.372,1.031]]]],b:[[[[1.117,0],[.79,0],[.696,.362],[.677,.362],[.59,0],[.261,0],[.026,1],[.326,1],[.342,.845],[.439,.311],[.457,.311],[.573,.767],[.521,1],[.833,1],[.855,.815],[.96,.311],[.978,.311],[1.1,.827],[1.128,1],[1.413,1]]]],p:[{h:[[[.026,1],[.026,1],[.326,1],[.326,1],[.326,1],[.332,.939],[.342,.845],[.342,.845],[.375,.663],[.375,.663],[.375,.663],[.322,.578],[.322,.578],[.322,.578],[.159,.461],[.159,.461],[.159,.461],[.153,.459],[.153,.459],[.153,.459],[.026,1]]],d:[[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1]],m:[.209,.773],a:.126},{h:[[[.521,1],[.521,1],[.833,1],[.833,1],[.833,1],[.855,.815],[.855,.815],[.903,.584],[.903,.584],[.903,.584],[.807,.518],[.807,.518],[.807,.518],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.783,.544],[.637,.563],[.637,.563],[.637,.563],[.553,.687],[.553,.687],[.553,.687],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.573,.767],[.566,.799],[.521,1]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1]],m:[.715,.777],a:.135},{h:[[[.26,.007],[.153,.459],[.159,.461],[.322,.578],[.375,.663],[.439,.311],[.457,.311],[.553,.687],[.637,.563],[.783,.544],[.807,.518],[.753,.48],[.624,.347],[.518,.228],[.381,.07]]],d:[[1,1,0,0,1,1,1,0,0,0,0,0,0,0,0]],m:[.418,.36],a:.19},{h:[[[.979,.313],[.979,.313],[1.096,.808],[1.1,.827],[1.1,.827],[1.128,1],[1.128,1],[1.128,1],[1.413,1],[1.413,1],[1.413,1],[1.155,.126],[1.155,.126],[1.155,.126],[1.016,.255],[1.016,.255],[1.016,.255],[.979,.313]]],d:[[1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1]],m:[1.179,.618],a:.197},{h:[[[.26,.007],[.26,.007],[.381,.07],[.381,.07],[.381,.07],[.381,.07],[.381,.07],[.518,.228],[.518,.228],[.624,.347],[.624,.347],[.753,.48],[.753,.48],[.753,.48],[.807,.518],[.903,.584],[.903,.584],[.903,.584],[.95,.359],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.96,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.978,.311],[.979,.313],[.979,.313],[.979,.313],[1.016,.255],[1.016,.255],[1.016,.255],[1.016,.255],[1.155,.126],[1.155,.126],[1.155,.126],[1.117,0],[1.117,0],[1.117,0],[.79,0],[.79,0],[.79,0],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.696,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.695,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.677,.362],[.59,0],[.59,0],[.59,0],[.261,0],[.261,0],[.261,0],[.26,.007]]],d:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]],m:[.791,.206],a:.215}]},X:{en:1.019,k:[[[[.772,.528],[1.057,.027],[1.057,-.028],[1.037,-.048],[.64,-.055],[.61,-.046],[.494,.177],[.363,-.046],[.02,-.055],[-.028,-.027],[-.027,.029],[.253,.481],[-.037,.972],[-.037,1.027],[-.017,1.048],[.382,1.055],[.412,1.046],[.525,.829],[.641,1.046],[.671,1.055],[1.022,1.047],[1.049,.999],[1.041,.971]]]],b:[[[[.708,.529],[1.009,0],[.64,0],[.587,.122],[.498,.284],[.383,.107],[.334,0],[.02,0],[.317,.481],[.011,1],[.382,1],[.436,.875],[.524,.717],[.624,.892],[.671,1],[.994,1]]]],p:[{h:[[[.14,.194],[.317,.481],[.213,.657],[.329,.716],[.398,.791],[.41,.775],[.487,.605],[.532,.451],[.505,.435],[.328,.362],[.175,.211]]],d:[[1,1,0,0,0,0,0,0,0,0,0]],m:[.363,.531],a:.085},{h:[[[.011,1],[.011,1],[.382,1],[.382,1],[.382,1],[.436,.875],[.436,.875],[.455,.84],[.455,.84],[.455,.84],[.409,.804],[.409,.804],[.409,.804],[.398,.791],[.329,.716],[.329,.716],[.329,.716],[.213,.657],[.213,.657],[.213,.657],[.011,1]]],d:[[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1]],m:[.247,.866],a:.092},{h:[[[.645,0],[.64,0],[.587,.122],[.498,.284],[.383,.107],[.334,0],[.02,0],[.14,.194],[.175,.211],[.328,.362],[.505,.435],[.532,.451],[.551,.386],[.578,.196],[.612,.078]]],d:[[1,1,1,1,1,1,1,0,0,0,0,0,0,0,1]],m:[.323,.194],a:.12},{h:[[[.708,.529],[1.009,0],[.645,0],[.612,.078],[.578,.196],[.551,.386],[.532,.451],[.641,.515],[.784,.654]]],d:[[1,1,1,0,0,0,0,0,1]],m:[.732,.233],a:.149},{h:[[[.398,.791],[.398,.791],[.409,.804],[.409,.804],[.409,.804],[.455,.84],[.455,.84],[.455,.84],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.524,.717],[.624,.892],[.624,.892],[.662,.979],[.671,1],[.671,1],[.671,1],[.994,1],[.994,1],[.994,1],[.784,.654],[.784,.654],[.784,.654],[.641,.515],[.641,.515],[.641,.515],[.532,.451],[.532,.451],[.532,.451],[.487,.605],[.487,.605],[.41,.775],[.41,.775],[.41,.775],[.398,.791]]],d:[[0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0]],m:[.685,.766],a:.152}]}};var Ed={oran:.761,boy:1.0085,taban:.0042,sol:.3837,parca:{ustbacakS:{z:0,e:[-.094,.5562],k:[[[-.0127,.4855],[-.0516,.5915],[-.1488,.5846],[-.1478,.5787],[-.1427,.5726],[-.1427,.5615],[-.1589,.5393],[-.175,.507],[-.1089,.5004]],[[-.1152,.3548],[-.0752,.3417],[-.0741,.3528],[-.056,.3704],[-.0489,.3951],[-.0449,.4254],[-.0308,.4405],[-.0257,.4687],[-.0163,.4694],[-.0127,.4855],[-.0643,.4935],[-.0915,.4267],[-.133,.3563]],[[-.0643,.4935],[-.1089,.5004],[-.176,.5061],[-.181,.4939],[-.1841,.4647],[-.176,.4496],[-.176,.4395],[-.1871,.4113],[-.1831,.3881],[-.178,.381],[-.178,.3699],[-.1831,.3618],[-.1888,.3612],[-.133,.3563],[-.0915,.4267]]]},ustbacakR:{z:0,e:[.0756,.5562],k:[[[.0156,.456],[.0196,.4254],[.0338,.4123],[.0388,.3683],[.0549,.3518],[.056,.3411],[.0968,.3548],[.1743,.3615],[.1689,.3628],[.1659,.3699],[.1659,.382],[.1739,.4022],[.1729,.4123],[.1618,.4455],[.1659,.4812],[.0941,.4713]],[[.1322,.5845],[.0332,.5915],[.0311,.5857],[.0896,.4704],[.1659,.4812],[.1669,.4839],[.1689,.497],[.1659,.505],[.1437,.5514],[.1306,.5656],[.1306,.5746],[.1345,.5806]],[[.0311,.5857],[-.0057,.4855],[-.0019,.4687],[.0126,.4677],[.0156,.456],[.0896,.4704]]]},altbacakS:{z:1,e:[-.1329,.3724],k:[[[-.2531,.1738],[-.2557,.1591],[-.2456,.14],[-.2456,.1309],[-.2557,.1168],[-.2577,.1067],[-.2587,.0865],[-.2547,.0815],[-.2547,.0724],[-.2658,.0573],[-.2809,.0512],[-.294,.0411],[-.3011,.0099],[-.299,.0038],[-.2456,.0018],[-.2446,-.0032],[-.1306,-.0032],[-.1296,.0018],[-.1104,.0058],[-.0852,.0069],[-.0772,.0099],[-.0772,.02],[-.0832,.0462],[-.0973,.0653],[-.0973,.0734],[-.0873,.0855],[-.0873,.1107],[-.163,.1446]],[[-.1807,.3847],[-.178,.381],[-.179,.3669],[-.1831,.3618],[-.1901,.3608],[-.2184,.3286],[-.2224,.3084],[-.2335,.3003],[-.2365,.2933],[-.2436,.259],[-.0711,.1998],[-.053,.2328],[-.052,.2832],[-.06,.2933],[-.0671,.3245],[-.0762,.3296],[-.0729,.354],[-.094,.3951],[-.1717,.3951]],[[-.2418,.2572],[-.2395,.2529],[-.2395,.2398],[-.2531,.1738],[-.163,.1446],[-.0873,.1107],[-.0895,.1331],[-.0953,.1531],[-.0953,.1642],[-.0893,.1773],[-.0711,.1998]]]},altbacakR:{z:1,e:[.1145,.3724],k:[[[.0297,.2386],[.0297,.2328],[.0489,.1934],[.067,.1753],[.0742,.1534],[.0635,.084],[.0741,.0744],[.0741,.0653],[.059,.0472],[.0529,.0142],[.0549,.0079],[.1175,.0018],[.1185,-.0032],[.1578,-.0032],[.1588,.0018],[.177,.0028],[.2617,.0038],[.2808,.0079],[.2748,.0432],[.2647,.0512],[.2516,.0573],[.2375,.0764],[.2375,.0855],[.2415,.0916],[.2405,.1107],[.2385,.1218],[.2274,.138],[.2274,.1416]],[[.1534,.3951],[.0756,.3951],[.0539,.3527],[.057,.3296],[.0459,.3225],[.0398,.2933],[.0338,.2852],[.0328,.2757],[.2052,.3127],[.2022,.3275],[.175,.3608],[.1669,.3649],[.1659,.3807]],[[.0328,.2757],[.0297,.2386],[.2274,.1416],[.2274,.147],[.2345,.1612],[.2254,.2398],[.2254,.2529],[.2304,.264],[.2244,.2933],[.2213,.3003],[.2143,.3074],[.2052,.3127]]]},govde:{z:2,e:[.0014,.5774],k:[[[-.1208,.8777],[-.1611,.8247],[-.1915,.7753],[-.1885,.7279],[-.1841,.7239],[-.174,.7037],[-.1649,.6936],[-.1447,.6856],[-.1387,.6709],[-.1285,.6573],[-.1215,.6543],[-.1195,.6453],[-.0027,.705],[-.085,.9339],[-.0883,.9286],[-.0973,.9286],[-.1004,.9326],[-.1014,.9438]],[[-.0027,.705],[.0835,.7485],[.063,.8046],[.0031,.9199],[-.0054,.9449],[-.0399,.9449],[-.0469,.9347],[-.055,.9347],[-.0661,.9437],[-.0741,.9427],[-.0792,.9407],[-.085,.9339]],[[-.1195,.6453],[-.1152,.6396],[-.1326,.6275],[-.1468,.6119],[-.1488,.5817],[-.1427,.5726],[-.1427,.568],[-.0657,.5527],[-.0375,.4572],[-.0278,.4572],[-.0247,.4697],[.0126,.4677],[.0156,.4572],[.0223,.4572],[-.0355,.6883]],[[.0835,.7485],[.1091,.7615],[.181,.7884],[.164,.8424],[.1145,.8813],[.1039,.9449],[.0973,.9449],[.0943,.9296],[.0862,.9296],[.0771,.9407],[.067,.9437],[.061,.9427],[.0519,.9347],[.0439,.9347],[.0378,.9449],[-.0054,.9449],[.0031,.9199],[.063,.8046]],[[.0223,.4572],[.0403,.4572],[.0686,.5527],[.1306,.5674],[.1306,.5746],[.1356,.5827],[.1326,.616],[.1215,.6251],[.1155,.6361],[.1084,.6382],[.1084,.6409],[-.0272,.6925],[-.0355,.6883]],[[.1084,.6409],[.1094,.6543],[.1245,.6614],[.1356,.6856],[.1507,.6916],[.1669,.7098],[.1739,.7249],[.1801,.7269],[.1852,.7753],[.181,.7884],[.1091,.7615],[-.0272,.6925]]]},bas:{z:3,e:[.0028,.8742],k:[[[-.0572,.8919],[-.0269,.8671],[.0319,.8671],[.0172,.9293],[.0027,.972],[-.0086,.971],[-.0177,.9619],[-.0217,.9619],[-.0388,.9508],[-.0399,.9427],[-.0469,.9347],[-.0504,.9347]],[[.0319,.8671],[.0629,.8919],[.0555,.9382],[.0519,.9347],[.0439,.9347],[.0378,.9417],[.0378,.9478],[.0338,.9538],[.0166,.9619],[.0075,.971],[.0027,.972],[.0172,.9293]]]},ustkolS:{z:4,e:[-.1965,.8318],k:[[[-.1202,.8719],[-.0954,.9237],[-.0957,.9286],[-.0994,.9306],[-.1014,.9367],[-.1014,.9548],[-.1084,.9639],[-.1125,.9821],[-.1185,.9861],[-.1296,.9861],[-.1377,.9831],[-.1508,.9831],[-.1609,.978],[-.1881,.975],[-.1871,.9942],[-.181,.9972],[-.1841,.9992],[-.1962,.9982],[-.2063,.9921],[-.2083,.9881],[-.2113,.9881],[-.2113,.9831],[-.2153,.9821],[-.2163,.975],[-.2264,.976],[-.2405,.971],[-.2466,.9639],[-.2436,.9619],[-.2436,.9538],[-.2547,.9457],[-.2557,.9397],[-.2799,.9377],[-.291,.9326],[-.295,.9286],[-.299,.9165],[-.3162,.9115],[-.3222,.9044],[-.3283,.8842],[-.3283,.8731],[-.3232,.8671],[-.3233,.859],[-.2183,.8687]],[[-.3357,.6763],[-.2777,.6233],[-.2321,.6549],[-.2325,.6644],[-.2244,.6674],[-.2063,.6936],[-.1992,.7128],[-.1982,.7269],[-.1907,.7279],[-.1902,.7462],[-.3313,.7512],[-.3333,.7289],[-.3273,.7229],[-.3273,.7118],[-.3323,.6906],[-.3363,.6896]],[[-.1902,.7462],[-.1894,.7753],[-.1378,.812],[-.1202,.8719],[-.2183,.8687],[-.3242,.858],[-.3323,.8318],[-.3414,.8217],[-.3444,.8046],[-.3434,.7904],[-.3232,.7723],[-.3232,.7632],[-.3313,.7512]]]},ustkolR:{z:4,e:[.1908,.8318],k:[[[.1839,.7709],[.1851,.7269],[.1881,.7249],[.1931,.6997],[.2123,.6704],[.2234,.6654],[.2234,.6581],[.2261,.6551],[.2721,.6233],[.33,.6763],[.3306,.6876],[.3262,.6886],[.3212,.7198]],[[.0898,.9237],[.1152,.8707],[.1295,.8211],[.1934,.8289],[.326,.84],[.3182,.8631],[.3182,.8731],[.3212,.8792],[.3192,.8963],[.3101,.9195],[.305,.9246],[.295,.9286],[.2778,.9296],[.2687,.9357],[.2607,.9357],[.2546,.9417],[.2546,.9508],[.2576,.9528],[.2526,.9579],[.2304,.9639],[.2314,.974],[.2365,.977],[.2466,.978],[.2304,.98],[.2234,.976],[.2102,.975],[.2092,.98],[.2052,.9821],[.2052,.9861],[.2002,.9861],[.1992,.9911],[.1921,.9962],[.181,.9992],[.18,1.0042],[.176,1.0042],[.175,.9992],[.1679,.9982],[.1649,.9952],[.177,.9942],[.181,.9891],[.18,.978],[.1608,.979],[.1528,.977],[.1477,.974],[.1477,.9659],[.1427,.9639],[.1165,.9659],[.1034,.9619],[.1003,.9589],[.0953,.9397],[.0953,.9306],[.09,.9296]],[[.1295,.8211],[.1322,.812],[.1837,.7753],[.1839,.7709],[.3212,.7198],[.3272,.7289],[.3262,.7441],[.3232,.7551],[.3182,.7602],[.3182,.7683],[.3393,.7935],[.3403,.8046],[.3333,.8338],[.326,.84],[.1934,.8289]]]},onkolS:{z:5,e:[-.2848,.6622],k:[[[-.3727,.4822],[-.3706,.4627],[-.3787,.4143],[-.3646,.3961],[-.3626,.376],[-.3575,.3679],[-.3414,.3618],[-.3212,.3487],[-.3031,.3538],[-.2799,.3507],[-.2486,.3618],[-.2446,.3659],[-.2415,.3739],[-.2305,.3881],[-.2294,.3971],[-.2173,.4092],[-.2173,.4395],[-.2194,.4455],[-.2254,.4516],[-.2254,.4667],[-.2284,.4728],[-.2355,.4849],[-.2476,.4919],[-.2476,.499],[-.2547,.5091],[-.2547,.5192],[-.2476,.5323],[-.2446,.5474],[-.2275,.5584],[-.2945,.5256]],[[-.3837,.617],[-.3787,.616],[-.3716,.6008],[-.3727,.5746],[-.3787,.5494],[-.3837,.5484],[-.3837,.5361],[-.2985,.5839],[-.2143,.6101],[-.2194,.6271],[-.2495,.6622],[-.3307,.6975],[-.3333,.6896],[-.3535,.6916],[-.3575,.6886],[-.3767,.6472],[-.3787,.6351],[-.3837,.6341]],[[-.3837,.5361],[-.3837,.5303],[-.3797,.5303],[-.3716,.5202],[-.3716,.5121],[-.3757,.5061],[-.3727,.4822],[-.2945,.5256],[-.2275,.5584],[-.2194,.5787],[-.2143,.6101],[-.2985,.5839]]]},onkolR:{z:5,e:[.2792,.6622],k:[[[.3746,.5613],[.3676,.5908],[.3676,.6039],[.3746,.619],[.3756,.6351],[.3565,.6846],[.3494,.6916],[.3272,.6876],[.3251,.6975],[.2438,.6622],[.2092,.6219],[.2052,.6119],[.2153,.5634],[.2795,.5576]],[[.3781,.551],[.3746,.5613],[.2795,.5576],[.2153,.5634],[.2203,.5534],[.2345,.5454],[.2395,.5292],[.2466,.5171],[.2476,.5061],[.2415,.497],[.2415,.4899],[.2324,.4829],[.2224,.4667],[.2224,.4516],[.2153,.4455],[.2133,.4405],[.2123,.4185],[.3062,.4552],[.3666,.4735],[.3736,.505],[.3716,.5202],[.3781,.5277]],[[.2123,.4185],[.2123,.4082],[.2224,.3981],[.2234,.386],[.2365,.3729],[.2375,.3679],[.2435,.3618],[.2738,.3507],[.297,.3538],[.3061,.3497],[.3212,.3497],[.3363,.3608],[.3565,.3699],[.3615,.3961],[.3676,.4012],[.3746,.4133],[.3666,.4735],[.3062,.4552]]]}}};var Rd={oran:.752,boy:1.0077,taban:.0042,sol:.3786,parca:{ustbacakS:{z:0,e:[-.0925,.538],k:[[[-.1569,.55],[-.169,.5315],[-.169,.5097],[-.176,.4898],[-.1094,.4831],[-.0123,.468],[-.0506,.5729],[-.1398,.5666],[-.1398,.5591]],[[-.176,.4898],[-.1831,.4714],[-.173,.4553],[-.172,.4412],[-.1831,.4291],[-.1901,.3928],[-.177,.3656],[-.177,.3566],[-.1898,.3458],[-.1329,.3408],[-.0919,.4104],[-.0651,.4762]],[[-.1329,.3408],[-.1134,.3391],[-.0743,.3261],[-.0743,.3294],[-.0573,.3503],[-.045,.3721],[-.043,.4009],[-.0299,.417],[-.0269,.4432],[-.0173,.4452],[-.0123,.468],[-.0651,.4762],[-.0919,.4104]]]},ustbacakR:{z:0,e:[.075,.538],k:[[[.0104,.438],[.0144,.412],[.0326,.3938],[.0315,.3651],[.0577,.3264],[.096,.3391],[.1762,.3461],[.1746,.3515],[.1666,.3556],[.1666,.3636],[.1754,.3805],[.1746,.4059],[.1696,.4271],[.1605,.4422],[.1605,.4523],[.1642,.464],[.0954,.4546]],[[.1416,.548],[.1273,.5581],[.1273,.5662],[.0331,.5729],[.0313,.568],[.0895,.4534],[.1646,.4644],[.1696,.4755],[.1696,.4815],[.1575,.5215]],[[.0313,.568],[-.0052,.4682],[6e-4,.4422],[.0094,.4422],[.0104,.438],[.0895,.4534]]]},altbacakS:{z:1,e:[-.1308,.3566],k:[[[-.2486,.1669],[-.2496,.156],[-.2385,.1399],[-.2385,.1318],[-.2506,.1147],[-.2536,.0986],[-.2506,.0754],[-.2627,.0664],[-.2667,.0583],[-.2758,.0553],[-.2949,.0422],[-.302,.015],[-.302,.0069],[-.299,.0039],[-.2516,.0019],[-.2506,-.0032],[-.1236,-.0032],[-.1226,.0019],[-.0924,.0039],[-.0823,.0069],[-.0813,.018],[-.0874,.0452],[-.0964,.0553],[-.0964,.0664],[-.0884,.0805],[-.0886,.1059],[-.1624,.1389]],[[-.1786,.3682],[-.177,.3566],[-.1901,.3455],[-.1992,.3163],[-.2083,.3152],[-.2143,.3112],[-.2264,.2951],[-.2274,.2901],[-.2244,.289],[-.2244,.281],[-.2385,.2639],[-.2405,.2487],[-.0679,.1906],[-.0541,.2084],[-.0501,.2296],[-.0501,.2437],[-.0541,.2487],[-.0541,.2608],[-.0501,.278],[-.0622,.3092],[-.0743,.3173],[-.0743,.3294],[-.0692,.3335],[-.0925,.3789],[-.1692,.3789]],[[-.2405,.2487],[-.2425,.2276],[-.2355,.2195],[-.2355,.2094],[-.2446,.1873],[-.2486,.1669],[-.1624,.1389],[-.0886,.1059],[-.0964,.1298],[-.0964,.1439],[-.0679,.1906]]]},altbacakR:{z:1,e:[.1134,.3566],k:[[[.1774,.3495],[.1666,.3556],[.1666,.3619],[.1518,.3789],[.075,.3789],[.052,.3341],[.0577,.3263],[.0577,.3183],[.0477,.3122],[.0336,.2904],[.0315,.2628],[.0356,.2538],[.0356,.2437],[.0285,.2325],[.2258,.1356],[.2361,.151],[.2311,.1893],[.224,.2054],[.224,.2165],[.2311,.2316],[.228,.2699],[.2119,.2991],[.1978,.3011],[.1978,.3082]],[[.0285,.2325],[.0336,.2055],[.0736,.1535],[.0729,.1288],[.0685,.1225],[.0604,.0728],[.0658,.0623],[.0658,.0533],[.0567,.0422],[.0507,.0079],[.0598,.0039],[.1031,.0019],[.1041,-.0032],[.1641,-.0032],[.1237,.1846]],[[.1641,-.0032],[.2361,-.0032],[.2371,.0019],[.2794,.0029],[.2865,.0069],[.2865,.015],[.2794,.0422],[.2553,.0573],[.2472,.0684],[.2361,.0754],[.2381,.0925],[.2331,.1147],[.223,.1248],[.223,.1329],[.2258,.1356],[.1237,.1846]]]},govde:{z:2,e:[.0017,.559],k:[[[-.119,.8744],[-.1588,.8173],[-.1888,.763],[-.1851,.7012],[-.174,.6921],[-.169,.681],[-.1522,.6673],[-.1472,.6639],[-.1347,.6639],[-.1307,.6508],[-.1166,.6427],[-.1146,.6371],[-6e-4,.6954],[-.0779,.9098],[-.0904,.8987],[-.0995,.8997],[-.0995,.9158],[-.0964,.9209],[-.0964,.9279],[-.101,.9355]],[[-.1274,.6107],[-.1428,.5984],[-.1488,.5813],[-.1398,.5682],[-.1398,.5591],[-.1518,.552],[-.0645,.5345],[-.0366,.4403],[-.0269,.4403],[-.0249,.4452],[-.0168,.4452],[-.0109,.4403],[3e-4,.4422],[.0401,.4403],[.045,.4567],[.0146,.54],[-.035,.6354]],[[.045,.4567],[.068,.5345],[.1382,.5512],[.1273,.5581],[.1273,.5662],[.1363,.5793],[.1273,.6072],[.115,.6165],[.1021,.6206],[.1011,.6407],[.1172,.6488],[.1212,.6619],[.1414,.6699],[.1478,.6804],[-.035,.6354],[.0146,.54]],[[-.1146,.6371],[-.1156,.6233],[-.1134,.6204],[-.1274,.6107],[.1478,.6804],[.1525,.6881],[.1605,.6881],[.1615,.6839],[.1641,.6845],[.1636,.6951],[.1666,.7072],[.1756,.7082],[.1776,.7042],[.1832,.763],[.1792,.7771],[.1094,.7509]],[[-6e-4,.6954],[.1094,.7509],[.1792,.7771],[.1622,.8367],[.1134,.8779],[.1048,.9296],[.0991,.9249],[.095,.9047],[.087,.9047],[.0819,.9098],[.0719,.9118],[.0648,.9108],[.0618,.9047],[.0518,.9067],[.0281,.8411],[-.015,.736]],[[.0518,.9067],[.0477,.9118],[.0416,.9128],[.0416,.9239],[.0618,.937],[.064,.9407],[-.0188,.9407],[-.0229,.935],[-.0289,.934],[-.036,.9199],[-.036,.9118],[-.0471,.9037],[-.0561,.9037],[-.0612,.9118],[-.0682,.9148],[-.0722,.9148],[-.0779,.9098],[-.015,.736],[.0281,.8411]]]},bas:{z:3,e:[.0031,.8709],k:[[[-.045,.8849],[-.0297,.8486],[.0485,.8535],[.0527,.8988],[.0601,.9047],[.0537,.9047],[.0477,.9118],[.0416,.9128],[.0416,.9239],[.0618,.937],[.0752,.9534],[.0272,.942],[-.035,.921],[-.036,.9118],[-.0429,.9078]],[[.0752,.9534],[.0759,.9793],[.0678,.9904],[.0527,.9995],[.0527,1.0035],[.0457,1.0035],[.0457,.9995],[.0537,.9884],[.0537,.9793],[.0497,.9723],[.0446,.9672],[.0386,.9642],[.0295,.9642],[.0023,.9481],[-.0057,.9481],[-.0108,.9511],[-.0229,.935],[-.0289,.934],[-.035,.921],[.0272,.942]]]},ustkolS:{z:4,e:[-.1936,.8251],k:[[[-.1219,.8563],[-.119,.8674],[-.0995,.9081],[-.0964,.9279],[-.1005,.935],[-.1166,.9471],[-.1337,.944],[-.1337,.9642],[-.1468,.9723],[-.167,.9773],[-.173,.9743],[-.174,.9592],[-.1881,.9592],[-.1952,.9612],[-.1952,.9712],[-.1932,.9733],[-.1932,.9823],[-.1952,.9843],[-.2264,.9854],[-.2325,.9813],[-.2294,.9702],[-.2304,.9602],[-.2496,.9581],[-.2506,.9723],[-.2577,.9763],[-.2647,.9763],[-.2849,.9672],[-.2879,.9541],[-.301,.9541],[-.308,.9491],[-.3141,.939],[-.3141,.9289],[-.3111,.9259],[-.3101,.8987],[-.3,.8876],[-.3,.8725],[-.3101,.8715],[-.3151,.8654],[-.3201,.8513],[-.3252,.8503],[-.3317,.8428],[-.2213,.853]],[[-.3353,.7552],[-.3332,.7338],[-.3292,.7365],[-.3292,.7405],[-.3332,.7425],[-.3332,.7556],[-.3242,.7566],[-.3131,.7375],[-.3131,.7333],[-.1875,.7284],[-.1867,.763],[-.1357,.8034],[-.1219,.8563],[-.2213,.853],[-.3317,.8428],[-.3332,.8332],[-.3403,.8221],[-.3413,.81],[-.3443,.808],[-.3494,.7959],[-.3383,.7959],[-.3363,.7808],[-.341,.7667]],[[-.3131,.7333],[-.3131,.7284],[-.3221,.7183],[-.3282,.7012],[-.3282,.6961],[-.3181,.6891],[-.3161,.672],[-.3181,.6699],[-.3318,.672],[-.3311,.6567],[-.2739,.6043],[-.2345,.6316],[-.2335,.6417],[-.2244,.6427],[-.2194,.6468],[-.2032,.673],[-.1952,.7022],[-.1881,.7032],[-.1875,.7284]]]},ustkolR:{z:4,e:[.1888,.8251],k:[[[.182,.7559],[.1838,.6809],[.1918,.6693],[.2237,.6357],[.269,.6043],[.3262,.6567],[.3267,.6669],[.3187,.6669],[.3157,.671],[.3157,.68],[.3208,.6861],[.3187,.705]],[[.2687,.9887],[.2502,.9823],[.2411,.9672],[.2401,.9602],[.2492,.9551],[.2553,.945],[.2542,.935],[.2381,.935],[.2361,.9471],[.225,.9531],[.1998,.9461],[.1968,.942],[.1938,.9249],[.1857,.9199],[.1807,.9118],[.1716,.9128],[.1716,.9229],[.1636,.936],[.1625,.942],[.1525,.9471],[.1394,.9471],[.1313,.941],[.1222,.94],[.1132,.9309],[.1001,.9269],[.0958,.9055],[.1141,.8674],[.1303,.8055],[.1989,.8139],[.3389,.8253],[.3328,.8271],[.3328,.8332],[.3288,.8392],[.3197,.8402],[.3197,.8503],[.3268,.8523],[.3268,.8544],[.3248,.8624],[.3157,.8695],[.3137,.8876],[.2996,.8916],[.3026,.9259],[.3127,.936],[.3288,.942],[.3298,.9451]],[[.1303,.8055],[.1818,.763],[.182,.7559],[.3187,.705],[.3187,.7133],[.3238,.7143],[.3238,.7173],[.3197,.7213],[.3197,.7334],[.3167,.7415],[.3097,.7455],[.3097,.7566],[.3187,.7647],[.3248,.7667],[.3268,.7717],[.3349,.7717],[.3359,.7662],[.3399,.7744],[.3399,.7828],[.3429,.7838],[.3399,.7939],[.3369,.7949],[.3369,.806],[.3449,.807],[.3449,.811],[.3429,.8211],[.3389,.8253],[.1989,.8139]]]},onkolS:{z:5,e:[-.2809,.6427],k:[[[-.3604,.4636],[-.3604,.4563],[-.3695,.4432],[-.3705,.3918],[-.3554,.3757],[-.3504,.3545],[-.3433,.3465],[-.3332,.3435],[-.3191,.3324],[-.297,.3304],[-.2889,.3334],[-.2677,.3314],[-.2355,.3469],[-.2304,.3535],[-.2294,.3636],[-.2214,.3687],[-.2133,.3858],[-.2053,.3949],[-.2063,.4251],[-.2153,.4372],[-.2143,.4533],[-.2294,.4745],[-.2405,.4755],[-.2425,.4795],[-.2405,.5168],[-.2254,.5346],[-.2872,.5043]],[[-.3786,.5903],[-.3735,.5893],[-.3675,.5782],[-.3675,.5672],[-.3705,.5631],[-.3685,.5601],[-.3705,.543],[-.3665,.542],[-.3665,.5329],[-.3705,.5259],[-.3705,.5186],[-.2918,.5627],[-.2063,.5895],[-.2103,.6011],[-.2244,.6175],[-.2304,.6196],[-.2335,.6281],[-.246,.6427],[-.3161,.6732],[-.3181,.6699],[-.3312,.672],[-.3373,.6699],[-.3423,.6579],[-.3564,.6377],[-.3574,.6226],[-.3675,.6145],[-.3735,.5964],[-.3786,.5954]],[[-.3705,.5186],[-.3725,.5077],[-.3786,.5057],[-.3786,.5027],[-.3735,.5027],[-.3594,.4835],[-.3604,.4636],[-.2872,.5043],[-.2254,.5346],[-.2153,.549],[-.2063,.5895],[-.2918,.5627]]]},onkolR:{z:5,e:[.276,.6427],k:[[[.3737,.5404],[.3711,.55],[.3661,.5551],[.3732,.5903],[.3661,.6085],[.358,.6115],[.359,.6246],[.3429,.6699],[.3389,.672],[.3339,.672],[.3268,.6669],[.3187,.6669],[.3157,.6751],[.2411,.6427],[.2109,.6075],[.2109,.5984],[.1992,.5867],[.2039,.5424],[.2742,.536]],[[.2039,.5424],[.2361,.5037],[.2381,.4765],[.227,.4745],[.2109,.4523],[.2119,.4362],[.2029,.4251],[.2018,.3966],[.2988,.4345],[.357,.4521],[.357,.4765],[.3681,.4886],[.3711,.5107],[.3671,.5319],[.3737,.5339],[.3737,.5399],[.2742,.536]],[[.2018,.3966],[.2018,.3918],[.2099,.3838],[.218,.3666],[.228,.3606],[.228,.3535],[.2341,.3448],[.2633,.3304],[.2855,.3324],[.2966,.3294],[.3127,.3294],[.3187,.3324],[.3298,.3414],[.3369,.3425],[.348,.3505],[.355,.3717],[.3701,.3878],[.3641,.4321],[.357,.4462],[.357,.4521],[.2988,.4345]]]}}};var en=(i,e)=>i+Math.random()*(e-i),fi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ls=(i,e,t)=>i+(e-i)*t,iu=i=>1-(1-i)**3,Kn=-8.5,fg=-44,pg=-8,mg=[-6.2,0,6.2],gg=[-10.9,-8.1,-4.35,-2.05,2.05,4.35,8.1,10.9];function Cd({s:i,kam:e,ic:t,ayar:n}){let{HARF:s,butun:r,parcalar:a,tasM:o,kirikM:l,altinlar:c,cevre:u,duzlu:d,GUR:h,U:f,RENK:_,sac:T,bulut:p,yonga:m,halka:M,duzM:E,semse:x,yassi:R,KARA:w,FILDISI:g,DER:A,sarsil:U}=t,I=new qt;I.visible=!1,i.add(I);let W=new w0,Y=(b,B)=>W.load(b,X=>{X.colorSpace=mn,X.anisotropy=4,B?.(X)}),L={kok:I,devler:[],gece:0,geceH:0,hazir:!1,acik:!1,dis:[],kilitli:null},q={tex:{value:null},oranR:{value:16/9},ufuk:{value:.58},ekUfuk:{value:.72},gece:{value:0},z:{value:0},kay:{value:new ve},duz:f.duz,duzZ:f.duzZ,ekran:f.ekran},j=0,le=()=>{++j===3&&(L.hazir=!0,n.kaleHazir?.())},J={};L.ovaSec=()=>{let b=e.aspect<.95?"ova-dik":"ova",B=z=>{q.tex.value=z.t,q.oranR.value=z.t.image.width/z.t.image.height,q.ufuk.value=b==="ova"?.58:.47};if(J[b]?.hazir)return B(J[b]);if(J[b])return;let X=J[b]={};X.t=Y(b+".webp?v=1",()=>{X.hazir=!0,((e.aspect<.95?"ova-dik":"ova")===b||!q.tex.value)&&B(X),le()})},L.ovaSec();let fe=[Ed,Rd].map((b,B)=>({v:b,tex:Y(`dev${B+1}.webp?v=1`,le)})),ne=new $e(new Bn(2,2),new wn({uniforms:q,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`uniform sampler2D tex; uniform float oranR,ufuk,ekUfuk,gece,z,duz; uniform vec2 ekran,kay; uniform vec3 duzZ;
    void main(){ vec2 p=gl_FragCoord.xy/ekran; float a=ekran.x/ekran.y, k=min(1.,min(oranR/a,(1.-ufuk)/(1.-ekUfuk)));
      vec2 u=vec2(.5+(p.x-.5)*k*a/oranR, ufuk+(p.y-ekUfuk)*k)+kay; float gk=smoothstep(ufuk+.02,ufuk+.3,u.y); u.x+=gk*(.0035*sin(u.y*17.+z*.16)+.0025*sin(u.y*31.-z*.11)); u.y=clamp(u.y,.003,.997);
      vec3 c=texture2D(tex,u).rgb; float g=exp(-14.*length((u-vec2(.33,ufuk+.035))*vec2(1.7,1.))); c+=vec3(1.,.55,.22)*g*(.20+.05*sin(z*.7))*(1.-gece);
      float l=dot(c,vec3(.3,.55,.15)); c=mix(c,vec3(l)*vec3(.20,.34,.72)*1.05+c*vec3(.05,.06,.12),gece); float y=step(.9975,fract(sin(dot(floor(u*vec2(620.,350.)),vec2(12.9,78.2)))*43758.5))*gk*gece; c+=y*.55;
      vec2 q=p-.5; c*=1.-dot(q,q)*.75; gl_FragColor=vec4(mix(c,duzZ,duz),1.);
      #include <colorspace_fragment>
    }`}));ne.frustumCulled=!1,ne.renderOrder=-9,I.add(ne);let ue=(b,B)=>d(new dn({color:b,roughness:.9,envMap:u,envMapIntensity:.22}),"K",{ad:B,puruz:1,bas:h,renk:`vec3 wk=vK+vKay; float ny=${B==="sur"?"vK.y*1.75":"vK.z*.8"}, sr=floor(ny), bx=vK.x*${B==="sur"?"1.05+vK.z*.8":".55"}+mod(sr,2.)*.5+vKay.x*.37+gh(vec3(sr,2.,vKay.x))*.4; vec2 fb=vec2(fract(bx),fract(ny)); float dz=min(min(fb.x,1.-fb.x)*1.1,min(fb.y,1.-fb.y)*.64); float ton=gh(vec3(floor(bx),sr,vKay.x+3.)); diffuseColor.rgb=tasD(wk*.55,diffuseColor.rgb)*mix(.72,1.12,ton); diffuseColor.rgb*=mix(.34,1.,smoothstep(.015,.065,dz)); ${B==="sur"?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.17,.07),.6*smoothstep(.55,.78,gn(wk*1.9+3.))*smoothstep(1.5,.2,vK.y)); diffuseColor.rgb*=mix(.62,1.08,smoothstep(.0,1.9,vK.y));":"diffuseColor.rgb*=.8;"}`}),ye=ue("#cfc2ad","sur"),Ne=ue("#7f776c","yol"),at=(()=>{let X=new ci([[-.86,0],[.86,0],[.86,1.75],[0,2.25],[-.86,1.75]].map(N=>new ve(...N))),z=new is(X,{depth:.8,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:2});return z.translate(0,0,-.4),z})(),ce=new $e(new li(34,1.1,1.05,1,1,1),ye);ce.position.set(0,.1,-.1),ce.castShadow=ce.receiveShadow=!0,I.add(ce);let Ie=new $e(new Bn(60,30),Ne);Ie.geometry.rotateX(-Math.PI/2),Ie.position.set(0,0,15),Ie.receiveShadow=!0,I.add(Ie),gg.forEach(b=>{let B=new $e(at,ye);B.position.set(b,.6,-.1),B.castShadow=B.receiveShadow=!0,I.add(B),L.dis.push({m:B,x:b,can:Math.abs(b)<9,t:1})});let Be=d(new dn({color:"#6e4522",metalness:.9,roughness:.38,envMap:u,envMapIntensity:1.5}),"K",{ad:"tunc",u:{ucuz:f.ucuz},bas:h,renk:"float pas=gn(vK*5.)*.6+gn(vK*17.)*.4; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.17,.13),smoothstep(.52,.8,pas)*.75);"}),je=d(new dn({color:"#d8963a",metalness:.9,roughness:.28,envMap:u,envMapIntensity:1.7}),"K"),De=d(new dn({color:"#54301a",roughness:.75,envMap:u,envMapIntensity:.3}),"K"),Je=[[0,1.72],[.16,1.72],[.2,1.6],[.13,1.5],[.3,1.42],[.62,1.34],[.66,1.2],[.62,1.1],[.6,.5],[.66,.46],[.66,.34],[.58,.3],[.53,-.6],[.59,-.64],[.59,-.76],[.52,-.8],[.47,-1.5],[.56,-1.58],[.64,-1.72],[.6,-1.86],[.4,-1.86],[.38,-1.2],[0,-1.2]].map(b=>new ve(...b)).reverse(),Ut=new M0(Je,28);Ut.rotateX(Math.PI/2);let st=new T0(.585,.085,10,32),ot=new li(.2,.62,2.1),Mt=new zi(.62,.62,.2,18);Mt.rotateZ(Math.PI/2);let pe=mg.map(b=>{let B=new qt,X=new qt;B.position.set(b,.95,.95);let z=new $e(Ut,Be);z.castShadow=!0,X.add(z);for(let N of[1.15,.4,-.7]){let ee=new $e(st,je);ee.position.z=N,ee.scale.setScalar(N<0?.9:N>1?1.05:1.02),X.add(ee)}X.position.y=.42,X.rotation.x=.1,B.add(X);for(let N of[-1,1]){let ee=new $e(ot,De),me=new $e(Mt,De);ee.position.set(N*.74,.12,.25),me.position.set(N*.98,-.3,-.1),ee.castShadow=me.castShadow=!0,B.add(ee,me)}return I.add(B),{g:B,n:X,x:b,geri:0,v:0,hy:0,hx:.1}}),Re=(b,B)=>b.n.localToWorld(B.set(0,0,-1.95));for(let b of fe){let B=b.v,X=B.boy,z=b.g={};for(let N in B.parca){let ee=B.parca[N];z[N]=ee.k.map(me=>{let _e=me.map(Pt=>new ve(...Pt)),ae=_e.reduce((Pt,Bt)=>Pt+Bt.x,0)/_e.length,ze=_e.reduce((Pt,Bt)=>Pt+Bt.y,0)/_e.length,et=[],bt=[],sn=[],Ft=.02,kn=(Pt,Bt,an,Jn)=>{et.push(Pt-ae,Bt-ze,an),bt.push((Pt+B.sol)/(B.oran*X),(Bt+B.taban)/X),sn.push(Jn)};for(let Pt of yn.triangulateShape(_e,[])){for(let Bt of Pt)kn(_e[Bt].x,_e[Bt].y,Ft,0);for(let Bt of[...Pt].reverse())kn(_e[Bt].x,_e[Bt].y,-Ft,.6)}let Yi=yn.isClockWise(_e);_e.forEach((Pt,Bt)=>{let an=_e[(Bt+1)%_e.length],[Jn,Wn]=Yi?[an,Pt]:[Pt,an];for(let[Nt,Br]of[[Jn,-Ft],[Wn,-Ft],[Wn,Ft],[Jn,-Ft],[Wn,Ft],[Jn,Ft]])kn(Nt.x,Nt.y,Br,1)});let Ii=new nn;return Ii.setAttribute("position",new ft(et,3)),Ii.setAttribute("uv",new ft(bt,2)),Ii.setAttribute("yan",new ft(sn,1)),{g:Ii,x:ae-ee.e[0],y:ze-ee.e[1]}})}}function Te(b){let B={cak:{value:0},pus:{value:0},kizil:{value:0}},X=new Yn({map:b.tex,side:En,toneMapped:!1,alphaTest:.45});return X.userData=B,X.onBeforeCompile=z=>{Object.assign(z.uniforms,B,{duz:f.duz,duzK:f.duzK,gece:q.gece,kor:f.vurgu}),z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute float yan; varying float vY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=yan;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying float vY; uniform float cak,pus,duz,gece,kizil; uniform vec3 duzK;`).replace("#include <alphatest_fragment>","if(vY<.5&&diffuseColor.a<alphaTest) discard; diffuseColor.a=1.;").replace("#include <opaque_fragment>",`vec3 c=diffuseColor.rgb; float kr=smoothstep(.42,.72,c.r-c.b)*smoothstep(.55,.85,c.r)*step(vY,.5); if(vY>.8) c=vec3(.15,.135,.125); else if(vY>.5) c=vec3(.10,.08,.07);
          c=pow(c,vec3(1.3)); c=mix(c*vec3(.80,.72,.72),c*vec3(.34,.44,.78),gece*(1.-kr)*step(vY,.5)); c+=kr*vec3(1.,.38,.06)*(.35+.9*kizil); c=mix(c,mix(vec3(.86,.60,.44),vec3(.13,.19,.36),gece),pus); c=mix(c,vec3(1.,.97,.9),cak); if(duz>.5) c=duzK; gl_FragColor=vec4(c,1.);`)},X.customProgramCacheKey=()=>"dev",X}let Ge=new d0(1,28);Ge.rotateX(-Math.PI/2);let Ce=new wn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.05,.04,.06,.62*smoothstep(1.,.25,length(v))); }"});function ct(b,B){let X=B.v,z=B.g,N=new qt,ee={},me=(_e,ae)=>{let ze=X.parca[_e],et=new qt,bt=ae?X.parca[ae].e:[0,0];et.position.set(ze.e[0]-bt[0],ze.e[1]-bt[1],(ze.z-(ae?X.parca[ae].z:0))*.012),et.userData.f=z[_e].map(sn=>{let Ft=new $e(sn.g,b);return Ft.position.set(sn.x,sn.y,0),et.add(Ft),Ft}),(ae?ee[ae]:N).add(et),ee[_e]=et};for(let[_e,ae]of[["ustbacakS"],["altbacakS","ustbacakS"],["ustbacakR"],["altbacakR","ustbacakR"],["govde"],["bas","govde"],["ustkolS","govde"],["onkolS","ustkolS"],["ustkolR","govde"],["onkolR","ustkolR"]])me(_e,ae);return{g:N,P:ee}}let Me=[];function rt(b,B,X){if(!B.visible)return;B.visible=!1;let z=new $e(B.geometry,b.m);B.updateWorldMatrix(!0,!1),B.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.renderOrder=2,I.add(z);let N=b.boy,ee=(z.position.x-b.g.position.x)/N;Me.push({m:z,t:0,vx:ee*N*en(1.2,3)*X+en(-.1,.1)*N,vy:en(.15,.75)*N*X,vz:en(.1,.6)*N*X,a:[en(-4,4)*X,en(-5,5)*X,en(-3,3)*X],yer:Kn+.2,H:N})}let xt=new Ts(1,16,12),Ct=E("#1a1216"),D=new f0(.8,7,12,1,!0);D.rotateX(-Math.PI/2),D.translate(0,0,3.5);let Lt=Array.from({length:10},()=>{let b=new qt,B=new $e(D,E("#fff",{transparent:!0,opacity:.9})),X=new $e(xt,Ct),z=new $e(xt,E("#fff",{side:ln}));return z.scale.setScalar(1.28),b.add(B,z,X),b.visible=!1,I.add(b),{g:b,k:B,h:z,t:9}}),mt=Array.from({length:6},()=>{let b=new qt,B=new $e(x(1.12,.6),E(w)),X=new $e(x(1,.56),E("#ffb02e")),z=new $e(x(.6,.5),E("#fffbe8"));return X.position.z=.02,z.position.z=.04,b.add(B,X,z),b.visible=!1,b.renderOrder=5,I.add(b),{g:b,b:X,t:9}});function wt(b,B,X,z,N,ee=.17){let me=mt.find(_e=>_e.t>=1)||mt[0];me.t=0,me.sure=ee,me.R=z,me.g.position.set(b,B,X),me.b.material.color.set(N||"#ffb02e"),me.don=en(0,3),me.g.visible=!0}let Se=o.clone();Se.color.set("#fffaf0"),Se.emissive.set("#fff0d8"),Se.emissiveIntensity=.2,Se.onBeforeCompile=o.onBeforeCompile,Se.customProgramCacheKey=()=>"Htas";let Vt=E(w),ke=new G,Qe=new G,C=new Ln;function v(b,B){let z=[...b].map(ae=>s[ae].en),N=z.reduce((ae,ze)=>ae+ze,0)+.09*(b.length-1),ee=new qt,me=-N/2,_e=[...b].map((ae,ze)=>{let et=Se;B&&(et=c.find(Ft=>Ft.userData.bos)||c[ze],et.userData.bos=!1,et.userData.sil.value=0,et.userData.parla.value=-3,et.opacity=1);let bt=new $e(r(ae),et),sn=new $e(R(ae,!0),Vt);return bt.position.x=me+z[ze]/2,sn.position.set(me+z[ze]/2,.5,-A*.55),sn.scale.setScalar(1.13),me+=z[ze]+.09,ee.add(bt,sn),{c:ae,m:bt,k:sn,x:bt.position.x,durum:0,at:0}});return ee.visible=!1,I.add(ee),{g:ee,hr:_e,top:N,al:B}}let Z=b=>{if(I.remove(b.g),b.al)for(let B of b.hr)B.m.material.userData.bos=!0};L.koy=({h:b,altin:B=!1,sx:X=0,hiz:z=1,olcek:N=1,tip:ee="dev",uzak:me,cesit:_e})=>{let ae={h:b,altin:B,sx:X,tip:ee,hiz:z,olcek:N,t:0,yol:0,i:0,y:v(b,B),boy:18*N*(e.aspect<.95?1.32:1),adim:en(0,6),sars:0,olu:0,vurulan:0,buyuk:1};if(ee==="dev"){ae.C=fe[_e??(Math.random()<.5?0:1)],ae.m=Te(ae.C),ae.k=ct(ae.m,ae.C),ae.g=ae.k.g,ae.g.scale.setScalar(ae.boy),I.add(ae.g),ae.gol=new $e(Ge,Ce),ae.gol.renderOrder=1,I.add(ae.gol);let ze=ae.k.P;ae.sira=[ze.ustkolS,ze.ustkolR,ze.onkolS,ze.govde,ze.onkolR,ze.bas].flatMap(et=>et.userData.f.map(bt=>[bt,Math.random()+(et===ze.bas?1.2:et===ze.govde?.5:0)])).sort((et,bt)=>et[1]-bt[1]).map(et=>et[0])}return ae.z=me??fg,L.devler.push(ae),he(ae,0),ae};let xe=b=>(e.position.z-b)*Math.tan(e.fov*Math.PI/360);function he(b,B){let X=xe(b.z),z=X*e.aspect,N=e.aspect<.95,ee=b.sx*z*(N?.9:1);b.g&&(b.g.position.set(ee,Kn,b.z),b.gol.position.set(ee,Kn+.02,b.z+.3),b.gol.scale.set(b.boy*.36,1,b.boy*.16),b.m.userData.pus.value=fi((e.position.z-b.z-24)/46)*.2);let me=Math.min(2*X*(N?.056:.092),2*z*(N?.5:.265)/b.y.top)*b.buyuk,_e=e.position.z-b.z,ae=e.position.y+(3.05-e.position.y)*_e/(e.position.z+.1)+me*.8,ze=b.g?Math.max(ae,Kn+b.boy*.56+(b.bob||0)):Ls(6.2,4.4,fi(b.t/9))+Math.sin(b.t*1.6)*.12;b.y.g.visible=!0,b.o=me,b.px=ee,b.y.g.scale.setScalar(me),b.yb=ze-me*.5,b.gy=X,b.y.g.position.set(ee,b.yb+(b.yuk||0)*X,b.z+(b.g?1.6:0)),b.y.g.rotation.z=(b.rz||0)*.6}function we(b){let B=[];for(let X of L.devler){if(X.olu&&!X.altin)continue;let z=X.y.top*X.o*.5+X.o*.2;Ee.set(X.px-z,X.yb,X.y.g.position.z).project(e),oe.set(X.px+z,X.yb+X.o*1.12,X.y.g.position.z).project(e);let N=Ee.y,ee=oe.y-Ee.y,me=0,_e=Ee.x,ae=oe.x;for(let ze=0;ze<4;ze++){let et=B.find(bt=>_e<bt.x1&&ae>bt.x0&&N<bt.y1&&N+ee>bt.y0);if(!et)break;N=et.y1+.012}B.push({x0:_e,x1:ae,y0:N,y1:N+ee}),me=N-Ee.y,!X.olu&&(X.yuk=X.yuk===void 0?me:Ls(X.yuk,me,1-Math.exp(-b*7)),X.y.g.position.y=X.yb+X.yuk*X.gy)}}let Ee=new G,oe=new G;L.konum=(b,B,X)=>X.set(b.px+b.y.hr[B].x*b.o,b.y.g.position.y+.5*b.o,b.y.g.position.z+.3);let se=[];L.at=(b,B,X)=>{L.konum(b,B,Qe);let z=pe.slice().sort((ee,me)=>Math.abs(ee.x-b.px*.5)+ee.geri*5-Math.abs(me.x-b.px*.5)-me.geri*5)[0];be(z,Qe,1),Re(z,ke),z.v=9,wt(ke.x,ke.y,ke.z-.2,.95,b.altin?"#ffd257":"#ffb02e"),p(ke.x,ke.y-.1,ke.z-.3,.5,.55),U(.55);let N=Lt.find(ee=>ee.t>=1)||Lt[0];N.t=0,N.a=ke.clone(),N.d=b,N.i=B,N.g.visible=!0,N.k.material.color.copy(b.altin?_.altin:_.vurgu),N.h.material.color.copy(N.k.material.color),b.y.hr[B].yolda=!0,se.push({t:.125,f:()=>Oe(b,B,X)})};function be(b,B,X){b.hy=Math.atan2(-(B.x-b.x),-(B.z-b.g.position.z))*.85,b.hx=fi(Math.atan2(B.y-1.4,b.g.position.z-B.z),-.05,.32)+.06,X&&(b.n.rotation.y=Ls(b.n.rotation.y,b.hy,.8),b.n.rotation.x=Ls(b.n.rotation.x,b.hx,.8),b.n.updateWorldMatrix(!0,!1))}function Oe(b,B,X){let z=b.y.hr[B];if(!z||z.durum)return;z.durum=1,L.konum(b,B,ke);let N=b.o;if(b.vurulan++,n.carpti?.(),b.altin){T(ke.x,ke.y,ke.z,7,_.altin,"yaprak",N),X&&(b.olu=1e-4,n.altinTamam?.(b));return}z.m.visible=z.k.visible=!1,wt(ke.x,ke.y,ke.z-.4,N*1.15,_.vurgu,.2),T(ke.x,ke.y,ke.z,9,_.oz,"kivilcim",N),m(ke.x,ke.y,ke.z,5,N,1.4);for(let me of a(z.c)){let _e=new $e(me.g,l);_e.scale.setScalar(N),_e.position.set(ke.x+me.x*N,ke.y+(me.y-.5)*N,ke.z),I.add(_e),Me.push({m:_e,t:.55,vx:(me.x*5+en(-1.5,1.5))*N,vy:en(1,5)*N,vz:en(0,4)*N,a:[en(-7,7),en(-6,6),en(-7,7)],yer:Kn,H:N*3})}if(!b.g)return;b.m.userData.cak.value=.7,b.sars=1,b.rzH=(B/b.h.length-.5)*.16;let ee=b.cok?0:Math.floor(b.sira.length*.62*b.vurulan/b.h.length);for(;(b.kopan||0)<ee&&!X;)rt(b,b.sira[b.kopan||0],.8),b.kopan=(b.kopan||0)+1;X&&k(b)}function k(b){b.olu=1e-4;let B=b.boy;b.g.traverse(X=>{X.isMesh&&rt(b,X,en(.5,1.1))}),b.gol.visible=!1;for(let X=0;X<7;X++)p(b.px+en(-.3,.3)*B,Kn+en(.05,.55)*B,b.z+1,en(.07,.13)*B,en(.7,1.1));M(0,b.px,Kn+.1,b.z+.5,.1*B,1.1*B,.7,_.fil),wt(b.px,Kn+.6*B,b.z+1,.42*B,_.vurgu,.3),T(b.px,Kn+.55*B,b.z+2,22,_.vurgu,"nokta",B*.22),U(2,!0),n.devYikildi?.(b)}L.yeniYazi=(b,B,X)=>se.push({t:X,f:()=>{if(!b.olu){Z(b.y),b.h=B,b.i=0,b.vurulan=0,b.y=v(B,!1),b.sars=1.6,wt(b.px,Kn+.6*b.boy,b.z+1.2,.3*b.boy,_.vurgu,.3);for(let z=0;z<7&&b.sira[b.kopan||0];z++)rt(b,b.sira[b.kopan||0],1),b.kopan=(b.kopan||0)+1;U(1.8,!0),he(b,0),b.hazirla?.()}}}),L.yanlis=b=>{b&&(b.sars=.35)},L.disKir=b=>{let B=L.dis.filter(X=>X.can).sort((X,z)=>Math.abs(X.x-b)-Math.abs(z.x-b))[0];if(!B)return 0;B.can=!1,B.t=0;for(let X=0;X<4;X++)p(B.x+en(-.7,.7),en(.9,2.2),.3,en(.35,.6),.9);return m(B.x,1.6,0,26,3.4,1.3),U(3,!0),L.can()},L.can=()=>L.dis.filter(b=>b.can).length,L.onar=()=>{let b=L.dis.find(B=>!B.can&&Math.abs(B.x)<9);return b?(b.can=!0,b.altin=1,T(b.x,1.5,.6,20,_.altin,"yaprak",1.6),!0):!1};function re(b,B){let X=b.can||Math.abs(b.x)>9?1:0;b.t=fi(b.t+(X?B*2.2:-B*9)),b.m.scale.y=Math.max(.12,b.can||Math.abs(b.x)>9?iu(b.t):b.t)}return L.adim=(b,B,X)=>{if(L.acik){q.z.value=X,L.gece+=(L.geceH-L.gece)*Math.min(1,B*1.5),q.gece.value=L.gece;for(let z of se.filter(N=>(N.t-=b)<=0))se.splice(se.indexOf(z),1),z.f();L.dis.forEach(z=>re(z,b));for(let z of pe)z.v+=(-z.geri*210-z.v*17)*b,z.geri+=z.v*b,z.n.position.z=z.geri*.9,z.n.rotation.x+=(z.hx-z.n.rotation.x)*Math.min(1,b*9),z.n.rotation.y+=(z.hy-z.n.rotation.y)*Math.min(1,b*9),z.g.position.z=.95+z.geri*.35;L.kilitli&&!L.kilitli.olu&&(L.konum(L.kilitli,Math.min(L.kilitli.i,L.kilitli.h.length-1),Qe),pe.forEach(z=>be(z,Qe)));for(let z=L.devler.length-1;z>=0;z--){let N=L.devler[z];N.t+=b;let ee=L.kilitli===N;N.buyuk+=((ee?1.14:1)-N.buyuk)*Math.min(1,b*12),N.sars*=Math.exp(-b*7);for(let me of N.y.hr)me.durum&&N.altin&&(me.at+=b,me.m.material.userData.sil.value=fi(me.at/.16));if(N.olu){if(N.olu+=b,N.altin){let me=fi(N.olu/.7);he(N,b),N.y.g.position.y+=-me*me*3.2,N.y.g.position.z+=me*5,N.y.g.scale.multiplyScalar(1-me*.8);for(let _e of N.y.hr)_e.m.material.opacity=1-fi((me-.7)/.3);N.y.hr.forEach(_e=>_e.k.visible=!1)}N.olu>.75&&(Z(N.y),N.g&&I.remove(N.g,N.gol),L.devler.splice(z,1));continue}if(N.tip==="dev"){let me=N.k.P,_e=N.C.v;N.vuruyor||(N.yol=fi(N.yol+b*N.hiz*(1-.8*fi(N.sars*2))),N.z=Ls(N.z0??=N.z,pg,N.yol),N.adim+=b*(2.3+1.1*N.hiz*8)*(1-.7*fi(N.sars*2)),N.yol>=1&&(N.vuruyor=1e-4));let ae=Math.sin(N.adim),ze=Math.cos(N.adim),et=Math.max(0,ae),bt=Math.max(0,-ae);N.rz=ae*.035+(N.rzH||0)*N.sars,me.ustbacakS.position.y=_e.parca.ustbacakS.e[1]+et*.05,me.altbacakS.scale.y=1-et*.2,me.altbacakS.rotation.z=-et*.06,me.ustbacakR.position.y=_e.parca.ustbacakR.e[1]+bt*.05,me.altbacakR.scale.y=1-bt*.2,me.altbacakR.rotation.z=bt*.06,me.govde.position.y=_e.parca.govde.e[1]+Math.abs(ze)*.014-.01-N.sars*.012,me.govde.rotation.z=N.rz,me.govde.position.x=ae*.012,me.bas.rotation.z=-N.rz*1.6,me.ustkolS.rotation.z=ae*.09-N.sars*.2,me.ustkolR.rotation.z=ae*.09+N.sars*.2,me.onkolS.rotation.z=ae*.07-.03,me.onkolR.rotation.z=ae*.07+.03,me.ustkolS.scale.setScalar(1+bt*.035),me.ustkolR.scale.setScalar(1+et*.035),N.bob=Math.abs(ze)*.014*N.boy;let sn=Math.sign(ae);if(sn!==N.ay){N.ay=sn;let Ft=fi(1-(e.position.z-N.z-20)/45);N.t>.3&&(p(N.px+sn*-.13*N.boy,Kn+.2,N.z+.6,.045*N.boy,.6),U(.25+Ft*.9),n.adimSesi?.(Ft))}if(N.vuruyor){N.vuruyor+=b;let Ft=N.vuruyor,kn=Ft<.5?iu(Ft/.5):Math.max(0,1-(Ft-.5)/.1);me.ustkolS.rotation.z=-kn*2.3,me.ustkolR.rotation.z=kn*2.3,me.onkolS.rotation.z=-kn*.5,me.onkolR.rotation.z=kn*.5,N.g.scale.setScalar(N.boy*(1+kn*.06)),Ft>.6&&(n.surVuruldu?.(N,L.disKir(N.px*.6)),k(N))}N.m.userData.cak.value*=Math.exp(-b*15),N.m.userData.kizil.value=.5+.5*Math.sin(N.t*3)+(ee?.6:0)}else N.t>N.omur&&(N.olu=.01,N.kacti=!0,n.altinKacti?.(N));he(N,b)}we(b);for(let z of Lt)if(z.t<1){z.t+=b/.125;let N=Math.min(1,z.t);L.konum(z.d,z.i,Qe),z.g.position.lerpVectors(z.a,Qe,N),z.g.position.y+=Math.sin(N*Math.PI)*.7,ke.copy(Qe).sub(z.a).normalize(),z.g.quaternion.setFromUnitVectors(Qe.set(0,0,-1),ke),z.g.scale.setScalar(Ls(.24,.2+z.d.o*.2,N)),z.t>=1&&(z.g.visible=!1)}for(let z of mt)if(z.t<1){z.t+=b/z.sure;let N=Math.min(1,z.t);z.g.quaternion.copy(e.quaternion),z.g.rotateZ(z.don+N*.3),z.g.scale.setScalar(z.R*(N<.5?Ls(.5,1,iu(N*2)):Math.max(.001,1-((N-.5)*2)**2))),z.t>=1&&(z.g.visible=!1)}for(let z=Me.length-1;z>=0;z--){let N=Me[z];N.t+=b,N.vy-=15*b*(N.H>6?1.3:1),N.m.position.x+=N.vx*b,N.m.position.y+=N.vy*b,N.m.position.z+=N.vz*b,N.m.rotation.x+=N.a[0]*b,N.m.rotation.y+=N.a[1]*b,N.m.rotation.z+=N.a[2]*b,N.m.material.userData.cak&&N.t<.6&&(N.m.material.userData.cak.value*=Math.exp(-b*9)),N.m.position.y<N.yer&&N.vy<0&&(!N.toz&&N.H>6&&(N.toz=1,Math.random()<.3&&p(N.m.position.x,Kn+.2,N.m.position.z+.5,.035*N.H,.6)),N.m.position.y=N.yer,N.vy*=-.25,N.vx*=.5,N.vz*=.5,N.a=N.a.map(ee=>ee*.4)),N.t>1.1&&N.m.scale.multiplyScalar(Math.max(.01,1-b*6)),N.t>1.6&&(I.remove(N.m),Me.splice(z,1))}}},L.temizle=()=>{se.length=0;for(let b of L.devler)Z(b.y),b.g&&I.remove(b.g,b.gol);L.devler.length=0;for(let b of Me)I.remove(b.m);Me.length=0,L.kilitli=null;for(let b of Lt)b.t=9,b.g.visible=!1;L.dis.forEach(b=>{b.can=Math.abs(b.x)<9,b.t=1})},L.ufuk=b=>{q.ekUfuk.value=b},L.kay=(b,B)=>q.kay.value.set(b,B),L}var Ld=[{x:0,t:"KeyQ Q ls|KeyW W ly|KeyE E lo|KeyR R li|KeyT T li|KeyY Y ri|KeyU U ri|KeyI I ro|KeyO O ry|KeyP P rs|BracketLeft Ğ rs|BracketRight Ü rs"},{x:.3,t:"KeyA A ls|KeyS S ly|KeyD D lo|KeyF F li|KeyG G li|KeyH H ri|KeyJ J ri|KeyK K ro|KeyL L ry|Semicolon Ş rs|Quote İ rs"},{x:.8,t:"KeyZ Z ls|KeyX X ly|KeyC C lo|KeyV V li|KeyB B li|KeyN N ri|KeyM M ri|Comma Ö ro|Period Ç ry"}],_g={s:"serçe",y:"yüzük",o:"orta",i:"işaret",b:"başparmak"},pi={},Zn={};Ld.forEach(i=>i.t.split("|").forEach(e=>{let[t,n,s]=e.split(" ");pi[n]={kod:t,k:s,parmak:(s[0]==="l"?"sol ":"sağ ")+_g[s[1]]},Zn[t]=n}));pi[" "]={kod:"Space",k:"rb",parmak:"başparmak"};Zn.Space=" ";var Dr={bordo:{ad:"Bordo",ic:"#78183a",dis:"#12030a",zemin:"#54112a",vurgu:"#16e0cc",oz:"#f0fffc",kir:"#ff9db0"},lacivert:{ad:"Lâcivert",ic:"#1c3f9c",dis:"#040818",zemin:"#122a6c",vurgu:"#ff8a2b",oz:"#fff6e8",kir:"#9db8ff"},zumrut:{ad:"Zümrüt",ic:"#0f6a54",dis:"#02100c",zemin:"#0a4638",vurgu:"#ff5d79",oz:"#fff0f2",kir:"#a8ffe2"},erguvan:{ad:"Erguvan",ic:"#6a2092",dis:"#0e0316",zemin:"#471464",vurgu:"#5cf2ff",oz:"#f0feff",kir:"#e0a8ff"},siyah:{ad:"Kara",ic:"#3a3532",dis:"#060505",zemin:"#26221f",vurgu:"#ff4a2e",oz:"#fff3ec",kir:"#ffd9c0"}},dt=(i,e)=>i+Math.random()*(e-i),Ds=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gn=(i,e,t)=>i+(e-i)*t,xg={kup:i=>1-(1-i)**3,dort:i=>1-(1-i)**4,ust:i=>i>=1?1:1-2**(-10*i),geri:(i,e=1.4)=>1+(e+1)*(i-1)**3+e*(i-1)**2},{kup:Pr,dort:vg,ust:Id,geri:Pd}=xg,Ns="#f1e6cf",Lr="#12060a";function Dd(i,e){let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new ll({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.kayit});n.toneMapping=D0,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=ws;let s=Math.min(devicePixelRatio||1,2);n.setPixelRatio(s);let r=new gr,a=new vn(38,1,.1,120),o={ic:{value:new nt},dis:{value:new nt},vurgu:{value:new nt},duz:{value:0},duzZ:{value:new nt},duzH:{value:new nt(Ns)},duzK:{value:new nt(Lr)},ekran:{value:new ve(1,1)},guc:{value:0},nefes:{value:0},sis:{value:0},ucuz:{value:0}},l=`uniform vec3 ic,dis,vurgu,duzZ; uniform float duz,guc,nefes; uniform vec2 ekran;
    vec3 fon(vec2 f){ vec2 u=f/ekran; vec2 q=(u-vec2(.5,.60))*vec2(ekran.x/ekran.y>1.?1.05:.8,1.35); float d=length(q);
      vec3 c=mix(ic*(1.+.30*guc+.05*nefes),dis,smoothstep(.02,.80,d)); c+=vurgu*.055*guc*smoothstep(.5,.0,d);
      float g=fract(sin(dot(floor(f*.75),vec2(12.9898,78.233)))*43758.5453); c*=.965+.07*g; return c; }`,c=new wn({uniforms:o,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:l+`void main(){ gl_FragColor=vec4(mix(fon(gl_FragCoord.xy),duzZ,duz),1.);
#include <colorspace_fragment>
}`}),u=new $e(new Bn(2,2),c);u.frustumCulled=!1,u.renderOrder=-10,r.add(u);let d="float gh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float gn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z); } vec3 tasD(vec3 p,vec3 c){ if(ucuz>.5) return c; float a=gn(p*3.1+gn(p*6.)*1.4), v=abs(gn(p*2.3+vec3(7.))-.5)*2., t=gn(p*38.); c*=mix(.84,1.06,a); c=mix(c*vec3(.62,.52,.47),c,smoothstep(.0,.13,v)*.55+.45); return c*mix(.90,1.05,t); }";function h(P,V,Q){return P.onBeforeCompile=ie=>{ie.uniforms.duz=o.duz,ie.uniforms.ucuz=o.ucuz,ie.uniforms.duzR=V==="K"?o.duzK:o.duzH,ie.uniforms.duzK=o.duzK,ie.uniforms.vurguR=o.vurgu,Q?.u&&Object.assign(ie.uniforms,Q.u),ie.vertexShader=ie.vertexShader.replace("#include <common>",`#include <common>
`+(Q?.ic?"attribute float ic; varying float vIc;":"")+"varying vec3 vK,vKay;").replace("#include <begin_vertex>",`#include <begin_vertex>
vK=position; vKay=vec3(floor(modelMatrix[3].x*.4),0.,0.);`+(Q?.ic?"vIc=ic;":"")),ie.fragmentShader=ie.fragmentShader.replace("#include <common>",`#include <common>
uniform float duz,ucuz; uniform vec3 duzR,duzK,vurguR; varying vec3 vK,vKay;`+(Q?.ic?"varying float vIc;":"")+(Q?.bas||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(Q?.renk||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(Q?.puruz?"if(ucuz<.5){ vec3 gp=vK*26.; float g0=gn(gp); vec3 gg=vec3(gn(gp+vec3(.35,0,0))-g0,gn(gp+vec3(0,.35,0))-g0,gn(gp+vec3(0,0,.35))-g0); normal=normalize(normal-"+(Q.puruz===1?"":Q.puruz)+".34*gg); }":"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(Q?.metal||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(Q?.isik||"")).replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+(Q?.son||"")+"if(duz>.5) gl_FragColor=vec4("+(Q?.ic?"mix(duzR,duzK,step(.5,vIc))":"duzR")+",1.);")},P.customProgramCacheKey=()=>V+(Q?.ad||""),P}let f=new dn({roughness:.95,metalness:0});f.onBeforeCompile=P=>{Object.assign(P.uniforms,o),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=(modelMatrix*vec4(position,1.)).xyz;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vD;`+l).replace("#include <opaque_fragment>",`#include <opaque_fragment>
      float uz=smoothstep(1.5,9.,length(vec2(vD.x*.62,vD.z+2.))); gl_FragColor.rgb=mix(gl_FragColor.rgb,fon(gl_FragCoord.xy),uz); if(duz>.5) gl_FragColor.rgb=duzZ;`)},f.toneMapped=!1;let _=new $e(new Bn(90,60),f);_.rotation.x=-Math.PI/2,_.position.z=-8,_.receiveShadow=!0,r.add(_);let T=-2,p=new As("#fffaf2",3.5);p.position.set(-7.5,10,8),p.target.position.set(0,0,T+2),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-10,right:10,top:8,bottom:-7,near:2,far:30}),p.shadow.bias=-8e-4,p.shadow.normalBias=.035,p.shadow.radius=3,r.add(p,p.target);let m=new As("#fff",3.4);m.position.set(7,2.6,-9),r.add(m);let M=new As("#fff",1.6);M.position.set(-9,2,-7),r.add(M);let E=new E0("#fff","#000",.42);r.add(E);let x=new I0("#fff",0,13,1.5);r.add(x);let R=(()=>{let P=new gr;P.background=new nt("#0b0608");let V=(Ae,He,H,F,ge,We,it="#fff")=>{let tt=new $e(new Bn(F,ge),new Yn({color:new nt(it).multiplyScalar(We),side:En}));tt.position.set(Ae,He,H),tt.lookAt(0,0,0),P.add(tt)};V(-5,6,4,7,2,9,"#fff2dd"),V(7,2.5,1,1,8,7),V(-8,1,-3,1,8,5),V(0,3,9,12,1,3.5),V(0,-5,4,12,3,.6);let Q=new Rr(n),ie=Q.fromScene(P,.02).texture;return Q.dispose(),ie})(),w=h(new dn({color:"#fdf6e8",roughness:.55,envMap:R,envMapIntensity:.32}),"H",{ad:"tas",u:{sis:o.sis,icS:o.ic},bas:"uniform float sis; uniform vec3 icS;"+d,puruz:1,renk:"diffuseColor.rgb=tasD(vK+vKay,diffuseColor.rgb);diffuseColor.rgb*=mix(vec3(.80,.74,.72),vec3(1.05),smoothstep(-.05,.95,vK.y));",son:"gl_FragColor.rgb=mix(gl_FragColor.rgb,icS*.5,sis*.93);"}),g=new Yn({toneMapped:!1}),A=h(new dn({color:"#fdf6e8",roughness:.6,envMap:R,envMapIntensity:.28}),"H",{ad:"kirik",ic:1,u:{kor:{value:1}},bas:"uniform float kor;"+d,puruz:1,renk:"diffuseColor.rgb=tasD(vK+vKay,diffuseColor.rgb); diffuseColor.rgb=mix(diffuseColor.rgb,vurguR*.28,vIc);",isik:"float dm=gn(vK*9.+vKay); totalEmissiveRadiance+=vIc*vurguR*kor*(.35+1.1*smoothstep(-.3,.3,vK.z)*mix(.55,1.25,dm));"}),U=Array.from({length:14},()=>{let P={value:0},V={value:-3},Q=h(new dn({color:"#fdf6e8",roughness:.3,envMap:R,envMapIntensity:1.25,transparent:!0}),"H",{ad:"altin",u:{sil:P,parla:V},puruz:"(1.-.8*vA)*",bas:d+"uniform float sil,parla; float vA,vC;",renk:"vC=(vK.x*.82+vK.y*.57)+.45; vA=(1.-smoothstep(sil*2.-.06,sil*2.,vC))*step(.001,sil); diffuseColor.rgb=mix(tasD(vK+vKay,diffuseColor.rgb)*mix(vec3(.80,.74,.72),vec3(1.05),smoothstep(-.05,.95,vK.y)),diffuseColor.rgb,vA); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.60,.12),vA);",metal:"metalnessFactor=vA*.62; roughnessFactor=mix(.6,.24,vA);",isik:"totalEmissiveRadiance+=vA*vec3(.50,.24,.018)+vec3(1.,.95,.8)*1.6*(smoothstep(.10,.0,abs(vC-sil*2.)) * step(.01,sil)*step(sil,.98) + .8*smoothstep(.16,.0,abs(vC-parla)));"});return Q.userData={sil:P,parla:V,bos:!0},Q}),I=P=>{let[V,...Q]=P,ie=new ci(V.map(Ae=>new ve(...Ae)));return ie.holes=Q.map(Ae=>new Ss(Ae.map(He=>new ve(...He)))),ie},W=.5,Y={},L=(P,V)=>Y[P]??=V(),q=P=>L("b"+P,()=>{let V=new is(Vi[P].b.map(I),{depth:W-.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05,bevelSegments:3,curveSegments:1});return V.translate(-Vi[P].en/2,0,-(W-.1)/2),V}),j=(P,V)=>L((V?"d":"y")+P,()=>{let Q=new vr(Vi[P][V?"k":"b"].map(I),1);return Q.translate(-Vi[P].en/2,-.5,0),Q}),le=P=>L("p"+P,()=>Vi[P].p.map(V=>{let Q=[],ie=[],[Ae,He]=V.m,H=W/2,F=.035,ge=(_t,Xt,ti,gi)=>{Q.push(_t-Ae,Xt-He,ti),ie.push(gi)},We=V.h.map(_t=>_t.map(Xt=>new ve(...Xt))),it=We.flat();for(let _t of yn.triangulateShape(We[0],We.slice(1))){for(let Xt of _t)ge(it[Xt].x,it[Xt].y,H,0);for(let Xt of[..._t].reverse())ge(it[Xt].x,it[Xt].y,-H,0)}We.forEach((_t,Xt)=>{let ti=yn.isClockWise(_t)!==Xt>0;_t.forEach((gi,xu)=>{let vu=_t[(xu+1)%_t.length],Ws=V.d[Xt][xu]?0:1,[Xs,qs]=ti?[vu,gi]:[gi,vu];ge(Xs.x,Xs.y,-H,Ws),ge(qs.x,qs.y,-H,Ws),ge(qs.x,qs.y,H,Ws),ge(Xs.x,Xs.y,-H,Ws),ge(qs.x,qs.y,H,Ws),ge(Xs.x,Xs.y,H,Ws)})});let tt=new nn;return tt.setAttribute("position",new ft(Q,3)),tt.setAttribute("ic",new ft(ie,1)),tt.computeVertexNormals(),{g:tt,x:Ae-Vi[P].en/2,y:He,a:V.a}})),J=(P,V)=>{let Q=new ci;for(let ie=0;ie<P;ie++){let[Ae,He]=V(ie);ie?Q.lineTo(Ae,He):Q.moveTo(Ae,He)}return new vr(Q)},fe=(P,V)=>J(16,Q=>{let ie=Q*Math.PI/8+Math.PI/8,Ae=Q%2?P*V:P;return[Math.cos(ie)*Ae,Math.sin(ie)*Ae]}),ne=J(4,P=>[[0,.5],[.5,0],[0,-.5],[-.5,0]][P].map(V=>V*1)),ue=(P,V)=>new Yn({color:P,toneMapped:!1,side:En,...V}),ye=.96,Ne=new qt;Ne.position.set(0,1,3.15),Ne.rotation.x=.26,r.add(Ne);function at(P,V,Q,ie,Ae=.12,He=.05){let H=new ci,F=-P/2,ge=-V/2;H.moveTo(F+ie,ge),H.lineTo(F+P-ie,ge),H.quadraticCurveTo(F+P,ge,F+P,ge+ie),H.lineTo(F+P,ge+V-ie),H.quadraticCurveTo(F+P,ge+V,F+P-ie,ge+V),H.lineTo(F+ie,ge+V),H.quadraticCurveTo(F,ge+V,F,ge+V-ie),H.lineTo(F,ge+ie),H.quadraticCurveTo(F,ge,F+ie,ge);let We=new is(H,{depth:Q,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:4,curveSegments:5});We.rotateX(-Math.PI/2);let it=We.attributes.position;for(let tt=0;tt<it.count;tt++){let _t=Ds(it.getY(tt)/Q),Xt=1-Ae*_t;it.setX(tt,it.getX(tt)*Xt),it.setZ(tt,it.getZ(tt)*Xt-.03*_t)}if(We.computeVertexNormals(),He){let tt=We.attributes.normal;for(let _t=0;_t<it.count;_t++)if(tt.getY(_t)>.95){let Xt=new G(-it.getX(_t)/P*2*He*4,1,-it.getZ(_t)/V*2*He*2).normalize();tt.setXYZ(_t,Xt.x,Xt.y,Xt.z)}}return We}let ce=h(new dn({color:"#2a1a1f",roughness:.33,metalness:.1,envMap:R,envMapIntensity:.75}),"K"),Ie=h(new dn({color:"#1b0f14",roughness:.6,metalness:0,envMap:R,envMapIntensity:.35}),"K"),Be=new $e(at(12.15,4.5,.1,.22,0,0),Ie);Be.position.set(0,-.12,1.62),Be.castShadow=Be.receiveShadow=!0,Ne.add(Be);let je=at(ye*.84,ye*.84,.3,.1),De=at(5.3,ye*.78,.26,.1,.03),Je=new Bn(.76,.76);Je.rotateX(-Math.PI/2);let Ut=()=>h(new dn({color:"#2a1a1f",roughness:.33,metalness:.1,envMap:R,envMapIntensity:.75,emissive:"#000"}),"K",{ad:"tus",isik:"float kn=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6); float ph=smoothstep(.20,.33,vK.y)*(1.-smoothstep(.55,.9,abs(normal.y)*1.0)); totalEmissiveRadiance+=vec3(.95,.86,.80)*(kn*.07+ph*.05);"});function st(P){let V=document.createElement("canvas");V.width=V.height=128;let Q=V.getContext("2d");Q.font='900 92px "Alegreya Sans", sans-serif',Q.textAlign="center",Q.fillStyle="#fff",Q.fillText(P,64,92),(P==="F"||P==="J")&&(Q.beginPath(),Q.roundRect(44,108,40,8,4),Q.fill());let ie=new c0(V);return ie.colorSpace=mn,ie.anisotropy=8,ie}let ot={};function Mt(P,V,Q,ie){let Ae=new qt,He=Ut(),H=new $e(ie,He);H.castShadow=H.receiveShadow=!0,H.userData.harf=P,Ae.add(H);let F=null;P!==" "&&(F=new $e(Je,new Yn({map:st(P),color:Ns,transparent:!0,depthWrite:!1,toneMapped:!1})),F.position.set(0,.375,-.02),Ae.add(F)),Ae.position.set(V,0,Q),Ne.add(Ae),ot[P]={k:Ae,m:He,kap:H,y:F,x:V,z:Q,bas:9,isi:0,yan:0,kilavuz:0}}Ld.forEach((P,V)=>P.t.split("|").forEach((Q,ie)=>Mt(Q.split(" ")[1],(P.x+ie-5.5)*ye,V*ye,je))),Mt(" ",(.8+4-5.5)*ye,3*ye-.02,De);{let P=(V,Q,ie)=>{let Ae=new $e(at((Q-V)*ye-.16,ye*.84,.26,.1,.08),Ie);Ae.position.set(((V+Q)/2-6)*ye,0,ie*ye),Ae.receiveShadow=!0,Ne.add(Ae)};P(11.3,12,1),P(0,.8,2),P(9.8,12,2),P(0,2.5,3),P(8.1,12,3)}let pe={},Re={ls:"A",ly:"S",lo:"D",li:"F",lb:" ",rb:" ",ri:"J",ro:"K",ry:"L",rs:"Ş"},Te=h(new dn({color:"#8d5526",roughness:.42,envMap:R,envMapIntensity:.5}),"H"),Ge=ue("#fff"),Ce=new zi(.075,.12,2.6,14);Ce.translate(0,2.08,0),Ce.rotateX(Math.PI/2);let ct=new zi(.078,.012,.8,14);ct.translate(0,.4,0),ct.rotateX(Math.PI/2);for(let P in Re){let V=new qt,Q=new $e(Ce,Te),ie=new $e(ct,Ge);Q.castShadow=!0,V.add(Q,ie);let Ae=ot[Re[P]],He=P[1]==="b"?P[0]==="l"?-.85:.85:0;V.userData={x:Ae.x+He,z:3.7},V.position.set(Ae.x+He,.1,3.7),V.rotation.x=-.06,Ne.add(V),pe[P]=V}let Me=new Sn,rt=new G,xt=new G,Ct=new Ln,D={vurgu:new nt,oz:new nt,altin:new nt("#ffc23a"),fil:new nt(Ns),kara:new nt(Lr)},Lt=ue("#fff"),mt=ue("#fff"),wt=ue(Lr),Se=ue("#ffc23a"),Vt=(P,V,Q)=>J(4,ie=>[[-P,0],[P,0],[P*Q*.2,-V],[-P*Q,-V*.9]][ie]),ke=Vt(.36,1.5,.5),Qe=Vt(.3,1.4,.45),C=Vt(.13,1.02,.5),v=Array.from({length:9},(P,V)=>{let Q=new qt,ie=new qt,Ae=new $e(ke,wt),He=new $e(Qe,Lt),H=new $e(C,mt),F=new $e(ne,wt),ge=new $e(ne,Lt);return Ae.position.z=-.03,H.position.z=.01,F.position.z=.04,ge.position.z=.06,ie.add(Ae,He,H),Q.add(ie,F,ge),Q.visible=!1,Q.renderOrder=6,r.add(Q),{g:Q,kg:ie,hd:F,hy:ge,t:9}}),Z=fe(1.1,.56),xe=fe(1,.52),he=fe(.62,.5),we=Array.from({length:9},()=>{let P=new qt,V=new $e(Z,wt),Q=new $e(xe,ue("#fff")),ie=new $e(he,mt);return Q.position.z=.02,ie.position.z=.04,P.add(V,Q,ie),P.visible=!1,r.add(P),{g:P,b:Q,c:ie,t:9}}),Ee=new S0(.945,1,64),oe=Array.from({length:12},()=>{let P=new $e(Ee,ue("#fff",{transparent:!0,depthWrite:!1}));return P.visible=!1,r.add(P),{m:P,t:9}});function se(P,V,Q,ie,Ae,He,H,F,ge){let We=oe.find(it=>it.t>=1)||oe[0];(ge?Ne:r).add(We.m),We.m.rotation.x=-Math.PI/2,We.m.position.set(V,Q,ie),We.R0=Ae,We.R1=He,We.sure=H,We.t=0,We.m.material.color.copy(F),We.m.visible=!0}let be=240,Oe=new ts(ne,ue("#fff"),be),k=Array.from({length:be},()=>({o:0})),re=0;Oe.frustumCulled=!1;for(let P=0;P<be;P++)Oe.setColorAt(P,D.fil);r.add(Oe);function b(P,V,Q,ie,Ae,He,H){t&&(ie=Math.ceil(ie/3));for(let F=0;F<ie;F++){let ge=k[re=(re+1)%be],We=He==="kivilcim"?Math.PI*2*(F+Math.random()*.7)/ie:dt(.15,2.99),it=(He==="kivilcim"?dt(5.5,9):dt(2.5,6.5))*H;Object.assign(ge,{tur:He,x:P,y:V,z:Q+dt(-.05,.3),vx:Math.cos(We)*it,vy:Math.sin(We)*it,vz:He==="nokta"?dt(-1,4):dt(0,2),o:1,h:He==="kivilcim"?dt(4.2,6):He==="yaprak"?dt(1.1,1.6):dt(1.3,2),b:(He==="kivilcim"?dt(.2,.34):dt(.05,.11))*H,a:dt(0,6),b2:dt(0,6),w:dt(-9,9),g:He==="kivilcim"?4:He==="yaprak"?2.2:15}),He==="yaprak"&&(ge.vx*=.35,ge.vy*=.5),Oe.setColorAt(re,Ae)}Oe.instanceColor.needsUpdate=!0}let B=54,X=new Ts(1,14,10),z=new ts(X,ue(Ns),B),N=new ts(X,ue(Lr,{side:ln}),B),ee=Array.from({length:B},()=>({t:9})),me=0;z.frustumCulled=N.frustumCulled=!1,r.add(N,z);function _e(P,V,Q,ie,Ae=.5){for(let He=0;He<6;He++){let H=He*1.05+dt(-.3,.3),F=ee[me=(me+1)%B];Object.assign(F,{x:P+Math.cos(H)*ie*.62*(He?1:0),y:V+Math.abs(Math.sin(H))*ie*.55,z:Q+dt(0,.1),R:ie*dt(.42,.72),t:0,sure:Ae*dt(.8,1.15),vx:Math.cos(H)*ie*.8})}}let ae=90,ze=(()=>{let P=new b0(1),V=P.attributes.position.count;return P.setAttribute("ic",new ft(Array.from({length:V},(Q,ie)=>ie<6?1:0),1)),P.computeVertexNormals(),P})(),et=new ts(ze,A,ae),bt=Array.from({length:ae},()=>({o:0})),sn=0;et.frustumCulled=!1,et.castShadow=!0,r.add(et);function Ft(P,V,Q,ie,Ae,He=1){for(let H=0;H<ie;H++)Object.assign(bt[sn=(sn+1)%ae],{x:P+dt(-.25,.25)*Ae,y:V+dt(-.3,.3)*Ae,z:Q+.2,vx:dt(-3.4,3.4)*Ae*He,vy:dt(1.5,6)*Ae*He,vz:dt(-3,2.5)*Ae,b:dt(.03,.07)*Ae,a:dt(0,6),c:dt(0,6),wa:dt(-12,12),wc:dt(-12,12),o:dt(.5,.8)})}let kn=new li(ye*.8,.06,ye*.8),Yi=Array.from({length:10},()=>{let P=new qt,V=new $e(je,h(new dn({color:"#2a1a1f",roughness:.33,envMap:R,envMapIntensity:.9,emissive:"#000"}),"K")),Q=new $e(Je,new Yn({color:"#fff",transparent:!0,depthWrite:!1,toneMapped:!1})),ie=new $e(kn,Lt);return Q.position.y=.377,ie.position.y=-.04,P.add(V,Q,ie),P.visible=!1,Ne.add(P),{g:P,k:V,y:Q,t:9}}),Ii=(()=>{let P=[];for(let Q=0;Q<46;Q++){let ie=Q/46*Math.PI*2+dt(-.05,.05),Ae=dt(3.2,4.6),He=dt(.006,.035),H=dt(9,15);P.push(Math.cos(ie)*Ae,Math.sin(ie)*Ae*.72,0,Math.cos(ie-He)*H,Math.sin(ie-He)*H,0,Math.cos(ie+He)*H,Math.sin(ie+He)*H,0)}let V=new nn;return V.setAttribute("position",new ft(P,3)),V})(),Pt=new $e(Ii,ue(Ns,{depthTest:!1})),Bt=new $e(fe(3.3,.74),ue(Ns));Pt.visible=Bt.visible=!1,Pt.renderOrder=-2,Bt.renderOrder=-3,Bt.material.depthTest=!1,r.add(Pt,Bt);let an=new qt,Jn=new $e(ne,ue(Lr)),Wn=new $e(ne,Lt);Jn.scale.setScalar(.4),Wn.scale.setScalar(.27),Wn.position.z=.02,an.add(Jn,Wn),an.visible=!1,r.add(an);let Nt=null,Br=[],Cn=[],Gr=10,Vs=2.4,In=!1,jn=0,ms=0,Hs=0,Ki=1,S=0,O=9,te=0,K=0,$=0,Le=-9,qe=0,Pe=0,Ue=[],Ze=0;function ut(P,V){let ie=[...P].map(We=>Vi[We].en),Ae=ie.reduce((We,it)=>We+it,0)+.07*(P.length-1),He=Math.min(Vs,Gr/Ae),H=new qt,F=-Ae/2,ge=[...P].map((We,it)=>{let tt=w;V&&(tt=U.find(Xt=>Xt.userData.bos)||U[it],tt.userData.bos=!1,tt.userData.sil.value=0,tt.userData.parla.value=-3,tt.opacity=1);let _t=new $e(q(We),tt);return _t.castShadow=_t.receiveShadow=!0,_t.position.x=F+ie[it]/2,F+=ie[it]+.07,H.add(_t),{c:We,m:_t,x:_t.position.x,durum:0,at:0,par:null}});return H.scale.setScalar(.001),H.visible=!1,r.add(H),Nt={g:H,hr:ge,al:V,o:He,t:-(vt?.14:0),en:Ae*He,z:T,yuk:.26*He+.02,vuran:0},vt=!1,Nt}let vt=!1;function Ke(P,V,Q){let ie=P.hr[V],Ae=ie.x*P.o,He=P.yuk+.5*P.o,H=P.z+W/2*P.o,F=P.o;if(ie.durum=1,ie.at=0,P.vuran++,Ve.vakur){x.color.copy(D.altin),x.position.set(Ae,He+.2,H+1.5),x.intensity=16;return}let ge=we.find(We=>We.t>=1)||we[0];if(ge.t=0,ge.g.visible=!0,ge.g.position.set(Ae,He,P.z-.34*F),ge.g.rotation.z=dt(-.2,.2),ge.R=F*(P.al?1.05:1.25+Ze*.1),ge.b.material.color.copy(P.al?D.altin:D.vurgu),x.color.copy(P.al?D.altin:D.vurgu),x.position.set(Ae,He+.2,H+1.3),x.intensity=34,S=1,P.al){b(Ae,He,H,7,D.altin,"yaprak",F);return}b(Ae,He,H+.1,9+Ze*2,Math.random()<.5?D.oz:D.vurgu,"kivilcim",F),Ft(Ae,He,H,3,F),ie.m.visible=!1,ie.par=le(ie.c).map(We=>{let it=new $e(We.g,A);it.castShadow=it.receiveShadow=!0;let tt=ie.x+We.x,_t=We.y;it.position.set(tt,_t,0),P.g.add(it);let Xt=We.x,ti=We.y-.5,gi=Math.hypot(Xt,ti)||1;return{m:it,bx:tt,by:_t,hx:Xt/gi*dt(.035,.065),hy:Math.max(-.01,ti/gi*dt(.03,.055)),hz:-dt(.02,.12),hr:[dt(-.1,.05),dt(-.1,.1),dt(-.09,.09)],s:0,v:14}}),Zt(ie,P,Ae)}let yt=Array.from({length:6},()=>{let P=new $e(ne,ue("#fff"));return P.visible=!1,r.add(P),{m:P,t:9}});function Zt(P,V,Q){let ie=yt.find(Ae=>Ae.t>=1)||yt[0];ie.t=0,ie.m.geometry=j(P.c),ie.m.material.color.copy(D.oz),ie.m.position.set(Q,V.yuk+.5*V.o,V.z+(W/2+.03)*V.o),ie.o=V.o,ie.m.visible=!0}function Ot(P,V){P.al||P.hr.forEach((ie,Ae)=>{ie.durum||Ke(P,Ae,!0)}),P.bitti=0,Cn.push(P),Nt===P&&(Nt=null);let Q=P.o;if(!Ve.vakur)if(!t&&Ve.parlama!==!1&&jn-Le>.65&&($=P.al?.066:.05,Le=jn,ms=$,o.duzZ.value.copy(P.al?o.ic.value:D.fil),Pt.material.color.copy(D.vurgu),Bt.material.color.copy(P.al?D.fil:D.vurgu),o.duzH.value.copy(P.al?D.altin:D.fil),Pt.visible=!P.al,Bt.visible=!0,Pt.position.set(0,P.yuk+.5*Q,P.z-1),Bt.position.set(0,P.yuk+.5*Q,P.z-1.2),Pt.scale.setScalar(Q*.62+.3),Bt.scale.set(Math.max(Q,P.en*.2),Q*.8,1),Pt.rotation.z=dt(0,6)),P.al)K=.7,b(0,P.yuk+.6*Q,P.z+.5,26,D.altin,"yaprak",Q*1.4),se(0,0,.03,P.z,.5*Q,5.5*Q,.7,D.altin);else{O=0,te=1+Ze*.12,K=1,Pe=(Math.random()<.5?1:-1)*.014,Hs=.08,se(0,0,.03,P.z+.2,.5*Q,7*Q,.55,D.vurgu),se(0,0,.035,P.z+.2,.3*Q,4.6*Q,.7,D.fil);let ie=P.en/2;for(let Ae=0;Ae<4;Ae++)_e(gn(-ie,ie,(Ae+.5)/4)+dt(-.3,.3),.12*Q,P.z+.5*Q,dt(.2,.34)*Q,.5);b(0,P.yuk+.5*Q,P.z+.6,16+Ze*8,D.vurgu,"nokta",Q*1.25),b(0,P.yuk+.5*Q,P.z+.6,10,D.fil,"nokta",Q*1.25);for(let Ae of P.hr)Ft(Ae.x*Q,P.yuk+.4*Q,P.z,3,Q,1.3);for(let Ae of P.hr)for(let He of Ae.par||[]){let H=He.m.position.x*Q/(P.en/2+.1);Object.assign(He,{uc:1,vx:H*4+dt(-1.4,1.4),vy:dt(1,4.6),vz:dt(-7,-2.5),wx:dt(-7,7),wy:dt(-5,5),wz:dt(-7,7)})}}}let Ve={tuslar:ot,kelimeKoy:ut,get kelime(){return Nt},hedef:null,kalemGoster:!0,kor:!1,sis:0,yavasT:0,vakur:!1,kapakta:!0,kam:a,sahne:r,cizici:n,kendiKir(P){let V=Nt;V&&!V.hr[P].durum&&Ke(V,P,!1)},yuru(P){Nt&&(Nt.z=P,Nt.t>.24&&(Nt.g.position.z=P))},yerlestir(){Nt&&Nt.t<.2&&(Nt.t=Math.max(Nt.t,.2))},yavaslat(P){t||(Ve.yavasT=P)},tusVur(P){let V=ot[P];Hs=0,V.bas=0,V.isi=1;let Q=Yi.find(ie=>ie.t>=1)||Yi.reduce((ie,Ae)=>ie.t>Ae.t?ie:Ae);return Q.t=0,Q.g.visible=!0,Q.y.material.map=V.y?.material.map||null,Q.y.visible=!!V.y,Q.x=V.x,Q.z=V.z,Q.yon=V.x>0?1:-1,Q.k.material.emissive.copy(D.vurgu),(t||Ve.vakur)&&(Q.t=9,Q.g.visible=!1),se(0,V.x,.5,V.z,.2,1.15,.24,D.vurgu,!0),V.k.getWorldPosition(rt),rt.y+=.5,Ve.vakur||b(rt.x,rt.y,rt.z,5,D.vurgu,"nokta",.8),V},at(P,V,Q){let ie=Nt;if(!ie)return;Ve.tusVur(P);let Ae=v.find(H=>H.t>=1)||v[0],He=ie.hr[V];He.yolda=!0,Ae.t=0,Ae.a=rt.clone(),Ae.b=new G(He.x*ie.o,ie.yuk+.5*ie.o,ie.z+.6*ie.o),Ae.hd.geometry=j(P,!0),Ae.hy.geometry=j(P),Ae.H=Math.min(ie.o,2.2)*.56,Ae.hy.material=ie.al?Se:Lt,Ae.kg.children[1].material=Ae.hy.material,Ae.g.visible=!Ve.vakur,Ue.push({t:.083,f:()=>{Ke(ie,V,Q),e.carpti?.(V,ie.al,Q),Q&&(Ot(ie),e.yikildi?.(ie.al,ie))}}),Q&&(Nt=null,vt=!0,$t=ie)},patlat(){let P=Nt;P&&(Nt=null,vt=!0,Ot(P))},bosluk(P){let V=ot[" "];V.bas=0,V.isi=1,se(0,V.x,.45,V.z,.4,2.6,.28,D.vurgu,!0),Ue.push({t:.05,f:()=>{Ot(P),e.yikildi?.(P.al,P)}}),Nt=null,vt=!0},yanlis(P){let V=ot[P];V&&(V.yan=1,V.bas=.02)},sonraki(P){Ve.hedef=P},temizle(){Ue=[];for(let P of[Nt,$t,...Cn])P&&ei(P);Nt=$t=null,Cn=[],vt=!1,Pt.visible=Bt.visible=!1,o.duz.value=0,$=ms=0},kademe(P){P>Ze&&!t&&(K=1.6,se(0,0,.5,1.4,1,8,.6,D.vurgu,!0)),Ze=P},cilt(P,V){let Q=Dr[P]||Dr.bordo;gs={ic:new nt(Q.ic),dis:new nt(Q.dis),zemin:new nt(Q.zemin),vurgu:new nt(Q.vurgu),oz:new nt(Q.oz),kir:new nt(Q.kir)},V&&Et(1)},sakinlik(P){t=P||matchMedia("(prefers-reduced-motion: reduce)").matches},ekranKonum(P,V,Q){return rt.set(P,V,Q).project(a),[(rt.x+1)/2,(1-rt.y)/2]},HZ:T,tusBul(P,V){let Q=i.getBoundingClientRect();return Qn.setFromCamera({x:(P-Q.left)/Q.width*2-1,y:-(V-Q.top)/Q.height*2+1},a),Qn.intersectObjects(Object.values(ot).map(ie=>ie.kap),!1)[0]?.object.userData.harf},boyut:na,adim:r1},hn=new nt("#fff4e6"),Ye={ana:[p.color.clone(),p.intensity,p.position.clone()],ortam:E.intensity},pn={HARF:Vi,butun:q,parcalar:le,tasM:w,kirikM:A,altinlar:U,cevre:R,duzlu:h,GUR:d,U:o,RENK:D,sac:b,bulut:_e,yonga:Ft,halka:se,duzM:ue,semse:fe,yassi:j,KARA:Lr,FILDISI:Ns,DER:W,sarsil(P,V){S=Math.max(S,Math.min(1.6,P)),V&&!t&&(O=0,te=P*.55,K=Math.max(K,.5))}};Ve.kale=null,Ve.kaleYukle=()=>Ve.kale??=Cd({s:r,kam:a,ic:pn,ayar:e}),Ve.kaleAc=P=>{let V=Ve.kale;!V||V.acik===P||(V.acik=V.kok.visible=P,u.visible=_.visible=!P,V.temizle(),P?(p.color.set("#ffe0bd"),p.intensity=2.6,E.intensity=.75):(p.color.copy(Ye.ana[0]),p.intensity=Ye.ana[1],E.intensity=Ye.ortam),na(It,mi))};let It=1,mi=1,$t=null,gs=null,Qn=new L0;function ei(P){r.remove(P.g);for(let V of P.hr)P.al&&(V.m.material.userData.bos=!0)}function Et(P){let V=gs;V&&(o.ic.value.lerp(V.ic,P),o.dis.value.lerp(V.dis,P),o.vurgu.value.lerp(V.vurgu,P),f.color.lerp(V.zemin,P),D.vurgu.copy(o.vurgu.value),D.oz.lerp(V.oz,P),Lt.color.copy(D.vurgu),Ge.color.copy(D.vurgu),mt.color.copy(D.oz),m.color.lerp(hn.clone().lerp(V.kir,.38),P),M.color.copy(m.color),E.color.copy(V.kir))}let Ht=12,tn=5,kt=1.5,Jt=1,Pn=1,Vr=38;function na(P,V){It=P,mi=V,n.setSize(P,V,!1),n.getDrawingBufferSize(o.ekran.value),a.aspect=P/V,In=P/V<.95,Vr=a.fov=In?48:38;let Q=Math.tan(a.fov*Math.PI/360),ie=12.7,Ae=ie/2/(Q*a.aspect),He=Math.max(In?0:9.4,Ae);Ht=6.3+He,tn=In?6+He*.2:5.1,!In&&a.aspect<1.5&&(tn+=(1.5-a.aspect)*4);let H=Math.atan((tn-.1)/(Ht-7.35)),F=tt=>tn-Math.tan(H-Math.atan(tt*Q))*Ht,ge=a.aspect<.62;if(kt=F(ge?.56:In?.8:.95),Jt=F(ge?.3:In?.55:1.34)-kt,Ve.kale?.acik){Ve.kale.ovaSec();let tt=a.aspect<.95?ge?.6:.74:.97;tn=In?6.4:5,kt=tn-Math.tan(Math.atan((tn-.1)/(Ht-7.35))-Math.atan(tt*Q))*Ht,Jt=tn-Math.tan(Math.atan((tn-.1)/(Ht-7.35))-Math.atan((In?.62:1.25)*Q))*Ht-kt}let We=Ht-T,it=2*We*Q;Gr=it*a.aspect*(In?.9:.8),Vs=it*(In?.17:.275),a.updateProjectionMatrix()}function r1(P){P=Math.min(Math.max(P,0),.05);let V=P;if(ms>0){let H=Math.min(ms,P);ms-=H,V=P-H}Ve.yavasT>0?(Ve.yavasT-=P,V*=.22):Hs>0&&(Hs-=P,V*=.45),jn+=P,o.sis.value+=(Ve.sis-o.sis.value)*Math.min(1,P*(Ve.sis?3:14)),Ki+=((Ve.kor?0:1)-Ki)*Math.min(1,P*6),$>0?(o.duz.value=1,$-=P):o.duz.value&&(o.duz.value=0,Pt.visible=Bt.visible=!1);for(let H of Ue.filter(F=>(F.t-=V)<=0))Ue.splice(Ue.indexOf(H),1),H.f();Et(Math.min(1,P*3)),o.guc.value+=(Ze/4-o.guc.value)*Math.min(1,P*2.5),o.nefes.value=Math.sin(jn*1.7),x.intensity*=Math.exp(-P*16),A.userData.kor=1;for(let H in ot){let F=ot[H];F.bas+=V,F.isi=Math.max(0,F.isi-V*2.4),F.yan=Math.max(0,F.yan-V*4.5);let ge=F.bas,We=Ve.hedef===H&&Ve.kalemGoster&&!Ve.kor&&!Ve.sis?1:0;F.kilavuz+=(We-F.kilavuz)*Math.min(1,V*18);let it=ge<.016?-.14*ge/.016:ge<.09?-.34:ge<.2?gn(-.34,0,Pd((ge-.09)/.11,2)):0;(H===" "||t||Ve.vakur)&&(it=ge<.05?-.13:ge<.16?gn(-.13,0,Pr((ge-.05)/.11)):0),F.k.position.y=it,F.k.position.x=F.x+(F.yan?Math.sin(F.yan*24)*.045*F.yan:0);let tt=F.isi*F.isi*1.5+F.kilavuz*(.42+.1*Math.sin(jn*7));F.m.emissive.copy(D.vurgu).multiplyScalar(tt),F.y&&(F.y.material.opacity=Ki,F.y.visible=Ki>.02),F.y&&F.y.material.color.copy(D.fil).multiplyScalar(gn(.8,1.15,Math.min(1,tt)))}for(let H of Yi)if(H.t<1){H.t+=V/.52;let F=H.t;if(F>=1){H.g.visible=!1;continue}H.g.position.set(H.x+H.yon*F*1.1,.1+3.1*F-5.6*F*F*.72,H.z+F*F*2.7),H.g.rotation.set(F*2.5,H.yon*F*.5,-H.yon*F*1.5),H.g.scale.setScalar(1+F*.35),H.k.material.emissiveIntensity=.95*(1-F*.6)}let Q=Ve.hedef&&pi[Ve.hedef].k;for(let H in pe){let F=pe[H],ge=F.userData,We=H===Q&&Ve.kalemGoster&&!Ve.kor&&!Ve.sis,it=ge.x,tt=-.2,_t=ge.z+2.4,Xt=-.06;if(We){let gi=ot[Ve.hedef];it=gi.x+(Ve.hedef===" "?.85:0),tt=.62+.05*Math.sin(jn*7),_t=gi.z+.44,Xt=-.34}let ti=Math.min(1,V*20);F.position.x+=(it-F.position.x)*ti,F.position.y+=(tt-F.position.y)*ti,F.position.z+=(_t-F.position.z)*ti,F.rotation.x+=(Xt-F.rotation.x)*ti,F.visible=Ve.kalemGoster&&Ki>.5&&F.position.z<ge.z+2.2}for(let H of v)if(H.t<1){H.t+=V/.083;let F=Math.min(1,H.t)**1.45;H.g.position.lerpVectors(H.a,H.b,F),H.g.position.y+=Math.sin(F*Math.PI)*.35,H.g.quaternion.copy(a.quaternion),rt.copy(H.a).project(a),xt.copy(H.b).project(a);let ge=Math.atan2(xt.y-rt.y,(xt.x-rt.x)*a.aspect)-Math.PI/2;H.kg.rotation.z=ge;let We=H.H*gn(.75,1.15,F);H.g.scale.setScalar(We),H.kg.scale.set(1.25,gn(.5,1.5,Math.min(1,F*2)),1),H.hd.rotation.z=H.hy.rotation.z=ge*.35,H.t>=1&&(H.g.visible=!1)}for(let H of we)if(H.t<1){H.t+=V/.2;let F=H.t;if(F>=1){H.g.visible=!1;continue}let ge=F<.6?Id(F/.6):1-((F-.6)/.4)**2;H.g.scale.setScalar(H.R*Math.max(.01,F<.6?gn(.45,1,ge):ge)),H.c.visible=F<.5,H.g.quaternion.copy(a.quaternion),H.g.rotateZ(F*.25)}for(let H of yt)H.t<1&&(H.t+=V/.05,H.m.scale.setScalar(H.o*1.07),H.t>=1&&(H.m.visible=!1));for(let H of oe)if(H.t<1){H.t+=V/H.sure;let F=vg(Math.min(1,H.t));H.m.scale.setScalar(gn(H.R0,H.R1,F)),H.m.material.opacity=1-H.t**2,H.t>=1&&(H.m.visible=!1)}if(Nt){let H=Nt;H.t+=V;let F=H.t/(t?.05:.24);if(F>0){H.g.visible=!0;let ge=Math.min(1,F),We=Pd(ge,1.3);H.g.scale.setScalar(H.o*gn(.3,1,We)),H.g.position.set(0,gn(H.yuk+2.3*Vs,H.yuk,Pr(ge)),gn(H.z-2.5,H.z,Pr(ge)))}H.t>.24&&!H.indi&&(H.indi=1,t||(_e(-H.en*.36,.05,H.z+.4,.13*H.o,.32),_e(H.en*.36,.05,H.z+.4,.13*H.o,.32),S=Math.max(S,.5)))}{let H=Nt,F=H?H.hr.findIndex(We=>!We.durum&&!We.yolda):-1,ge=H&&F>=0&&H.t>.2&&!Ve.sis;if(an.visible=!!ge,ge){let We=H.hr[F],it=We.x*H.o,tt=/[ĞİÖÜ]/.test(We.c)?1.38:1.1;an.userData.k!==H&&(an.userData.k=H,an.position.x=it),an.position.x+=(it-an.position.x)*Math.min(1,V*26),an.position.y=H.yuk+H.o*tt+.2+.05*Math.sin(jn*7),an.position.z=H.z+.3,an.quaternion.copy(a.quaternion)}}for(let H of[Nt,$t,...Cn])if(H){for(let F of H.hr)if(F.durum){if(F.at+=V,H.al){F.m.material.userData.sil.value=Ds(F.at/.15);let ge=Math.sin(Ds(F.at/.2)*Math.PI);F.m.scale.setScalar(1+.09*ge)}if(F.par)for(let ge of F.par){let We=ge.m;if(!ge.uc){let it=(1-ge.s)*420-ge.v*22;ge.v+=it*V,ge.s+=ge.v*V,We.position.set(ge.bx+ge.hx*ge.s,ge.by+ge.hy*ge.s,ge.hz*ge.s),We.rotation.set(ge.hr[0]*ge.s,ge.hr[1]*ge.s,ge.hr[2]*ge.s)}}}}for(let H=Cn.length-1;H>=0;H--){let F=Cn[H];$t===F&&($t=null),F.bitti+=V;let ge=F.bitti;if(F.al){let We=Pr(Ds((ge-.02)/.26)),it=Ds((ge-.62)/.3);F.g.position.set(gn(0,-Gr*.46,it*it),gn(F.yuk,F.yuk+1.15*F.o,We)+it*it*1.6,F.z-2.6*We),F.g.scale.setScalar(F.o*gn(gn(1,.62,We),.1,it*it));for(let tt of F.hr)tt.m.material.userData.parla.value=gn(-.4,1.6,Ds((ge-.2-tt.x*.02)/.32)),tt.m.material.opacity=1-Ds((it-.8)/.2);ge>.92&&(ei(F),Cn.splice(H,1),e.altinVardi?.())}else{let We=.13-F.g.position.y/F.o;for(let it of F.hr)for(let tt of it.par||[]){let _t=tt.m;tt.vy-=22*V,_t.position.x+=tt.vx*V,_t.position.y+=tt.vy*V,_t.position.z+=tt.vz*V,_t.position.y<We&&tt.vy<0&&(_t.position.y=We,tt.vy*=-.28,tt.vx*=.7,tt.vz*=.7),_t.rotation.x+=tt.wx*V,_t.rotation.y+=tt.wy*V,_t.rotation.z+=tt.wz*V,ge>.36&&(_t.position.y-=V*1.2,_t.scale.setScalar(Math.max(.001,1-(ge-.36)/.24)))}ge>.58&&(ei(F),Cn.splice(H,1))}}for(let H=0;H<be;H++){let F=k[H];if(F.o>0){if(F.o-=V*F.h,F.vy-=F.g*V,F.tur==="kivilcim"){let ge=Math.exp(-V*5);F.vx*=ge,F.vy*=ge}F.x+=F.vx*V,F.y+=F.vy*V,F.z+=F.vz*V,F.tur==="nokta"&&F.y<.04&&F.z<1.5&&(F.y=.04,F.vy*=-.35),Me.position.set(F.x,F.y,F.z),F.tur==="kivilcim"?(Me.quaternion.copy(a.quaternion),Me.rotateZ(Math.atan2(F.vy,F.vx)-Math.PI/2),Me.scale.set(F.b*.2,F.b*(.5+F.o),1)):(F.a+=F.w*V,Me.rotation.set(F.a,F.b2,F.a*.6),Me.scale.setScalar(F.b*2*Math.min(1,F.o*4)))}else Me.scale.setScalar(0),Me.position.set(0,-9,0);Me.updateMatrix(),Oe.setMatrixAt(H,Me.matrix)}Oe.instanceMatrix.needsUpdate=!0,Me.rotation.set(0,0,0);for(let H=0;H<B;H++){let F=ee[H];if(F.t<1){F.t+=V/F.sure;let ge=Math.min(1,F.t),We=F.R*(ge<.35?gn(.3,1,Id(ge/.35)):1-Pr((ge-.35)/.65));Me.position.set(F.x+F.vx*Pr(ge),F.y+ge*.25,F.z),Me.scale.setScalar(Math.max(1e-4,We)),Me.updateMatrix(),z.setMatrixAt(H,Me.matrix),Me.scale.setScalar(We>.01?We+.045:0)}else Me.scale.setScalar(0);Me.updateMatrix(),F.t>=1&&z.setMatrixAt(H,Me.matrix),N.setMatrixAt(H,Me.matrix)}z.instanceMatrix.needsUpdate=N.instanceMatrix.needsUpdate=!0;for(let H=0;H<ae;H++){let F=bt[H];F.o>0?(F.o-=V,F.vy-=26*V,F.x+=F.vx*V,F.y+=F.vy*V,F.z+=F.vz*V,F.y<.06&&F.vy<0&&(F.y=.06,F.vy*=-.32,F.vx*=.6,F.vz*=.6),F.a+=F.wa*V,F.c+=F.wc*V,Me.position.set(F.x,F.y,F.z),Me.rotation.set(F.a,F.c,0),Me.scale.setScalar(F.b*Math.min(1,F.o*6))):(Me.scale.setScalar(0),Me.position.set(0,-9,0)),Me.updateMatrix(),et.setMatrixAt(H,Me.matrix)}et.instanceMatrix.needsUpdate=!0,Ve.kale?.adim(V,P,jn),S=Math.max(0,S-P/.09),O+=P,K*=Math.exp(-P*9),Pe*=Math.exp(-P*9),qe+=(Pe-qe)*Math.min(1,P*26),Pn+=((Ve.kapakta?1:0)-Pn)*Math.min(1,P*4);let ie=t?0:1,Ae=Math.exp(-O/.15)*te*.0046*ie;a.position.set(Math.sin(jn*.25)*.14*ie,tn,Ht),a.lookAt(0,kt+Pn*Jt,0),a.rotateX(-S*.0036*(1+Ze*.15)*ie+Ae*Math.sin(O*50)),a.rotateY(Ae*Math.cos(O*50)),a.rotateZ(qe*ie);let He=Vr*(1-.03*K*ie);if(Math.abs(He-a.fov)>.001&&(a.fov=He,a.updateProjectionMatrix()),Ve.kale?.acik){let H=new G(0,0,-1).applyQuaternion(a.quaternion);Ve.kale.ufuk(.5-.5*(Math.asin(H.y)>=0,1)*Math.tan(Math.asin(H.y))/Math.tan(a.fov*Math.PI/360)),Ve.kale.kay(a.position.x*.004-H.x*.25,0)}Ve.cizme||n.render(r,a)}let yl=0,Ml=0,Sl=0,a1=0;return Ve.hizOlc=(P,V,Q)=>{if((a1+=P)<2.5||(yl+=P,++Ml<45))return;let ie=Ml/yl;if(yl=Ml=0,ie>=44){Sl=0;return}if(!(++Sl<3)){if(Sl=0,!o.ucuz.value&&ie<36){o.ucuz.value=1;return}s>1?(s=Math.max(1,s*.78),n.setPixelRatio(s),na(V,Q)):p.castShadow&&ie<36?p.castShadow=!1:s>.7&&ie<30&&(s=.7,n.setPixelRatio(s),na(V,Q))}},Ve.cilt("bordo",!0),Ve}var Nd=i=>i.trim().split(/\s+/),yg=Nd(`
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
`),kd=Nd(`
anne baba dede nine kardeş aile evlat komşu dost arkadaş misafir öğretmen talebe
ekmek kitap kalem defter okul vatan bayrak toprak yuva emek
dua şükür sabır iyilik merhamet sevgi saygı selam niyet edep vefa tevazu bereket ilim gönül huzur yardım
teşekkür güven umut adalet doğruluk dürüstlük çalışkanlık cömertlik hürmet kanaat gayret samimiyet
tebessüm nezaket hoşgörü paylaşmak affetmek öğrenmek güzellik fazilet hikmet marifet hayır
ezan cami oruç bayram ramazan seher rahmet nur
`),ks=[{h:"FJ",ad:"İşaret parmakları",not:"Çıkıntılı iki tuş. Parmakların yeri burası."},{h:"DK",ad:"Orta parmaklar",not:"Ellerin yerinden kalkmadan."},{h:"SL",ad:"Yüzük parmakları",not:"Bu parmaklar zor alışır, yavaş yaz."},{h:"AŞİ",ad:"Serçe parmaklar",not:"Temel sıra tamam. İlk kelimeler geliyor."},{h:"GH",ad:"İçe uzanış",not:"İşaret parmakları bir tuş içeri."},{h:"EI",ad:"Üst sıraya çıkış",not:"I noktasız, sağ orta parmakta."},{h:"RU",ad:"Üst sıra, işaret",not:"Uzan, bas, yerine dön."},{h:"TY",ad:"Üst sıra, orta",not:"Kelimeler çoğalıyor."},{h:"OP",ad:"Üst sıra, sağ",not:"Sağ yüzük ve serçe."},{h:"ĞÜ",ad:"Serçenin uzağı",not:"Türkçenin en sağdaki harfleri."},{h:"NM",ad:"Alt sıra, sağ",not:"Sağ işaret parmağı aşağı iner."},{h:"BV",ad:"Alt sıra, sol",not:"İkisi de sol işaret parmağının."},{h:"CÖ",ad:"Alt sıra, orta",not:"Orta parmaklar aşağıda."},{h:"ZÇ",ad:"Alt sıra, dış",not:"Alfabe tamam."},{h:"QWX",ad:"Misafir harfler",not:"Türkçede yok ama klavyede var."}],X0=[{grup:"Âyet-i kerîmeler",alt:"meâlen",liste:[{m:"Oku! Rabbin, en büyük kerem sahibidir. O, kalemle öğretti. İnsana bilmediğini öğretti.",k:"Alak sûresi, 3-5"},{m:"Nûn. Kaleme ve yazdıklarına andolsun.",k:"Kalem sûresi, 1"},{m:"Kim zerre kadar hayır yapmışsa onu görür.",k:"Zilzâl sûresi, 7"},{m:"Elbette zorlukla beraber bir kolaylık vardır.",k:"İnşirâh sûresi, 6"},{m:"İnsan için ancak çalıştığı vardır.",k:"Necm sûresi, 39"},{m:"Rabbim, ilmimi artır.",k:"Tâhâ sûresi, 114"}]},{grup:"Hadîs-i şerîfler",alt:"meâlen",liste:[{m:"Ameller niyetlere göredir.",k:"Buhârî, Bed’ü’l-vahy, 1"},{m:"Amellerin Allahü teâlâya en sevimli olanı, az da olsa devamlı yapılanıdır.",k:"Buhârî, Rikâk, 18; Müslim, Müsâfirîn, 218"},{m:"Kim ilim öğrenmek için bir yola girerse, Allahü teâlâ ona Cennetin yolunu kolaylaştırır.",k:"Müslim, Zikir, 39"},{m:"İki nimet vardır ki, insanların çoğu bunlarda aldanmıştır: Sağlık ve boş vakit.",k:"Buhârî, Rikâk, 1"},{m:"İnsan ölünce, üç ameli dışında bütün amellerinin sevabı kesilir: Sadaka-i câriye, kendisinden istifade edilen ilim, arkasından dua eden hayırlı evlât.",k:"Müslim, Vasıyyet, 14"}]},{grup:"Yunus Emre hazretleri",alt:"şiir",liste:[{m:"İlim ilim bilmektir, ilim kendin bilmektir. Sen kendini bilmezsin, ya nice okumaktır.",k:"Yunus Emre hazretleri"},{m:"Gelin tanış olalım, işi kolay kılalım, sevelim sevilelim, dünya kimseye kalmaz.",k:"Yunus Emre hazretleri"}]},{grup:"Atasözleri",alt:"dilimizin hazinesi",liste:[{m:"Damlaya damlaya göl olur.",k:"Atasözü"},{m:"Emek olmadan yemek olmaz.",k:"Atasözü"},{m:"İşleyen demir ışıldar.",k:"Atasözü"},{m:"Bir elin nesi var, iki elin sesi var.",k:"Atasözü"},{m:"Bugünün işini yarına bırakma.",k:"Atasözü"},{m:"Söz gümüşse sükût altındır.",k:"Atasözü"},{m:"Tatlı dil yılanı deliğinden çıkarır.",k:"Atasözü"},{m:"Ağaç yaşken eğilir.",k:"Atasözü"},{m:"Sabrın sonu selamettir.",k:"Atasözü"}]}],su=["İlim öğrenmek ve öğretmek için","Ailemin ve işimin yükünü hafifletmek için","Ardımdan okunacak faydalı bir söz bırakmak için","Vaktimi boşa harcamamak için"],Mg={Â:"A",Î:"İ",Û:"U"},Hi=i=>i.toLocaleUpperCase("tr").replace(/[ÂÎÛ]/g,e=>Mg[e]),Sg=/[^ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWX]/g,bg=i=>Hi(i).replace(Sg,"");function ru(i){return i.replace(/[-–—/]/g," ").split(/\s+/).map(e=>({y:e,h:bg(e)})).filter(e=>e.h)}var Tg=new Set(kd.map(Hi)),q0=[...new Set([...yg,...kd])].map(i=>{let e=Hi(i);return{h:e,altin:Tg.has(e)}});function Ud(i){let e=ks[i].h,t=new Set(ks.slice(0,i+1).map(r=>r.h).join("")),n=q0.filter(r=>!r.altin),s=r=>{let a=[...r.h].filter(l=>t.has(l)).length,o=[...r.h].filter(l=>e.includes(l)).length;return a/r.h.length*2+o*.6};return{bilinen:t,sec(r,a){let o=e[r%e.length],l=n.filter(c=>c.h.includes(o)&&!a.includes(c.h));return i===14||!l.length?{h:Ag(e)}:(l=l.map(c=>[c,s(c)+Math.random()*.8]).sort((c,u)=>u[1]-c[1]).slice(0,14),l[Math.random()*l.length|0][0])}}}function Ag(i){let e="";for(;e.length<4;){let t=i[Math.random()*i.length|0];e.endsWith(t)||(e+=t)}return e}var pt,Nr,fl,pl,au,dl,Fd=!0,Od=!0,ml=[1,11/10,32/27,4/3,3/2,33/20,16/9,2],Tn=146.83,zd=i=>10**(i/20),Nn=(i,e)=>i+Math.random()*(e-i);function wg(){if(pt)return pt.state==="suspended"&&pt.resume(),!0;let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;pt=new i({latencyHint:"interactive"});let e=pt.createDynamicsCompressor();e.threshold.value=-6,e.ratio.value=12,e.attack.value=.002,e.release.value=.08;let t=pt.createBiquadFilter();t.type="highshelf",t.frequency.value=5e3,t.gain.value=-1.5,Nr=pt.createGain(),Nr.gain.value=1,Nr.connect(t).connect(e).connect(pt.destination),fl=pt.createGain(),fl.connect(Nr),pl=pt.createGain(),pl.connect(Nr),au=pt.createBuffer(1,pt.sampleRate,pt.sampleRate);let n=au.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=Math.random()*2-1;let s=pt.sampleRate*1.4|0,r=pt.createBuffer(2,s,pt.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*(1-c/s)**3.2}dl=pt.createConvolver(),dl.buffer=r;let a=pt.createGain();return a.gain.value=.16,dl.connect(a).connect(Nr),!0}function Bd(i,e,t){let n=pt.createStereoPanner?pt.createStereoPanner():pt.createGain();if(n.pan&&(n.pan.value=e||0),n.connect(i),t){let s=pt.createGain();s.gain.value=t,n.connect(s).connect(dl)}return n}function rn(i,e,t,{q:n=1,tip:s="bandpass",dbv:r=-20,son:a,pan:o,yankı:l,hedef:c=fl}={}){let u=pt.createBufferSource(),d=pt.createBiquadFilter(),h=pt.createGain();u.buffer=au,d.type=s,d.Q.value=n,d.frequency.setValueAtTime(t,i),a&&d.frequency.exponentialRampToValueAtTime(a,i+e),h.gain.setValueAtTime(zd(r+Nn(-1.5,1.5)),i),h.gain.exponentialRampToValueAtTime(5e-4,i+e),u.connect(d).connect(h).connect(Bd(c,o,l)),u.start(i,Math.random()*.8,e+.03)}function fn(i,e,t,{tip:n="sine",dbv:s=-20,son:r,lp:a,pan:o,yankı:l,hedef:c=fl,gir:u=.003}={}){let d=pt.createOscillator(),h=pt.createGain();d.type=n,d.frequency.setValueAtTime(t,i),r&&d.frequency.exponentialRampToValueAtTime(r,i+e*.8),h.gain.setValueAtTime(0,i),h.gain.linearRampToValueAtTime(zd(s),i+u),h.gain.exponentialRampToValueAtTime(5e-4,i+e);let f=d;if(a){let _=pt.createBiquadFilter();_.type="lowpass",_.frequency.value=a,d.connect(_),f=_}f.connect(h).connect(Bd(c,o,l)),d.start(i),d.stop(i+e+.05)}var Hn=(i,e,t,n=.5,s={})=>{fn(i,n,e,{tip:"triangle",dbv:t,lp:e*6,yankı:.5,...s}),fn(i,n*.35,e*2.01,{dbv:t-9,...s})},$n=i=>(...e)=>{if(!(!Fd||!wg()))try{i(...e)}catch{}},hl=(i,e,t=2)=>{let n=i>=e-1?0:[4,3,5,4,2,3,1,2][(i*3+e)%8];return Tn*t*ml[n]},Dt={ayarla(i,e){Fd=i,Od=e,(!i||!e)&&us.dur()},hazirla:$n(()=>{}),vurus:$n(({i,n:e,pan:t,altin:n,son:s,ara:r,kademe:a})=>{let o=pt.currentTime+.002,l=o+.083,c=r<110;if(us.dokun(r),rn(o,.014,1400*Nn(.95,1.05),{q:1.2,dbv:-16,pan:t}),fn(o,.04,170,{tip:"triangle",son:130,dbv:-19,pan:t}),c||rn(o+.01,.07,600,{q:2,son:2600,dbv:-25,pan:t*.5}),n){Hn(l,hl(i,e,4),-17,.7,{pan:t*.5}),rn(l,.05,5200,{q:3,dbv:-30,pan:t});return}if(fn(l,.1,132*Nn(.97,1.03),{son:66,dbv:-12}),rn(l,.09,6200,{tip:"lowpass",q:.5,son:1400,dbv:-11,pan:t}),rn(l,.03,3400,{tip:"highpass",q:.5,dbv:-19,pan:t}),!c)for(let u=0,d=l;u<3;u++)rn(d,.007,Nn(1200,3e3),{q:1.5,dbv:-16,pan:t}),d+=Nn(.008,.025);Hn(l,hl(i,e),-20+a*.8,.24,{pan:t*.4})}),yikim:$n((i,e)=>{let t=pt.currentTime+.085;if(i){[1,3/2,2,3].forEach((n,s)=>{Hn(t+s*.05,Tn*2*n,-13-s,1.1,{pan:(s-1.5)*.2}),fn(t+s*.05,.5,Tn*2*n*2.76,{dbv:-27})}),fn(t,.3,80,{son:45,dbv:-14});return}fn(t,.42,92,{son:41,dbv:-5}),fn(t,.2,184,{tip:"triangle",son:70,dbv:-12}),rn(t,.5,7500,{tip:"lowpass",son:260,q:.6,dbv:-3,yankı:.7}),rn(t,.16,2600,{tip:"highpass",q:.5,dbv:-11});for(let n=0;n<6;n++)rn(t+.06+n*.045+Nn(0,.03),.02,Nn(1400,4200),{q:2,dbv:-13-n,pan:Nn(-.5,.5)});Hn(t,Tn*2,-15,.6),e>2&&Hn(t+.02,Tn*4,-19,.6),us.kis()}),top:$n(({pan:i,ara:e,altin:t,i:n,n:s,kademe:r})=>{let a=pt.currentTime+.002,o=a+.125,l=e<110;if(us.dokun(e),fn(a,.3,118*Nn(.95,1.05),{son:38,dbv:-7,pan:i*.5}),rn(a,.2,5200,{tip:"lowpass",son:300,q:.6,dbv:-8,pan:i,yankı:.5}),rn(a,.02,2600,{tip:"highpass",q:.5,dbv:-17,pan:i}),t){Hn(o,hl(n,s,4),-16,.8,{pan:i*.5});return}if(rn(o,.16,4800,{tip:"lowpass",son:500,q:.5,dbv:-11,pan:i,yankı:.35}),!l)for(let c=0,u=o;c<4;c++)rn(u,.012,Nn(900,2800),{q:1.6,dbv:-15,pan:i}),u+=Nn(.012,.04);Hn(o,hl(n,s),-21+r*.8,.24,{pan:i*.4})}),devAdim:$n(i=>{let e=pt.currentTime;fn(e,.26,58,{son:34,dbv:-22+i*10}),rn(e,.14,380,{tip:"lowpass",son:90,dbv:-26+i*9})}),surVur:$n(()=>{let i=pt.currentTime;fn(i,.7,74,{son:30,dbv:-3}),rn(i,.8,3800,{tip:"lowpass",son:120,q:.6,dbv:-4,yankı:.9});for(let e=0;e<9;e++)rn(i+.1+e*.06+Nn(0,.03),.03,Nn(500,1900),{q:2,dbv:-14-e,pan:Nn(-.6,.6)});us.kis()}),kademe:$n(()=>{let i=pt.currentTime;rn(i,.3,400,{son:4200,q:1.4,dbv:-20}),fn(i+.28,.8,Tn/2,{tip:"triangle",dbv:-9}),Hn(i+.28,Tn*1.5,-12,.8),Hn(i+.28,Tn*3,-16,.8)}),yanlis:$n(()=>fn(pt.currentTime,.12,196,{son:165,dbv:-21,lp:600})),bitis:$n(()=>{let i=pt.currentTime;[0,2,4,7].forEach((e,t)=>Hn(i+t*.085,Tn*2*ml[e],-13,1.2)),fn(i+.26,1.2,Tn/2,{tip:"triangle",dbv:-12})}),say:$n(()=>rn(pt.currentTime,.008,3200,{q:3,dbv:-28})),sec:$n(()=>{rn(pt.currentTime,.012,1800,{q:1.5,dbv:-18}),Hn(pt.currentTime,Tn*3,-22,.2)}),basla:$n(()=>us.ac()),dur(){us.dur()},kademeYaz(i){us.k=i}},us={k:0,bpm:92,hedef:92,adim:0,t:0,son:0,aralar:[],kim:0,desen:0,ac(){Od&&(this.kim||(this.g=pt.createGain(),this.g.gain.value=0,this.g.connect(pl),this.t=pt.currentTime+.1,this.adim=0,this.kim=setInterval(()=>this.it(),40)))},dur(){if(this.kim){clearInterval(this.kim),this.kim=0;let i=this.g;i.gain.setTargetAtTime(0,pt.currentTime,.2),setTimeout(()=>i.disconnect(),1500)}},dokun(i){if(this.son=pt.currentTime,i>50&&i<1500){this.aralar.push(i),this.aralar.length>16&&this.aralar.shift();let t=6e4/[...this.aralar].sort((n,s)=>n-s)[this.aralar.length>>1];for(;t>132;)t/=2;for(;t<66;)t*=2;this.hedef=t}},kis(){if(this.kim){let i=pl.gain,e=pt.currentTime;i.cancelScheduledValues(e),i.setValueAtTime(.55,e+.08),i.linearRampToValueAtTime(1,e+.4)}},it(){let i=pt.currentTime-this.son>2.2;for(this.g.gain.setTargetAtTime(i?0:1,pt.currentTime,i?.7:.25);this.t<pt.currentTime+.12;){this.bpm+=Math.max(-.35,Math.min(.35,this.hedef-this.bpm));let e=30/this.bpm,t=this.adim%8,n=this.adim>>3,s=this.t,r=this.g,a=n%48>40;if(t===0&&(fn(s,e*8.4,Tn/2,{tip:"triangle",lp:300,dbv:-27,hedef:r,gir:.2}),fn(s,e*8.4,Tn*.75,{tip:"triangle",lp:420,dbv:-33,hedef:r,gir:.3})),this.k>=1&&!a&&((t===0||t===4)&&fn(s,.16,96,{son:58,dbv:-22,hedef:r}),(t===1||t===3||t===6)&&rn(s,.035,1800,{q:2.2,dbv:t===6?-27:-30,hedef:r,pan:.15}),this.k>=3&&t%2&&rn(s,.015,6200,{q:1,dbv:-34,hedef:r,pan:-.2})),this.k>=2&&[0,3,4,6].includes(t)&&fn(s,e*1.3,Tn/2*[1,1,32/27,4/3][n%4]*(t===6?1.5:1),{tip:"triangle",lp:420,dbv:-24,hedef:r}),this.k>=3&&!a){let o=[[0,,2,,4,,3,2],[4,,3,,2,1,0,,],[7,,5,4,,3,4,,],[3,2,1,,0,,4,,]][(n+this.desen)%4][t];o!==void 0&&Hn(s,Tn*2*ml[o],-25,.5,{hedef:r,pan:-.25})}this.k>=4&&t%2===0&&Hn(s+e/2,Tn*4*ml[[4,7,5,4][(t/2+n)%4]],-30,.4,{hedef:r,pan:.3}),this.adim%384===383&&this.desen++,this.adim++,this.t+=e}}};var Xe=(i,e=document)=>e.querySelector(i),j0=(i,e=document)=>[...e.querySelectorAll(i)],fu=(...i)=>window.sayac?.olay?.(...i),Fr=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),zs=(i,e,t)=>Math.min(t,Math.max(e,i)),ds=i=>i[Math.random()*i.length|0],Or=i=>i.toLocaleString("tr-TR"),fs=q0.filter(i=>i.altin).map(i=>i.h),Xi=q0.filter(i=>!i.altin),Eg=Xi.filter(i=>i.h.length>=8),Xd="onkalem-v2",pu=()=>({harf:{},altin:{},enIyi:{},tur:0,gordu:{},wpm:0,cilt:"bordo",ciltler:["bordo"],ders:{},niyet:"",gecmis:[]}),At={kim:"Misafir",kisiler:{Misafir:pu()},ses:!0,muzik:!0,kalem:"oto",parlama:!0};try{let i=JSON.parse(localStorage.getItem(Xd));if(i?.kisiler?.[i.kim]){At={...At,...i};for(let e in At.kisiler)At.kisiler[e]={...pu(),...At.kisiler[e]}}}catch{}var Ri=()=>{try{localStorage.setItem(Xd,JSON.stringify(At))}catch{}},Wt=()=>At.kisiler[At.kim],Fs={sade:{ad:"Sade",not:"Yalnız sen ve taşlar."},yuru:{ad:"Yürüyen Taş",not:"Kelime üstüne geliyor. Varmadan kır."},domino:{ad:"Domino",not:"Her kelime, öncekinin son harfiyle başlar."},sis:{ad:"Sis",not:"Kelime sise gömülür. Aklında tut."},kor:{ad:"Kör Klavye",not:"Tuşların yazısı silinir. Parmağına güven."}},kr={gun:{ad:"Gün doğumu",not:"Taş devler ovadan geliyor."},gece:{ad:"Gece hücumu",not:"Yalnız gözleri ve göğüslerindeki kor görünür."}},Y0=[0,12,30,60,100],Rg=["","Kalem ısındı","Mürekkep aktı","Söz taştı","Usta eli"],Cg=["ÇAT!","GÜM!","ŞAK!","PAT!","TAK!","KÜT!"],Ig={lacivert:"İlk turunu bitir",zumrut:"Üç ayrı oyun çeşidi dene",erguvan:"Kendi puanını geç",siyah:"35 altın söz topla"},Q0=Xe("#tuval"),de=null,y=null,gl=0,Wi=0,_l=0,Ci=null,ps=null;async function Pg(){try{await Promise.race([document.fonts.load('900 92px "Alegreya Sans"',"ĞŞİABC"),new Promise(i=>setTimeout(i,3e3))])}catch{}try{de=Dd(Q0,{kayit:/kayit/.test(location.hash),yikildi:Yg,kaleHazir:Dg,...Wg})}catch{document.body.classList.add("sahnesiz");return}de.cilt(Wt().cilt,!0),Gs(),Gd(),addEventListener("resize",Gd),document.addEventListener("visibilitychange",Vd),de.kaleYukle(),await Promise.race([Lg,new Promise(i=>setTimeout(i,3500))]),Bs(),document.body.classList.add("hazir"),Vd(),/kayit/.test(location.hash)&&(window.__ok={S:de,K:At,adim:i=>{Kd(i),de.adim(i)},dur(){cancelAnimationFrame(Wi),Wi=-1},get M(){return y},basla:Rn,bas:Z0,evde:Bs,bitir:ta,HEPSI:q0,kaleBasla:qi})}var Gd=()=>de.boyut(innerWidth,innerHeight);function Vd(){Wi!==-1&&(!document.hidden&&!Wi?(gl=performance.now(),Wi=requestAnimationFrame(qd)):document.hidden&&Wi&&(cancelAnimationFrame(Wi),Wi=0,Dt.dur()))}function qd(i){Wi=requestAnimationFrame(qd);let e=Math.min(.1,Math.max(0,(i-gl)/1e3));gl=Math.max(gl,i),Kd(e),de.adim(e),de.hizOlc(e,innerWidth,innerHeight)}var K0=!1,Yd,Lg=new Promise(i=>Yd=i);function Dg(){K0=!0,Yd(),de&&!y&&document.body.classList.contains("ev")&&!ps&&Bs()}function Ng(){de.temizle(),de.kaleAc(!0);let i=de.kale;i.temizle(),i.geceH=0;let e=i.koy({h:"KALE",cesit:0,sx:ea()?0:.46,hiz:.006});e.yol=.62,i.kilitli=e,de.sonraki("K"),Xe("#ilk b").textContent="K"}var ea=()=>innerWidth/innerHeight<.95;function Bs(){y=null,Ci=null,_l=0,de.temizle(),de.kapakta=!0,de.vakur=!1,de.kor=!1,de.sis=0,de.kademe(0),de.cilt(Wt().cilt),K0?Ng():(de.kaleAc(!1),de.kelimeKoy("KALEM",!0),de.sonraki("K")),document.body.className="hazir ev"+(K0?" evkale":""),Dt.dur(),Xe("#ilk").hidden=!1}var Ur=["METEOR","EMEK","KRİSTAL","GÖKKUŞAĞI","KİTAP","YANARDAĞ","DAVUL","GÖNÜL","ŞİMŞEK"];function kg(i){let e=de.kale,t=e.devler.filter(a=>!a.olu&&!a.vuruyor);if(t.length<2){let a=Hd[i.n++%Hd.length],o=fs.includes(a),l=t.map(d=>d.sx),c=(ea()?[-.3,.3]:[.5,.02,.28]).find(d=>!l.some(h=>Math.abs(h-d)<.2))??.3,u=e.koy({h:a,altin:o,tip:o?"altin":"dev",sx:c,hiz:.045});u.omur=60,u.yol=.2}let n=e.kilitli&&!e.kilitli.olu?e.kilitli:t.sort((a,o)=>o.yol-a.yol)[0];if(!n){i.s=.3;return}e.kilitli=n;let s=n.h[n.i],r=n.i===n.h.length-1;de.tusVur(s),e.at(n,n.i,r),n.i++,de.sonraki(r?null:n.h[n.i]),r?(e.kilitli=null,i.s=.7):i.s=.17+Math.random()*.07}var Hd=["METEOR","EMEK","ŞİMŞEK","KULE","VATAN","YANARDAĞ","DAVUL"];function Ug(i){let e=Ci;if(e.s-=i,e.s>0)return;if(de.kale?.acik)return kg(e);let t=Ur[e.n%Ur.length],n=e.i===t.length-1;if(de.at(t[e.i],e.i,n),e.v++,de.kademe(Math.min(3,e.v/22|0)),n){e.n++,e.i=0,e.s=.74;let s=Ur[e.n%Ur.length];de.kelimeKoy(s,fs.includes(s)),de.sonraki(s[0])}else e.i++,e.s=.14+Math.random()*.06,de.sonraki(t[e.i])}function Kd(i){if(!y){if(ps||document.body.classList.contains("panelli"))return;if(_l+=i,Ci?Ug(i):_l>6&&(Xe("#ilk").hidden=!0,Ci={n:0,i:(de.kale?.acik,0),s:.1,v:0},de.kale?.acik||(de.temizle(),de.kelimeKoy(Ur[0],!1),de.sonraki(Ur[0][0]))),de.kale?.acik&&!Ci){let e=de.kale.devler[0];e&&e.yol>.7&&(e.yol=.7)}return}if(!(y.bitti||y.durdu)){if(y.kelT+=i,y.tur==="kale")return Vg(i);if(y.cesit==="sis"&&y.dalga>0&&(de.sis=y.kelT>y.sisT?1:0),y.cesit==="yuru"&&y.dalga>0&&!y.dev&&de.kelime){let e=y.sira[y.no],t=1.6+e.h.length*12/zs(y.wpm,12,110)*1.75,n=y.kelT/t;de.yuru(-7.5+7.9*n**1.25),n>=1&&(de.patlat(),Dt.yikim(!1,0),y.kacan++,y.temiz=!1,lu(!0))}}}var Fg=i=>{let e=Wt().harf[i];return!e||e.n<4?1:1+5*e.y/e.n+Math.max(0,e.t-380)/300};function Us(i,e,t){let n=0,s=[];for(let a=0;a<16;a++){let o=ds(i);if(e.includes(o.h))continue;let l=1;if(t){l=0;for(let c of o.h)l+=Fg(c);l=(l/o.h.length)**2.4}s.push([o,l]),n+=l}let r=Math.random()*n;for(let[a,o]of s)if((r-=o)<=0)return a;return s[0]?.[0]||ds(i)}function Og(){let i=zs(Math.round(y.wpm*.26),4,12),e=[],t=Wt().gecmis.slice(-40),n=y.wpm<22;if(y.tur==="ders"){let a=Ud(y.ders);for(let o=0;o<12;o++){let l=a.sec(o,e.map(c=>c.h));e.push({h:l.h,altin:!1,oto:[...l.h].map(c=>!a.bilinen.has(c)),dalga:o/4|0})}return e}let s=fs.filter(a=>!Wt().altin[a]&&(!n||a.length<8)),r=new Set;for(;r.size<3;)r.add(2+Math.random()*(i*3-3)|0);for(let a=0;a<3;a++)for(let o=0;o<i;o++){let l=e.length,c=d=>a===0?d.h.length<=6:n?d.h.length<=7:d.h.length>=4,u;if(y.cesit==="domino"&&l){let d=e[l-1].h.at(-1),h=Xi.filter(f=>f.h[0]===d&&!e.some(_=>_.h===f.h));u=h.length?Us(h,[],a===2):Us(Xi.filter(c),e.map(f=>f.h))}else r.has(l)?u={h:ds(s.length?s:fs),altin:!0}:u=Us(Xi.filter(c),[...t,...e.map(d=>d.h)],a===2);e.some(d=>d.h===u.h)&&(u=Us(Xi.filter(c),e.map(d=>d.h))),e.push({h:u.h,altin:!!u.altin,dalga:a})}return e.push({h:Us(Eg,t).h,altin:!1,dalga:3,dev:!0}),e}function Rn(i,e={}){if(!de)return;de.kaleAc(!1),Xe("#sur").innerHTML="",Dt.hazirla(),Dt.basla(),xl();let t=e.devralKalem;if(t||de.temizle(),Ci=null,de.kapakta=!1,de.kor=!1,de.sis=0,de.vakur=i==="metin",de.kademe(0),Dt.kademeYaz(0),y={tur:i,cesit:"sade",...e,wpm:Wt().wpm||16,no:0,i:0,puan:0,seri:0,kademe:0,enSeri:0,dogru:0,yanlis:0,ms:0,sonT:0,kelT:0,kelMs:0,temiz:!0,sonHata:-99,izler:[],altin:[],once:{},hizlar:{},kacan:0,dalga:0,sisT:1.3,aralar:[],g0:0},i==="metin"){if(y.sira=ru(y.metin).map(n=>({h:n.h,y:n.y,altin:!0,dalga:0})),!y.sira.length){Bs();return}Xe("#metin").innerHTML=y.sira.map(n=>`<span>${Fr(n.y)}</span>`).join(" ")}else y.sira=Og(),t&&y.sira.unshift({h:"KALEM",altin:!0,dalga:0}),Wt().gecmis=[...Wt().gecmis,...y.sira.map(n=>n.h)].slice(-60);document.body.className=`hazir oyunda tur-${i}`,Xe("#sonuc").hidden=!0,Xe("#ilk").hidden=!0,Xe("#puan").textContent="0",zr(),_u(),Zd(t),Q0.focus({preventScroll:!0}),fu("basladi",i==="tur"?y.cesit:i),y.cesit!=="sade"&&y.cesit&&(Wt().gordu[y.cesit]=(Wt().gordu[y.cesit]||0)+1)}function Zd(i){let e=y.sira[y.no];y.i=0,y.kelT=0,y.kelMs=0,y.temiz=!0,y.bosluk=!1,y.dev=!!e.dev,y.vurus=0,i||de.kelimeKoy(e.h,e.altin),y.cesit==="yuru"&&y.dalga>0&&!e.dev&&de.yuru(-7.5),(e.dalga!==y.dalga||!y.acildi)&&(y.acildi=!0,y.dalga=e.dalga,_u(),e.dalga===1&&y.cesit!=="sade"&&y.tur==="tur"?Os(Fs[y.cesit].ad,1):e.dalga===2&&y.tur==="tur"?Os("Son dalga",0):e.dev&&Os("Büyük taş",1),de.kor=y.cesit==="kor"&&e.dalga>0),de.sis=0,e.oto?(y.i=-1,$d(.34)):de.sonraki(e.h[0]),hu(),t1()}function $d(i=.11){let e=y.sira[y.no],t=de.kelime,n=y.i+1,s=[];for(;e.oto?.[n];)s.push(n++);y.i=n,s.forEach((r,a)=>setTimeout(()=>{de.kelime===t&&t&&de.kendiKir(r)},(i+a*.05)*1e3)),de.sonraki(e.h[n]||null)}var zg=i=>i.oto?i.oto.slice(y.i+1).some(e=>!e):y.i<i.h.length-1;function Z0(i,e){if(!y||y.bitti||y.durdu)return;if(y.tur==="kale")return Hg(i,e);let t=y.sira[y.no];if(!t)return;let n=y.bosluk?" ":t.h[y.i],s=i===" "?" ":Hi(i||""),r=s===n||e&&Zn[e]===n,a=performance.now();if(!r&&(!pi[s]&&!Zn[e]||s===" "))return;let o=y.sonT?a-y.sonT:0;if(y.sonT=a,o&&(y.ms+=Math.min(o,2e3),y.kelMs+=Math.min(o,2e3)),y.durgun=0,!r)return jd(n,pi[s]?s:Zn[e]);let l=(de.tuslar[n].x||0)/9;if(y.dogru++,y.hataUst=0,n!==" "&&mu(n,0,o&&o<2e3?o:0),y.dogru<16&&o>0&&o<3e3&&y.aralar.push(o),Jd(),de.sis&&(de.sis=0,y.sisT=y.kelT+.35),n===" ")return de.bosluk(de.kelime),Dt.vurus({i:0,n:2,pan:0,altin:!0,son:!0,ara:o,kademe:0}),Dt.yikim(!0,0),lu();let c=!zg(t),u=y.tur==="metin"&&y.no<y.sira.length-1;gu(10*(y.kademe+1)*(t.altin?2:1)),y.vurus++,de.at(n,y.i,c&&!u),Dt.vurus({i:y.i,n:t.h.length,pan:l,altin:t.altin,son:c,ara:o,kademe:y.kademe}),c?u?(y.bosluk=!0,de.sonraki(" "),hu()):(Dt.yikim(t.altin,y.kademe),Qd(t),lu()):($d(),t.dev&&y.i===t.h.length-1&&de.yavaslat(.34),hu()),zr()}function Jd(){y.seri++,y.enSeri=Math.max(y.enSeri,y.seri);let i=Y0.findLastIndex(e=>y.seri>=e);i>y.kademe&&(y.kademe=i,(y.tur==="tur"||y.tur==="kale")&&(de.kademe(i),Dt.kademe(),Dt.kademeYaz(i),Os(Rg[i],2)))}function jd(i,e){y.yanlis++,y.temiz=!1,!y.hataUst++&&i!==" "&&mu(i,1);let t=y.dogru-y.sonHata<5&&y.hataUst===1;y.sonHata=y.dogru;let n=Math.max(0,y.kademe-(t?1:0));y.seri=Math.min(y.seri,Y0[n]),n<y.kademe&&(y.kademe=n,de.kademe(n),Dt.kademeYaz(n)),de.yanlis(e),Dt.yanlis(),(y.cesit==="sis"||y.cesit==="kor")&&(de.sis=0,y.sisT=y.kelT+1.1),y.cesit==="kor"&&y.hataUst>1&&(de.kor=!1,clearTimeout(y.korT),y.korT=setTimeout(()=>{y?.cesit==="kor"&&y.dalga>0&&(de.kor=!0)},1400)),zr()}function mu(i,e,t){let n=Wt().harf[i]??={n:0,y:0,t:380};y.once[i]??=n.t,e?n.y++:n.n++,t&&(n.t+=(t-n.t)*.1,(y.hizlar[i]??=[]).push(t)),n.n>80&&(n.n*=.6,n.y*=.6)}function Qd(i){let e=y.kademe+1,t=i.h.length,n=y.kelMs?t/5/(y.kelMs/6e4):y.wpm,s=e*(y.temiz?10*t:0)+e*Math.round(Math.min(n,120)*t/5);if(i.altin&&(s*=2),i.dev&&(s*=2),y.tur!=="tur"&&y.tur!=="kale"&&(s=Math.round(s/2)),gu(s),qg(s,i.altin,y.temiz),i.altin&&(y.tur==="tur"||y.tur==="kale")&&y.temiz){let r=!Wt().altin[i.h];Wt().altin[i.h]=(Wt().altin[i.h]||0)+1,r&&y.altin.push(i.h)}}function gu(i){if(y.tur==="metin")return;y.puan+=i;let e=Xe("#puan");e.textContent=Or(y.puan),e.classList.remove("zip"),e.offsetWidth,e.classList.add("zip")}function lu(){if(y.izler.push(y.puan),y.no++,y.no>=y.sira.length){y.bitti=!0,de.sonraki(null),de.sis=0,t1(),setTimeout(()=>y?.bitti&&ta(),y.tur==="metin"?1e3:820);return}Zd(),y.no===3&&!Wt().wpm&&y.tur==="tur"&&Bg()}function Bg(){let i=[...y.aralar].sort((t,n)=>t-n),e=i[i.length>>1]||500;if(y.olculen=e,At.kalem==="oto"&&(de.kalemGoster=e>240),e>430){let t=Xe("#oneri");t.hidden=!1,setTimeout(()=>t.hidden=!0,7e3)}}var cu=()=>y.wpm<22,Gg=()=>{let i=de.kale.devler.filter(t=>!t.olu).map(t=>t.sx);return(ea()?[-.36,.36]:[-.58,0,.58]).filter(t=>!i.some(n=>Math.abs(n-t)<.3))};function qi(i="gun"){if(!K0)return Rn("tur",{cesit:"sade"});Dt.hazirla(),Dt.basla(),xl(),Ci=null,de.temizle(),de.kaleAc(!0),de.kale.temizle(),de.kale.geceH=i==="gece"?1:0,de.kapakta=!1,de.kor=!1,de.sis=0,de.vakur=!1,de.kademe(0),Dt.kademeYaz(0);let e=Wt().wpm||16,t=zs(Math.round(e*.09)+2,3,7);y={tur:"kale",cesit:i,wpm:e,puan:0,seri:0,kademe:0,enSeri:0,dogru:0,yanlis:0,ms:0,sonT:0,kelT:0,kelMs:0,temiz:!0,sonHata:-99,izler:[],altin:[],once:{},hizlar:{},aralar:[],dalga:-1,no:0,sira:[],kilit:null,plan:[t,t,t+1,t+1],kalan:0,bekle:1.2,dev:0,isi:1,kulOnce:[]},document.body.className="hazir oyunda tur-kale",Xe("#sonuc").hidden=!0,Xe("#ilk").hidden=!0,Xe("#puan").textContent="0",zr(),e1(),Q0.focus({preventScroll:!0}),fu("basladi","kale-"+i)}function e1(){y.dalga++,_u(),uu(),y.altinSira=1+(Math.random()*2|0),y.dalga<4?(y.kalan=y.plan[y.dalga],y.es=Math.min(ea()?2:3,[1,2,2,3][y.dalga]),y.bekle=1.3,Os(y.dalga===3?"Son hücum":`${y.dalga+1}. hücum`,1)):(y.kalan=1,y.es=1,y.bekle=1.8,y.dag=!0,Os("Dağ Devi",1))}function Wd(i){let e=new Set(de.kale.devler.filter(a=>!a.olu).map(a=>a.h[a.i])),t=y.wpm<22,n=a=>!e.has(a[0])&&!y.kulOnce.includes(a),s=i?fs.filter(a=>n(a)&&!Wt().altin[a]&&a.length<9).map(a=>({h:a})):Xi.filter(a=>n(a.h)&&(y.dalga===0?a.h.length<=5:t?a.h.length<=6:a.h.length<=9));s.length||(s=(i?fs.map(a=>({h:a})):Xi).filter(a=>!e.has(a.h[0])));let r=Us(s,[],y.dalga>1);return y.kulOnce.push(r.h),r.h}function Vg(i){let e=de.kale,t=e.devler.filter(s=>!s.olu),n=t.filter(s=>s.tip==="dev");if(y.bekle-=i,y.dag){if(y.kalan&&y.bekle<=0){y.kalan=0;let s=[];for(let o=0;o<3;o++)s.push(Us(y.wpm<22?Xi.filter(l=>l.h.length===5+(o>1)):Xi.filter(l=>l.h.length>=6+o),s.map(l=>l)).h);let r=s.join("").length,a=e.koy({h:s[0],sx:0,cesit:1,olcek:ea()?1.25:1.2,hiz:1/(r*12/y.wpm*(cu()?1.5:1.22)+5)});a.cok=s,a.ci=0,y.dagDev=a}return}if(y.kalan>0&&y.bekle<=0&&n.length<y.es){let s=Gg();if(s.length){if(--y.altinSira===0&&!t.some(a=>a.altin)){let a=Wd(!0),o=e.koy({h:a,altin:!0,tip:"altin",sx:ds(s),uzak:-16});o.omur=8+a.length*12/y.wpm*2.4,y.bekle=.8}else{y.kalan--;let a=Wd(!1),o=a.length*12/y.wpm;e.koy({h:a,sx:ds(s),hiz:1/((o*(y.es*.9+.25)+[6,4.8,3.8,3.2][y.dalga])/y.isi*(y.cesit==="gece"?.92:1)*(cu()?1.25:1))}),y.bekle=Math.max(.7,o*.62)}hs()}}else!y.kalan&&!t.length&&y.bekle<-.5&&e1()}function hs(){let i=de.kale,e=y.kilit&&!y.kilit.olu&&!y.kilit.vuruyor?y.kilit:null;e||(y.kilit=null),i.kilitli=e;let t=e||i.devler.filter(r=>!r.olu&&!r.vuruyor).sort((r,a)=>(a.altin?.3:a.yol)-(r.altin?.3:r.yol))[0],n=t?.h[t.i]||null;de.sonraki(n);let s=Xe("#parmak");s.hidden=!(de.kalemGoster&&y.wpm<24&&n),n&&(s.textContent=pi[n].parmak)}function Hg(i,e){let t=de.kale,n=Hi(i||""),s=f=>n===f||e&&Zn[e]===f,r=performance.now();if(n===" "||!pi[n]&&!Zn[e])return;(!y.kilit||y.kilit.olu||y.kilit.vuruyor)&&(y.kilit=null);let a=y.sonT?r-y.sonT:0,o=y.kilit,l=!1;if(o||(o=t.devler.filter(f=>!f.olu&&!f.vuruyor&&f.i<f.h.length&&s(f.h[f.i])).sort((f,_)=>_.yol-f.yol)[0],l=!!o),o?.bek||!o&&!t.devler.some(f=>!f.olu))return;if(y.sonT=r,a&&(y.ms+=Math.min(a,2e3),y.kelMs+=Math.min(a,2e3)),!o||!s(o.h[o.i])){let f=o?o.h[o.i]:" ";return t.yanlis(o),jd(f,pi[n]?n:Zn[e])}l&&(y.kilit=o,y.temiz=o.temiz??!0,y.kelMs=0);let c=o.h[o.i],u=o.i,d=u===o.h.length-1,h=o.cok&&o.ci<o.cok.length-1;y.dogru++,y.hataUst=0,mu(c,0,a&&a<2e3&&!l?a:0),Jd(),gu(10*(y.kademe+1)*(o.altin?2:1)),de.tusVur(c),t.at(o,u,d&&!h),o.i++,Dt.top({i:u,n:o.h.length,pan:(de.tuslar[c].x||0)/9,altin:o.altin,ara:a,kademe:y.kademe}),d&&(Qd({h:o.h,altin:o.altin,dev:!!o.cok}),y.izler.push(y.puan),h?(o.ci++,o.temiz=!0,o.bek=!0,o.hazirla=()=>{o.bek=!1,hs()},t.yeniYazi(o,o.cok[o.ci],.2),o.i=0,o.h=o.cok[o.ci],y.temiz=!0,y.kelMs=0):(y.kilit=null,y.temiz=!0,y.no++)),hs(),zr()}var Wg={devYikildi(i){Dt.yikim(!1,y?y.kademe:0),!(!y||y.tur!=="kale")&&(i.vuruyor||(y.dev++,y.isi=Math.min(1.45,y.isi+(cu()?.02:.035)),$0(ds(["GÜM!","ÇAT!","KÜT!"]),"cat",zs(.5+i.sx*.5+.1,.12,.88),.3,620)),hs(),i===y.dagDev&&!i.vuruyor&&ou(!0))},altinTamam(){Dt.yikim(!0,0),y?.tur==="kale"&&(de.kale.onar()&&(uu(),$0("Sur onarıldı","arti altin",.5,.46,1200)),hs())},altinKacti(){y?.tur==="kale"&&(y.kilit?.altin&&(y.kilit=null),hs())},surVuruldu(i,e){if(Dt.surVur(),!y||y.tur!=="kale")return;y.kilit===i&&(y.kilit=null),y.isi=Math.max(.8,y.isi-.28),uu();let t=Math.max(0,y.kademe-1);t<y.kademe&&(y.kademe=t,y.seri=Y0[t],de.kademe(t),Dt.kademeYaz(t),zr()),e<=0?ou(!1):i===y.dagDev&&ou(!0),hs()},adimSesi(i){y?.tur==="kale"&&Dt.devAdim(i)}};function ou(i){y.bitti||(y.bitti=!0,y.zafer=i,Os(i?"Sur ayakta":"Sur yoruldu",1),setTimeout(()=>y?.tur==="kale"&&y.bitti&&ta(),1700))}function uu(){Xe("#sur").innerHTML=y?.tur==="kale"?Array.from({length:6},(i,e)=>`<i class="${e<de.kale.can()?"":"yok"}"></i>`).join(""):""}function zr(){let i=Xe("#kat");i.textContent="×"+(y.kademe+1),i.dataset.k=y.kademe;let e=Y0[y.kademe],t=Y0[y.kademe+1];Xe("#dolu").style.transform=`scaleX(${t?(y.seri-e)/(t-e):1})`}function _u(){let i=y.tur==="metin"?0:y.tur==="ders"?3:y.tur==="kale"?5:4;Xe("#dalgalar").innerHTML=Array.from({length:i},(e,t)=>`<i class="${t<y.dalga?"gecti":t===y.dalga?"simdi":""}${i>3&&t===i-1?" dev":""}"></i>`).join("")}function t1(){if(y.tur==="metin"){j0("#metin span").forEach((n,s)=>{n.className=s<y.no?"bitti":s===y.no?"simdi":""});let e=Xe("#metin .simdi"),t=Xe("#metin");e&&(t.scrollTop=e.offsetTop-t.clientHeight/2);return}let i=y.sira.slice(y.no+1,y.no+3);Xe("#kuyruk").innerHTML=i.map(e=>`<span${e.altin?' class="altin"':""}>${e.h}</span>`).join("")}function hu(){let i=y.sira[y.no],e=y.bosluk?" ":i.h[y.i],t=Xe("#parmak");t.hidden=!(de.kalemGoster&&(y.wpm<24||y.tur==="ders"))||de.kor,e&&!t.hidden&&(t.textContent=pi[e].parmak)}var Xg=Xe("#yazilar");function $0(i,e,t,n,s){let r=document.createElement("div");r.className=e,r.textContent=i,r.style.left=t*100+"%",r.style.top=n*100+"%",Xg.append(r),setTimeout(()=>r.remove(),s)}function Os(i,e){$0(i,"afis t"+e,.5,.5,1300)}function qg(i,e,t){let n=de.ekranKonum(0,2.8,de.HZ)[1];setTimeout(()=>$0("+"+Or(i),"arti"+(e?" altin":"")+(t?" temiz":""),.5+(Math.random()-.5)*.34,zs(n,.17,.6),900),90)}function Yg(i,e){if(!y||i)return;let[t,n]=de.ekranKonum((Math.random()<.5?-1:1)*(e.en/2+.5),e.yuk+e.o*.7,e.z);$0(ds(Cg),"cat",zs(t,.1,.9),zs(n,.12,.8),620)}function ta(){if(!y)return;if(y.dogru<4)return Bs();y.bitti=!0,y.durdu=!0;let i=Wt(),e=y.ms/6e4,t=Math.round(y.dogru/5/e)||0,n=y.tur==="kale",s=n?!!y.zafer:y.no>=y.sira.length,r=y.dogru/(y.dogru+y.yanlis),a=n?"kale-"+y.cesit:y.tur==="tur"?y.cesit:y.tur+(y.ders??""),o=i.enIyi[a];de.sonraki(null),de.sis=0,de.kor=!1,y.dogru>12&&t<260&&(i.wpm=i.wpm?i.wpm*.65+t*.35:t);let l=null,c=x=>{i.ciltler.includes(x)||(i.ciltler.push(x),i.cilt=x,l=x)},u=s&&y.tur!=="metin"&&(!o||y.puan>o.p);s&&(y.tur==="tur"||n)&&(i.tur++,i.tur>=1&&c("lacivert"),Object.keys(i.gordu).length>=3&&c("zumrut"),u&&o&&c("erguvan"),Object.keys(i.altin).length>=35&&c("siyah")),s&&y.tur==="ders"&&(i.ders[y.ders]=1),u&&(i.enIyi[a]={p:y.puan,iz:y.izler,w:t}),Ri(),de.kademe(0),Dt.dur(),Dt.bitis();let d="",h=Object.entries(y.hizlar).filter(([,x])=>x.length>=3).map(([x,R])=>[x,R.reduce((w,g)=>w+g)/R.length/y.once[x]]).sort((x,R)=>x[1]-R[1])[0];h&&h[1]<.9&&i.tur>1?d=`${h[0]} bugün hızlandı.`:y.altin.length?d=`${y.altin.length} yeni söz defterine geçti.`:y.yanlis===0&&(d="Tek harf bile sürçmedi.");let f=Xe("#sonuc");f.className="tur-"+y.tur,Xe("#s-ad").textContent=n?"Surlar, "+kr[y.cesit].ad.toLocaleLowerCase("tr"):y.tur==="tur"?Fs[y.cesit].ad:y.tur==="ders"?ks[y.ders].ad:y.kaynak||"Kendi metnin",Xe("#s-rutbe").textContent=s?r>=.96?"Levha":r>=.9?"Meşk":"Karalama":n&&y.zafer===!1?"Sur yoruldu, sen durdurdun":"Yarım kaldı, olsun",Xe("#s-rutbe").dataset.r=r>=.96?3:r>=.9?2:1,Xe("#s-alt").innerHTML=[`<b>${t}</b> kelime/dk`,r>=.9?`<b>%${Math.round(r*100)}</b> doğru`:`<b>${y.dogru}</b> temiz harf`,y.enSeri>11?`<b>${y.enSeri}</b> harflik seri`:""].filter(Boolean).map(x=>`<span>${x}</span>`).join(""),Xe("#s-cumle").textContent=[n?`${y.dev} taş dev durdurdun.`:"",u&&o?`Kendi puanını ${Or(y.puan-o.p)} geçtin.`:"",d].filter(Boolean).join(" "),Xe("#s-altin").innerHTML=y.altin.map(x=>`<span>${x}</span>`).join(""),Zg(o?.iz,y.izler);let _=Xe("#s-cilt");_.hidden=!l,l&&(_.innerHTML=`Yeni cilt: <b>${Dr[l].ad}</b>`,de.cilt(l),vl());let T=Xe("#s-soz"),p=y.tur==="tur"&&i.tur%4===0;if(T.hidden=!p,p){let x=ds([...X0[0].liste,...X0[1].liste].filter(R=>R.m.length<110));T.innerHTML=`${Fr(x.m)}<cite>${Fr(x.k)}</cite><small>${i.niyet?"Niyetin: "+Fr(i.niyet)+". ":""}İyi bir mola yeri.</small>`}let m=Object.keys(Fs).filter(x=>x!=="sade").sort((x,R)=>(i.gordu[x]||0)-(i.gordu[R]||0)||Math.random()-.5),M=i.wpm<14?["sade",m[0],m[1]]:[m[0],m[1],"sade"],E=y.cesit==="gece"?"gun":"gece";y.kartlar=n?[{ad:s?kr[E].ad:"Bir daha savun",not:s?kr[E].not:"Devler yine geliyor.",f:()=>qi(s?E:y.cesit)},{ad:s?"Bir daha savun":kr[E].ad,not:s?"Aynı ova, başka kelimeler.":kr[E].not,f:()=>qi(s?y.cesit:E)},{ad:"Taş kır",not:"Sur yok, dev yok. Sen ve kelimeler.",f:()=>Rn("tur",{cesit:m[0]})}]:y.tur==="tur"?M.map(x=>({ad:Fs[x].ad,not:Fs[x].not,yeni:x!=="sade"&&!i.gordu[x],f:()=>Rn("tur",{cesit:x})})):y.tur==="ders"?[y.ders<ks.length-1&&{ad:"Sıradaki harfler",not:[...ks[y.ders+1].h].join(" "),f:()=>Rn("ders",{ders:y.ders+1})},{ad:"Bir daha",not:"Aynı harfler, başka taşlar.",f:()=>Rn("ders",{ders:y.ders})},{ad:"Suru savun",not:"Bütün harflerle.",f:()=>qi("gun")}].filter(Boolean):[y.sonraki&&{ad:"Sıradaki söz",not:"",f:()=>n1(...y.sonraki)},{ad:"Bir daha",not:"",f:()=>Rn("metin",{metin:y.metin,kaynak:y.kaynak,sonraki:y.sonraki})},{ad:"Suru savun",not:"",f:()=>qi("gun")}].filter(Boolean),Xe("#s-kartlar").innerHTML=y.kartlar.map((x,R)=>`<button data-kart="${R}"><kbd>${R?R+1:"↵"}</kbd><b>${x.ad}</b><small>${x.not}</small>${x.yeni?"<em>Denemedin</em>":""}</button>`).join(""),f.hidden=!1,y.acT=performance.now(),document.body.classList.add("sonlu"),Kg(Xe("#s-puan"),y.puan),fu("bitti",a)}function Kg(i,e){let t=performance.now(),n=0;(function s(){let r=Math.min(1,(performance.now()-t)/800),a=Math.round(e*(1-(1-r)**3));i.textContent=Or(a),a-n>e/14&&(n=a,Dt.say()),r<1&&!Xe("#sonuc").hidden?requestAnimationFrame(s):i.textContent=Or(e)})()}function Zg(i,e){let t=Xe("#s-iz");t.toggleAttribute("hidden",e.length<3||y.tur==="metin");let n=Math.max(...e,...i||[0],1),s=r=>r.map((a,o)=>`${(o/(r.length-1)*300).toFixed(1)},${(60-a/n*54).toFixed(1)}`).join(" ");t.innerHTML=(i?.length>2?`<polyline class="eski" points="${s(i)}"/>`:"")+`<polyline points="${s(e)}"/>`,t.nextElementSibling.hidden=!(i?.length>2)||y.tur==="metin"}function du(i){!y?.kartlar?.[i]||performance.now()-y.acT<260||(Dt.sec(),y.kartlar[i].f())}function n1(i,e){let t=X0[i].liste,n=t[e];Rn("metin",{metin:n.m,kaynak:n.k,sonraki:t.length>1?[i,(e+1)%t.length]:null})}addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey&&!i.getModifierState("AltGraph"))return;let e=/^(INPUT|TEXTAREA)$/.test(i.target.tagName),t=i.key.length===1?i.key:"";if(i.key==="Escape"){if(ps)return xl();if(y)if(i.preventDefault(),Xe("#sonuc").hidden){if(y.tur!=="kale"&&y.no>=y.sira.length||y.tur==="kale"&&y.bitti)return;ta()}else Bs();return}if(e||!de||ps)return;if(y&&!Xe("#sonuc").hidden){i.key==="Enter"?(i.preventDefault(),du(0)):"123".includes(t)&&t&&du(+t-1);return}if(y){if(i.key==="Enter"&&!Xe("#oneri").hidden)return Xe("#oneri").hidden=!0,Rn("ders",{ders:0});if(i.key==="Backspace"&&y.tur==="kale"){i.preventDefault(),y.kilit&&(y.kilit.temiz=!1,y.kilit=null,hs());return}(t||Zn[i.code])&&(i.preventDefault(),i.repeat||Z0(t,i.code));return}if(i.key==="Enter"&&i.target.tagName!=="BUTTON")return qi();let n=pi[Hi(t)]?Hi(t):Zn[i.code];t&&t!==" "&&n&&!i.repeat&&(i.preventDefault(),i1(t,i.code))});function i1(i,e){if(K0&&de.kale?.acik){let t=Ci?null:de.kale.devler[0];if(qi("gun"),t&&(Hi(i)==="K"||Zn[e]==="K")){let n=de.kale.koy({h:"KALE",sx:t.sx,hiz:.03});n.yol=.62,y.kulOnce.push("KALE"),y.bekle=2.6,Z0(i,e)}return}Ci&&(de.temizle(),Ci=null,de.kelimeKoy("KALEM",!0),de.yerlestir()),Rn("tur",{cesit:"sade",devralKalem:!0}),Z0(i,e)}Q0.addEventListener("pointerdown",i=>{if(!de)return;Dt.hazirla();let e=de.tusBul(i.clientX,i.clientY);e&&(i.preventDefault(),y?Z0(e):ps||i1(e))});function $g(i){i==="defter"&&s1(),i==="ayar"&&J0(),ps=i,j0(".pano").forEach(t=>t.hidden=t.id!=="p-"+i),document.body.classList.add("panelli"),y&&(y.durdu=!0);let e=Xe("#p-"+i);e.scrollTop=0,Xe(".kapat",e).focus({preventScroll:!0}),Dt.sec()}function xl(){ps&&(ps=null,j0(".pano").forEach(i=>i.hidden=!0),document.body.classList.remove("panelli"),y&&Xe("#sonuc").hidden&&(y.durdu=!1,y.sonT=0),_l=0,Q0.focus({preventScroll:!0}))}function vl(){let i=Dr[Wt().cilt];document.documentElement.style.cssText=`--v:${i.vurgu};--ic:${i.ic};--dis:${i.dis};--ze:${i.zemin}`}function s1(){let i=Wt(),e=Object.keys(i.altin).length;Xe("#d-say").textContent=`${e} / ${fs.length}`,Xe("#d-altin").innerHTML=[...fs].sort((s,r)=>s.localeCompare(r,"tr")).map(s=>i.altin[s]?`<span class="var${i.altin[s]>=3?" uc":""}">${s}</span>`:`<span>${"·".repeat(s.length)}</span>`).join(""),Xe("#d-cilt").innerHTML=Object.entries(Dr).map(([s,r])=>{let a=i.ciltler.includes(s);return`<button data-cilt="${s}" ${a?"":"disabled"} aria-pressed="${i.cilt===s}" style="--c:${r.ic};--cz:${r.dis};--cv:${r.vurgu}"><i></i><b>${r.ad}</b><small>${a?i.cilt===s?"Açık duran":"":Ig[s]}</small></button>`}).join("");let t={"kale-gun":"Surlar, gün doğumu","kale-gece":"Surlar, gece",...Object.fromEntries(Object.entries(Fs).map(([s,r])=>[s,r.ad]))},n=Object.entries(i.enIyi).filter(([s])=>t[s]);Xe("#d-puan").innerHTML=n.length?n.map(([s,r])=>`<li>${t[s]}<b>${Or(r.p)}</b></li>`).join(""):"<li>İlk turunu bitirince burada görünecek.</li>"}function J0(){Xe("#a-ses").checked=At.ses,Xe("#a-muzik").checked=At.muzik,Xe("#a-parlama").checked=At.parlama,j0("[name=kalem]").forEach(e=>e.checked=e.value===At.kalem),Xe("#kisiler").innerHTML=Object.keys(At.kisiler).map(e=>`<button data-kisi="${Fr(e)}" aria-pressed="${e===At.kim}">${Fr(e)}</button>`).join("");let i=Wt().niyet;Xe("#niyetler").innerHTML=su.map(e=>`<button data-niyet aria-pressed="${e===i}">${e}</button>`).join(""),Xe("#niyet-yaz").value=su.includes(i)?"":i}function Gs(){Dt.ayarla(At.ses,At.muzik),de&&(de.kalemGoster=At.kalem==="ac"||At.kalem==="oto"&&(Wt().wpm||0)<45,de.parlama=At.parlama),Xe("#sessiz").textContent=At.ses?"Ses":"Sessiz",Xe("#sessiz").setAttribute("aria-pressed",At.ses),Xe("#kim").textContent=At.kim==="Misafir"?"Ayarlar":At.kim,vl()}Xe("#dersler").innerHTML=ks.map((i,e)=>`<button data-ders="${e}"><b>${[...i.h].map(t=>`<i>${t}</i>`).join("")}</b><small>${i.ad}</small></button>`).join("");Xe("#cesitler").innerHTML=Object.entries(kr).map(([i,e])=>`<button data-kale="${i}"><b>${e.ad}</b><small>${e.not}</small></button>`).join("")+Object.entries(Fs).map(([i,e])=>`<button data-cesit="${i}"><b>${e.ad}</b><small>${e.not}</small></button>`).join("");Xe("#metinler").innerHTML=X0.map((i,e)=>`<section><h3>${i.grup}</h3>${i.liste.map((t,n)=>`<button data-g="${e}" data-i="${n}"><q>${t.m}</q>${e<2?`<cite>${t.k}, meâlen</cite>`:""}</button>`).join("")}</section>`).join("");document.addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset;t.pano?$g(t.pano):e.classList.contains("kapat")?xl():t.ders?Rn("ders",{ders:+t.ders}):t.kale?qi(t.kale):t.cesit?Rn("tur",{cesit:t.cesit}):t.g?n1(+t.g,+t.i):t.kart?du(+t.kart):t.cilt?(Wt().cilt=t.cilt,Ri(),de.cilt(t.cilt),vl(),s1()):t.kisi?(At.kim=t.kisi,Ri(),Gs(),J0(),de.cilt(Wt().cilt)):"niyet"in t?(Wt().niyet=Wt().niyet===e.textContent?"":e.textContent,Ri(),J0()):e.id==="oyna"?qi("gun"):e.id==="tas"?Rn("tur",{cesit:"sade"}):e.id==="bitir"?ta():e.id==="s-ev"?Bs():e.id==="oneri"?(e.hidden=!0,Rn("ders",{ders:0})):e.id==="sessiz"&&(At.ses=!At.ses,Ri(),Gs(),At.ses&&y&&Dt.basla(),e.blur())});Xe("#kisi-form").addEventListener("submit",i=>{i.preventDefault();let e=Xe("#kisi-ad").value.trim().slice(0,18);e&&(At.kisiler[e]||(At.kim==="Misafir"?(At.kisiler[e]=At.kisiler.Misafir,delete At.kisiler.Misafir):At.kisiler[e]=pu()),At.kim=e,Xe("#kisi-ad").value="",Ri(),Gs(),J0(),de?.cilt(Wt().cilt))});Xe("#kendi").addEventListener("submit",i=>{i.preventDefault();let e=Xe("#kendi-metin").value.trim(),t=ru(e),n=Xe("#kendi-uyari");n.hidden=t.length&&!t.some(s=>s.h.length>16),n.textContent=t.length?"İçinde 16 harften uzun bir kelime var; onu böl.":"Önce bir şeyler yaz.",n.hidden&&Rn("metin",{metin:e,kaynak:"Kendi metnin"})});Xe("#niyet-yaz").addEventListener("change",i=>{Wt().niyet=i.target.value.trim().slice(0,90),Ri(),J0()});for(let[i,e]of[["a-ses","ses"],["a-muzik","muzik"],["a-parlama","parlama"]])Xe("#"+i).addEventListener("change",t=>{At[e]=t.target.checked,Ri(),Gs()});j0("[name=kalem]").forEach(i=>i.addEventListener("change",()=>{At.kalem=i.value,Ri(),Gs()}));addEventListener("pagehide",Ri);vl();Gs();Pg();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
