(()=>{var Vh=0,Uc=1,Wh=2;var Kn=1,qh=2,Is=3,Ji=0,Jt=1,wt=2,fn=0,Ls=1,Oc=2,Bc=3,xr=4,Xh=5;var Yn=100,jh=101,Kh=102,Yh=103,Jh=104,Zh=200,$h=201,Qh=202,eu=203,kc=204,zc=205,tu=206,iu=207,nu=208,su=209,ru=210,au=211,ou=212,cu=213,lu=214,va=0,_a=1,ya=2,Ss=3,Ma=4,Sa=5,Ea=6,wa=7,Gc=0,hu=1,uu=2,ai=0,Hc=1,Vc=2,Wc=3,qc=4,Xc=5,jc=6,vr=7;var Kc=300,Jn=301,Fs=302,Ya=303,Ja=304,Pn=1e3,wi=1001,Aa=1002,St=1003,du=1004;var _r=1005;var Et=1006,Za=1007;var fi=1008;var ti=1009,Yc=1010,Jc=1011,Ns=1012,$a=1013,pi=1014,oi=1015,Xt=1016,Qa=1017,eo=1018,Zn=1020,Zc=35902,$c=35899,Qc=1021,el=1022,mi=1023,un=1026,pn=1027,yr=1028,to=1029,Un=1030,io=1031;var no=1033,Mr=33776,Sr=33777,Er=33778,wr=33779,so=35840,ro=35841,ao=35842,oo=35843,co=36196,lo=37492,ho=37496,uo=37488,fo=37489,Ar=37490,po=37491,mo=37808,go=37809,bo=37810,xo=37811,vo=37812,_o=37813,yo=37814,Mo=37815,So=37816,Eo=37817,wo=37818,Ao=37819,To=37820,Ro=37821,Co=36492,Po=36494,Do=36495,Io=36283,Lo=36284,Tr=36285,Fo=36286;var tr=2300,Ta=2301,ba=2302,Rc=2303,Cc=2400,Pc=2401,Dc=2402;var fu=3200;var No=0,pu=1,mn="",Lt="srgb",ir="srgb-linear",nr="linear",at="srgb";var xa=7680;var mu=519,gu=512,bu=513,xu=514,tl=515,vu=516,_u=517,il=518,nl=519,yu=35044;var sl="300 es",Ai=2e3,Es=2001;function ef(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function tf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mu(){let n=sr("canvas");return n.style.display="block",n}var xh={},ws=null;function rl(...n){let e="THREE."+n.shift();ws?ws("log",e,...n):console.log(e,...n)}function Su(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=Su(n);let e="THREE."+n.shift();if(ws)ws("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=Su(n);let e="THREE."+n.shift();if(ws)ws("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function er(...n){let e=n.join(" ");e in xh||(xh[e]=!0,Ue(...n))}function Eu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var wu={[va]:va,[ya]:Ea,[Ma]:Ma,[Ss]:Sa,[_a]:_a,[Ea]:ya,[wa]:wa,[Sa]:Ss},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,Ra=180/Math.PI;function Rr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function nf(n,e){return(n%e+e)%e}function oc(n,e,t){return(1-t)*n+t*e}function Au(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function al(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(n,e){if(e.constructor===Float32Array)return n;let t=al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function rf(n,e){if(e.constructor===Float32Array)return n;let t=al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==p||h!==m){let f=c*d+l*p+h*m+u*v;f<0&&(d=-d,p=-p,m=-m,v=-v,f=-f);let g=1-o;if(f<.9995){let _=Math.acos(f),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,c=c*g+d*o,l=l*g+p*o,h=h*g+m*o,u=u*g+v*o}else{c=c*g+d*o,l=l*g+p*o,h=h*g+m*o,u=u*g+v*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new U,vh=new Vi,ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=s[0],f=s[3],g=s[6],_=s[1],y=s[4],x=s[7],w=s[2],A=s[5],b=s[8];return r[0]=a*v+o*_+c*w,r[3]=a*f+o*y+c*A,r[6]=a*g+o*x+c*b,r[1]=l*v+h*_+u*w,r[4]=l*f+h*y+u*A,r[7]=l*g+h*x+u*b,r[2]=d*v+p*_+m*w,r[5]=d*f+p*y+m*A,r[8]=d*g+p*x+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lc=new ze,_h=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){let n={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(s.r=hn(s.r),s.g=hn(s.g),s.b=hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mn?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ir]:{primaries:e,whitePoint:i,transfer:nr,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var Qe=af();function hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ls,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ls===void 0&&(ls=sr("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hn(t[i]/255)*255):t[i]=hn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},of=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hc(s[a].image)):r.push(hc(s[a]))}else r=hc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ca.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var cf=0,uc=new U,Yt=class n extends Hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wi,s=wi,r=Et,a=fi,o=mi,c=ti,l=n.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Rr(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Kc;Yt.DEFAULT_ANISOTROPY=1;var Ye=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],f=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(p+1)/2,w=(g+1)/2,A=(h+d)/4,b=(u+v)/4,M=(m+f)/4;return y>x&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=b/i):x>w?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=b/r,s=M/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends Hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends Pa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},rr=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,h,u,d,p,m,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,p,m,v,f)}set(e,t,i,s,r,a,o,c,l,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lf,e,hf)}lookAt(e,t,i){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),En.crossVectors(i,hi),En.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),En.crossVectors(i,hi)),En.normalize(),Zr.crossVectors(hi,En),s[0]=En.x,s[4]=Zr.x,s[8]=hi.x,s[1]=En.y,s[5]=Zr.y,s[9]=hi.y,s[2]=En.z,s[6]=Zr.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],_=i[3],y=i[7],x=i[11],w=i[15],A=s[0],b=s[4],M=s[8],C=s[12],T=s[1],P=s[5],F=s[9],B=s[13],I=s[2],q=s[6],K=s[10],V=s[14],se=s[3],j=s[7],te=s[11],ie=s[15];return r[0]=a*A+o*T+c*I+l*se,r[4]=a*b+o*P+c*q+l*j,r[8]=a*M+o*F+c*K+l*te,r[12]=a*C+o*B+c*V+l*ie,r[1]=h*A+u*T+d*I+p*se,r[5]=h*b+u*P+d*q+p*j,r[9]=h*M+u*F+d*K+p*te,r[13]=h*C+u*B+d*V+p*ie,r[2]=m*A+v*T+f*I+g*se,r[6]=m*b+v*P+f*q+g*j,r[10]=m*M+v*F+f*K+g*te,r[14]=m*C+v*B+f*V+g*ie,r[3]=_*A+y*T+x*I+w*se,r[7]=_*b+y*P+x*q+w*j,r[11]=_*M+y*F+x*K+w*te,r[15]=_*C+y*B+x*V+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],v=e[7],f=e[11],g=e[15],_=c*p-l*d,y=o*p-l*u,x=o*d-c*u,w=a*p-l*h,A=a*d-c*h,b=a*u-o*h;return t*(v*_-f*y+g*x)-i*(m*_-f*w+g*A)+s*(m*y-v*w+g*b)-r*(m*x-v*A+f*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],_=t*o-i*a,y=t*c-s*a,x=t*l-r*a,w=i*c-s*o,A=i*l-r*o,b=s*l-r*c,M=h*v-u*m,C=h*f-d*m,T=h*g-p*m,P=u*f-d*v,F=u*g-p*v,B=d*g-p*f,I=_*B-y*F+x*P+w*T-A*C+b*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return e[0]=(o*B-c*F+l*P)*q,e[1]=(s*F-i*B-r*P)*q,e[2]=(v*b-f*A+g*w)*q,e[3]=(d*A-u*b-p*w)*q,e[4]=(c*T-a*B-l*C)*q,e[5]=(t*B-s*T+r*C)*q,e[6]=(f*x-m*b-g*y)*q,e[7]=(h*b-d*x+p*y)*q,e[8]=(a*F-o*T+l*M)*q,e[9]=(i*T-t*F-r*M)*q,e[10]=(m*A-v*x+g*_)*q,e[11]=(u*x-h*A-p*_)*q,e[12]=(o*C-a*P-c*M)*q,e[13]=(t*P-i*C+s*M)*q,e[14]=(v*y-m*w-f*_)*q,e[15]=(h*w-u*y+d*_)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,m=r*u,v=a*h,f=a*u,g=o*u,_=c*l,y=c*h,x=c*u,w=i.x,A=i.y,b=i.z;return s[0]=(1-(v+g))*w,s[1]=(p+x)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(d+g))*A,s[6]=(f+_)*A,s[7]=0,s[8]=(m+y)*b,s[9]=(f-_)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),c=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ii.copy(this);let l=1/a,h=1/o,u=1/c;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,t.setFromRotationMatrix(Ii),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Ai,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===Ai)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Es)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ai,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===Ai)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Es)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},hs=new U,Ii=new Ke,lf=new U(0,0,0),hf=new U(1,1,1),En=new U,Zr=new U,hi=new U,Mh=new Ke,Sh=new Vi,dn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uf=0,Eh=new U,us=new Vi,sn=new Ke,$r=new U,Js=new U,df=new U,ff=new Vi,wh=new U(1,0,0),Ah=new U(0,1,0),Th=new U(0,0,1),Rh={type:"added"},pf={type:"removed"},ds={type:"childadded",child:null},dc={type:"childremoved",child:null},ri=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new dn,i=new Vi,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new ze}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Th,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$r.copy(e):$r.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Js,$r,this.up):sn.lookAt($r,Js,this.up),this.quaternion.setFromRotationMatrix(sn),s&&(sn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(sn),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rh),ds.child=e,this.dispatchEvent(ds),ds.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pf),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rh),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ri.DEFAULT_UP=new U(0,1,0);ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},mf={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function fc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=nf(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=fc(a,r,e+1/3),this.g=fc(a,r,e),this.b=fc(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=Tu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Qe.workingToColorSpace(ei.copy(this),e),Math.round(et(ei.r*255,0,255))*65536+Math.round(et(ei.g*255,0,255))*256+Math.round(et(ei.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(ei.copy(this),t);let i=ei.r,s=ei.g,r=ei.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=Lt){Qe.workingToColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,s=ei.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Qr);let i=oc(wn.h,Qr.h,t),s=oc(wn.s,Qr.s,t),r=oc(wn.l,Qr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new De;De.NAMES=Tu;var Ni=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Li=new U,rn=new U,pc=new U,an=new U,fs=new U,ps=new U,Ch=new U,mc=new U,gc=new U,bc=new U,xc=new Ye,vc=new Ye,_c=new Ye,Cn=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Li.subVectors(e,t),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Li.subVectors(s,t),rn.subVectors(i,t),pc.subVectors(e,t);let a=Li.dot(Li),o=Li.dot(rn),c=Li.dot(pc),l=rn.dot(rn),h=rn.dot(pc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,an)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,an.x),c.addScaledVector(a,an.y),c.addScaledVector(o,an.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return xc.setScalar(0),vc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,i),_c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(e,t,i,s){return Li.subVectors(i,t),rn.subVectors(e,t),Li.cross(rn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Li.cross(rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,i),ps.subVectors(r,i),mc.subVectors(e,i);let c=fs.dot(mc),l=ps.dot(mc);if(c<=0&&l<=0)return t.copy(i);gc.subVectors(e,s);let h=fs.dot(gc),u=ps.dot(gc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(fs,a);bc.subVectors(e,r);let p=fs.dot(bc),m=ps.dot(bc);if(m>=0&&p<=m)return t.copy(r);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(ps,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Ch.subVectors(r,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Ch,o);let g=1/(f+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(fs,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ea.copy(i.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),ta.subVectors(this.max,Zs),ms.subVectors(e.a,Zs),gs.subVectors(e.b,Zs),bs.subVectors(e.c,Zs),An.subVectors(gs,ms),Tn.subVectors(bs,gs),Vn.subVectors(ms,bs);let t=[0,-An.z,An.y,0,-Tn.z,Tn.y,0,-Vn.z,Vn.y,An.z,0,-An.x,Tn.z,0,-Tn.x,Vn.z,0,-Vn.x,-An.y,An.x,0,-Tn.y,Tn.x,0,-Vn.y,Vn.x,0];return!yc(t,ms,gs,bs,ta)||(t=[1,0,0,0,1,0,0,0,1],!yc(t,ms,gs,bs,ta))?!1:(ia.crossVectors(An,Tn),t=[ia.x,ia.y,ia.z],yc(t,ms,gs,bs,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(on),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},on=[new U,new U,new U,new U,new U,new U,new U,new U],Fi=new U,ea=new Wi,ms=new U,gs=new U,bs=new U,An=new U,Tn=new U,Vn=new U,Zs=new U,ta=new U,ia=new U,Wn=new U;function yc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wn.fromArray(n,r);let o=s.x*Math.abs(Wn.x)+s.y*Math.abs(Wn.y)+s.z*Math.abs(Wn.z),c=e.dot(Wn),l=t.dot(Wn),h=i.dot(Wn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ln=gf();function gf(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function bf(n){Math.abs(n)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),n=et(n,-65504,65504),ln.floatView[0]=n;let e=ln.uint32View[0],t=e>>23&511;return ln.baseTable[t]+((e&8388607)>>ln.shiftTable[t])}function xf(n){let e=n>>10;return ln.uint32View[0]=ln.mantissaTable[ln.offsetTable[e]+(n&1023)]+ln.exponentTable[e],ln.floatView[0]}var ar=class{static toHalfFloat(e){return bf(e)}static fromHalfFloat(e){return xf(e)}},Ct=new U,na=new ke,vf=0,Vt=class extends Hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yu,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?al(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.array)}};var or=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cr=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},_f=new Wi,$s=new U,Mc=new U,Cs=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_f.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($s,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(Mc)),this.expandByPoint($s.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yf=0,Ei=new Ke,Sc=new ri,xs=new U,ui=new Wi,Qs=new Wi,Ht=new U,Wt=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ef(e)?cr:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(ui.min,Qs.min),ui.expandByPoint(Ht),Ht.addVectors(ui.max,Qs.max),ui.expandByPoint(Ht)):(ui.expandByPoint(Qs.min),ui.expandByPoint(Qs.max))}ui.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ht.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(e,l),Ht.add(xs)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new U,c[C]=new U;let h=new U,u=new U,d=new U,p=new ke,m=new ke,v=new ke,f=new U,g=new U;function _(C,T,P){l[C]=l[T]=l[P]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,P),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,T),v.fromBufferAttribute(r,P),u.sub(h),d.sub(h),m.sub(p),v.sub(p);let F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(f.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(F),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(F),o[C].add(f),o[T].add(f),o[P].add(f),c[C].add(g),c[T].add(g),c[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,T=y.length;C<T;++C){let P=y[C],F=P.start,B=P.count;for(let I=F,q=F+B;I<q;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new U,w=new U,A=new U,b=new U;function M(C){A.fromBufferAttribute(s,C),b.copy(A);let T=o[C];x.copy(T),x.sub(A.multiplyScalar(A.dot(T))).normalize(),w.crossVectors(b,T);let F=w.dot(c[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,F)}for(let C=0,T=i.count;C<T;++C)l[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let v=0,f=c.length;v<f;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new Vt(d,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ec=new U,Mf=new U,Sf=new ze,Ft=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ec.subVectors(i,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sf.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ef=0,Dn=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Ls,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=zc,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ft().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cn=new U,wc=new U,sa=new U,ra=new U,lr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cn.copy(this.origin).addScaledVector(this.direction,t),cn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wc.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),ra.copy(this.origin).sub(wc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sa),o=ra.dot(this.direction),c=-ra.dot(sa),l=ra.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wc).addScaledVector(sa,d),p}intersectSphere(e,t){if(e.radius<0)return null;cn.subVectors(e.center,this.origin);let i=cn.dot(this.direction),s=cn.dot(cn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,cn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,v=t.y-a.y,f=t.z-a.z,g=i.x-a.x,_=i.y-a.y,y=i.z-a.z,x=Math.abs(c),w=Math.abs(l),A=Math.abs(h),b,M,C,T,P,F,B,I,q,K,V,se;if(x>=w&&x>=A?(C=c,F=u,q=m,se=g,c>=0?(b=l,M=h,T=d,P=p,B=v,I=f,K=_,V=y):(b=h,M=l,T=p,P=d,B=f,I=v,K=y,V=_)):w>=A?(C=l,F=d,q=v,se=_,l>=0?(b=h,M=c,T=p,P=u,B=f,I=m,K=y,V=g):(b=c,M=h,T=u,P=p,B=m,I=f,K=g,V=y)):(C=h,F=p,q=f,se=y,h>=0?(b=c,M=l,T=u,P=d,B=m,I=v,K=g,V=_):(b=l,M=c,T=d,P=u,B=v,I=m,K=_,V=g)),C===0)return null;let j=b/C,te=M/C,ie=1/C,Re=T-j*F,He=P-te*F,Z=B-j*q,xe=I-te*q,we=K-j*se,Fe=V-te*se,ve=we*xe-Fe*Z,We=Re*Fe-He*we,Tt=Z*He-xe*Re;if(s){if(ve<0||We<0||Tt<0)return null}else if((ve<0||We<0||Tt<0)&&(ve>0||We>0||Tt>0))return null;let Oe=ve+We+Tt;if(Oe===0)return null;let ct=ie*(ve*F+We*q+Tt*se);return(Oe>0?ct<0:ct>0)?null:this.at(ct/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qi=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ph=new Ke,qn=new lr,aa=new Cs,Dh=new U,oa=new U,ca=new U,la=new U,Ac=new U,ha=new U,Ih=new U,ua=new U,tt=class extends ri{constructor(e=new Wt,t=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ac.fromBufferAttribute(u,e),a?ha.addScaledVector(Ac,h):ha.addScaledVector(Ac.sub(t),h))}t.add(ha)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),qn.copy(e.ray).recast(e.near),!(aa.containsPoint(qn.origin)===!1&&(qn.intersectSphere(aa,Dh)===null||qn.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Ph.copy(r).invert(),qn.copy(e.ray).applyMatrix4(Ph),!(i.boundingBox!==null&&qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let x=_,w=y;x<w;x+=3){let A=o.getX(x),b=o.getX(x+1),M=o.getX(x+2);s=da(this,g,e,i,l,h,u,A,b,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){let _=o.getX(f),y=o.getX(f+1),x=o.getX(f+2);s=da(this,a,e,i,l,h,u,_,y,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let x=_,w=y;x<w;x+=3){let A=x,b=x+1,M=x+2;s=da(this,g,e,i,l,h,u,A,b,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){let _=f,y=f+1,x=f+2;s=da(this,a,e,i,l,h,u,_,y,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function wf(n,e,t,i,s,r,a,o){let c;if(e.side===Jt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ji,o),c===null)return null;ua.copy(o),ua.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ua);return l<t.near||l>t.far?null:{distance:l,point:ua.clone(),object:n}}function da(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,oa),n.getVertexPosition(c,ca),n.getVertexPosition(l,la);let h=wf(n,e,t,i,oa,ca,la,Ih);if(h){let u=new U;Cn.getBarycoord(Ih,oa,ca,la,u),s&&(h.uv=Cn.getInterpolatedAttribute(s,o,c,l,u,new ke)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,o,c,l,u,new ke)),a&&(h.normal=Cn.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};Cn.getNormal(oa,ca,la,d.normal),h.face=d,h.barycoord=u}return h}var Ti=class extends Yt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=St,h=St,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=new Cs,Af=new ke(.5,.5),fa=new U,Xi=class{constructor(e=new Ft,t=new Ft,i=new Ft,s=new Ft,r=new Ft,a=new Ft){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],v=r[9],f=r[10],g=r[11],_=r[12],y=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-a,p-h,g-m,w-_).normalize(),s[1].setComponents(l+a,p+h,g+m,w+_).normalize(),s[2].setComponents(l+o,p+u,g+v,w+y).normalize(),s[3].setComponents(l-o,p-u,g-v,w-y).normalize(),i)s[4].setComponents(c,d,f,x).normalize(),s[5].setComponents(l-c,p-d,g-f,w-x).normalize();else if(s[4].setComponents(l-c,p-d,g-f,w-x).normalize(),t===Ai)s[5].setComponents(l+c,p+d,g+f,w+x).normalize();else if(t===Es)s[5].setComponents(c,d,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(e){Xn.center.set(0,0,0);let t=Af.distanceTo(e.center);return Xn.radius=.7071067811865476+t,Xn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new Ke,Ia=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Xi),i[s].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var hr=class extends Yt{constructor(e=[],t=Jn,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ji=class extends Yt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Yt{constructor(e,t,i=pi,s,r,a,o=St,c=St,l,h=un,u=1){if(h!==un&&h!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ur=class extends Ui{constructor(e,t=pi,i=Jn,s,r,a=St,o=St,c,l=un){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ki=class n extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function m(v,f,g,_,y,x,w,A,b,M,C){let T=x/b,P=w/M,F=x/2,B=w/2,I=A/2,q=b+1,K=M+1,V=0,se=0,j=new U;for(let te=0;te<K;te++){let ie=te*P-B;for(let Re=0;Re<q;Re++){let He=Re*T-F;j[v]=He*_,j[f]=ie*y,j[g]=I,l.push(j.x,j.y,j.z),j[v]=0,j[f]=0,j[g]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(Re/b),u.push(1-te/M),V+=1}}for(let te=0;te<M;te++)for(let ie=0;ie<b;ie++){let Re=d+ie+q*te,He=d+ie+q*(te+1),Z=d+(ie+1)+q*(te+1),xe=d+(ie+1)+q*te;c.push(Re,He,xe),c.push(He,Z,xe),se+=6}o.addGroup(p,se,C),p+=se,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},fr=class n extends Wt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=i*2+r,v=s+1,f=new U,g=new U;for(let _=0;_<=m;_++){let y=0,x=0,w=0,A=0;if(_<=i){let C=_/i,T=C*Math.PI/2;x=-h-e*Math.cos(T),w=e*Math.sin(T),A=-e*Math.cos(T),y=C*u}else if(_<=i+r){let C=(_-i)/r;x=-h+C*t,w=e,A=0,y=u+C*d}else{let C=(_-i-r)/i,T=C*Math.PI/2;x=h+e*Math.sin(T),w=e*Math.cos(T),A=e*Math.sin(T),y=u+d+C*u}let b=Math.max(0,Math.min(1,y/p)),M=0;_===0?M=.5/s:_===m&&(M=-.5/s);for(let C=0;C<=s;C++){let T=C/s,P=T*Math.PI*2,F=Math.sin(P),B=Math.cos(P);g.x=-w*B,g.y=x,g.z=w*F,o.push(g.x,g.y,g.z),f.set(-w*B,A,w*F),f.normalize(),c.push(f.x,f.y,f.z),l.push(T+M,b)}if(_>0){let C=(_-1)*v;for(let T=0;T<s;T++){let P=C+T,F=C+T+1,B=_*v+T,I=_*v+T+1;a.push(P,F,B),a.push(F,I,B)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ps=class n extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new U,h=new ke;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ds=class n extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function _(){let x=new U,w=new U,A=0,b=(t-e)/i;for(let M=0;M<=r;M++){let C=[],T=M/r,P=T*(t-e)+e;for(let F=0;F<=s;F++){let B=F/s,I=B*c+o,q=Math.sin(I),K=Math.cos(I);w.x=P*q,w.y=-T*i+f,w.z=P*K,u.push(w.x,w.y,w.z),x.set(q,b,K).normalize(),d.push(x.x,x.y,x.z),p.push(B,1-T),C.push(m++)}v.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let T=v[C][M],P=v[C+1][M],F=v[C+1][M+1],B=v[C][M+1];(e>0||C!==0)&&(h.push(T,P,B),A+=3),(t>0||C!==r-1)&&(h.push(P,F,B),A+=3)}l.addGroup(g,A,0),g+=A}function y(x){let w=m,A=new ke,b=new U,M=0,C=x===!0?e:t,T=x===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,f*T,0),d.push(0,T,0),p.push(.5,.5),m++;let P=m;for(let F=0;F<=s;F++){let I=F/s*c+o,q=Math.cos(I),K=Math.sin(I);b.x=C*K,b.y=f*T,b.z=C*q,u.push(b.x,b.y,b.z),d.push(0,T,0),A.x=q*.5+.5,A.y=K*.5*T+.5,p.push(A.x,A.y),m++}for(let F=0;F<s;F++){let B=w+F,I=P+F;x===!0?h.push(I,I+1,B):h.push(I+1,I,B),M+=3}l.addGroup(g,M,x===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ri=class n extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let _=g*d-a;for(let y=0;y<l;y++){let x=y*u-r;m.push(x,-_,0),v.push(0,0,1),f.push(y/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let y=_+l*g,x=_+l*(g+1),w=_+1+l*(g+1),A=_+1+l*g;p.push(y,x,A),p.push(x,w,A)}this.setIndex(p),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var pr=class n extends Wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,d=new U,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let _=[],y=g/i,x=a+y*o,w=e*Math.cos(x),A=Math.sqrt(e*e-w*w),b=0;g===0&&a===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let C=M/t,T=s+C*r;u.x=-A*Math.cos(T),u.y=w,u.z=A*Math.sin(T),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(C+b,1-y),_.push(l++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let y=h[g][_+1],x=h[g][_],w=h[g+1][_],A=h[g+1][_+1];(g!==0||a>0)&&p.push(y,x,A),(g!==i-1||c<Math.PI)&&p.push(x,w,A)}this.setIndex(p),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function $n(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Fh(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Fh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ii(n){let e={};for(let t=0;t<n.length;t++){let i=$n(n[t]);for(let s in i)e[s]=i[s]}return e}function Fh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ol(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Ru={clone:$n,merge:ii},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$n(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},La=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yi=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fa=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function pa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var In=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends In{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,o=2*t-i;break;case Dc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Pc:a=e,c=2*i-t;break;case Dc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,_=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,y=(-1-p)*f+(1.5+p)*v+.5*m,x=p*f-p*v;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+_*a[l+w]+y*a[c+w]+x*a[u+w];return r}},Oa=class extends In{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ba=class extends In{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends In{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),v=1-m;for(let f=0;f!==o;++f)r[f]=a[l+f]*v+a[c+f]*m;return r}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let v=a[l+m],f=a[c+m],g=p*d+m*2,_=u[g],y=u[g+1],x=e*d+m*2,w=h[x],A=h[x+1],b=Df(i,t,_,w,s);r[m]=Cu(b,v,y,A,f)}return r}};function Cu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Pf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Df(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Cu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Pf(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),pa(e.settings)&&(i.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break;case Rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;pa(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;pa(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Be("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&tf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Uh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Ta;var Ln=class extends di{constructor(e,t,i){super(e,t,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=tr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};za.prototype.ValueTypeName="color";var Ga=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};Ga.prototype.ValueTypeName="number";var Ha=class extends In{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Vi.slerpFlat(r,0,a,l-o,a,l,c);return r}},mr=class extends di{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends di{constructor(e,t,i){super(e,t,i)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=tr;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};Va.prototype.ValueTypeName="vector";var Wa=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pu=new Wa,qa=class{constructor(e){this.manager=e!==void 0?e:Pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Tc=new Ke,Oh=new U,Bh=new U,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),Bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Tc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Es||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ma=new U,ga=new Vi,Gi=new U,gr=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ma,ga,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rn=new U,kh=new ke,zh=new ke,Nt=class extends gr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z)}getViewSize(e,t){return this.getViewBounds(e,kh,zh),t.subVectors(zh,kh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ac*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Oi=class extends gr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends ja{constructor(){super(new Oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jn=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=-90,ys=1,Nn=class extends ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(_s,ys,e,t);s.layers=this.layers,this.add(s);let r=new Nt(_s,ys,e,t);r.layers=this.layers,this.add(r);let a=new Nt(_s,ys,e,t);a.layers=this.layers,this.add(a);let o=new Nt(_s,ys,e,t);o.layers=this.layers,this.add(o);let c=new Nt(_s,ys,e,t);c.layers=this.layers,this.add(c);let l=new Nt(_s,ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ka=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cl="\\[\\]\\.:\\/",If=new RegExp("["+cl+"]","g"),ll="[^"+cl+"]",Lf="[^"+cl.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",ll),Nf=/(WCOD+)?/.source.replace("WCOD",Lf),Uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ll),Of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ll),Bf=new RegExp("^"+Ff+Nf+Uf+Of+"$"),kf=["material","materials","bones","map"],Lc=class{constructor(e,t,i){let s=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(If,"")}static parseTrackName(e){let t=Bf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Lc;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var Gh=new Ke,br=class{constructor(e,t,i=0,s=1/0){this.ray=new lr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gh),this}intersectObject(e,t=!0,i=[]){return Fc(e,this,i,t),i.sort(Hh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Fc(e[s],this,i,t);return i.sort(Hh),i}};function Hh(n,e){return n.distance-e.distance}function Fc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Fc(r[a],e,t,!0)}}var Nc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function hl(n,e,t,i){let s=zf(i);switch(t){case Qc:return n*e;case yr:return n*e/s.components*s.byteLength;case to:return n*e/s.components*s.byteLength;case Un:return n*e*2/s.components*s.byteLength;case io:return n*e*2/s.components*s.byteLength;case el:return n*e*3/s.components*s.byteLength;case mi:return n*e*4/s.components*s.byteLength;case no:return n*e*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Er:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ro:case oo:return Math.max(n,16)*Math.max(e,8)/4;case so:case ao:return Math.max(n,8)*Math.max(e,8)/2;case co:case lo:case uo:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ho:case Ar:case po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _o:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case To:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Co:case Po:case Do:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Io:case Lo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tr:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zf(n){switch(n){case ti:case Yc:return{byteLength:1,components:1};case Ns:case Jc:case Xt:return{byteLength:2,components:1};case Qa:case eo:return{byteLength:2,components:4};case pi:case $a:case oi:return{byteLength:4,components:1};case Zc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $u(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hf(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let v=u[p];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Fp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,zp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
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
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Vf,alphahash_pars_fragment:Wf,alphamap_fragment:qf,alphamap_pars_fragment:Xf,alphatest_fragment:jf,alphatest_pars_fragment:Kf,aomap_fragment:Yf,aomap_pars_fragment:Jf,batching_pars_vertex:Zf,batching_vertex:$f,begin_vertex:Qf,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:ip,bumpmap_pars_fragment:np,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:ap,clipping_planes_vertex:op,color_fragment:cp,color_pars_fragment:lp,color_pars_vertex:hp,color_vertex:up,common:dp,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:bp,colorspace_fragment:xp,colorspace_pars_fragment:vp,envmap_fragment:_p,envmap_common_pars_fragment:yp,envmap_pars_fragment:Mp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ep,fog_vertex:wp,fog_pars_vertex:Ap,fog_fragment:Tp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Up,lights_phong_fragment:Op,lights_phong_pars_fragment:Bp,lights_physical_fragment:kp,lights_physical_pars_fragment:zp,lights_fragment_begin:Gp,lights_fragment_maps:Hp,lights_fragment_end:Vp,lightprobes_pars_fragment:Wp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Kp,map_fragment:Yp,map_pars_fragment:Jp,map_particle_fragment:Zp,map_particle_pars_fragment:$p,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:em,morphinstance_vertex:tm,morphcolor_vertex:im,morphnormal_vertex:nm,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:am,normal_fragment_maps:om,normal_pars_fragment:cm,normal_pars_vertex:lm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:bm,premultiplied_alpha_fragment:xm,project_vertex:vm,dithering_fragment:_m,dithering_pars_fragment:ym,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:wm,shadowmap_vertex:Am,shadowmask_pars_fragment:Tm,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Pm,skinnormal_vertex:Dm,specularmap_fragment:Im,specularmap_pars_fragment:Lm,tonemapping_fragment:Fm,tonemapping_pars_fragment:Nm,transmission_fragment:Um,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:km,uv_vertex:zm,worldpos_vertex:Gm,background_vert:Hm,background_frag:Vm,backgroundCube_vert:Wm,backgroundCube_frag:qm,cube_vert:Xm,cube_frag:jm,depth_vert:Km,depth_frag:Ym,distance_vert:Jm,distance_frag:Zm,equirect_vert:$m,equirect_frag:Qm,linedashed_vert:eg,linedashed_frag:tg,meshbasic_vert:ig,meshbasic_frag:ng,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:ag,meshmatcap_frag:og,meshnormal_vert:cg,meshnormal_frag:lg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:dg,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:bg,shadow_vert:xg,shadow_frag:vg,sprite_vert:_g,sprite_frag:yg},be={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},$i={basic:{uniforms:ii([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:ii([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:ii([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:ii([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:ii([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new De(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:ii([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:ii([be.points,be.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:ii([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:ii([be.common,be.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:ii([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:ii([be.sprite,be.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:ii([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:ii([be.lights,be.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};$i.physical={uniforms:ii([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Uo={r:0,b:0,g:0},Mg=new Ke,Qu=new ze;Qu.set(-1,0,0,0,1,0,0,0,1);function Sg(n,e,t,i,s,r){let a=new De(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let x=_.backgroundBlurriness>0;y=e.get(y,x)}return y}function m(_){let y=!1,x=p(_);x===null?f(a,o):x&&x.isColor&&(f(x,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,y){let x=p(y);x&&x.isCubeTexture?(l===void 0&&(l=new tt(new Ki(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:$n($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qu),l.material.toneMapped=Qe.getTransfer(x.colorSpace)!==at,(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new tt(new Ri(2,2),new qt({name:"BackgroundMaterial",uniforms:$n($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(x.colorSpace)!==at,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,y){_.getRGB(Uo,ol(n)),t.buffers.color.setClear(Uo.r,Uo.g,Uo.b,y,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,f(a,o)},render:m,addToRenderList:v,dispose:g}}function Eg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,F,B,I,q){let K=!1,V=u(P,I,B,F);r!==V&&(r=V,l(r.object)),K=p(P,I,B,q),K&&m(P,I,B,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(P,F,B,I),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,F,B,I){let q=I.wireframe===!0,K=i[F.id];K===void 0&&(K={},i[F.id]=K);let V=P.isInstancedMesh===!0?P.id:0,se=K[V];se===void 0&&(se={},K[V]=se);let j=se[B.id];j===void 0&&(j={},se[B.id]=j);let te=j[q];return te===void 0&&(te=d(c()),j[q]=te),te}function d(P){let F=[],B=[],I=[];for(let q=0;q<t;q++)F[q]=0,B[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:I,object:P,attributes:{},index:null}}function p(P,F,B,I){let q=r.attributes,K=F.attributes,V=0,se=B.getAttributes();for(let j in se)if(se[j].location>=0){let ie=q[j],Re=K[j];if(Re===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(Re=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(Re=P.instanceColor)),ie===void 0||ie.attribute!==Re||Re&&ie.data!==Re.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function m(P,F,B,I){let q={},K=F.attributes,V=0,se=B.getAttributes();for(let j in se)if(se[j].location>=0){let ie=K[j];ie===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let Re={};Re.attribute=ie,ie&&ie.data&&(Re.data=ie.data),q[j]=Re,V++}r.attributes=q,r.attributesNum=V,r.index=I}function v(){let P=r.newAttributes;for(let F=0,B=P.length;F<B;F++)P[F]=0}function f(P){g(P,0)}function g(P,F){let B=r.newAttributes,I=r.enabledAttributes,q=r.attributeDivisors;B[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),q[P]!==F&&(n.vertexAttribDivisor(P,F),q[P]=F)}function _(){let P=r.newAttributes,F=r.enabledAttributes;for(let B=0,I=F.length;B<I;B++)F[B]!==P[B]&&(n.disableVertexAttribArray(B),F[B]=0)}function y(P,F,B,I,q,K,V){V===!0?n.vertexAttribIPointer(P,F,B,q,K):n.vertexAttribPointer(P,F,B,I,q,K)}function x(P,F,B,I){v();let q=I.attributes,K=B.getAttributes(),V=F.defaultAttributeValues;for(let se in K){let j=K[se];if(j.location>=0){let te=q[se];if(te===void 0&&(se==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),se==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){let ie=te.normalized,Re=te.itemSize,He=e.get(te);if(He===void 0)continue;let Z=He.buffer,xe=He.type,we=He.bytesPerElement,Fe=xe===n.INT||xe===n.UNSIGNED_INT||te.gpuType===$a;if(te.isInterleavedBufferAttribute){let ve=te.data,We=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Tt=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Oe=0;Oe<j.locationSize;Oe++)g(j.location+Oe,ve.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Oe=0;Oe<j.locationSize;Oe++)f(j.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Oe=0;Oe<j.locationSize;Oe++)y(j.location+Oe,Re/j.locationSize,xe,ie,We*we,(Tt+Re/j.locationSize*Oe)*we,Fe)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<j.locationSize;ve++)g(j.location+ve,te.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<j.locationSize;ve++)f(j.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ve=0;ve<j.locationSize;ve++)y(j.location+ve,Re/j.locationSize,xe,ie,Re*we,Re/j.locationSize*ve*we,Fe)}}else if(V!==void 0){let ie=V[se];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(j.location,ie);break;case 3:n.vertexAttrib3fv(j.location,ie);break;case 4:n.vertexAttrib4fv(j.location,ie);break;default:n.vertexAttrib1fv(j.location,ie)}}}}_()}function w(){C();for(let P in i){let F=i[P];for(let B in F){let I=F[B];for(let q in I){let K=I[q];for(let V in K)h(K[V].object),delete K[V];delete I[q]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;let F=i[P.id];for(let B in F){let I=F[B];for(let q in I){let K=I[q];for(let V in K)h(K[V].object),delete K[V];delete I[q]}}delete i[P.id]}function b(P){for(let F in i){let B=i[F];for(let I in B){let q=B[I];if(q[P.id]===void 0)continue;let K=q[P.id];for(let V in K)h(K[V].object),delete K[V];delete q[P.id]}}}function M(P){for(let F in i){let B=i[F],I=P.isInstancedMesh===!0?P.id:0,q=B[I];if(q!==void 0){for(let K in q){let V=q[K];for(let se in V)h(V[se].object),delete V[se];delete q[K]}delete B[I],Object.keys(B).length===0&&delete i[F]}}}function C(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:f,disableUnusedAttributes:_}}function wg(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ag(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==mi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ti&&b!==oi&&!M&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ue("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:A}}function Tg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ft,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!f)r?h(null):l();else{let _=r?0:i,y=_*4,x=g.clippingState||null;c.value=x,x=h(m,d,y,p);for(let w=0;w!==y;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,m){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=c.value,m!==!0||f===null){let g=p+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<g)&&(f=new Float32Array(g));for(let y=0,x=p;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(f,x),f[x+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var Qn=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ki(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:$n(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:fn});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=Et),new Nn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Du=256,Rg=3,Cg=20,ed=256,td=16,Pg=3,Dg=new U,Ig=new De,Os=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Nn(1,10,null),this._boxMesh=new tt(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Dg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Ig));let f=new Nn(i,s,h);return f.position.copy(o),f.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Du,Au(e))}_fromTexture(e,t){e.mapping===Jn||e.mapping===Fs?this._setSize(e.image.length===0?Du:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Iu(e,!1,!1),i=Math.log2(e)-Rg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Iu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Jn||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Fg());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/td);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Pg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ng());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Iu(n,e,t){return new Qn(n,{minFilter:fi,generateMipmaps:e,type:Xt,colorSpace:ir,depthBuffer:t})}function Dr(n,e,t){return new qt({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Jt,blending:fn,depthTest:!1,depthWrite:!1})}function Lg(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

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
	`)}function Fg(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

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
	`)}function Ng(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cg}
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
	`)}function Lu(){return Dr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fu(){return Dr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ug(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ya||p===Ja)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Qn(m.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Ya||p===Ja,v=p===Jn||p===Fs;if(m||v){let f=t.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Os(n)),f=m?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return m&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new Os(n)),f=m?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===Ya?d.mapping=Jn:p===Ja&&(d.mapping=Fs),d}function c(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function l(d){let p=d.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Og(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&er("WebGLRenderer: "+i+" extension not supported."),s}}}function Bg(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let f in v)e.update(v[f],n.ARRAY_BUFFER)}function u(m){let v=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let _=v!==null?v.array.length:f.array.length/3-1,y=f.count>=65535?cr:or,x=new y(Math.ceil(_/3)*6,1),w=x.array;if(v!==null){let b=v.array;g=v.version;for(let M=0,C=0;M<_;M+=3){let T=b[M+0],P=b[M+1],F=b[M+2];w[C++]=T,w[C++]=P,w[C++]=P,w[C++]=F,w[C++]=F,w[C++]=T}}else{g=f.version;for(let b=0,M=0;b<_;b+=3){let C=b+0,T=b+1,P=b+2;w[M++]=C,w[M++]=T,w[M++]=T,w[M++]=P,w[M++]=P,w[M++]=C}}x.version=g;let A=r.get(m);A&&e.remove(A),r.set(m,x)}function d(m){let v=r.get(m);if(v){let f=m.index;f!==null&&v.version<f.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function kg(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function l(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let f=0;f<p;f++)v+=d[f];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function zg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Gg(n,e,t){let i=new WeakMap,s=new Ye;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*w*4*u),b=new rr(A,x,w,u);b.type=oi,b.needsUpdate=!0;let M=y*4;for(let T=0;T<u;T++){let P=f[T],F=g[T],B=_[T],I=x*w*4*T;for(let q=0;q<P.count;q++){let K=q*M;p===!0&&(s.fromBufferAttribute(P,q),A[I+K+0]=s.x,A[I+K+1]=s.y,A[I+K+2]=s.z,A[I+K+3]=0),m===!0&&(s.fromBufferAttribute(F,q),A[I+K+4]=s.x,A[I+K+5]=s.y,A[I+K+6]=s.z,A[I+K+7]=0),v===!0&&(s.fromBufferAttribute(B,q),A[I+K+8]=s.x,A[I+K+9]=s.y,A[I+K+10]=s.z,A[I+K+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new ke(x,w)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Hg(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Vg={[Hc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[qc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[vr]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function Wg(n,e,t,i,s,r){let a=new Ut(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Wt;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let u=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new tt(h,u),p=new Oi(-1,1,1,-1,0,1),m=null,v=null,f=!1,g,_=null,y=[],x=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),c!==null&&c.setSize(w,A);for(let b=0;b<y.length;b++){let M=y[b];M.setSize&&M.setSize(w,A)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;let A=a.width,b=a.height;y.length>0&&o===null&&(o=new Ut(A,b,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),c=new Ut(A,b,{type:Xt,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&y.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Ui(A,b),r===!0&&(l.format=pn,l.type=Zn)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<y.length;C++){let T=y[C];T.setSize&&T.setSize(A,b),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(w,A){if(f||w.toneMapping===ai&&y.length===0)return!1;if(_=A,A!==null){let b=A.width,M=A.height;(a.width!==b||a.height!==M)&&this.setSize(b,M)}return x===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=ai,!0},this.hasRenderPass=function(){return x},this.end=function(w,A){w.toneMapping=g,f=!0;let b=a,M=o;for(let C=0;C<y.length;C++){let T=y[C];T.enabled!==!1&&(T.render(w,M,b,A),T.needsSwap!==!1&&(b=M,M=M===o?c:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,u.defines={},Qe.getTransfer(m)===at&&(u.defines.SRGB_TRANSFER="");let C=Vg[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(_),w.render(d,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var id=new Yt,nd=new Ui(1,1),sd=new ur(1),rd=new rr,ad=new Da,od=new hr,Nu=[],Uu=[],Ou=new Float32Array(16),Bu=new Float32Array(9),ku=new Float32Array(4);function Bs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ko(n,e){let t=Uu[e];t===void 0&&(t=new Int32Array(e),Uu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function Kg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function Yg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;ku.set(i),n.uniformMatrix2fv(this.addr,!1,ku),Bt(t,i)}}function Jg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Bu.set(i),n.uniformMatrix3fv(this.addr,!1,Bu),Bt(t,i)}}function Zg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Ou.set(i),n.uniformMatrix4fv(this.addr,!1,Ou),Bt(t,i)}}function $g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function t0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function i0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function s0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function r0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function zo(n){return n.version===0&&(n.compareFunction=nl,n.needsUpdate=!0),n}function a0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zo(nd):r=id,t.setTexture2D(e||r,s)}function o0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ad,s)}function c0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zo(sd):r=od,t.setTextureCube(e||r,s)}function l0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rd,s)}function h0(n){switch(n){case 5126:return qg;case 35664:return Xg;case 35665:return jg;case 35666:return Kg;case 35674:return Yg;case 35675:return Jg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return Qg;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return i0;case 36294:return n0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return l0}}function u0(n,e){n.uniform1fv(this.addr,e)}function d0(n,e){let t=Bs(e,this.size,2);n.uniform2fv(this.addr,t)}function f0(n,e){let t=Bs(e,this.size,3);n.uniform3fv(this.addr,t)}function p0(n,e){let t=Bs(e,this.size,4);n.uniform4fv(this.addr,t)}function m0(n,e){let t=Bs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function g0(n,e){let t=Bs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b0(n,e){let t=Bs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x0(n,e){n.uniform1iv(this.addr,e)}function v0(n,e){n.uniform2iv(this.addr,e)}function _0(n,e){n.uniform3iv(this.addr,e)}function y0(n,e){n.uniform4iv(this.addr,e)}function M0(n,e){n.uniform1uiv(this.addr,e)}function S0(n,e){n.uniform2uiv(this.addr,e)}function E0(n,e){n.uniform3uiv(this.addr,e)}function w0(n,e){n.uniform4uiv(this.addr,e)}function A0(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=zo(nd):a=id;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function T0(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ad,r[a])}function R0(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zo(sd):a=od;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function C0(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rd,r[a])}function P0(n){switch(n){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return b0;case 5124:case 35670:return x0;case 35667:case 35671:return v0;case 35668:case 35672:return _0;case 35669:case 35673:return y0;case 5125:return M0;case 36294:return S0;case 36295:return E0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}var fl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h0(t.type)}},pl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P0(t.type)}},ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ul=/(\w+)(\])?(\[|\.)?/g;function zu(n,e){n.seq.push(e),n.map[e.id]=e}function D0(n,e,t){let i=n.name,s=i.length;for(ul.lastIndex=0;;){let r=ul.exec(i),a=ul.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){zu(t,l===void 0?new fl(o,n,e):new pl(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new ml(o),zu(t,u)),t=u}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);D0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Gu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var I0=37297,L0=0;function F0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Hu=new ze;function N0(n){Qe._getMatrix(Hu,Qe.workingColorSpace,n);let e=`mat3( ${Hu.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case nr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+F0(n.getShaderSource(e),o)}else return r}function U0(n,e){let t=N0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O0={[Hc]:"Linear",[Vc]:"Reinhard",[Wc]:"Cineon",[qc]:"ACESFilmic",[jc]:"AgX",[vr]:"Neutral",[Xc]:"Custom"};function B0(n,e){let t=O0[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oo=new U;function k0(){Qe.getLuminanceCoefficients(Oo);let n=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function G0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function H0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Pr(n){return n!==""}function Wu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(n){return n.replace(V0,W0)}function W0(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gl(t)}var q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(n){return n.replace(q0,X0)}function X0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var j0={[Kn]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function K0(n){return j0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y0={[Fs]:"ENVMAP_MODE_REFRACTION"};function J0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Y0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z0={[Gc]:"ENVMAP_BLENDING_MULTIPLY",[hu]:"ENVMAP_BLENDING_MIX",[uu]:"ENVMAP_BLENDING_ADD"};function $0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z0[n.combine]||"ENVMAP_BLENDING_NONE"}function Q0(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=K0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J0(t),u=$0(t),d=z0(t),p=G0(r),m=s.createProgram(),v,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),f.length>0&&(f+=`
`)):(v=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),f=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?qe.tonemapping_pars_fragment:"",t.toneMapping!==ai?B0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,U0("linearToOutputTexel",t.outputColorSpace),k0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=gl(a),a=Wu(a,t),a=qu(a,t),o=gl(o),o=Wu(o,t),o=qu(o,t),a=Xu(a),o=Xu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=g+v+a,y=g+f+o,x=Gu(s,s.VERTEX_SHADER,_),w=Gu(s,s.FRAGMENT_SHADER,y);s.attachShader(m,x),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(T){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(x)||"",B=s.getShaderInfoLog(w)||"",I=P.trim(),q=F.trim(),K=B.trim(),V=!0,se=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,x,w);else{let j=Vu(s,x,"vertex"),te=Vu(s,w,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+j+`
`+te)}else I!==""?Ue("WebGLProgram: Program Info Log:",I):(q===""||K==="")&&(se=!1);se&&(T.diagnostics={runnable:V,programLog:I,vertexShader:{log:q,prefix:v},fragmentShader:{log:K,prefix:f}})}s.deleteShader(x),s.deleteShader(w),b=new Us(s,m),M=H0(s,m)}let b;this.getUniforms=function(){return b===void 0&&A(this),b};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,I0)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=w,this}var eb=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xl(e),t.set(e,i)),i}},xl=class{constructor(e){this.id=eb++,this.code=e,this.usedTimes=0}};function tb(n){return n===Un||n===Ar||n===Tr}function ib(n,e,t,i,s,r){let a=new Ts,o=new bl,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,T,P,F){let B=T.fog,I=P.geometry,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,K=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=e.get(b.envMap||q,K),se=d[b.type],j=i.precision;b.precision!==null&&(j=i.getMaxPrecision(b.precision),j!==b.precision&&Ue("WebGLProgram.getParameters:",b.precision,"not supported, using",j,"instead."));let te=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ie=te!==void 0?te.length:0,Re=0;I.morphAttributes.position!==void 0&&(Re=1),I.morphAttributes.normal!==void 0&&(Re=2),I.morphAttributes.color!==void 0&&(Re=3);let He,Z,xe,we;if(se){let ge=$i[se];He=ge.vertexShader,Z=ge.fragmentShader}else{He=b.vertexShader,Z=b.fragmentShader;let ge=o.getVertexShaderStage(b),lt=o.getFragmentShaderStage(b);o.update(b,ge,lt),xe=ge.id,we=lt.id}let Fe=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),We=P.isInstancedMesh===!0,Tt=P.isBatchedMesh===!0,Oe=!!b.map,ct=!!b.matcap,ht=!!V,Je=ht&&V.isPMREMTexture===!0,jt=!!b.aoMap,Dt=!!b.lightMap,li=!!b.bumpMap&&b.wireframe===!1,vt=!!b.normalMap,zi=!!b.displacementMap,kt=!!b.emissiveMap,_i=!!b.metalnessMap,yi=!!b.roughnessMap,Mi=b.anisotropy>0,O=b.clearcoat>0,Si=b.diffuseRoughness>0,mt=b.dispersion>0,gt=b.retroreflectivity>0,me=b.iridescence>0,It=b.sheen>0,Ne=b.transmission>0,Ge=Mi&&!!b.anisotropyMap,R=O&&!!b.clearcoatMap,S=O&&!!b.clearcoatNormalMap,G=O&&!!b.clearcoatRoughnessMap,re=Si&&!!b.diffuseRoughnessMap,Q=me&&!!b.iridescenceMap,ce=me&&!!b.iridescenceThicknessMap,fe=It&&!!b.sheenColorMap,Y=It&&!!b.sheenRoughnessMap,J=!!b.specularMap,he=!!b.specularColorMap,D=!!b.specularIntensityMap,$=Ne&&!!b.transmissionMap,X=Ne&&!!b.thicknessMap,ue=!!b.gradientMap,oe=!!b.alphaMap,le=b.alphaTest>0,Pe=!!b.alphaHash,je=!!b.extensions,ae=ai;b.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ie=Je?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Xe={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:He,fragmentShader:Z,defines:b.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:j,batching:Tt,batchingColor:Tt&&P._colorsTexture!==null,instancing:We,instancingColor:We&&P.instanceColor!==null,instancingMorph:We&&P.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Oe,matcap:ct,envMap:ht,envMapMode:ht&&V.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ie.length-1:null,envMapSize:Je?Ie[0].width:null,aoMap:jt,lightMap:Dt,bumpMap:li,normalMap:vt,displacementMap:zi,emissiveMap:kt,normalMapObjectSpace:vt&&b.normalMapType===pu,normalMapTangentSpace:vt&&b.normalMapType===No,packedNormalMap:vt&&b.normalMapType===No&&tb(b.normalMap.format),metalnessMap:_i,roughnessMap:yi,anisotropy:Mi,anisotropyMap:Ge,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Si,diffuseRoughnessMap:re,dispersion:mt,retroreflection:gt,iridescence:me,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:It,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:J,specularColorMap:he,specularIntensityMap:D,transmission:Ne,transmissionMap:$,thicknessMap:X,gradientMap:ue,opaque:b.transparent===!1&&b.blending===Ls&&b.alphaToCoverage===!1,alphaMap:oe,alphaTest:le,alphaHash:Pe,combine:b.combine,mapUv:Oe&&p(b.map.channel),aoMapUv:jt&&p(b.aoMap.channel),lightMapUv:Dt&&p(b.lightMap.channel),bumpMapUv:li&&p(b.bumpMap.channel),normalMapUv:vt&&p(b.normalMap.channel),displacementMapUv:zi&&p(b.displacementMap.channel),emissiveMapUv:kt&&p(b.emissiveMap.channel),metalnessMapUv:_i&&p(b.metalnessMap.channel),roughnessMapUv:yi&&p(b.roughnessMap.channel),anisotropyMapUv:Ge&&p(b.anisotropyMap.channel),clearcoatMapUv:R&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(b.sheenRoughnessMap.channel),specularMapUv:J&&p(b.specularMap.channel),specularColorMapUv:he&&p(b.specularColorMap.channel),specularIntensityMapUv:D&&p(b.specularIntensityMap.channel),transmissionMapUv:$&&p(b.transmissionMap.channel),thicknessMapUv:X&&p(b.thicknessMap.channel),alphaMapUv:oe&&p(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(vt||Mi),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Oe||oe),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&vt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Oe&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===at,decodeVideoTextureEmissive:kt&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===at,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wt,flipSided:b.side===Jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&b.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function v(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(f(M,b),g(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function f(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function g(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function _(b){let M=d[b.type],C;if(M){let T=$i[M];C=Ru.clone(T.uniforms)}else C=b.uniforms;return C}function y(b,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new Q0(n,M,b,s),l.push(C),h.set(M,C)),C}function x(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:l,dispose:A}}function nb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ku(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,v,f,g){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:g},n[e]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=m,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=f,_.group=g),e++,_}function c(d,p,m,v,f,g,_){_.reversedDepth===!0&&(f=-f);let y=o(d,p,m,v,f,g);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):t.push(y)}function l(d,p,m,v,f,g){let _=o(d,p,m,v,f,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,p){t.length>1&&t.sort(d||sb),i.length>1&&i.sort(p||Ku),s.length>1&&s.sort(p||Ku)}function u(){for(let d=e,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function rb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Yu,n.set(i,[a])):s>=r.length?(a=new Yu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ab(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new De};break;case"SpotLight":t={position:new U,direction:new U,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function ob(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var cb=0;function lb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hb(n){let e=new ab,t=ob(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new Ke,a=new Ke;function o(l){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,m=0,v=0,f=0,g=0,_=0,y=0,x=0,w=0,A=0,b=0,M=0,C=0,T=0;l.sort(lb);for(let F=0,B=l.length;F<B;F++){let I=l[F],q=I.color,K=I.intensity,V=I.distance,se=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Un?se=I.shadow.map.texture:se=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*K,u+=q.g*K,d+=q.b*K;else if(I.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],K);T++}else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=se;let Re=te.getViewportCount();for(let He=0;He<Re;He++)i.sunShadowMatrix[v+He]=te.getMatrix(He),i.sunShadowCascade[v+He]=te._cascadeData[He];v+=Re,m++}i.sun[p]=j,p++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.directionalShadow[f]=ie,i.directionalShadowMap[f]=se,i.directionalShadowMatrix[f]=I.shadow.matrix,w++}i.directional[f]=j,f++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(q).multiplyScalar(K),j.distance=V,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[_]=j;let te=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,te.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[_]=te.matrix,I.castShadow){let ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.spotShadow[_]=ie,i.spotShadowMap[_]=se,b++}_++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(q).multiplyScalar(K),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=j,y++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let te=I.shadow,ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=se,i.pointShadowMatrix[g]=I.shadow.matrix,A++}i.point[g]=j,g++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(K),j.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[x]=j,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==p||P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==x||P.numSunShadows!==m||P.numDirectionalShadows!==w||P.numPointShadows!==A||P.numSpotShadows!==b||P.numSpotMaps!==M||P.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=f,i.spot.length=_,i.rectArea.length=y,i.point.length=g,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,P.sunLength=p,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=x,P.numSunShadows=m,P.numDirectionalShadows=w,P.numPointShadows=A,P.numSpotShadows=b,P.numSpotMaps=M,P.numLightProbes=T,i.version=cb++)}function c(l,h){let u=0,d=0,p=0,m=0,v=0,f=0,g=h.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let x=l[_];if(x.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(x.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(x.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){let w=i.hemi[f];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),f++}}}return{setup:o,setupView:c,state:i}}function Ju(n){let e=new hb(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function ub(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ju(n),e.set(s,[o])):r>=a.length?(o=new Ju(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],mb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Zu=new Ke,Cr=new U,dl=new U;function gb(n,e,t){let i=new Xi,s=new ke,r=new ke,a=new Ye,o=new Fa,c=new Na,l={},h=t.maxTextureSize,u={[Ji]:Jt,[Jt]:Ji,[wt]:wt},d=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:db,fragmentShader:fb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Wt;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kn;let g=this.type;this.render=function(A,b,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===qh&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kn);let C=n.getRenderTarget(),T=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(fn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=g!==this.type;B&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=A.length;I<q;I++){let K=A[I],V=K.shadow;if(V===void 0){Ue("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let se=V.getFrameExtents();s.multiply(se),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,V.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=j,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Is){if(K.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ut(s.x,s.y,{format:Un,type:Xt,minFilter:Et,magFilter:Et,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new Ui(s.x,s.y,oi),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=un,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St}else K.isPointLight?(V.map=new Qn(s.x),V.map.depthTexture=new ur(s.x,pi)):(V.map=new Ut(s.x,s.y),V.map.depthTexture=new Ui(s.x,s.y,pi)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=un,this.type===Kn?(V.map.depthTexture.compareFunction=j?il:tl,V.map.depthTexture.minFilter=Et,V.map.depthTexture.magFilter=Et):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,M);let ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Re=0;Re<te;Re++){let He=V.getCamera(Re);if(K.isPointLight){let Z=V.camera,xe=V.matrix,we=K.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),Cr.setFromMatrixPosition(K.matrixWorld),Z.position.copy(Cr),dl.copy(Z.position),dl.add(pb[Re]),Z.up.copy(mb[Re]),Z.lookAt(dl),Z.updateMatrixWorld(),xe.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Zu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Zu,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Re),n.clear();else{Re===0&&(n.setRenderTarget(V.map),n.clear());let Z=V.getViewport(Re);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}i=V.getFrustum(Re),x(b,M,He,K,ie,this.type)}V.isPointLightShadow!==!0&&this.type===Is&&_(V,M),V.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(C,T,P)};function _(A,b){let M=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ut(s.x,s.y,{format:Un,type:Xt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,M,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,M,p,v,null)}function y(A,b,M,C){let T=null,P=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)T=P;else if(T=M.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=T.uuid,B=b.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let q=I[B];q===void 0&&(q=T.clone(),I[B]=q,b.addEventListener("dispose",w)),T=q}if(T.visible=b.visible,T.wireframe=b.wireframe,C===Is?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:u[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=n.properties.get(T);F.light=M}return T}function x(A,b,M,C,T,P){if(A.visible===!1)return;if(A.layers.test(T)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Is)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let I=e.update(A),q=A.material;if(Array.isArray(q)){let K=I.groups;for(let V=0,se=K.length;V<se;V++){let j=K[V],te=q[j.materialIndex];if(te&&te.visible){let ie=y(A,te,C,P);A.onBeforeShadow(n,A,b,M,I,ie,j),n.renderBufferDirect(M,null,I,ie,A,j),A.onAfterShadow(n,A,b,M,I,ie,j)}}}else if(q.visible){let K=y(A,q,C,P);A.onBeforeShadow(n,A,b,M,I,K,null),n.renderBufferDirect(M,null,I,K,A,null),A.onAfterShadow(n,A,b,M,I,K,null)}}let B=A.children;for(let I=0,q=B.length;I<q;I++)x(B[I],b,M,C,T,P)}function w(A){A.target.removeEventListener("dispose",w);for(let M in l){let C=l[M],T=A.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function bb(n,e){function t(){let D=!1,$=new Ye,X=null,ue=new Ye(0,0,0,0);return{setMask:function(oe){X!==oe&&!D&&(n.colorMask(oe,oe,oe,oe),X=oe)},setLocked:function(oe){D=oe},setClear:function(oe,le,Pe,je,ae){ae===!0&&(oe*=je,le*=je,Pe*=je),$.set(oe,le,Pe,je),ue.equals($)===!1&&(n.clearColor(oe,le,Pe,je),ue.copy($))},reset:function(){D=!1,X=null,ue.set(-1,0,0,0)}}}function i(){let D=!1,$=!1,X=null,ue=null,oe=null;return{setReversed:function(le){if($!==le){let Pe=e.get("EXT_clip_control");le?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),$=le;let je=oe;oe=null,this.setClear(je)}},getReversed:function(){return $},setTest:function(le){le?ve(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(le){X!==le&&!D&&(n.depthMask(le),X=le)},setFunc:function(le){if($&&(le=wu[le]),ue!==le){switch(le){case va:n.depthFunc(n.NEVER);break;case _a:n.depthFunc(n.ALWAYS);break;case ya:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case Ma:n.depthFunc(n.EQUAL);break;case Sa:n.depthFunc(n.GEQUAL);break;case Ea:n.depthFunc(n.GREATER);break;case wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=le}},setLocked:function(le){D=le},setClear:function(le){oe!==le&&(oe=le,$&&(le=1-le),n.clearDepth(le))},reset:function(){D=!1,X=null,ue=null,oe=null,$=!1}}}function s(){let D=!1,$=null,X=null,ue=null,oe=null,le=null,Pe=null,je=null,ae=null;return{setTest:function(Ie){D||(Ie?ve(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Ie){$!==Ie&&!D&&(n.stencilMask(Ie),$=Ie)},setFunc:function(Ie,Xe,ge){(X!==Ie||ue!==Xe||oe!==ge)&&(n.stencilFunc(Ie,Xe,ge),X=Ie,ue=Xe,oe=ge)},setOp:function(Ie,Xe,ge){(le!==Ie||Pe!==Xe||je!==ge)&&(n.stencilOp(Ie,Xe,ge),le=Ie,Pe=Xe,je=ge)},setLocked:function(Ie){D=Ie},setClear:function(Ie){ae!==Ie&&(n.clearStencil(Ie),ae=Ie)},reset:function(){D=!1,$=null,X=null,ue=null,oe=null,le=null,Pe=null,je=null,ae=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],v=null,f=!1,g=null,_=null,y=null,x=null,w=null,A=null,b=null,M=new De(0,0,0),C=0,T=!1,P=null,F=null,B=null,I=null,q=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=se>=1):j.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=se>=2);let te=null,ie={},Re=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),Z=new Ye().fromArray(Re),xe=new Ye().fromArray(He);function we(D,$,X,ue){let oe=new Uint8Array(4),le=n.createTexture();n.bindTexture(D,le),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<X;Pe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D($+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return le}let Fe={};Fe[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(Ss),li(!1),vt(Uc),ve(n.CULL_FACE),jt(fn);function ve(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function We(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Tt(D,$){return d[D]!==$?(n.bindFramebuffer(D,$),d[D]=$,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=$),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=$),!0):!1}function Oe(D,$){let X=m,ue=!1;if(D){X=p.get($),X===void 0&&(X=[],p.set($,X));let oe=D.textures;if(X.length!==oe.length||X[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Pe=oe.length;le<Pe;le++)X[le]=n.COLOR_ATTACHMENT0+le;X.length=oe.length,ue=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ue=!0);ue&&n.drawBuffers(X)}function ct(D){return v!==D?(n.useProgram(D),v=D,!0):!1}let ht={[Yn]:n.FUNC_ADD,[jh]:n.FUNC_SUBTRACT,[Kh]:n.FUNC_REVERSE_SUBTRACT};ht[Yh]=n.MIN,ht[Jh]=n.MAX;let Je={[Zh]:n.ZERO,[$h]:n.ONE,[Qh]:n.SRC_COLOR,[kc]:n.SRC_ALPHA,[ru]:n.SRC_ALPHA_SATURATE,[nu]:n.DST_COLOR,[tu]:n.DST_ALPHA,[eu]:n.ONE_MINUS_SRC_COLOR,[zc]:n.ONE_MINUS_SRC_ALPHA,[su]:n.ONE_MINUS_DST_COLOR,[iu]:n.ONE_MINUS_DST_ALPHA,[au]:n.CONSTANT_COLOR,[ou]:n.ONE_MINUS_CONSTANT_COLOR,[cu]:n.CONSTANT_ALPHA,[lu]:n.ONE_MINUS_CONSTANT_ALPHA};function jt(D,$,X,ue,oe,le,Pe,je,ae,Ie){if(D===fn){f===!0&&(We(n.BLEND),f=!1);return}if(f===!1&&(ve(n.BLEND),f=!0),D!==Xh){if(D!==g||Ie!==T){if((_!==Yn||w!==Yn)&&(n.blendEquation(n.FUNC_ADD),_=Yn,w=Yn),Ie)switch(D){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFunc(n.ONE,n.ONE);break;case Bc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xr:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",D);break}else switch(D){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bc:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xr:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",D);break}y=null,x=null,A=null,b=null,M.set(0,0,0),C=0,g=D,T=Ie}return}oe=oe||$,le=le||X,Pe=Pe||ue,($!==_||oe!==w)&&(n.blendEquationSeparate(ht[$],ht[oe]),_=$,w=oe),(X!==y||ue!==x||le!==A||Pe!==b)&&(n.blendFuncSeparate(Je[X],Je[ue],Je[le],Je[Pe]),y=X,x=ue,A=le,b=Pe),(je.equals(M)===!1||ae!==C)&&(n.blendColor(je.r,je.g,je.b,ae),M.copy(je),C=ae),g=D,T=!1}function Dt(D,$){D.side===wt?We(n.CULL_FACE):ve(n.CULL_FACE);let X=D.side===Jt;$&&(X=!X),li(X),D.blending===Ls&&D.transparent===!1?jt(fn):jt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ue=D.stencilWrite;o.setTest(ue),ue&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),kt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function li(D){P!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),P=D)}function vt(D){D!==Vh?(ve(n.CULL_FACE),D!==F&&(D===Uc?n.cullFace(n.BACK):D===Wh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),F=D}function zi(D){D!==B&&(V&&n.lineWidth(D),B=D)}function kt(D,$,X){D?(ve(n.POLYGON_OFFSET_FILL),(I!==$||q!==X)&&(I=$,q=X,a.getReversed()&&($=-$,X=-X),n.polygonOffset($,X))):We(n.POLYGON_OFFSET_FILL)}function _i(D){D?ve(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function yi(D){D===void 0&&(D=n.TEXTURE0+K-1),te!==D&&(n.activeTexture(D),te=D)}function Mi(D,$,X){X===void 0&&(te===null?X=n.TEXTURE0+K-1:X=te);let ue=ie[X];ue===void 0&&(ue={type:void 0,texture:void 0},ie[X]=ue),(ue.type!==D||ue.texture!==$)&&(te!==X&&(n.activeTexture(X),te=X),n.bindTexture(D,$||Fe[D]),ue.type=D,ue.texture=$)}function O(){let D=ie[te];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Si(){try{n.compressedTexImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function mt(){try{n.compressedTexImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function gt(){try{n.texSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function me(){try{n.texSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function It(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Ge(){try{n.texStorage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function R(){try{n.texStorage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function S(){try{n.texImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function G(){try{n.texImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function re(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function Q(D,$){u[D]!==$&&(n.pixelStorei(D,$),u[D]=$)}function ce(D){Z.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function fe(D){xe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function Y(D,$){let X=l.get($);X===void 0&&(X=new WeakMap,l.set($,X));let ue=X.get(D);ue===void 0&&(ue=n.getUniformBlockIndex($,D.name),n.uniformBlockBinding($,ue,ue),X.set(D,ue))}function J(D,$,X){let oe=l.get($).get(D);c[oe]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,X),c[oe]=X)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ie={},d={},c={},p=new WeakMap,m=[],v=null,f=!1,g=null,_=null,y=null,x=null,w=null,A=null,b=null,M=new De(0,0,0),C=0,T=!1,P=null,F=null,B=null,I=null,q=null,Z.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:We,bindFramebuffer:Tt,drawBuffers:Oe,useProgram:ct,setBlending:jt,setMaterial:Dt,setFlipSided:li,setCullFace:vt,setLineWidth:zi,setPolygonOffset:kt,setScissorTest:_i,activeTexture:yi,bindTexture:Mi,unbindTexture:O,compressedTexImage2D:Si,compressedTexImage3D:mt,texImage2D:S,texImage3D:G,pixelStorei:Q,getParameter:re,updateUBOMapping:Y,uniformBlockBinding:J,texStorage2D:Ge,texStorage3D:R,texSubImage2D:gt,texSubImage3D:me,compressedTexSubImage2D:It,compressedTexSubImage3D:Ne,scissor:ce,viewport:fe,reset:he}}function xb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):sr("canvas")}function _(R,S,G){let re=1,Q=Ge(R);if((Q.width>G||Q.height>G)&&(re=G/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(re*Q.width),fe=Math.floor(re*Q.height);d===void 0&&(d=g(ce,fe));let Y=S?g(ce,fe):d;return Y.width=ce,Y.height=fe,Y.getContext("2d").drawImage(R,0,0,ce,fe),Ue("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+fe+")."),Y}else return"data"in R&&Ue("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function y(R){return R.generateMipmaps}function x(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(R,S,G,re,Q,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;re&&(fe=e.get("EXT_texture_norm16"),fe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=S;if(S===n.RED&&(G===n.FLOAT&&(Y=n.R32F),G===n.HALF_FLOAT&&(Y=n.R16F),G===n.UNSIGNED_BYTE&&(Y=n.R8),G===n.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),G===n.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.R8UI),G===n.UNSIGNED_SHORT&&(Y=n.R16UI),G===n.UNSIGNED_INT&&(Y=n.R32UI),G===n.BYTE&&(Y=n.R8I),G===n.SHORT&&(Y=n.R16I),G===n.INT&&(Y=n.R32I)),S===n.RG&&(G===n.FLOAT&&(Y=n.RG32F),G===n.HALF_FLOAT&&(Y=n.RG16F),G===n.UNSIGNED_BYTE&&(Y=n.RG8),G===n.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),G===n.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RG8UI),G===n.UNSIGNED_SHORT&&(Y=n.RG16UI),G===n.UNSIGNED_INT&&(Y=n.RG32UI),G===n.BYTE&&(Y=n.RG8I),G===n.SHORT&&(Y=n.RG16I),G===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),G===n.UNSIGNED_INT&&(Y=n.RGB32UI),G===n.BYTE&&(Y=n.RGB8I),G===n.SHORT&&(Y=n.RGB16I),G===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),G===n.UNSIGNED_INT&&(Y=n.RGBA32UI),G===n.BYTE&&(Y=n.RGBA8I),G===n.SHORT&&(Y=n.RGBA16I),G===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),G===n.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){let J=ce?nr:Qe.getTransfer(Q);G===n.FLOAT&&(Y=n.RGBA32F),G===n.HALF_FLOAT&&(Y=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Y=J===at?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),G===n.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(R,S){let G;return R?S===null||S===pi||S===Zn?G=n.DEPTH24_STENCIL8:S===oi?G=n.DEPTH32F_STENCIL8:S===Ns&&(G=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===pi||S===Zn?G=n.DEPTH_COMPONENT24:S===oi?G=n.DEPTH_COMPONENT32F:S===Ns&&(G=n.DEPTH_COMPONENT16),G}function M(R,S){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==St&&R.minFilter!==Et?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=new WeakRef(R);i.get(R).__ref=S,m.add(S),v.register(R,S,S)}function T(R){let S=i.get(R).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function P(R){B(R.target)}function F(R){I(R.target)}function B(R){R.removeEventListener("dispose",P),T(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",F),T(R),se(R)}function q(){for(let R of m){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):B(S))}m.clear(),u.clear()}function K(R){let S=i.get(R);if(S.__webglInit===void 0)return;let G=R.source,re=p.get(G);if(re){let Q=re[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(R),Object.keys(re).length===0&&p.delete(G)}i.remove(R)}function V(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let G=R.source,re=p.get(G);delete re[S.__cacheKey],a.memory.textures--}function se(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&B(G),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ce=0;ce<S.__webglFramebuffer[Q].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[Q][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=R.textures;for(let Q=0,ce=re.length;Q<ce;Q++){let fe=i.get(re[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(re[Q])}i.remove(R)}let j=0;function te(){j=0}function ie(){return j}function Re(R){j=R}function He(){let R=j;return R>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,R}function Z(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function xe(R,S){let G=i.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let re=R.image;if(re===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function we(R,S){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Dt(G,R,S);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function Fe(R,S){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Dt(G,R,S);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function ve(R,S){let G=i.get(R);if(R.version>0&&G.__version!==R.version){li(G,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let We={[Pn]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[Aa]:n.MIRRORED_REPEAT},Tt={[St]:n.NEAREST,[du]:n.NEAREST_MIPMAP_NEAREST,[_r]:n.NEAREST_MIPMAP_LINEAR,[Et]:n.LINEAR,[Za]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},Oe={[gu]:n.NEVER,[nl]:n.ALWAYS,[bu]:n.LESS,[tl]:n.LEQUAL,[xu]:n.EQUAL,[il]:n.GEQUAL,[vu]:n.GREATER,[_u]:n.NOTEQUAL};function ct(R,S){if(S.type===oi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Et||S.magFilter===Za||S.magFilter===_r||S.magFilter===fi||S.minFilter===Et||S.minFilter===Za||S.minFilter===_r||S.minFilter===fi)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,We[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,We[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,We[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Tt[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Tt[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Oe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===St||S.minFilter!==_r&&S.minFilter!==fi||S.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ht(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P),C(S));let re=S.source,Q=p.get(re);Q===void 0&&(Q={},p.set(re,Q));let ce=Z(S);if(ce!==R.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ce].usedTimes++;let fe=Q[R.__cacheKey];fe!==void 0&&(Q[R.__cacheKey].usedTimes--,fe.usedTimes===0&&V(S)),R.__cacheKey=ce,R.__webglTexture=Q[ce].texture}return G}function Je(R,S,G){return Math.floor(Math.floor(R/G)/S)}function jt(R,S,G,re){let ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,re,S.data);else{ce.sort((D,$)=>D.start-$.start);let fe=0;for(let D=1;D<ce.length;D++){let $=ce[fe],X=ce[D],ue=$.start+$.count,oe=Je(X.start,S.width,4),le=Je($.start,S.width,4);X.start<=ue+1&&oe===le&&Je(X.start+X.count-1,S.width,4)===oe?$.count=Math.max($.count,X.start+X.count-$.start):(++fe,ce[fe]=X)}ce.length=fe+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let D=0,$=ce.length;D<$;D++){let X=ce[D],ue=Math.floor(X.start/4),oe=Math.ceil(X.count/4),le=ue%S.width,Pe=Math.floor(ue/S.width),je=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,le,Pe,je,ae,G,re,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Dt(R,S,G){let re=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=n.TEXTURE_3D);let Q=ht(R,S),ce=S.source;t.bindTexture(re,R.__webglTexture,n.TEXTURE0+G);let fe=i.get(ce);if(ce.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ae=Qe.getPrimaries(Qe.workingColorSpace),Ie=S.colorSpace===mn?null:Qe.getPrimaries(S.colorSpace),Xe=S.colorSpace===mn||ae===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let J=_(S.image,!1,s.maxTextureSize);J=Ne(S,J);let he=r.convert(S.format,S.colorSpace),D=r.convert(S.type),$=A(S.internalFormat,he,D,S.normalized,S.colorSpace,S.isVideoTexture);ct(re,S);let X,ue=S.mipmaps,oe=S.isVideoTexture!==!0,le=fe.__version===void 0||Q===!0,Pe=ce.dataReady,je=M(S,J);if(S.isDepthTexture)$=b(S.format===pn,S.type),le&&(oe?t.texStorage2D(n.TEXTURE_2D,1,$,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,$,J.width,J.height,0,he,D,null));else if(S.isDataTexture)if(ue.length>0){oe&&le&&t.texStorage2D(n.TEXTURE_2D,je,$,ue[0].width,ue[0].height);for(let ae=0,Ie=ue.length;ae<Ie;ae++)X=ue[ae],oe?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,X.width,X.height,he,D,X.data):t.texImage2D(n.TEXTURE_2D,ae,$,X.width,X.height,0,he,D,X.data);S.generateMipmaps=!1}else oe?(le&&t.texStorage2D(n.TEXTURE_2D,je,$,J.width,J.height),Pe&&jt(S,J,he,D)):t.texImage2D(n.TEXTURE_2D,0,$,J.width,J.height,0,he,D,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,$,ue[0].width,ue[0].height,J.depth);for(let ae=0,Ie=ue.length;ae<Ie;ae++)if(X=ue[ae],S.format!==mi)if(he!==null)if(oe){if(Pe)if(S.layerUpdates.size>0){let Xe=hl(X.width,X.height,S.format,S.type);for(let ge of S.layerUpdates){let lt=X.data.subarray(ge*Xe/X.data.BYTES_PER_ELEMENT,(ge+1)*Xe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ge,X.width,X.height,1,he,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,J.depth,he,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,$,X.width,X.height,J.depth,0,X.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,J.depth,he,D,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,$,X.width,X.height,J.depth,0,he,D,X.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&le&&t.texStorage2D(n.TEXTURE_2D,je,$,ue[0].width,ue[0].height);for(let ae=0,Ie=ue.length;ae<Ie;ae++)X=ue[ae],S.format!==mi?he!==null?oe?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,X.width,X.height,he,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,$,X.width,X.height,0,X.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,X.width,X.height,he,D,X.data):t.texImage2D(n.TEXTURE_2D,ae,$,X.width,X.height,0,he,D,X.data)}else if(S.isDataArrayTexture)if(oe){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,$,J.width,J.height,J.depth),Pe)if(S.layerUpdates.size>0){let ae=hl(J.width,J.height,S.format,S.type);for(let Ie of S.layerUpdates){let Xe=J.data.subarray(Ie*ae/J.data.BYTES_PER_ELEMENT,(Ie+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,J.width,J.height,1,he,D,Xe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,D,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,he,D,J.data);else if(S.isData3DTexture)oe?(le&&t.texStorage3D(n.TEXTURE_3D,je,$,J.width,J.height,J.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,D,J.data)):t.texImage3D(n.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,he,D,J.data);else if(S.isFramebufferTexture){if(le)if(oe)t.texStorage2D(n.TEXTURE_2D,je,$,J.width,J.height);else{let ae=J.width,Ie=J.height;for(let Xe=0;Xe<je;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,$,ae,Ie,0,he,D,null),ae>>=1,Ie>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),u.add(S),ae.onpaint=Ie=>{let Xe=Ie.changedElements;for(let ge of u)Xe.includes(ge.image)&&(ge.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let Xe=n.RGBA,ge=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,ge,lt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(oe&&le){let ae=Ge(ue[0]);t.texStorage2D(n.TEXTURE_2D,je,$,ae.width,ae.height)}for(let ae=0,Ie=ue.length;ae<Ie;ae++)X=ue[ae],oe?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,he,D,X):t.texImage2D(n.TEXTURE_2D,ae,$,he,D,X);S.generateMipmaps=!1}else if(oe){if(le){let ae=Ge(J);t.texStorage2D(n.TEXTURE_2D,je,$,ae.width,ae.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,D,J)}else t.texImage2D(n.TEXTURE_2D,0,$,he,D,J);y(S)&&S.mipmapsAutoUpdate===!0&&x(re),fe.__version=ce.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function li(R,S,G){if(S.image.length!==6)return;let re=ht(R,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let ce=i.get(Q);if(Q.version!==ce.__version||re===!0){t.activeTexture(n.TEXTURE0+G);let fe=Qe.getPrimaries(Qe.workingColorSpace),Y=S.colorSpace===mn?null:Qe.getPrimaries(S.colorSpace),J=S.colorSpace===mn||fe===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,$=[];for(let ge=0;ge<6;ge++)!he&&!D?$[ge]=_(S.image[ge],!0,s.maxCubemapSize):$[ge]=D?S.image[ge].image:S.image[ge],$[ge]=Ne(S,$[ge]);let X=$[0],ue=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),le=A(S.internalFormat,ue,oe,S.normalized,S.colorSpace),Pe=S.isVideoTexture!==!0,je=ce.__version===void 0||re===!0,ae=Q.dataReady,Ie=M(S,X);ct(n.TEXTURE_CUBE_MAP,S);let Xe;if(S.isDepthTexture){if(le=b(S.format===pn,S.type),je)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,le,X.width,X.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,X.width,X.height,0,ue,oe,null)}else if(he){Pe&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,le,X.width,X.height);for(let ge=0;ge<6;ge++){Xe=$[ge].mipmaps;for(let lt=0;lt<Xe.length;lt++){let zt=Xe[lt];S.format!==mi?ue!==null?Pe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt,0,0,zt.width,zt.height,ue,zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt,le,zt.width,zt.height,0,zt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt,0,0,zt.width,zt.height,ue,oe,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt,le,zt.width,zt.height,0,ue,oe,zt.data)}}}else{if(Xe=S.mipmaps,Pe&&je){Xe.length>0&&Ie++;let ge=Ge($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,le,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(D){Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,$[ge].width,$[ge].height,ue,oe,$[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,$[ge].width,$[ge].height,0,ue,oe,$[ge].data);for(let lt=0;lt<Xe.length;lt++){let Mn=Xe[lt].image[ge].image;Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt+1,0,0,Mn.width,Mn.height,ue,oe,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt+1,le,Mn.width,Mn.height,0,ue,oe,Mn.data)}}else{Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ue,oe,$[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,ue,oe,$[ge]);for(let lt=0;lt<Xe.length;lt++){let zt=Xe[lt];Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt+1,0,0,ue,oe,zt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt+1,le,ue,oe,zt.image[ge])}}}y(S)&&S.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),ce.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function vt(R,S,G,re,Q,ce){let fe=r.convert(G.format,G.colorSpace),Y=r.convert(G.type),J=A(G.internalFormat,fe,Y,G.normalized,G.colorSpace),he=i.get(S),D=i.get(G);if(D.__renderTarget=S,!he.__hasExternalTextures){let $=Math.max(1,S.width>>ce),X=Math.max(1,S.height>>ce);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,J,$,X,S.depth,0,fe,Y,null):t.texImage2D(Q,ce,J,$,X,0,fe,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Q,D.__webglTexture,0,gt(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,Q,D.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function zi(R,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let re=S.depthTexture,Q=re&&re.isDepthTexture?re.type:null,ce=b(S.stencilBuffer,Q),fe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(S),ce,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(S),ce,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ce,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,R)}else{let re=S.textures;for(let Q=0;Q<re.length;Q++){let ce=re[Q],fe=r.convert(ce.format,ce.colorSpace),Y=r.convert(ce.type),J=A(ce.internalFormat,fe,Y,ce.normalized,ce.colorSpace);me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(S),J,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(S),J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(R,S,G){let re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(S.depthTexture);Q.__renderTarget=S;let ce=re?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),re?ve(S.depthTexture,0):xe(S.depthTexture,0);let fe=Q.__webglTexture,Y=gt(S),J=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,he=S.depthTexture.format===pn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===un)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,fe,0);else if(S.depthTexture.format===pn)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(R){let S=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=re}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)kt(S.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?kt(S.__webglFramebuffer[0],R,0):kt(S.__webglFramebuffer,R,0);else if(G){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=n.createRenderbuffer(),zi(S.__webglDepthbuffer[re],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),zi(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yi(R,S,G){let re=i.get(R);S!==void 0&&vt(re.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&_i(R)}function Mi(R){let S=R.texture,G=i.get(R),re=i.get(S);R.addEventListener("dispose",F),C(R);let Q=R.textures,ce=R.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=S.version,a.memory.textures++),ce){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let J=0;J<S.mipmaps.length;J++)G.__webglFramebuffer[Y][J]=n.createFramebuffer()}else G.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)G.__webglFramebuffer[Y]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Y=0,J=Q.length;Y<J;Y++){let he=i.get(Q[Y]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let J=Q[Y];G.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let he=r.convert(J.format,J.colorSpace),D=r.convert(J.type),$=A(J.internalFormat,he,D,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),X=gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,$,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),zi(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),ct(n.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)vt(G.__webglFramebuffer[Y][J],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else vt(G.__webglFramebuffer[Y],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(S)?x(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,J=Q.length;Y<J;Y++){let he=Q[Y],D=i.get(he),$=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,D.__webglTexture),ct($,he),vt(G.__webglFramebuffer,R,he,n.COLOR_ATTACHMENT0+Y,$,0),y(he)&&x($)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,re.__webglTexture),ct(Y,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)vt(G.__webglFramebuffer[J],R,S,n.COLOR_ATTACHMENT0,Y,J);else vt(G.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,Y,0);y(S)?x(Y):S.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&_i(R)}function O(R){let S=R.textures;for(let G=0,re=S.length;G<re;G++){let Q=S[G];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let ce=w(R),fe=i.get(Q).__webglTexture;t.bindTexture(ce,fe),x(ce),t.unbindTexture()}}}let Si=[];function mt(R){if(R.samples>0){if(me(R)===!1){let S=R.textures,G=R.width,re=R.height,Q=n.COLOR_BUFFER_BIT,ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(R),Y=S.length>1;if(Y)for(let he=0;he<S.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<S.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let D=i.get(S[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,G,re,0,0,G,re,Q,n.NEAREST),c===!0&&(Si.length=0,Si.push(n.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Si.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Si))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let he=0;he<S.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let D=i.get(S[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function me(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ne(R,S){let G=R.colorSpace,re=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ir&&G!==mn&&(Qe.getTransfer(G)===at?(re!==mi||Q!==ti)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",G)),S}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=He,this.resetTextureUnits=te,this.getTextureUnits=ie,this.setTextureUnits=Re,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=Fe,this.setTextureCube=ve,this.rebindTextures=yi,this.setupRenderTarget=Mi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=me,this.dispose=q}function vb(n,e){function t(i,s=mn){let r,a=Qe.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Qa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$c)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yc)return n.BYTE;if(i===Jc)return n.SHORT;if(i===Ns)return n.UNSIGNED_SHORT;if(i===$a)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Xt)return n.HALF_FLOAT;if(i===Qc)return n.ALPHA;if(i===el)return n.RGB;if(i===mi)return n.RGBA;if(i===un)return n.DEPTH_COMPONENT;if(i===pn)return n.DEPTH_STENCIL;if(i===yr)return n.RED;if(i===to)return n.RED_INTEGER;if(i===Un)return n.RG;if(i===io)return n.RG_INTEGER;if(i===no)return n.RGBA_INTEGER;if(i===Mr||i===Sr||i===Er||i===wr)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===so||i===ro||i===ao||i===oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===co||i===lo||i===ho||i===uo||i===fo||i===Ar||i===po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===co||i===lo)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ho)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uo)return r.COMPRESSED_R11_EAC;if(i===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ar)return r.COMPRESSED_RG11_EAC;if(i===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mo||i===go||i===bo||i===xo||i===vo||i===_o||i===yo||i===Mo||i===So||i===Eo||i===wo||i===Ao||i===To||i===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===go)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_o)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===So)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ao)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===To)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ro)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Po||i===Do)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Io||i===Lo||i===Tr||i===Fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var _b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yb=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qt({vertexShader:_b,fragmentShader:yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_l=class extends Hi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,v=typeof XRWebGLBinding<"u",f=new vl,g={},_=t.getContextAttributes(),y=null,x=null,w=[],A=[],b=new ke,M=null,C=null,T=new Nt;T.viewport=new Ye;let P=new Nt;P.viewport=new Ye;let F=[T,P],B=new Ka,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xe=w[Z];return xe===void 0&&(xe=new Rs,w[Z]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Z){let xe=w[Z];return xe===void 0&&(xe=new Rs,w[Z]=xe),xe.getGripSpace()},this.getHand=function(Z){let xe=w[Z];return xe===void 0&&(xe=new Rs,w[Z]=xe),xe.getHandSpace()};function K(Z){let xe=A.indexOf(Z.inputSource);if(xe===-1)return;let we=w[xe];we!==void 0&&(we.update(Z.inputSource,Z.frame,l||a),we.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",se);for(let Z=0;Z<w.length;Z++){let xe=A[Z];xe!==null&&(A[Z]=null,w[Z].disconnect(xe))}I=null,q=null,f.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(y),p=null,d=null,u=null,s=null,x=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Fe=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?pn:un,Fe=_.stencil?Zn:pi);let We={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Ut(d.textureWidth,d.textureHeight,{format:mi,type:ti,depthTexture:new Ui(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ut(p.framebufferWidth,p.framebufferHeight,{format:mi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function se(Z){for(let xe=0;xe<Z.removed.length;xe++){let we=Z.removed[xe],Fe=A.indexOf(we);Fe>=0&&(A[Fe]=null,w[Fe].disconnect(we))}for(let xe=0;xe<Z.added.length;xe++){let we=Z.added[xe],Fe=A.indexOf(we);if(Fe===-1){for(let We=0;We<w.length;We++)if(We>=A.length){A.push(we),Fe=We;break}else if(A[We]===null){A[We]=we,Fe=We;break}if(Fe===-1)break}let ve=w[Fe];ve&&ve.connect(we)}}function j(Z,xe){xe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xe=Z.near,we=Z.far;f.texture!==null&&(f.depthNear>0&&(xe=f.depthNear),f.depthFar>0&&(we=f.depthFar)),B.near=P.near=T.near=xe,B.far=P.far=T.far=we,(I!==B.near||q!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,q=B.far),B.layers.mask=Z.layers.mask|6,T.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let Fe=Z.parent,ve=B.cameras;j(B,Fe);for(let We=0;We<ve.length;We++)j(ve[We],Fe);B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,B,Fe)};function te(Z,xe,we){we===null?Z.matrix.copy(xe.matrixWorld):(Z.matrix.copy(we.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xe.projectionMatrix),Z.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ra*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function(Z){return g[Z]};let ie=null;function Re(Z,xe){if(h=xe.getViewerPose(l||a),m=xe,h!==null){let we=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Fe=!1;we.length!==B.cameras.length&&(B.cameras.length=0,Fe=!0);for(let Oe=0;Oe<we.length;Oe++){let ct=we[Oe],ht=null;if(p!==null)ht=p.getViewport(ct);else{let jt=u.getViewSubImage(d,ct);ht=jt.viewport,Oe===0&&(e.setRenderTargetTextures(x,jt.colorTexture,jt.depthStencilTexture),e.setRenderTarget(x))}let Je=F[Oe];Je===void 0&&(Je=new Nt,Je.layers.enable(Oe),Je.viewport=new Ye,F[Oe]=Je),Je.matrix.fromArray(ct.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ct.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ht.x,ht.y,ht.width,ht.height),Oe===0&&(B.matrix.copy(Je.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Fe===!0&&B.cameras.push(Je)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Oe=u.getDepthInformation(we[0]);Oe&&Oe.isValid&&Oe.texture&&f.init(Oe,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Oe=0;Oe<we.length;Oe++){let ct=we[Oe].camera;if(ct){let ht=g[ct];ht||(ht=new dr,g[ct]=ht);let Je=u.getCameraImage(ct);ht.sourceTexture=Je}}}}for(let we=0;we<w.length;we++){let Fe=A[we],ve=w[we];Fe!==null&&ve!==void 0&&ve.update(Fe,xe,l||a)}ie&&ie(Z,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),m=null}let He=new $u;He.setAnimationLoop(Re),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}},Mb=new Ke,cd=new ze;cd.set(-1,0,0,0,1,0,0,0,1);function Sb(n,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,ol(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,_,y,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),u(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&p(f,g,x)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),v(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?c(f,g,_,y):g.isSpriteMaterial?l(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Jt&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Jt&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let _=e.get(g),y=_.envMap,x=_.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(Mb.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(cd),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function c(f,g,_,y){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*_,f.scale.value=y*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function l(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function u(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,_){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jt&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function v(f,g){let _=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Eb(n,e,t,i){let s={},r={};function a(_,y){let x=y.program;i.uniformBlockBinding(_,x,s[_.id])}function o(_,y){let x=s[_.id];x===void 0&&(m(_),x=c(_),s[_.id]=x,_.addEventListener("dispose",f));let w=y.program;i.updateUBOMapping(_,w);let A=e.render.frame;r[_.id]!==A&&(l(_),r[_.id]=A)}function c(_){let y=n.createBuffer(),x=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(_){let y=s[_.id],x=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,b=x.length;A<b;A++){let M=x[A];if(Array.isArray(M))for(let C=0,T=M.length;C<T;C++)h(M[C],A,C,w);else h(M,A,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,x,w){if(d(_,y,x,w)===!0){let A=_.__offset,b=_.value;if(Array.isArray(b)){let M=0;for(let C=0;C<b.length;C++){let T=b[C],P=v(T,!0);u(T,_.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function u(_,y,x){typeof _=="number"||typeof _=="boolean"?y[x]=_:_.isMatrix3?(y[x]=_.elements[0],y[x+1]=_.elements[1],y[x+2]=_.elements[2],y[x+3]=0,y[x+4]=_.elements[3],y[x+5]=_.elements[4],y[x+6]=_.elements[5],y[x+7]=0,y[x+8]=_.elements[6],y[x+9]=_.elements[7],y[x+10]=_.elements[8],y[x+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-x),x):_.toArray(y,x)}function d(_,y,x,w){let A=_.value,b=y+"_"+x;if(Array.isArray(A)){w[b]===void 0&&(w[b]=[]);let M=w[b],C=!1;for(let T=0;T<A.length;T++)p(A[T],M,T)===!0&&(C=!0);return C}return p(A,w,b)}function p(_,y,x){if(y[x]===void 0)return typeof _=="number"||typeof _=="boolean"?y[x]=_:ArrayBuffer.isView(_)?y[x]=_.slice():y[x]=_.clone(),!0;{let w=y[x];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let y=_.uniforms,x=0,w=16;for(let b=0,M=y.length;b<M;b++){let C=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,P=C.length;T<P;T++){let F=C[T],B=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(y[b])||Array.isArray(F.value),q=x;for(let V=0,se=B.length;V<se;V++){let j=B[V],te=v(j,I),ie=x%w,Re=ie%te.boundary,He=ie+Re;x+=Re,He!==0&&w-He<te.storage&&(x+=w-He),V===0&&(q=x),x+=te.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((x-q)/Float32Array.BYTES_PER_ELEMENT),F.__offset=q}}let A=x%w;return A>0&&(x+=w-A),_.__size=x,_.__cache={},this}function v(_,y){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function f(_){let y=_.target;y.removeEventListener("dispose",f),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function Ab(){return Zi===null&&(Zi=new Ti(wb,16,16,Un,Xt),Zi.name="DFG_LUT",Zi.minFilter=Et,Zi.magFilter=Et,Zi.wrapS=wi,Zi.wrapT=wi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var Bo=class{constructor(e={}){let{canvas:t=Mu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ti}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=p,f=new Set([no,io,to]),g=new Set([ti,pi,Ns,Zn,Qa,eo]),_=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,A=null,b=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,F=null,B=null,I=null,q=null;this._outputColorSpace=Lt;let K=0,V=0,se=null,j=-1,te=null,ie=new Ye,Re=new Ye,He=null,Z=new De(0),xe=0,we=t.width,Fe=t.height,ve=1,We=null,Tt=null,Oe=new Ye(0,0,we,Fe),ct=new Ye(0,0,we,Fe),ht=!1,Je=new Xi,jt=new Ia,Dt=!1,li=!1,vt=new Ke,zi=new U,kt=new Ye,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yi=!1;function Mi(){return se===null?ve:1}let O=i;function Si(E,L){return t.getContext(E,L)}let mt,gt,me,It,Ne,Ge,R,S,G,re,Q,ce,fe,Y,J,he,D,$,X,ue,oe,le,Pe;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let L="webgl2";if(O=Si(L,E),O===null)throw Si(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(E){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be("WebGLRenderer: "+E.message),E}function je(){mt=new Og(O),mt.init(),oe=new vb(O,mt),gt=new Ag(O,mt,e,oe),me=new bb(O,mt),gt.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),B=O.createFramebuffer(),I=O.createFramebuffer(),q=O.createFramebuffer(),It=new zg(O),Ne=new nb,Ge=new xb(O,mt,me,Ne,gt,oe,It),R=new Ug(T),S=new Hf(O),le=new Eg(O,S),G=new Bg(O,S,It,le),re=new Hg(O,G,S,le,It),$=new Gg(O,gt,Ge),J=new Tg(Ne),Q=new ib(T,R,mt,gt,le,J),ce=new Sb(T,Ne),fe=new rb,Y=new ub(mt),D=new Sg(T,R,me,re,m,c),he=new gb(T,re,gt),Pe=new Eb(O,It,gt,me),X=new wg(O,mt,It),ue=new kg(O,mt,It),It.programs=Q.programs,T.capabilities=gt,T.extensions=mt,T.properties=Ne,T.renderLists=fe,T.shadowMap=he,T.state=me,T.info=It}v!==ti&&(C=new Wg(v,t.width,t.height,o,s,r));let ae=new _l(T,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(E){E!==void 0&&(ve=E,this.setSize(we,Fe,!1))},this.getSize=function(E){return E.set(we,Fe)},this.setSize=function(E,L,W=!0){if(ae.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Fe=L,t.width=Math.floor(E*ve),t.height=Math.floor(L*ve),W===!0&&(t.style.width=E+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(we*ve,Fe*ve).floor()},this.setDrawingBufferSize=function(E,L,W){we=E,Fe=L,ve=W,t.width=Math.floor(E*W),t.height=Math.floor(L*W),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(v===ti){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ie)},this.getViewport=function(E){return E.copy(Oe)},this.setViewport=function(E,L,W,k){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,L,W,k),me.viewport(ie.copy(Oe).multiplyScalar(Mi()).round())},this.getScissor=function(E){return E.copy(ct)},this.setScissor=function(E,L,W,k){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,L,W,k),me.scissor(Re.copy(ct).multiplyScalar(Mi()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){me.setScissorTest(ht=E)},this.setOpaqueSort=function(E){We=E},this.setTransparentSort=function(E){Tt=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,W=!0){let k=0;if(E){let H=!1;if(se!==null){let pe=se.texture.format;H=f.has(pe)}if(H){let pe=se.texture.type,Ee=g.has(pe),de=D.getClearColor(),_e=D.getClearAlpha(),Ce=de.r,Ve=de.g,Ze=de.b;Ee?(_[0]=Ce,_[1]=Ve,_[2]=Ze,_[3]=_e,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Ce,y[1]=Ve,y[2]=Ze,y[3]=_e,O.clearBufferiv(O.COLOR,0,y))}else k|=O.COLOR_BUFFER_BIT}L&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),D.dispose(),fe.dispose(),Y.dispose(),Ge.dispose(),Ne.dispose(),R.dispose(),re.dispose(),G.dispose(),le.dispose(),Pe.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ch),ae.removeEventListener("sessionend",lh),zn.stop()};function Ie(E){E.preventDefault(),rl("WebGLRenderer: Context Lost."),P=!0}function Xe(){rl("WebGLRenderer: Context Restored."),P=!1;let E=It.autoReset,L=he.enabled,W=he.autoUpdate,k=he.needsUpdate,H=he.type;je(),It.autoReset=E,he.enabled=L,he.autoUpdate=W,he.needsUpdate=k,he.type=H}function ge(E){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let L=E.target;L.removeEventListener("dispose",lt),zt(L)}function zt(E){Mn(E),Ne.remove(E)}function Mn(E){let L=Ne.get(E).programs;L!==void 0&&(L.forEach(function(W){Q.releaseProgram(W)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,L,W,k,H,pe){L===null&&(L=_i);let Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=Zd(E,L,W,k,H);me.setMaterial(k,Ee);let _e=W.index,Ce=1;if(k.wireframe===!0){if(_e=G.getWireframeAttribute(W),_e===void 0)return;Ce=2}let Ve=W.drawRange,Ze=W.attributes.position,Ae=Ve.start*Ce,$e=(Ve.start+Ve.count)*Ce;pe!==null&&(Ae=Math.max(Ae,pe.start*Ce),$e=Math.min($e,(pe.start+pe.count)*Ce)),_e!==null?(Ae=Math.max(Ae,0),$e=Math.min($e,_e.count)):Ze!=null&&(Ae=Math.max(Ae,0),$e=Math.min($e,Ze.count));let Rt=$e-Ae;if(Rt<0||Rt===1/0)return;le.setup(H,k,de,W,_e);let dt,ut=X;if(_e!==null&&(dt=S.get(_e),ut=ue,ut.setIndex(dt)),H.isMesh)k.wireframe===!0?(me.setLineWidth(k.wireframeLinewidth*Mi()),ut.setMode(O.LINES)):ut.setMode(O.TRIANGLES);else if(H.isLine){let Zt=k.linewidth;Zt===void 0&&(Zt=1),me.setLineWidth(Zt*Mi()),H.isLineSegments?ut.setMode(O.LINES):H.isLineLoop?ut.setMode(O.LINE_LOOP):ut.setMode(O.LINE_STRIP)}else H.isPoints?ut.setMode(O.POINTS):H.isSprite&&ut.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))ut.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Zt=H._multiDrawStarts,Te=H._multiDrawCounts,ni=H._multiDrawCount,rt=_e?S.get(_e).bytesPerElement:1,Gn=Ne.get(k).currentProgram.getUniforms();for(let $t=0;$t<ni;$t++)Gn.setValue(O,"_gl_DrawID",$t),ut.render(Zt[$t]/rt,Te[$t])}else if(H.isInstancedMesh)ut.renderInstances(Ae,Rt,H.count);else if(W.isInstancedBufferGeometry){let Zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Zt);ut.renderInstances(Ae,Rt,Te)}else ut.render(Ae,Rt)};function oh(E,L,W,k){F!==null&&E.isNodeMaterial&&F.setObject(k,E),Dt===!0&&J.setState(E,W,!1),E.transparent===!0&&E.side===wt&&E.forceSinglePass===!1?(E.side=Jt,E.needsUpdate=!0,Ys(E,L,k),E.side=Ji,E.needsUpdate=!0,Ys(E,L,k),E.side=wt):Ys(E,L,k)}this.compile=function(E,L,W=null){W===null&&(W=E),F!==null&&F.renderStart(E,L,W),A=Y.get(W),A.init(L),M.push(A),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),E!==W&&E.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),li=this.localClippingEnabled,Dt=J.init(this.clippingPlanes,li),Dt===!0&&J.setGlobalState(this.clippingPlanes,L),F!==null&&he.render(A.state.shadowsArray,W,L);let k=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Ee=0;Ee<pe.length;Ee++){let de=pe[Ee];oh(de,W,L,H),k.add(de)}else oh(pe,W,L,H),k.add(pe)}),A=M.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(E,L,W=null){let k=this.compile(E,L,W);return new Promise(H=>{function pe(){if(k.forEach(function(Ee){let _e=Ne.get(Ee).currentProgram;(_e===void 0||_e.isReady())&&k.delete(Ee)}),k.size===0){H(E);return}setTimeout(pe,10)}mt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let sc=null;function Yd(E){sc&&sc(E)}function ch(){zn.stop()}function lh(){zn.start()}let zn=new $u;zn.setAnimationLoop(Yd),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(E){sc=E,ae.setAnimationLoop(E),E===null?zn.stop():zn.start()},ae.addEventListener("sessionstart",ch),ae.addEventListener("sessionend",lh),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(E,L);let W=ae.enabled===!0&&ae.isPresenting===!0,k=C!==null&&(se===null||W)&&C.begin(T,se);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,L,se),A=Y.get(E,M.length),A.init(L),A.state.textureUnits=Ge.getTextureUnits(),M.push(A),vt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?jt.setFromArrayCamera(L):Je.setFromProjectionMatrix(vt,Ai,L.reversedDepth),li=this.localClippingEnabled,Dt=J.init(this.clippingPlanes,li),w=fe.get(E,b.length),w.init(),b.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ee=T.xr.getDepthSensingMesh();Ee!==null&&rc(Ee,L,-1/0,T.sortObjects)}rc(E,L,0,T.sortObjects),w.finish(),F!==null&&F.updateLights(A.state.lightsArray),T.sortObjects===!0&&w.sort(We,Tt),yi=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,yi&&D.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&J.beginShadows();let H=A.state.shadowsArray;if(he.render(H,E,L),Dt===!0&&J.endShadows(),(k&&C.hasRenderPass())===!1){let Ee=w.opaque,de=w.transmissive;if(A.setupLights(),L.isArrayCamera){let _e=L.cameras;if(de.length>0)for(let Ce=0,Ve=_e.length;Ce<Ve;Ce++){let Ze=_e[Ce];uh(Ee,de,E,Ze)}yi&&D.render(E);for(let Ce=0,Ve=_e.length;Ce<Ve;Ce++){let Ze=_e[Ce];hh(w,E,Ze,Ze.viewport)}}else de.length>0&&uh(Ee,de,E,L),yi&&D.render(E),hh(w,E,L)}se!==null&&V===0&&(Ge.updateMultisampleRenderTarget(se),Ge.updateRenderTargetMipmap(se)),k&&C.end(T),E.isScene===!0&&E.onAfterRender(T,E,L),le.resetDefaultState(),j=-1,te=null,M.pop(),M.length>0?(A=M[M.length-1],Ge.setTextureUnits(A.state.textureUnits),Dt===!0&&J.setGlobalState(T.clippingPlanes,A.state.camera)):A=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,F!==null&&F.renderEnd()};function rc(E,L,W,k){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(L);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let Ee=L.isArrayCamera?jt:Je;if(!E.frustumCulled||E.intersectsFrustum(Ee)){k&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let de=re.update(E),_e=E.material;_e.visible&&w.push(E,de,_e,W,kt.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let Ee=L.isArrayCamera?jt:Je;if(!E.frustumCulled||E.intersectsFrustum(Ee)){let de=re.update(E),_e=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),kt.copy(de.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(_e)){let Ce=de.groups;for(let Ve=0,Ze=Ce.length;Ve<Ze;Ve++){let Ae=Ce[Ve],$e=_e[Ae.materialIndex];$e&&$e.visible&&w.push(E,de,$e,W,kt.z,Ae,L)}}else _e.visible&&w.push(E,de,_e,W,kt.z,null,L)}}}let pe=E.children;for(let Ee=0,de=pe.length;Ee<de;Ee++)rc(pe[Ee],L,W,k)}function hh(E,L,W,k){let{opaque:H,transmissive:pe,transparent:Ee}=E;A.setupLightsView(W),Dt===!0&&J.setGlobalState(T.clippingPlanes,W),k&&me.viewport(ie.copy(k)),H.length>0&&Yr(H,L,W),pe.length>0&&Yr(pe,L,W),Ee.length>0&&Yr(Ee,L,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function uh(E,L,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Ae=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new Ut(1,1,{generateMipmaps:!0,type:Ae?Xt:ti,minFilter:fi,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let pe=A.state.transmissionRenderTarget[k.id],Ee=k.viewport||ie;pe.setSize(Ee.z*T.transmissionResolutionScale,Ee.w*T.transmissionResolutionScale);let de=T.getRenderTarget(),_e=T.getActiveCubeFace(),Ce=T.getActiveMipmapLevel();T.setRenderTarget(pe),T.getClearColor(Z),xe=T.getClearAlpha(),xe<1&&T.setClearColor(16777215,.5),T.clear(),yi&&D.render(W);let Ve=T.toneMapping;T.toneMapping=ai;let Ze=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),Dt===!0&&J.setGlobalState(T.clippingPlanes,k),Yr(E,W,k),Ge.updateMultisampleRenderTarget(pe),Ge.updateRenderTargetMipmap(pe),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let $e=0,Rt=L.length;$e<Rt;$e++){let dt=L[$e],{object:ut,geometry:Zt,material:Te,group:ni}=dt;if(Te.side===wt&&ut.layers.test(k.layers)){let rt=Te.side;Te.side=Jt,Te.needsUpdate=!0,dh(ut,W,k,Zt,Te,ni),Te.side=rt,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ge.updateMultisampleRenderTarget(pe),Ge.updateRenderTargetMipmap(pe))}T.setRenderTarget(de,_e,Ce),T.setClearColor(Z,xe),Ze!==void 0&&(k.viewport=Ze),T.toneMapping=Ve}function Yr(E,L,W){let k=L.isScene===!0?L.overrideMaterial:null;for(let H=0,pe=E.length;H<pe;H++){let Ee=E[H],{object:de,geometry:_e,group:Ce}=Ee,Ve=Ee.material;Ve.allowOverride===!0&&k!==null&&(Ve=k),de.layers.test(W.layers)&&dh(de,L,W,_e,Ve,Ce)}}function dh(E,L,W,k,H,pe){F!==null&&H.isNodeMaterial&&F.setObject(E,H),E.onBeforeRender(T,L,W,k,H,pe),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(T,L,W,k,E,pe),H.transparent===!0&&H.side===wt&&H.forceSinglePass===!1?(H.side=Jt,H.needsUpdate=!0,T.renderBufferDirect(W,L,k,H,E,pe),H.side=Ji,H.needsUpdate=!0,T.renderBufferDirect(W,L,k,H,E,pe),H.side=wt):T.renderBufferDirect(W,L,k,H,E,pe),E.onAfterRender(T,L,W,k,H,pe)}function fh(E){let L=0;for(let W of E)W.texture!==null&&L++;return L}function Ys(E,L,W){L.isScene!==!0&&(L=_i);let k=Ne.get(E),H=A.state.lights,pe=A.state.shadowsArray,Ee=H.state.version,de=Q.getParameters(E,H.state,pe,L,W,A.state.lightProbeGridArray),_e=Q.getProgramCacheKey(de),Ce=k.programs;k.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let Ve=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;k.envMap=R.get(E.envMap||k.environment,Ve),k.envMapRotation=k.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",lt),Ce=new Map,k.programs=Ce,k.programVariants=new Map);let Ze=Ce.get(_e);if(Ze!==void 0){if(k.currentProgram===Ze&&k.lightsStateVersion===Ee)return mh(E,de),Ze}else de.uniforms=Q.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,W,de),E.onBeforeCompile(de,T),Ze=Q.acquireProgram(de,_e),Ce.set(_e,Ze),k.uniforms=de.uniforms;let Ae=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=J.uniform),mh(E,de),k.needsLights=Qd(E),k.lightsStateVersion=Ee,k.needsLights&&(Ae.ambientLightColor.value=H.state.ambient,Ae.lightProbe.value=H.state.probe,Ae.sunLights.value=H.state.sun,Ae.sunLightShadows.value=H.state.sunShadow,Ae.directionalLights.value=H.state.directional,Ae.directionalLightShadows.value=H.state.directionalShadow,Ae.spotLights.value=H.state.spot,Ae.spotLightShadows.value=H.state.spotShadow,Ae.rectAreaLights.value=H.state.rectArea,Ae.ltc_1.value=H.state.rectAreaLTC1,Ae.ltc_2.value=H.state.rectAreaLTC2,Ae.pointLights.value=H.state.point,Ae.pointLightShadows.value=H.state.pointShadow,Ae.hemisphereLights.value=H.state.hemi,Ae.sunShadowMatrix.value=H.state.sunShadowMatrix,Ae.sunShadowCascade.value=H.state.sunShadowCascade,Ae.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ae.spotLightMatrix.value=H.state.spotLightMatrix,Ae.spotLightMap.value=H.state.spotLightMap,Ae.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=fh(A.state.lightProbeGridArray),k.currentProgram=Ze,k.uniformsList=null,Ze}function Jd(E,L,W,k,H){let pe=Ne.get(E),Ee=pe.currentProgram.id+","+k+","+H,de=pe.programVariants.get(Ee);return de===void 0?(de=Ys(E,L,W),pe.programVariants.set(Ee,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=k,pe.toneMapping=H),de}function ph(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=Us.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function mh(E,L){let W=Ne.get(E);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Zd(E,L,W,k,H){L.isScene!==!0&&(L=_i),Ge.resetTextureUnits();let pe=L.fog,Ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,de=se===null?T.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Qe.workingColorSpace,_e=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ce=R.get(k.envMap||Ee,_e),Ve=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ze=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ae=!!W.morphAttributes.position,$e=!!W.morphAttributes.normal,Rt=!!W.morphAttributes.color,dt=ai;k.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(dt=T.toneMapping);let ut=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Zt=ut!==void 0?ut.length:0,Te=Ne.get(k),ni=A.state.lights;if(Dt===!0&&(li===!0||E!==te)){let _t=E===te&&k.id===j;J.setState(k,E,_t)}let rt=!1,Gn=!1;k.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==ni.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Ce||k.fog===!0&&Te.fog!==pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==Ve||Te.vertexTangents!==Ze||Te.morphTargets!==Ae||Te.morphNormals!==$e||Te.morphColors!==Rt||Te.morphTargetsCount!==Zt||Te.numLightProbeGrids!==fh(A.state.lightProbeGridArray)?rt=!0:(Te.outputColorSpace!==de||Te.toneMapping!==dt)&&(Gn=!0):(rt=!0,Te.__version=k.version);let $t=Te.currentProgram;(rt===!0||Gn===!0)&&($t=Gn===!0?Jd(k,L,H,de,dt):Ys(k,L,H),F&&k.isNodeMaterial&&F.onUpdateProgram(k,$t,Te));let Jr=!1,Sn=!1,Hn=!1,nt=$t.getUniforms(),Kt=Te.uniforms;if(me.useProgram($t.program)&&(Jr=!0,Sn=!0,Hn=!0),k.id!==j&&(j=k.id,Sn=!0),Jr||te!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),nt.setValue(O,"projectionMatrix",E.projectionMatrix),nt.setValue(O,"viewMatrix",E.matrixWorldInverse);let Gt=nt.map.cameraPosition;Gt!==void 0&&Gt.setValue(O,zi.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&nt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&nt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),te!==E&&(te=E,Sn=!0,Hn=!0)}if(Te.needsLights&&(ni.state.sunShadowMap.length>0&&nt.setValue(O,"sunShadowMap",ni.state.sunShadowMap,Ge),ni.state.directionalShadowMap.length>0&&nt.setValue(O,"directionalShadowMap",ni.state.directionalShadowMap,Ge),ni.state.spotShadowMap.length>0&&nt.setValue(O,"spotShadowMap",ni.state.spotShadowMap,Ge),ni.state.pointShadowMap.length>0&&nt.setValue(O,"pointShadowMap",ni.state.pointShadowMap,Ge)),H.isSkinnedMesh){nt.setOptional(O,H,"bindMatrix"),nt.setOptional(O,H,"bindMatrixInverse");let _t=H.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),nt.setValue(O,"boneTexture",_t.boneTexture,Ge))}H.isBatchedMesh&&(nt.setOptional(O,H,"batchingTexture"),nt.setValue(O,"batchingTexture",H._matricesTexture,Ge),nt.setOptional(O,H,"batchingIdTexture"),nt.setValue(O,"batchingIdTexture",H._indirectTexture,Ge),nt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&nt.setValue(O,"batchingColorTexture",H._colorsTexture,Ge));let Di=W.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&$.update(H,W,$t),(Sn||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,nt.setValue(O,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(Kt.envMapIntensity.value=L.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Ab()),Sn){if(nt.setValue(O,"toneMappingExposure",T.toneMappingExposure),Te.needsLights&&$d(Kt,Hn),pe&&k.fog===!0&&ce.refreshFogUniforms(Kt,pe),ce.refreshMaterialUniforms(Kt,k,ve,Fe,A.state.transmissionRenderTarget[E.id]),Te.needsLights&&Te.numLightProbeGrids>0){let _t=x,Gt=0;for(let nn of A.state.lightProbeGridArray)nn.texture!==null&&(_t.textures[Gt]=nn.texture,_t.min[Gt]=nn.boundingBox.min,_t.max[Gt]=nn.boundingBox.max,_t.resolution[Gt]=nn.resolution,Gt++);for(let nn in _t)_t[nn].length=Gt;Kt.probesSH.value=_t.textures,Kt.probesMin.value=_t.min,Kt.probesMax.value=_t.max,Kt.probesResolution.value=_t.resolution}Us.upload(O,ph(Te),Kt,Ge)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Us.upload(O,ph(Te),Kt,Ge),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&nt.setValue(O,"center",H.center),nt.setValue(O,"modelViewMatrix",H.modelViewMatrix),nt.setValue(O,"normalMatrix",H.normalMatrix),nt.setValue(O,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let _t=k.uniformsGroups;for(let Gt=0,nn=_t.length;Gt<nn;Gt++){let bh=_t[Gt];Pe.update(bh,$t),Pe.bind(bh,$t)}}return $t}function $d(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function Qd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(E,L,W){let k=Ne.get(E);k.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ne.get(E.texture).__webglTexture=L,Ne.get(E.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let W=Ne.get(E);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,W=0){se=E,K=L,V=W;let k=null,H=!1,pe=!1;if(E){let de=Ne.get(E);if(de.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(O.FRAMEBUFFER,de.__webglFramebuffer),ie.copy(E.viewport),Re.copy(E.scissor),He=E.scissorTest,me.viewport(ie),me.scissor(Re),me.setScissorTest(He),j=-1;return}else if(de.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(de.__hasExternalTextures)Ge.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(de.__boundDepthTexture!==Ve){if(Ve!==null&&Ne.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let _e=E.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(pe=!0);let Ce=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ce[L])?k=Ce[L][W]:k=Ce[L],H=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?k=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?k=Ce[W]:k=Ce,ie.copy(E.viewport),Re.copy(E.scissor),He=E.scissorTest}else ie.copy(Oe).multiplyScalar(ve).floor(),Re.copy(ct).multiplyScalar(ve).floor(),He=ht;if(W!==0&&(k=B),me.bindFramebuffer(O.FRAMEBUFFER,k)&&me.drawBuffers(E,k),me.viewport(ie),me.scissor(Re),me.setScissorTest(He),H){let de=Ne.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,W)}else if(pe){let de=L;for(let _e=0;_e<E.textures.length;_e++){let Ce=Ne.get(E.textures[_e]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_e,Ce.__webglTexture,W,de)}}else if(E!==null&&W!==0){let de=Ne.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,W)}j=-1};function gh(E){let L=Ne.get(E);return(L.__readFormat!==E.format||L.__readType!==E.type)&&(L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=gt.textureFormatReadable(E.format),L.__typeReadable=gt.textureTypeReadable(E.type)),L}this.readRenderTargetPixels=function(E,L,W,k,H,pe,Ee,de=0){if(!(E&&E.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee],Array.isArray(_e)&&(_e=_e[0])),_e){me.bindFramebuffer(O.FRAMEBUFFER,_e);try{let Ce=E.textures[de],Ve=Ce.format,Ze=Ce.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);let Ae=gh(Ce);if(Ae.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=E.width-k&&W>=0&&W<=E.height-H&&O.readPixels(L,W,k,H,oe.convert(Ve),oe.convert(Ze),pe)}finally{let Ce=se!==null?Ne.get(se).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,L,W,k,H,pe,Ee,de=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee],Array.isArray(_e)&&(_e=_e[0])),_e)if(L>=0&&L<=E.width-k&&W>=0&&W<=E.height-H){me.bindFramebuffer(O.FRAMEBUFFER,_e);let Ce=E.textures[de],Ve=Ce.format,Ze=Ce.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);let Ae=gh(Ce);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,$e),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(L,W,k,H,oe.convert(Ve),oe.convert(Ze),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Rt=se!==null?Ne.get(se).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,Rt);let dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Eu(O,dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,$e),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer($e),O.deleteSync(dt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,W=0){let k=Math.pow(2,-W),H=Math.floor(E.image.width*k),pe=Math.floor(E.image.height*k),Ee=L!==null?L.x:0,de=L!==null?L.y:0;Ge.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,Ee,de,H,pe),me.unbindTexture()},this.copyTextureToTexture=function(E,L,W=null,k=null,H=0,pe=0){let Ee,de,_e,Ce,Ve,Ze,Ae,$e,Rt,dt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(W!==null)Ee=W.max.x-W.min.x,de=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Ce=W.min.x,Ve=W.min.y,Ze=W.isBox3?W.min.z:0;else{let nt=Math.pow(2,-H);Ee=Math.floor(dt.width*nt),de=Math.floor(dt.height*nt),E.isDataArrayTexture?_e=dt.depth:E.isData3DTexture?_e=Math.floor(dt.depth*nt):_e=1,Ce=0,Ve=0,Ze=0}k!==null?(Ae=k.x,$e=k.y,Rt=k.z):(Ae=0,$e=0,Rt=0);let ut=oe.convert(L.format),Zt=oe.convert(L.type),Te;L.isData3DTexture?(Ge.setTexture3D(L,0),Te=O.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ge.setTexture2DArray(L,0),Te=O.TEXTURE_2D_ARRAY):(Ge.setTexture2D(L,0),Te=O.TEXTURE_2D),me.activeTexture(O.TEXTURE0),me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,L.flipY),me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),me.pixelStorei(O.UNPACK_ALIGNMENT,L.unpackAlignment);let ni=me.getParameter(O.UNPACK_ROW_LENGTH),rt=me.getParameter(O.UNPACK_IMAGE_HEIGHT),Gn=me.getParameter(O.UNPACK_SKIP_PIXELS),$t=me.getParameter(O.UNPACK_SKIP_ROWS),Jr=me.getParameter(O.UNPACK_SKIP_IMAGES);me.pixelStorei(O.UNPACK_ROW_LENGTH,dt.width),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt.height),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),me.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),me.pixelStorei(O.UNPACK_SKIP_IMAGES,Ze);let Sn=E.isDataArrayTexture||E.isData3DTexture,Hn=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let nt=Ne.get(E),Kt=Ne.get(L),Di=Ne.get(nt.__renderTarget),_t=Ne.get(Kt.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,Di.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Gt=0;Gt<_e;Gt++)Sn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,H,Ze+Gt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(L).__webglTexture,pe,Rt+Gt)),O.blitFramebuffer(Ce,Ve,Ce+Ee,Ve+de,Ae,$e,Ae+Ee,$e+de,O.DEPTH_BUFFER_BIT,O.NEAREST);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Ne.has(E)){let nt=Ne.get(E),Kt=Ne.get(L);me.bindFramebuffer(O.READ_FRAMEBUFFER,I),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,q);for(let Di=0;Di<_e;Di++)Sn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nt.__webglTexture,H,Ze+Di):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nt.__webglTexture,H),Hn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,pe,Rt+Di):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,pe),H!==0?O.blitFramebuffer(Ce,Ve,Ce+Ee,Ve+de,Ae,$e,Ae+Ee,$e+de,O.COLOR_BUFFER_BIT,O.NEAREST):Hn?O.copyTexSubImage3D(Te,pe,Ae,$e,Rt+Di,Ce,Ve,Ee,de):O.copyTexSubImage2D(Te,pe,Ae,$e,Ce,Ve,Ee,de);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Hn?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Te,pe,Ae,$e,Rt,Ee,de,_e,ut,Zt,dt.data):L.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,pe,Ae,$e,Rt,Ee,de,_e,ut,dt.data):O.texSubImage3D(Te,pe,Ae,$e,Rt,Ee,de,_e,ut,Zt,dt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,Ae,$e,Ee,de,ut,Zt,dt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,Ae,$e,dt.width,dt.height,ut,dt.data):O.texSubImage2D(O.TEXTURE_2D,pe,Ae,$e,Ee,de,ut,Zt,dt);me.pixelStorei(O.UNPACK_ROW_LENGTH,ni),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,rt),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Gn),me.pixelStorei(O.UNPACK_SKIP_ROWS,$t),me.pixelStorei(O.UNPACK_SKIP_IMAGES,Jr),pe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),me.unbindTexture()},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){K=0,V=0,se=null,me.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var ld=`@font-face{font-family:"IS";src:url(data:font/woff2;base64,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) format("woff2");font-weight:400 700}\r
:root{--p:#FCFBF8;--f:#F1EFE9;--l:#DEDAD0;--e:#1D2224;--d:#5F6664;--a:#2C48D9;--a2:#E8EBFC;--r:12px;--h:46px;color-scheme:light}\r
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;height:100%;overflow:hidden;background:#E9E6DF;font:15px/1.4 "IS",system-ui,sans-serif;color:var(--e);overscroll-behavior:none}\r
button,input,textarea{font:inherit;color:inherit}button{cursor:pointer;background:none;border:0;padding:0}\r
button:focus-visible,input:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--a);outline-offset:2px}\r
canvas#c{position:fixed;left:0;top:0;width:100%;height:100%;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;display:block;outline:0}\r
#ov{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}\r
#ov line{stroke:var(--a);stroke-width:1.6}#ov text{font:600 13px "IS",sans-serif;fill:#fff;text-anchor:middle;dominant-baseline:central}#ov rect{fill:var(--a);rx:6px}\r
.bar{position:fixed;display:flex;gap:6px;z-index:5}.pill{background:var(--p);border-radius:var(--r);box-shadow:0 1px 2px #0002,0 6px 20px #0000001c;display:flex;align-items:center}\r
#haut{top:calc(12px + env(safe-area-inset-top));left:12px;right:12px;justify-content:space-between;pointer-events:none}#haut>*{pointer-events:auto}\r
#ou{white-space:nowrap;overflow:hidden;min-width:0;padding:9px 14px;gap:9px;min-height:var(--h)}#ou b{font-weight:650}#ou span{color:var(--d);font-variant-numeric:tabular-nums}\r
.ic{width:var(--h);height:var(--h);display:grid;place-items:center;border-radius:var(--r)}.ic:hover{background:var(--f)}.ic:disabled{opacity:.32;cursor:default}.ic svg,.tab svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\r
#pan{position:fixed;z-index:6;background:var(--p);box-shadow:0 1px 2px #0002,0 10px 34px #00000024;display:flex;flex-direction:column}\r
#tabs{display:flex;flex:none}.tab{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 2px 8px;font-size:12.5px;font-weight:550;color:var(--d);position:relative}.tab[aria-selected=true]{color:var(--a)}.tab[aria-selected=true]:after{content:"";position:absolute;left:22%;right:22%;bottom:0;height:2.5px;border-radius:2px;background:var(--a)}\r
#corps{scrollbar-width:thin;scrollbar-color:#CFCABD transparent;overflow:auto;flex:1;padding:14px 16px 20px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}\r
h2{font-size:18px;line-height:1.25;margin:0 0 4px;font-weight:650;letter-spacing:-.01em}h3{font-size:14px;margin:18px 0 8px;font-weight:650}.t{color:var(--d);margin:0 0 12px;max-width:46ch}\r
.gr{display:grid;gap:8px}.co{grid-template-columns:repeat(5,1fr)}.sw{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--d);text-align:center;line-height:1.2}.sw i{display:block;height:40px;border-radius:9px;box-shadow:inset 0 0 0 1px #0000001a}.sw[aria-pressed=true] i,.vg[aria-pressed=true] i,.vg[aria-pressed=true] canvas{box-shadow:0 0 0 2px var(--p),0 0 0 4.5px var(--a)}.sw[aria-pressed=true]{color:var(--e)}\r
.ve{grid-template-columns:repeat(3,1fr)}.vg{text-align:left;font-size:13px;line-height:1.25;display:flex;flex-direction:column;gap:6px}.vg i,.vg canvas{display:block;width:100%;height:66px;border-radius:9px;background-size:cover;box-shadow:inset 0 0 0 1px #00000014}\r
.me{grid-template-columns:repeat(2,1fr)}.ca{background:var(--f);border-radius:var(--r);padding:0 0 10px;text-align:left;overflow:hidden;display:block;width:100%;transition:background .15s}.ca:hover{background:#E8E5DC}.ca img,.ca .vi{display:block;width:100%;aspect-ratio:1.18;object-fit:cover;background:#ECE9E2}.ca b{display:block;padding:8px 10px 0;font-weight:600;font-size:13.5px;line-height:1.2}.ca span{display:block;padding:2px 10px 0;font-size:12.5px;color:var(--d);font-variant-numeric:tabular-nums}\r
.ca .px{color:var(--e);font-weight:600;padding-top:3px}.ik{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;min-height:44px;padding:0 14px;border-radius:10px;background:var(--f);font-variant-numeric:tabular-nums}.ik b{font-weight:650;font-size:16px}a{color:var(--a);font-weight:600;text-underline-offset:3px}.ik a{padding:11px 0}.li2{list-style:none;margin:0 0 14px;padding:0}.li2 li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--l);font-variant-numeric:tabular-nums}.li2 .to{border:0}.seg{display:flex;background:var(--f);border-radius:10px;padding:3px;gap:2px}.seg button{flex:1;padding:8px 8px;border-radius:8px;font-weight:550;font-size:13.5px;min-height:38px;white-space:nowrap}.seg button[aria-pressed=true]{background:var(--p);box-shadow:0 1px 3px #0000002b}\r
.fil{display:flex;gap:6px;overflow:auto;margin:0 -16px 12px;padding:2px 16px;scrollbar-width:none}.fil button{flex:none;padding:7px 12px;border-radius:9px;background:var(--f);font-weight:550;font-size:13.5px;min-height:36px}.fil button[aria-pressed=true]{background:var(--e);color:#fff}\r
.bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:9px 14px;border-radius:10px;background:var(--f);font-weight:600;font-size:14px}.bt:hover{background:#E6E2D8}.bt svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.bt.p{background:var(--a);color:#fff}.bt.p:hover{background:#223bbd}.bt.s{color:#A32318}.li{display:flex;gap:8px;flex-wrap:wrap}\r
.ch{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px}.ch input[type=range]{flex:1;accent-color:var(--a);min-width:90px}.ch output{font-variant-numeric:tabular-nums;font-weight:600;min-width:58px;text-align:right}.ch label{min-width:92px}\r
input[type=color]{width:44px;height:34px;border:0;background:none;padding:0;border-radius:8px}input[type=checkbox]{width:20px;height:20px;accent-color:var(--a)}\r
.al{background:#FFF1D6;border-radius:10px;padding:9px 12px;font-size:13.5px;margin:10px 0 0}.am{display:grid;gap:10px}.am button{display:grid;grid-template-columns:96px 1fr;gap:12px;text-align:left;background:var(--f);border-radius:var(--r);padding:10px;align-items:center}.am button:hover{background:#E8E5DC}.am i{display:grid;grid-template-columns:1fr 1fr;height:64px;border-radius:8px;overflow:hidden}.am i u{display:block}.am b{font-size:15px;font-weight:650}.am span{color:var(--d);font-size:13.5px;display:block;line-height:1.3;margin-top:2px}\r
#mini{position:fixed;z-index:4;padding:8px}#mini svg{display:block;width:100%;height:auto}#mini path.r{fill:#ECE8DE;stroke:#8f948f;stroke-width:.05;cursor:pointer}#mini path.r:hover{fill:#DDE2FA}#mini path.ici{fill:#CFD7FA}#mini .m{fill:#5d635f33}\r
#mini path.esc{fill:#00000012;stroke:#8f948f;stroke-width:.05;pointer-events:none}#niv{position:fixed;z-index:4;padding:3px;gap:0}#niv button{padding:8px 11px;border-radius:9px;font-weight:600;font-size:13px;min-height:38px;white-space:nowrap;flex:1}#niv button[aria-pressed=true]{background:var(--e);color:#fff}#voile{position:fixed;inset:0;background:#EFEAE0;z-index:3;opacity:0;pointer-events:none;transition:opacity .18s}#voile.on{opacity:1}#vue{position:fixed;z-index:4;padding:3px}#vue button{padding:9px 13px;border-radius:9px;font-weight:600;font-size:13.5px;min-height:40px}#vue button[aria-pressed=true]{background:var(--e);color:#fff}\r
#msg{position:fixed;left:50%;transform:translate(-50%,8px);z-index:20;background:var(--e);color:#fff;padding:11px 16px;border-radius:11px;font-weight:550;font-size:14px;opacity:0;transition:.22s;pointer-events:none;max-width:min(88vw,430px);text-align:center;bottom:calc(var(--bas,20px) + 74px)}#msg.on{opacity:1;transform:translate(-50%,0)}\r
#ch{position:fixed;inset:0;background:#E9E6DF;z-index:40;display:grid;place-items:center;transition:opacity .5s}#ch div{width:min(320px,76vw)}#ch p{margin:0 0 12px;font-weight:600}#ch u{display:block;height:4px;border-radius:4px;background:#d3cec2;overflow:hidden}#ch u:after{content:"";display:block;height:100%;background:var(--a);width:var(--k,4%);transition:width .3s}\r
dialog{border:0;border-radius:18px;padding:0;background:var(--p);color:var(--e);width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 32px);box-shadow:0 20px 70px #0005}dialog::backdrop{background:#1d222466}dialog>div{padding:22px}dialog h2{font-size:23px;margin-bottom:6px}textarea{width:100%;height:92px;border:1px solid var(--l);border-radius:10px;padding:10px;background:#fff;font-size:13px;resize:none}\r
.fer{position:absolute;right:10px;top:10px}\r
@media(min-width:900px),(min-width:640px) and (orientation:landscape){#pan{left:12px;top:calc(70px);bottom:12px;width:348px;border-radius:16px;overflow:hidden}#haut{left:12px}#mini{right:12px;bottom:64px;width:206px}#niv{right:12px;bottom:12px;width:206px}#vue{left:calc(50% + 180px);transform:translateX(-50%);bottom:14px}#poi{display:none}}\r
@media(max-width:639px),(max-width:899px) and (orientation:portrait){#pan{left:0;right:0;bottom:0;border-radius:18px 18px 0 0;max-height:52dvh;padding-bottom:env(safe-area-inset-bottom)}#pan.bas #corps{display:none}#corps{height:36dvh}#poi{align-self:center;width:64px;height:20px;display:grid;place-items:center;flex:none}#poi:after{content:"";width:38px;height:4px;border-radius:4px;background:var(--l)}#mini{right:12px;bottom:calc(var(--bas) + 62px);width:112px;padding:6px}#niv{right:12px;bottom:calc(var(--bas) + 12px)}#niv button{padding:7px 9px;font-size:12.5px}#vue{left:12px;bottom:calc(var(--bas) + 12px)}#vue button{padding:8px 10px;font-size:13px}#ou span.s{display:none}.co{grid-template-columns:repeat(6,1fr)}.me{grid-template-columns:repeat(3,1fr)}#pan:not(.bas)~#mini{display:none}}\r
@media(max-width:420px){.co{grid-template-columns:repeat(5,1fr)}.me{grid-template-columns:repeat(2,1fr)}#haut .ic{width:40px}#ou{padding:9px 11px;gap:6px;font-size:14px}}\r
@media(max-width:899px) and (min-width:640px) and (orientation:landscape){#pan{left:calc(8px + env(safe-area-inset-left));top:58px;bottom:8px;width:290px}#haut{top:8px;left:calc(8px + env(safe-area-inset-left));right:calc(8px + env(safe-area-inset-right))}#vue{left:calc(50% + 152px);bottom:8px}#mini{display:none}#niv{right:calc(8px + env(safe-area-inset-right));bottom:8px}.tab{font-size:11px;padding:7px 1px 6px}.tab svg{width:19px;height:19px}.co{grid-template-columns:repeat(5,1fr)}}\r
@media(pointer:coarse){textarea,input{font-size:16px!important}.ch{min-height:48px}.ch input[type=range]{height:34px}.fil button{min-height:40px}}\r
@media(prefers-reduced-motion:reduce){*{transition:none!important}}\r
\r
#haut>.pill:first-child,#haut>:first-child{white-space:nowrap}\r
@media (max-width:430px){#haut .ic{width:36px}}\r
`;var Ho=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var _=new Uint8Array(g.length),y=0;y<g.length;++y){var x=g.charCodeAt(y);_[y]=x>96?x-97:x>64?x-39:x+4}for(var w=0,y=0;y<g.length;++y)_[w++]=_[y]<60?i[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,w)}function c(g,_,y,x,w,A,b){var M=g.exports.sbrk,C=x+3&-4,T=M(C*w),P=M(A.length),F=new Uint8Array(g.exports.memory.buffer);F.set(A,P);var B=_(T,x,w,P,A.length);if(B==0&&b&&b(T,C,w),y.set(F.subarray(T,T+x*w)),M(T-M(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(g){var _={object:new Worker(g),pending:0,requests:{}};return _.object.onmessage=function(y){var x=y.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function m(g){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+f.name+";"+c.toString()+f.toString(),y=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(y),w=u.length;w<g;++w)u[w]=p(x);for(var w=g;w<u.length;++w)u[w].object.postMessage({});u.length=g,URL.revokeObjectURL(x)}function v(g,_,y,x,w){for(var A=u[0],b=1;b<u.length;++b)u[b].pending<A.pending&&(A=u[b]);return new Promise(function(M,C){var T=new Uint8Array(y),P=++d;A.pending+=g,A.requests[P]={resolve:M,reject:C},A.object.postMessage({id:P,count:g,size:_,source:T,mode:x,filter:w},[T.buffer])})}function f(g){var _=g.data;self.ready.then(function(y){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);c(y,y.exports[_.mode],x,_.count,_.size,_.source,y.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(g){m(g)},decodeVertexBuffer:function(g,_,y,x,w){c(r,r.exports.meshopt_decodeVertexBuffer,g,_,y,x,r.exports[l[w]])},decodeIndexBuffer:function(g,_,y,x){c(r,r.exports.meshopt_decodeIndexBuffer,g,_,y,x)},decodeIndexSequence:function(g,_,y,x){c(r,r.exports.meshopt_decodeIndexSequence,g,_,y,x)},decodeGltfBuffer:function(g,_,y,x,w,A){c(r,r.exports[h[w]],g,_,y,x,r.exports[l[A]])},decodeGltfBufferAsync:function(g,_,y,x,w){return u.length>0?v(g,_,y,h[x],l[w]):a.then(function(){var A=new Uint8Array(g*_);return c(r,r.exports[h[x]],A,g,_,y,r.exports[l[w]]),A})}}})();async function hd(){let n=Uint8Array.from(atob((window.__P||[]).join("")),r=>r.charCodeAt(0));window.__P=null;let e=new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t=new DataView(e.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=4+t;return await Ho.ready,i.lire=r=>{let[a,o]=i.bins[r];return e.subarray(s+a,s+a+o)},i.maille=r=>{let[a,o,c,l,h,u]=i.mailles[r],d=new Uint8Array(c*16),p=new Uint8Array(u*4);return Ho.decodeVertexBuffer(d,c,16,e.subarray(s+a,s+a+o)),Ho.decodeIndexBuffer(p,u,4,e.subarray(s+l,s+l+h)),{v:d.buffer,i:new Uint32Array(p.buffer)}},i}var yl=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n}),Ml=n=>window.__T&&window.__T[n]||"tex/"+n+".webp";var ud=`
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

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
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

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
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

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir, bentNormal, roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

		#ifdef USE_RETROREFLECTION

			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

				#ifdef ENVMAP_TYPE_PMREM

				  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

					return getIBLRetroRadiance( viewDir, bentNormal, roughness );

				#else

					return vec3( 0.0 );

				#endif

			}

		#endif

	#endif

#endif
`;var es=10;qe.shadowmap_pars_fragment=`uniform float uFrS;
`+qe.shadowmap_pars_fragment.replaceAll("interleavedGradientNoise( gl_FragCoord.xy )","interleavedGradientNoise( gl_FragCoord.xy + uFrS )");var ft={uFrS:{value:0},uCj:{value:new De(1,.985,.96)},uCs:{value:new De(1,.86,.68)},uCe:{value:new De(1,.87,.72)},uW:{value:new Ye(1,1,0,0)},uM:{value:new Ye(1,1,1,1)},uMv:{value:new Ye(1,1,1,1)},uLm:{value:null},uRef:{value:null},uRm:{value:new Ke},uReG:{value:0},uReL:{value:9},uLP:{value:Array.from({length:es},()=>new Ye)},uLC:{value:Array.from({length:es},()=>new Ye(0,0,0,-1))}},Rb=ud.replace("vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );",`vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
#ifdef CUIT
 envMapColor.rgb=vec3(0.);
#endif`).replace("reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );",`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
#ifdef BOITE
 vec3 a_=(uBx-vWP)/reflectVec, b_=(uBn-vWP)/reflectVec, m_=max(a_,b_); float k_=max(.0,min(min(m_.x,m_.y),m_.z)); vec3 rp_=vWP+reflectVec*k_-uPr; reflectVec=normalize(mix(rp_,reflectVec,roughness*roughness*.5));
#endif`),Cb=`
uniform vec4 uW,uM,uMv; uniform vec3 uCj,uCs,uCe; uniform vec4 uLP[${es}]; uniform vec4 uLC[${es}];
uniform vec3 uBo,uBn,uBx,uPr,uMo; uniform float uRo,uEx,uKi; varying vec3 vWP;
vec3 cuit(vec4 t,vec4 m){ t=t*t*m; return t.x*uW.x*uCj+t.y*uW.y*uCj*uBo+t.z*uW.z*uCs*uBo+t.w*(uW.w*uCe+uEx*vec3(1.,.985,.96))*mix(vec3(1.),uBo,.45); }
vec3 lampes(vec3 n){ vec3 s=vec3(0.); for(int i=0;i<${es};i++){ if(abs(uLC[i].w-uRo)>.5) continue; vec3 d=uLP[i].xyz-vWP; float r2=dot(d,d); float c=dot(n,d)/sqrt(r2+1e-4); s+=uLC[i].rgb*uLP[i].w*(max(c*.82+.18,0.)/(r2+.12)+.075); } return s; }
`,Sl=`
uniform float uTy,uRu; uniform vec3 uC1,uC2; uniform vec4 uPa; uniform sampler2D uTex; varying vec2 vM; float gH=0.; float gR=0.;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
vec2 h2(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float trait(float d,float w,float fw){ return 1.-smoothstep(w-fw,w+fw,d); }
vec3 motif(){ vec2 p=vM; vec3 c=uC1; vec2 fw2=fwidth(p); float fw=max(fw2.x,fw2.y)*.75+1e-5;
 if(uTy<.5){ gH=(n2(p*140.)+n2(p*310.)*.6)*.00016*(1.-smoothstep(.002,.009,fw)); }
 else if(uTy<1.5){ float k=smoothstep(uPa.x-fw,uPa.x+fw,p.y); c=mix(uC2,uC1,k); }
 else if(uTy<2.5){ float u=p.x/uPa.x, d=abs(fract(u*.5)*2.-1.); float w=fw/uPa.x*2.; c=mix(uC1,uC2,mix(smoothstep(.5-w,.5+w,d),.5,smoothstep(.4,1.2,w))); }
 else if(uTy<3.5){ float m=texture2D(uTex,p/uPa.x).r; c=mix(uC1,uC2,m); }
 else if(uTy<4.5){ vec2 q=uPa.y>.5?vec2(p.x/4.46,p.y/2.5):vec2(.2385+fract(p.x/uPa.x)*.3594,p.y/2.5); vec3 b=textureGrad(uTex,q,dFdx(p)/vec2(4.46,2.5),dFdy(p)/vec2(4.46,2.5)).rgb; c=pow(b,vec3(2.2))*uC1*1.12; }
 else if(uTy<5.5){ float u=p.x/uPa.x, i=floor(u), f=fract(u); float g=texture2D(uTex,vec2(p.x*.9+h1(vec2(i,3.))*7.,p.y*.9+h1(vec2(i,9.))*5.)).r; vec3 b=mix(uC2,uC1,clamp((g-.5)*1.6+.5+(h1(vec2(i,1.))-.5)*.25,0.,1.)); float w=fw/uPa.x; float e=smoothstep(.60-w,.66+w,f); float bi=smoothstep(.0,.05+w,f)*(1.-smoothstep(.60,.665,f)*.5); float loin=smoothstep(.35,1.,w); c=mix(b*mix(.72,1.,bi),vec3(.028,.024,.02),e); c=mix(c,b*.62,loin); gR=e*.4; }
 else if(uTy<6.5||uTy>12.5&&uTy<13.2){ vec2 s=uPa.xy; vec2 q=p/s; q.x+=uPa.w*mod(floor(q.y),2.); vec2 i=floor(q),f=fract(q); vec2 d=min(f,1.-f)*s; float m=min(d.x,d.y); float j=trait(m,uPa.z*.5,fw*.7); float loin=smoothstep(.25,.8,fw/min(s.x,s.y)); float r=h1(i);
   if(uTy>12.5){ vec3 t=uC1*mix(.70,1.24,r); t=mix(t,t*vec3(1.05,1.02,.93),h1(i+7.)); t*=mix(.84,1.,smoothstep(0.,.022,m)); float w=n2(p*38.+r*17.); t*=.93+.14*w; vec2 tl=h2(i+3.)-.5; gH=(dot(f-.5,tl)*.0052+w*.0011-(1.-smoothstep(0.,.010,m))*.0012)*(1.-loin); gR=-.20+.16*h1(i+5.); c=mix(t,uC2,j*(1.-loin*.6)); }
   else { float w=n2(p*7.+r*9.)*.6+n2(p*31.)*.4; c=mix(uC1*(.95+.05*r)*(.95+.10*w),uC2,j*(1.-loin*.75)); gR+=(w-.5)*.14; gH=-(1.-smoothstep(0.,uPa.z,m))*.0009*(1.-loin); gR=j*.4; } }
 else if(uTy<7.5){ float a=uPa.y, ca=cos(a), sa=sin(a); vec2 q=mat2(ca,-sa,sa,ca)*p/uPa.x; float g=texture2D(uTex,q).r; float t=clamp((g-.5)*1.95+.5,0.,1.); c=mix(uC2,uC1,t); c*=.52+.48*smoothstep(.0,.30,t); gH=t*.00055; gR=(.5-t)*.20+(n2(p*1.7)-.5)*.10; }
 else if(uTy<8.5){ vec2 q=p/uPa.x, i=floor(q), f=fract(q); float k=mod(i.x+i.y,2.); vec2 d=min(f,1.-f)*uPa.x; float m=min(d.x,d.y); float w=n2(p*5.)*.5+n2(p*17.+4.)*.3+n2(p*60.)*.2; c=mix(uC1,uC2,k)*(.88+.22*w)*(.96+.06*h1(i)); float loin=smoothstep(.25,.9,fw/uPa.x); c=mix(c,mix(uC1,uC2,.5)*.6,trait(m,uPa.z*.5,fw*.7)*.6*(1.-loin)); }
 else if(uTy<9.5){ vec2 r=vec2(1.,1.7320508), q=p/uPa.x; vec2 h=r*.5, a=mod(q,r)-h, b=mod(q-h,r)-h; vec2 g=dot(a,a)<dot(b,b)?a:b; vec2 i=q-g; vec2 ag=abs(g); float m=(.5-max(dot(ag,normalize(r)),ag.x))*uPa.x; float k=h1(floor(i*8.+.5)); float w=n2(p*22.+k*9.); vec3 t=uC1*mix(.74,1.22,k); t=mix(t,t*vec3(1.08,.94,.84),h1(floor(i*8.+.5)+5.)); t*=.88+.22*w; float loin=smoothstep(.2,.8,fw/uPa.x); c=mix(t,uC2,trait(m,uPa.z*.5,fw*.7)*(1.-loin*.7)); gH=(smoothstep(0.,.008,m)*.0008+w*.0004)*(1.-loin); }
 else if(uTy<10.5){ c=uC1*(.97+.05*n2(p*3.)); for(int l=0;l<3;l++){ float s=uPa.x*(l==0?1.:l==1?.55:.27); vec2 q=p/s+float(l)*17.3, i=floor(q), f=fract(q); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)), o=h2(i+g+float(l)*31.); vec2 d=g+o*.8+.1-f; float an=h1(i+g+2.)*6.28; d=mat2(cos(an),-sin(an),sin(an),cos(an))*d; d.x*=1.+h1(i+g+5.)*.9; float rr=.10+.24*h1(i+g+9.); float dd=max(abs(d.x)+abs(d.y)*.45,abs(d.y)+abs(d.x)*.35); float k=1.-smoothstep(rr-fw/s,rr+fw/s,dd); float z=h1(i+g+13.); vec3 t=z<.35?uC2:z<.55?vec3(.25,.28,.24):z<.78?vec3(.62,.56,.47):vec3(.90,.88,.84); c=mix(c,t,k*step(.28,h1(i+g+21.))*(1.-smoothstep(.5,1.4,fw/s))); } } }
 else if(uTy<11.5){ float g=texture2D(uTex,p/uPa.x).r; float w=n2(p*.8)*.6+n2(p*2.3)*.4; c=mix(uC2,uC1,clamp((g-.5)*1.3+w*.7+.15,0.,1.)); gR=(w-.5)*.22+(.5-g)*.12; }
 else if(uTy<13.5){ float g=texture2D(uTex,p/uPa.x).r; c=mix(uC2,uC1,clamp(g*1.15-.05,0.,1.)); gH=g*.0035; }
 else if(uTy<14.5){ float g=texture2D(uTex,p/uPa.x).r; float w=n2(p*4.1)*.6+n2(p*9.7)*.4; c=mix(uC2,uC1,smoothstep(.12,.92,g+(w-.5)*.22)); gH=g*.012; gR=(.5-g)*.1; }
 else if(uTy<15.5||uTy>16.5&&uTy<17.5){ float a=n2(p*1.1+3.)*.5+n2(p*2.7)*.3+n2(p*6.3+9.)*.2; float b=n2(p*vec2(9.,22.)+a*3.)*.6+n2(p*vec2(31.,17.))*.4; vec3 t=uC1; if(uTy>16.5){ vec2 q=vec2((p.x-uPa.z)/uPa.x,p.y); float hr=uPa.x; float d=q.y<uPa.y-hr?abs(p.x-uPa.z)-hr:length(vec2(p.x-uPa.z,p.y-(uPa.y-hr)))-hr; t=mix(uC2,uC1,smoothstep(-.012,.012,d+(b-.5)*.012)); } c=t*(.80+.34*a+.10*(b-.5)); c=mix(c,vec3(dot(c,vec3(.33)))*1.25,.10*smoothstep(.45,.75,a)); gH=(a*.0022+b*.0007)*(1.-smoothstep(.004,.02,fw)); gR=(b-.5)*.08; }
 else if(uTy<16.75){ vec2 q=vec2((p.x-uPa.z)/uPa.x+.5,p.y/uPa.y); vec4 t=texture2D(uTex,q); float in_=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.); float w=n2(p*5.)*.5+n2(p*23.)*.5; c=mix(uC1,pow(t.rgb/max(t.a,.02),vec3(2.2))*(.86+.24*w),t.a*in_*.94); }
 else { vec2 s=uPa.xy; vec2 q=p/s; q.x+=.5*mod(floor(q.y),2.)+.13*h1(vec2(floor(q.y),3.)); vec2 i=floor(q),f=fract(q); vec2 d=min(f,1.-f)*s; float m=min(d.x,d.y); float loin=smoothstep(.25,.8,fw/min(s.x,s.y)); float r=h1(i); vec2 o=p+h2(i)*7.; float v=n2(o*vec2(2.2,9.))*.5+n2(o*vec2(5.,23.))*.3+n2(o*31.)*.2; float tr=smoothstep(.72,.80,n2(o*vec2(26.,60.)))*smoothstep(.4,.7,n2(o*4.)); c=mix(uC2,uC1,clamp(.25+v*.95+(r-.5)*.30,0.,1.))*(1.-tr*.22*(1.-loin)); float j=trait(m,uPa.z*.5,fw*.7); c=mix(c,uC2*.80,j*(1.-loin*.7)); gH=-(1.-smoothstep(0.,uPa.z*1.4,m))*.0010*(1.-loin)-tr*.0006; gR=(v-.5)*.16+j*.3; }
 return c; }
`,El=`
#include <normal_fragment_maps>
{ vec2 dH=vec2(dFdx(gH),dFdy(gH)); vec3 sx=dFdx(vViewPosition)*-1., sy=dFdy(vViewPosition)*-1.; vec3 R1=cross(sy,normal), R2=cross(normal,sx); float dt=dot(sx,R1)*faceDirection; vec3 gr=sign(dt)*(dH.x*R1+dH.y*R2); normal=normalize(abs(dt)*normal-gr); }
`,Pb=`
#include <lights_fragment_maps>
{ vec3 nM=normalize((vec4(normal,0.)*viewMatrix).xyz);
#ifdef COQUE
 irradiance+=PI*cuit(texture2D(uLm,vLm),uM)*uOc;
#ifdef REFL
 if(uReG>.5&&uReK>.01){ vec4 rc=uRm*vec4(vWP+vec3(nM.x,0.,nM.z)*.35,1.); vec2 ru=rc.xy/rc.w; float ro=material.roughness; float lo=max(0.,ro*uReL*.62-.35); float e_=exp2(lo-uReL)*.9; vec3 rr=textureLod(uRef,ru,lo).rgb*2.+textureLod(uRef,ru+vec2(0.,e_),lo).rgb+textureLod(uRef,ru-vec2(0.,e_),lo).rgb+textureLod(uRef,ru+vec2(e_,0.),lo).rgb+textureLod(uRef,ru-vec2(e_,0.),lo).rgb; vec2 b_=smoothstep(vec2(0.),vec2(.06),ru)*smoothstep(vec2(0.),vec2(.06),1.-ru); radiance=mix(radiance,min(rr/6.,vec3(30.)),uReK*b_.x*b_.y); }
#endif
#endif
#ifdef EQUIP
 irradiance+=PI*cuit(vLum,uMv)*uOc;
#endif
#ifdef MEUBLE

#ifdef USE_ENVMAP
 iblIrradiance=mix(iblIrradiance,PI*uMo*envMapIntensity,.45*step(1e-6,uMo.g)); if(metalness<.5&&uMo.g>1e-6) radiance=min(radiance,uMo*mix(26.,3.2,smoothstep(.12,.42,material.roughness)));
#endif
 iblIrradiance*=mix(.10,1.,vAo)*uKi; radiance*=vAo; irradiance+=PI*lampes(nM)*mix(.45,1.,vAo);
#else
 irradiance+=PI*lampes(nM);
#endif
}`;function wl(){return{uBo:{value:new De(1,1,1)},uBn:{value:new U},uBx:{value:new U},uPr:{value:new U},uRo:{value:0},uEx:{value:0},uKi:{value:1},uMo:{value:new De(0,0,0)}}}function Al(n,e,t,i,s,r,a={}){n.defines={...n.defines||{},STANDARD:"",...t},n.userData.u=a;let o=Object.keys(t).join()+(r.cle||"");return n.onBeforeCompile=c=>{Object.assign(c.uniforms,ft,e,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+i).replace("#include <project_vertex>",`#include <project_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;`+s);let l=c.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Cb+Rb).replace("#include <lights_fragment_maps>",Pb);c.fragmentShader=r(l)},n.customProgramCacheKey=()=>o,n}var Vo=new Ti(new Uint8Array([128,128,128,255]),1,1);Vo.needsUpdate=!0;function Wo(n,{rough:e=.9,refl:t=0}={}){let i={uTy:{value:0},uC1:{value:new De("#EDECE8")},uC2:{value:new De("#fff")},uPa:{value:new Ye},uTex:{value:Vo},uOc:{value:1},uSel:{value:0},uRu:{value:e},uReK:{value:t}},s=new Yi({roughness:e,metalness:0,envMapIntensity:1}),r=a=>a.replace("#include <common>",`#include <common>
uniform sampler2D uLm; uniform float uOc,uSel; varying vec2 vLm;
#ifdef REFL
uniform sampler2D uRef; uniform mat4 uRm; uniform float uReG,uReL,uReK;
#endif
`+Sl).replace("#include <map_fragment>","diffuseColor.rgb=motif();").replace("#include <normal_fragment_maps>",El).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(uRu+gR,.05,1.);").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.10,.17,.80)*max(1.,dot(gl_FragColor.rgb,vec3(.4))*2.),uSel);`);return r.cle="c1",Al(s,n,{COQUE:"",CUIT:"",BOITE:"",...t?{REFL:""}:{}},"attribute vec2 lm; varying vec2 vLm; varying vec2 vM;","vLm=lm; vM=uv;",r,i)}function dd(n,e,t=0,i=null){let s=new Yi(e),r=a=>a.replace("#include <common>",`#include <common>
varying vec4 vLum; varying vec3 vNE; uniform float uOc,uGn; uniform vec3 uC3; uniform sampler2D uTx; float gH=0.; float gG=.5; float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }`).replace("#include <map_fragment>","{ vec3 an=abs(vNE); vec2 q=an.y>.6?vec2(vWP.z,vWP.x):vec2(vWP.x+vWP.z,vWP.y); if(uGn>.5&&uGn<1.5){ float g=clamp((texture2D(uTx,q*.9+floor(q.x*7.)*.37).r-.5)*1.62+.5,0.,1.); diffuseColor.rgb=mix(uC3,diffuseColor.rgb,g); gG=g; gH=g*.0003; } else if(uGn>1.5){ if(an.y>.6) q=vWP.xz; vec3 b=diffuseColor.rgb; float fw=max(fwidth(q.x),fwidth(q.y)); for(int l=0;l<3;l++){ float s=l==0?.030:l==1?.017:.009; vec2 p=q/s+float(l)*17.3,i=floor(p),f=fract(p); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 k=i+vec2(float(x),float(y)); vec2 d=vec2(float(x),float(y))+vec2(hh(k+1.),hh(k+2.))*.8+.1-f; float an2=hh(k+3.)*6.28; d=mat2(cos(an2),-sin(an2),sin(an2),cos(an2))*d; float rr=.08+.22*hh(k+4.); float dd=max(abs(d.x)+abs(d.y)*.45,abs(d.y)+abs(d.x)*.35); float z=hh(k+5.); vec3 t=z<.38?uC3:z<.62?vec3(.21,.25,.16):z<.8?vec3(.50,.36,.22):vec3(.80,.74,.62); b=mix(b,t,(1.-smoothstep(rr-fw/s,rr+fw/s,dd))*step(.42,hh(k+6.))*(1.-smoothstep(.5,1.4,fw/s))); } } diffuseColor.rgb=b; } }").replace("#include <normal_fragment_maps>",El).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(roughness+(.5-gG)*.22,.04,1.);");return r.cle="e2",Al(s,n,{EQUIP:"",CUIT:"",BOITE:""},"attribute vec4 lum; varying vec4 vLum; varying vec3 vNE;","vLum=lum; vNE=normal;",r,{uOc:{value:1},uGn:{value:t},uC3:{value:new De(e.c3||"#5a3b24")},uTx:{value:i||Vo}})}function Bi(n,e,{tex:t=null,ech:i=1,c2:s=null,genre:r=0,rel:a=0}={}){let o={uTx:{value:t||Vo},uEc:{value:i},uCb:{value:new De(s||e.color||"#fff")},uGe:{value:r},uRel:{value:a},uPt:{value:new Ye(0,0,1,1)}},c=new Yi(e),l=h=>h.replace("#include <common>",`#include <common>
uniform sampler2D uTx; uniform float uEc,uGe,uRel; uniform vec3 uCb; uniform vec4 uPt; varying float vAo; varying vec2 vM; float gH=0.; float gG=.5;`).replace("#include <map_fragment>","{ if(uGe>.5&&uGe<1.5){ float g=texture2D(uTx,vM*uEc).r; float g2=texture2D(uTx,vM.yx*uEc*.21+.37).r,g3=texture2D(uTx,vM*uEc*.055+.11).r; float bc=step(.004,uRel); diffuseColor.rgb*=mix((.72+.56*g)*(.86+.28*g2)*(.95+.10*g3),.80+.42*g,bc); gH=g*uRel+(g2-.5)*uRel*.35*(1.-bc); } else if(uGe>1.5&&uGe<2.5){ float g=clamp((texture2D(uTx,vM*uEc).r-.5)*1.62+.5,0.,1.); diffuseColor.rgb=mix(uCb,diffuseColor.rgb,g); gG=g; gH=g*uRel; } else if(uGe>3.5){ vec4 t=texture2D(uTx,vM*uEc); diffuseColor.rgb*=t.rgb/max(t.a,.12)*mix(.78,1.,t.a); diffuseColor.a=mix(1.,t.a,clamp(1.6-length(fwidth(vM))*uEc*1.6,0.,1.)); } else if(uGe>2.5){ vec2 q=(vWP.xz-uPt.xy); vec4 t=texture2D(uTx,vM); diffuseColor.rgb=t.rgb; } }").replace("#include <normal_fragment_maps>",El).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(roughness+(.5-gG)*.26,.04,1.);").replace("#include <opaque_fragment>",`if(uGe>.5&&uGe<1.5){ float nv=1.-abs(dot(normal,normalize(vViewPosition))); outgoingLight+=diffuseColor.rgb*irradianceMoy*.34*nv*nv*nv*vAo; }
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 vec3 irradianceMoy=reflectedLight.indirectDiffuse/max(diffuseColor.rgb,vec3(.02));`);return l.cle="m1",Al(c,n,{MEUBLE:""},"attribute float ao; varying float vAo; varying vec2 vM;","vAo=ao; vM=uv;",l,o)}var Db="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",Tl="float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }",Rl="uniform highp sampler2D tD; uniform mat4 uPi,uP; vec3 pv(vec2 q){ float d=texture2D(tD,q).r; vec4 p=uPi*vec4(vec3(q,d)*2.-1.,1.); return p.xyz/p.w; }",ks=(n,e)=>new qt({vertexShader:Db,fragmentShader:n,uniforms:e,depthTest:!1,depthWrite:!1,blending:fn,toneMapped:!1}),qo=class{constructor(e){this.M=e,this.r=e.r;let t=i=>({value:i});this.cam=new Oi(-1,1,1,-1,0,1),this.q=new tt(new Ri(2,2)),this.q.frustumCulled=!1,this.s=new Ni,this.s.add(this.q),this.n=0,this.fl=this.r.extensions.has("EXT_color_buffer_float"),this.niv=e.mobile?2:3,this.em=e.mobile?.74:1,this.jeux={},this.actif="",this.tenu=0,this.t=[],this.mAO=ks(`${Tl}${Rl} varying vec2 u; uniform vec2 px; uniform float fr,ra; void main(){ vec3 p=pv(u); if(-p.z>40.){ gl_FragColor=vec4(1.); return; } vec3 a=pv(u+vec2(px.x,0.))-p,b=p-pv(u-vec2(px.x,0.)),c=pv(u+vec2(0.,px.y))-p,d=p-pv(u-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d)); vec3 V=normalize(-p); float rn=ign(gl_FragCoord.xy+5.588*fr), rs=fract(rn*7.13+fr*.618); float rayon=clamp(ra*uP[1][1]*.5/-p.z,px.y*3.,.34); float oc=0.;
   for(int i=0;i<3;i++){ float an=(float(i)+rn)*1.0471976; vec2 di=vec2(cos(an)*px.x/px.y,sin(an)); for(int s=0;s<2;s++){ float h=0.; vec2 e=s==0?di:-di; for(int k=0;k<4;k++){ float t=(float(k)+.35+rs*.65)*.25; vec3 q=pv(u+e*rayon*t*t)-p; float l=length(q)+1e-4; float ho=dot(q,n)/l; h=max(h,(ho-.07)*smoothstep(1.,.25,l/ra)); } oc+=max(h,0.); } }
   gl_FragColor=vec4(clamp(1.-oc/6.*1.25,0.,1.)); }`,{tD:t(null),uPi:t(new Ke),uP:t(new Ke),px:t(new ke),fr:t(0),ra:t(.55)}),this.mVo=ks(`${Tl}${Rl} varying vec2 u; uniform highp sampler2DShadow tS; uniform mat4 uSm,uCw; uniform vec3 uSd,uSc; uniform float fr; void main(){ vec3 p=pv(u); float L=min(length(p),9.5); vec3 o=uCw[3].xyz, d=normalize((uCw*vec4(p,0.)).xyz); float pas=L/22., t=pas*ign(gl_FragCoord.xy+5.588*fr), s=0.; for(int i=0;i<22;i++){ vec3 w=o+d*t; if(w.x>-.1&&w.x<11.98&&w.z>-.1&&w.z<8.4&&w.y>0.&&w.y<2.5){ vec4 c=uSm*vec4(w,1.); c.xyz/=c.w; if(all(greaterThan(c.xy,vec2(0.)))&&all(lessThan(c.xy,vec2(1.)))) s+=texture(tS,vec3(c.xy,c.z-.0006)); } t+=pas; } float mu=dot(d,uSd); float g=.62, ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.30+.16; gl_FragColor=vec4(uSc*s*pas*ph,1.); }`,{tD:t(null),uPi:t(new Ke),uP:t(new Ke),tS:t(null),uSm:t(new Ke),uCw:t(new Ke),uSd:t(new U),uSc:t(new De),fr:t(0)}),this.mCo=ks(`${Rl} varying vec2 u; uniform sampler2D tC,tA,tV,tH; uniform vec2 pa; uniform float kA,kV,kN; float lz(vec2 q){ vec4 p=uPi*vec4(0.,0.,texture2D(tD,q).r*2.-1.,1.); return -p.z/p.w; } void main(){ vec3 c=texture2D(tC,u).rgb; c=min(c,vec3(60.)); float z=lz(u); float a=0.,w=0.; vec3 f=vec3(0.); for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec2 q=u+vec2(float(i),float(j))*pa; float k=exp(-abs(lz(q)-z)*22./max(z,.3))*(1.-.12*float(i*i+j*j)*.5)+1e-4; a+=texture2D(tA,q).r*k; f+=texture2D(tV,q).rgb*k; w+=k; } a/=w; f/=w; c*=mix(vec3(1.),mix(vec3(a),vec3(1.),c/(max(c.r,max(c.g,c.b))+1e-4)*(1.-a)*.35),kA); c+=f*kV; gl_FragColor=vec4(kN<1.?mix(texture2D(tH,u).rgb,c,kN):c,1.); }`,{tD:t(null),uPi:t(new Ke),uP:t(new Ke),tC:t(null),tA:t(null),tV:t(null),tH:t(null),pa:t(new ke),kA:t(.62),kV:t(0),kN:t(1)}),this.mDn=ks("varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,u).rgb*4.; c+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb; gl_FragColor=vec4(min(c/8.,vec3(40.)),1.); }",{t:t(null),px:t(new ke)}),this.mUp=ks("varying vec2 u; uniform sampler2D t,b; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.7854; c+=texture2D(t,u+vec2(cos(a),sin(a))*px*1.4).rgb; } gl_FragColor=vec4(mix(texture2D(b,u).rgb,c/8.,.62),1.); }",{t:t(null),b:t(null),px:t(new ke)}),this.mFi=ks(`${Tl} varying vec2 u; uniform sampler2D t,b; uniform float ex,kB,kG,tps,sh; uniform vec2 re;
   // courbe filmique : \xE9paule douce pour les hautes lumi\xE8res, pied l\xE9g\xE8rement creus\xE9, teintes des peintures pr\xE9serv\xE9es
   vec3 filmique(vec3 c){ float l=dot(c,vec3(.2126,.7152,.0722)); float k=(l+.020)/(l+.030); c*=k; c=mix(vec3(l*k),c,1.06); float p=max(c.r,max(c.g,c.b)); const float s=.66; if(p<s) return c; float d=1.-s; float n=1.-d*d/(p+d-s); c*=n/p; float g=1.-1./(.13*(p-n)+1.); return mix(c,vec3(n),g); }
   void main(){ vec3 c=texture2D(t,u).rgb; if(sh>0.){ vec2 q=1./re; vec3 a=texture2D(t,u+vec2(q.x,0.)).rgb,b1=texture2D(t,u-vec2(q.x,0.)).rgb,d1=texture2D(t,u+vec2(0.,q.y)).rgb,e1=texture2D(t,u-vec2(0.,q.y)).rgb; vec3 mn=min(c,min(min(a,b1),min(d1,e1))),mx=max(c,max(max(a,b1),max(d1,e1))); c=clamp(c+(c-(a+b1+d1+e1)*.25)*sh,mn,mx); } c=mix(c,texture2D(b,u).rgb,kB)*ex; vec2 v=(u-.5)*vec2(min(re.x/re.y,1.5),1.); c*=1.-kG*smoothstep(.25,1.1,dot(v,v)*1.7); c=filmique(c); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(ign(gl_FragCoord.xy+tps)-.5)/255.*1.6; gl_FragColor=vec4(c,1.); }`,{t:t(null),b:t(null),ex:t(1),kB:t(.045),kG:t(.1),tps:t(0),sh:t(0),re:t(new ke(1,1))}),this.vc=new Nt,this.vc.matrixAutoUpdate=!1,this.vide=new Ti(new Uint8Array([255,255,255,255]),1,1),this.vide.needsUpdate=!0,this.noir=new Ti(new Uint8Array([0,0,0,255]),1,1),this.noir.needsUpdate=!0,this.fru=new Xi,this.mir=new Map}rt(e,t,i={}){return new Ut(Math.max(2,Math.round(e)),Math.max(2,Math.round(t)),{type:Xt,depthBuffer:!1,minFilter:Et,magFilter:Et,...i})}taille(e){let t=this.r.getDrawingBufferSize(new ke);if(this.W!==t.x||this.H!==t.y||this.emJ!==this.em){for(let s of Object.values(this.jeux)){for(let r of["rS","rA","rV","a0","a1","rF"])s[r].dispose();s.bl.forEach(r=>r.forEach(a=>a.dispose()))}this.jeux={},this.actif="",this.W=t.x,this.H=t.y,this.emJ=this.em}let i=e?"m":"f";if(this.actif!==i){if(!this.jeux[i]){let s=e?this.em:1,r=Math.round(t.x*s),a=Math.round(t.y*s),o=e||this.M.mobile,c=new Ui(r,a,pi),l=e?{}:{type:this.fl&&!o?oi:Xt,minFilter:St,magFilter:St},h={w:r,h:a,rS:this.rt(r,a,{depthBuffer:!0,samples:this.M.mobile&&!e?0:4,depthTexture:c}),rA:this.rt(r/2,a/2,{type:ti}),rV:this.rt(r/2,a/2),a0:this.rt(r,a,l),a1:this.rt(r,a,l),rF:this.rt(r*.5,a*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:fi,samples:0}),bl:[]},u=r,d=a;for(let p=0;p<6&&Math.min(u,d)>12;p++)u/=2,d/=2,h.bl.push([this.rt(u,d),this.rt(u,d)]);this.jeux[i]=h}Object.assign(this,this.jeux[i]),this.actif=i,this.n=0}}passe(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.s,this.cam)}miroir(e,t,i,s,r,a){let o=this.vc,c=new U().setFromMatrixPosition(e.matrixWorld);if(c.clone().sub(t).dot(i)<=.005)return!1;let h=b=>b.sub(i.clone().multiplyScalar(2*b.clone().sub(t).dot(i))),u=e.getWorldDirection(new U),d=new U(0,1,0).transformDirection(e.matrixWorld),p=h(c.clone()),m=h(c.clone().add(u));o.position.copy(p),o.up.copy(d.reflect(i)),o.matrixWorldAutoUpdate=!1,o.updateMatrix(),o.matrixWorld.copy(o.matrix),o.lookAt(m),o.updateMatrix(),o.matrixWorld.copy(o.matrix),o.matrixWorldInverse.copy(o.matrixWorld).invert(),o.projectionMatrix.copy(e.projectionMatrix);let v=new Ke().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),f=new Ft().setFromNormalAndCoplanarPoint(i,t).applyMatrix4(o.matrixWorldInverse),g=new Ye(f.normal.x,f.normal.y,f.normal.z,f.constant),_=o.projectionMatrix,y=_.elements,x=new Ye((Math.sign(g.x)+y[8])/y[0],(Math.sign(g.y)+y[9])/y[5],-1,(1+y[10])/y[14]);g.multiplyScalar(2/g.dot(x)),y[2]=g.x,y[6]=g.y,y[10]=g.z+1-.004,y[14]=g.w,o.projectionMatrixInverse.copy(_).invert(),o.matrixWorldAutoUpdate=!1;let w=ft.uReG.value;ft.uReG.value=0,r&&r();let A=this.r.shadowMap.needsUpdate;return this.r.setRenderTarget(s),this.r.clear(),this.r.render(this.M.s,o),A&&(this.r.shadowMap.needsUpdate=!1),a&&a(),ft.uReG.value=w,v}miroirs(){let e=[],t=this.M.cam;this.fru.setFromProjectionMatrix(new Ke().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let i=new U().setFromMatrixPosition(t.matrixWorld),s=[...this.M.items.values()].map(o=>o.miroir).filter(Boolean);this.M.miroirSdb&&s.push(this.M.miroirSdb);for(let o of s){let c=o.material.uniforms;if(!c||!c.tM)continue;o.geometry.boundingSphere||o.geometry.computeBoundingSphere();let l=o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld),h=(o.userData.n||new U(0,0,1)).clone().transformDirection(o.matrixWorld),u=l.center.distanceTo(i);if(!this.fru.intersectsSphere(l)||i.clone().sub(l.center).dot(h)<.02||u>9)continue;let d=this.M.pieceDe(i.x,i.z),p=this.M.pieceDe(l.center.x+h.x*.1,l.center.z+h.z*.1);e.push([u+(d===p?0:20),o,h])}e.sort((o,c)=>o[0]-c[0]);let r=this.niv>=3||this.n>0?2:1,a=new Set;for(let[,o,c]of e.slice(0,r)){let l=new U;o.geometry.boundingBox||o.geometry.computeBoundingBox();let h=o.geometry.boundingBox,u=o.userData.n||new U(0,0,1);l.set(u.x>0?h.max.x:u.x<0?h.min.x:(h.min.x+h.max.x)/2,(h.min.y+h.max.y)/2,u.z>0?h.max.z:u.z<0?h.min.z:(h.min.z+h.max.z)/2).applyMatrix4(o.matrixWorld);let d=o.uuid+this.actif,p=this.mir.get(d),m=Math.round(this.w*(this.niv>=2?.6:.4)),v=Math.round(this.h*(this.niv>=2?.6:.4));(!p||p.width!==m||p.height!==v)&&(p&&p.dispose(),p=this.rt(m,v,{depthBuffer:!0,samples:this.niv>=2?4:0}),this.mir.set(d,p));let f=this.miroir(t,l,c,p,()=>{o.visible=!1},()=>{o.visible=!0});f&&(o.material.uniforms.tM.value=p.texture,o.material.uniforms.uMm.value.copy(f),o.material.uniforms.k.value=1,a.add(o))}for(let o of s)!a.has(o)&&o.material.uniforms&&o.material.uniforms.k&&(o.material.uniforms.k.value=0)}image(e,t,i=null,s=t){let{M:r,r:a}=this,o=t&&this.em<1&&!this.net;this.taille(o),s&&(this.n=0);let c=this.n,l=r.cam,h=c>0||!t||this.fin,u=r.vue==="visite",d=r.mode==="soleil",p=(T,P)=>{let F=1,B=0;for(;T>0;)F/=P,B+=F*(T%P),T=Math.floor(T/P);return B},m=l.projectionMatrix.elements,v=m[8],f=m[9];if(c>0&&(m[8]+=(p(c,2)-.5)*2/this.w,m[9]+=(p(c,3)-.5)*2/this.h),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),d&&h&&this.niv>=2&&u){let T=c*2.39996,P=Math.sqrt(c%24/24)*.17;r.sol.position.copy(r.solP).add(new U(-Math.sin(T)*P*.2,Math.cos(T)*P,Math.sin(T)*P)),a.shadowMap.needsUpdate=!0}else d&&!h&&r.sol.position.copy(r.solP);a.setClearColor(r.fond||"#E9E6DF");let g=a.getClearColor(new De).clone().multiplyScalar(1/e);a.setClearColor(g,1),r.chap.material.color.set("#3A3F41").multiplyScalar(1/e),ft.uFrS.value=c%64*5.588238,u&&this.miroirs();let _=u&&(this.niv>=2||h);if(ft.uReG.value=0,_){let T=Object.values(r.surf).filter(B=>B.kind==="sol"||B.kind==="seuil"),P=T.map(B=>B.mesh.visible),F=this.miroir(l,new U(0,5e-4,0),new U(0,1,0),this.rF,()=>T.forEach(B=>B.mesh.visible=!1),()=>T.forEach((B,I)=>B.mesh.visible=P[I]));F&&(ft.uRef.value=this.rF.texture,ft.uRm.value.copy(F),ft.uReG.value=1,ft.uReL.value=Math.log2(Math.max(this.rF.width,this.rF.height)))}a.setRenderTarget(this.rS),a.clear(),a.render(r.s,l),ft.uReG.value=0;let y=this.rS.depthTexture,x=this.niv>=1||h,w=T=>{T.uniforms.tD.value=y,T.uniforms.uPi.value.copy(l.projectionMatrixInverse),T.uniforms.uP.value.copy(l.projectionMatrix)};x&&(w(this.mAO),this.mAO.uniforms.px.value.set(1/this.w,1/this.h),this.mAO.uniforms.fr.value=c%32,this.passe(this.mAO,this.rA));let A=d&&u&&r.sol.shadow.map&&r.sol.shadow.map.depthTexture&&(this.niv>=2||h);if(A){let T=this.mVo,P=T.uniforms;w(T),P.tS.value=r.sol.shadow.map.depthTexture,P.uSm.value.copy(r.sol.shadow.matrix),P.uCw.value.copy(l.matrixWorld),P.uSd.value.copy(r.solP).sub(r.sol.target.position).normalize(),P.uSc.value.set("#FFE2BC").multiplyScalar(.0125*r.sol.intensity),P.fr.value=c%32,this.passe(T,this.rV)}let b=this.mCo.uniforms;if(w(this.mCo),b.tC.value=this.rS.texture,b.tA.value=x?this.rA.texture:this.vide,b.tV.value=A?this.rV.texture:this.noir,b.kV.value=A?1:0,b.pa.value.set(1/this.rA.width,1/this.rA.height),b.kN.value=1/(c+1),b.tH.value=this.a0.texture,this.passe(this.mCo,this.a1),[this.a0,this.a1]=[this.a1,this.a0],m[8]=v,m[9]=f,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),this.n=c+1,r.mobile&&!o&&!this.net&&c<2&&this.tenu<3){this.tenu++,a.setRenderTarget(null);return}this.tenu=0;let M=this.a0;for(let[T]of this.bl)this.mDn.uniforms.t.value=M.texture,this.mDn.uniforms.px.value.set(.5/T.width,.5/T.height),this.passe(this.mDn,T),M=T;for(let T=this.bl.length-2;T>=0;T--){let P=this.mUp.uniforms;P.t.value=M.texture,P.b.value=this.bl[T][0].texture,P.px.value.set(1/M.width,1/M.height),this.passe(this.mUp,this.bl[T][1]),M=this.bl[T][1]}let C=this.mFi.uniforms;C.t.value=this.a0.texture,C.b.value=M.texture,C.ex.value=e,C.kB.value=u?r.mode==="soir"?.07:.03:.01,C.kG.value=u?.1:0,C.tps.value=c%16,C.sh.value=o?.55:0,C.re.value.set(this.w,this.h),this.passe(this.mFi,i),a.setRenderTarget(null)}mesurer(e,t){if(!t)return this.t.length=0,!1;if(this.t.push(e),this.t.length<30)return!1;let i=[...this.t].sort((r,a)=>r-a)[15];this.t.length=0;let s=this.essai;return s&&(this.essai=null,i>s.m*.9)?(this.em=s.em,this.niv=s.niv,s.quoi==="def"&&this.niv>0?(this.essai={m:s.m,em:this.em,niv:this.niv,quoi:"niv"},this.niv--):this.verrou=!0,!0):i<=23||this.verrou?!1:(this.essai={m:i,em:this.em,niv:this.niv,quoi:this.em>.5?"def":"niv"},this.em>.5?this.em=Math.max(.46,this.em*.8):this.niv>0?this.niv--:(this.verrou=!0,this.essai=null),!0)}},Cl=()=>new qt({uniforms:{tM:{value:null},uMm:{value:new Ke},k:{value:0},f:{value:new De("#8f9494").multiplyScalar(.05)}},vertexShader:"varying vec4 q; uniform mat4 uMm; void main(){ vec4 w=modelMatrix*vec4(position,1.); q=uMm*w; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D tM; uniform float k; uniform vec3 f; varying vec4 q; void main(){ vec3 c=k>.5?texture2D(tM,q.xy/q.w).rgb*vec3(.90,.925,.915):f; gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});var fd=[["Votre moodboard",[["Cr\xE8me","#EAE4D8"],["Terracotta","#C46A4F"],["Sauge-olive","#7F8F6B"],["Brun","#5A3E28"],["Terre dor\xE9e","#C08A5A"]]],["Blancs",[["Blanc","#EDECE8"],["Craie","#F1EBDD"],["Lin","#E6DCCB"],["Coton","#E9E4DC"],["Perle","#DBDCD8"]]],["Naturels",[["Sable","#D9C5A3"],["Argile","#C9AD92"],["Chanvre","#B8A88B"],["Taupe","#9C8B7C"],["Caf\xE9","#6A5344"]]],["Roses et terres",[["Poudre","#E2C6B9"],["P\xEAche","#E0A98A"],["Terracotta","#B8694A"],["Brique","#93452F"],["Prune","#5E3040"]]],["Jaunes",[["Beurre","#F0DFA6"],["Miel","#DDB05C"],["Ocre","#C08A3A"],["Moutarde","#A8802A"]]],["Verts",[["Tilleul","#CBD0AE"],["Sauge","#A3AE93"],["Olive","#7C8058"],["For\xEAt","#42573F"],["Sapin","#25392F"]]],["Bleus",[["Brume","#C7D3D6"],["Ciel","#A5BFCC"],["Orage","#64808F"],["Canard","#1F5560"],["Nuit","#23304A"]]],["Gris et noirs",[["Galet","#BDBBB5"],["Ardoise","#6B7074"],["Anthracite","#3B3E41"],["Encre","#1F2123"]]]],Xo=[{id:"uni",nom:"Peinture unie",t:0,p:[0,0,0,0]},{id:"bas",nom:"Deux couleurs",t:1,p:[1.05,0,0,0],c2:"#A3AE93"},{id:"raies",nom:"Rayures",t:2,p:[.12,0,0,0],c2:"#C9AD92"},{id:"feuilles",nom:"Papier feuillage",t:3,tex:"feuilles",p:[.62,0,0,0],c2:"#7C8058"},{id:"ecailles",nom:"Papier \xE9ventails",t:3,tex:"ecailles",p:[.36,0,0,0],c2:"#C08A3A"},{id:"traits",nom:"Papier petits traits",t:3,tex:"traits",p:[.5,0,0,0],c2:"#6B7074"},{id:"chaux",nom:"Enduit \xE0 la chaux",t:15,p:[0,0,0,0],c1:"#C46A4F"},{id:"arche",nom:"Arche peinte",t:17,p:[.62,1.95,1.25,0],c1:"#EAE4D8",c2:"#C46A4F"},{id:"palmiers",nom:"Fresque de palmiers",t:16,tex:"palmiers",p:[2.6,1.95,1.3,0],c1:"#EAE4D8"},{id:"pierre",nom:"Parement de pierre",t:14,tex:"pierre",p:[1.35,0,0,0],c1:"#E6DAC4",c2:"#9A866B"},{id:"tasseaux",nom:"Tasseaux de bois",t:5,p:[.045,0,0,0],c1:"#B48555",c2:"#7A5230"},{id:"zellige",nom:"Zellige",t:13,p:[.1,.1,.0022,0],c1:"#7C8F78",c2:"#E3DDD0"},{id:"metro",nom:"Carrelage m\xE9tro",t:6,p:[.15,.075,.002,.5],c1:"#EDEBE5",c2:"#C9C5BC"}],Ir=[{id:"hongrie_c",nom:"Point de Hongrie miel",t:7,tex:"chevron",p:[1.6,0,0,0],c1:"#C39A68",c2:"#8D643E",r:.36},{id:"hongrie_m",nom:"Point de Hongrie brun",t:7,tex:"chevron",p:[1.6,0,0,0],c1:"#9C714B",c2:"#67462D",r:.36},{id:"dalle",nom:"Dallage de pierre",t:18,p:[.6,.4,.005,0],c1:"#CFC0A3",c2:"#A48F6E",r:.46},{id:"miel",nom:"Actuel, ch\xEAne miel",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#B9905E",c2:"#80592F",r:.38},{id:"merbau",nom:"Actuel, bois rouge",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#7A3B2A",c2:"#421B13",r:.32},{id:"chene",nom:"Ch\xEAne naturel",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#CBB291",c2:"#9A7E5C",r:.42},{id:"chene_clair",nom:"Ch\xEAne blanchi",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#DDCFB8",c2:"#C0AD92",r:.44},{id:"noyer",nom:"Noyer",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#8A5F3E",c2:"#533622",r:.38},{id:"gris",nom:"Ch\xEAne gris",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#B3A99B",c2:"#857B6E",r:.42},{id:"hongrie",nom:"Point de Hongrie",t:7,tex:"chevron",p:[1.6,0,0,0],c1:"#C7A67C",c2:"#967350",r:.36},{id:"hongrie_f",nom:"Point de Hongrie fonc\xE9",t:7,tex:"chevron",p:[1.6,0,0,0],c1:"#8C6242",c2:"#573A26",r:.34},{id:"baton",nom:"B\xE2ton rompu",t:7,tex:"batons",p:[1.2,.7854,0,0],c1:"#CFB288",c2:"#A5855E",r:.38},{id:"beton",nom:"B\xE9ton cir\xE9",t:11,tex:"beton",p:[2.2,0,0,0],c1:"#B9B5AE",c2:"#8F8B85",r:.34},{id:"carreau",nom:"Carrelage gris 45 cm",t:6,p:[.45,.45,.004,0],c1:"#918F8D",c2:"#66625E",r:.34},{id:"carreau_b",nom:"Carrelage cr\xE8me 60 cm",t:6,p:[.6,.6,.003,0],c1:"#DDD5C6",c2:"#B9AF9E",r:.26},{id:"damier",nom:"Damier",t:8,p:[.3,.3,.002,0],c1:"#E6E0D4",c2:"#3F4543",r:.24},{id:"tomette",nom:"Tomettes",t:9,p:[.17,0,.004,0],c1:"#B0633F",c2:"#C9B7A2",r:.42},{id:"terrazzo",nom:"Terrazzo",t:10,p:[.035,0,0,0],c1:"#E7E1D6",c2:"#B8694A",r:.24},{id:"moquette",nom:"Moquette",t:12,tex:"boucle",p:[.24,0,0,0],c1:"#CBBFAC",c2:"#A4967F",r:.97}],pd=[["Lin","#CDBfA8"],["Cr\xE8me","#E9E1D2"],["Gris perle","#B9B8B3"],["Anthracite","#4A4C4E"],["Terracotta","#A95F42"],["Rouille","#8A4529"],["Moutarde","#BE8D35"],["Sauge","#93A084"],["Olive","#666B45"],["Sapin","#30483B"],["Bleu gris","#7F95A1"],["Nuit","#2C3A55"],["Rose poudr\xE9","#D3AB9C"],["Prune","#5E3040"]],On=[["Ch\xEAne","#C8A478","#A17C50"],["Ch\xEAne clair","#DDC29A","#BF9D70"],["Noyer","#80563A","#4E3220"],["Teck","#A9693B","#794520"],["Noir","#38332F","#201D1B"],["Blanc","#EEEBE4","#E4E0D7"]],md=[{id:"kilim",nom:"Kilim terre"},{id:"kilim2",nom:"Kilim vert"},{id:"uni",nom:"Uni"},{id:"berbere",nom:"Losanges"},{id:"raye",nom:"Ray\xE9"},{id:"bord",nom:"Bordure"},{id:"arcs",nom:"Arcs"}],gd=[["Sauge-olive et bois","#7F8F6B","#80563A","#4A2F1D"],["Sauge-olive","#7F8F6B","#7F8F6B"],["Blanc","#EDEBE6","#EDEBE6"],["Blanc et ch\xEAne","#EDEBE6","#C8A478","#A17C50"],["Terracotta","#B0573D","#EADFCF"],["Olive fonc\xE9","#475639","#475639"],["Vert sapin","#2F4A3D","#80563A","#4A2F1D"],["Cr\xE8me","#E3D7C1","#E3D7C1"],["Bleu nuit","#2B3A52","#C8A478","#A17C50"],["Noir","#2C2D2E","#2C2D2E"]],bd=[["Terrazzo","#E7E1D6","#B8694A",2],["Blanc","#E9E6E0"],["Pierre","#CFC3AE"],["Bois","#B48A5C","#7C5A38",1],["Gris b\xE9ton","#9C9A96"],["Noir","#2A282A"]],jo=[["Olive","#6F7F4E","#D6CFBC"],["Sauge","#8FA07E","#DAD5C6"],["Terracotta","#B5583A","#E0D3C2"],["Cr\xE8me","#E8DFCF","#CFC5B2"],["Blanc","#EDE9E0","#D9D3C6"],["Vert profond","#2F4F40","#C9C5B5"],["Bleu","#4F7488","#D5D6D0"],["Miel","#C8923F","#E2D8C4"],["M\xE9tro blanc","#EDEBE5","#C9C5BC",6],["Noir","#2B2C2C","#8b867d"]];var Ib=(n,e,t)=>new U(n,e,t),Lb=n=>new De(n),zs=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[a,o]=n[s],[c,l]=n[r];o>t!=l>t&&e<(c-a)*(t-o)/(l-o)+a&&(i=!i)}return i},Ko=n=>n.length===4?[[n[0],n[1]],[n[2],n[1]],[n[2],n[3]],[n[0],n[3]]]:Array.from({length:n.length/2},(e,t)=>[n[2*t],n[2*t+1]]),Pl=(n,e,t)=>n.length===4?e>=n[0]&&e<=n[2]&&t>=n[1]&&t<=n[3]:zs(Ko(n),e,t),Fb=n=>{let e=Ko(n);return Math.abs(e.reduce((t,i,s)=>{let r=e[(s+1)%e.length];return t+i[0]*r[1]-r[0]*i[1]},0))/2},Yo=class{hauteur(e,t,i){let s=this.P.rooms[e];if(!s)return 2.4;if(s.niv!=="et"||s.vide)return s.H;let r=this.P.pente;return Math.min(s.H,r.a[0]+r.a[1]*i,r.b[0]+r.b[1]*i)}changerNiveau(e){if(this.niveau===e)return;this.niveau=e;let t=e==="et"?this.P.DX:0;this.ext.position.set(t+3.6,1.55,4.3),this.sol.target.position.set(t+3.6,1,4.2),this.solP.set(t+3.6-16*Math.cos(this.alS)*.94,1+16*Math.sin(this.alS),4.2-16*Math.cos(this.alS)*.34),this.sol.position.copy(this.solP),this.sol.target.updateMatrixWorld(),this.vue==="plan"&&this.modeVue("plan"),this.lampes(),this.r.shadowMap.needsUpdate=!0}constructor(e,t){this.D=t,this.P=t.plan,this.canvas=e;let i=this.mobile=matchMedia("(pointer:coarse)").matches||/[?&]tel\b/.test(location.search),s=this.r=new Bo({canvas:e,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,i?1.75:2)),s.toneMapping=vr,s.shadowMap.enabled=!0,s.shadowMap.type=Kn,s.shadowMap.autoUpdate=!1,s.setClearColor("#E9E6DF"),this.s=new Ni,this.cam=new Nt(62,1,.04,160),this.surf={},this.items=new Map,this.portes={},this.pieces={},this.sale=new Set,this.expo=1,this.g=new si,this.s.add(this.g),this.gm=new si,this.s.add(this.gm),this.fix={},this.lumieres=[],this.mode="jour",this.vue="visite",this.motifGLSL=Sl}async init(e){let t=this.tex={},i=async(s,r={})=>{let a=new Yt(await yl(Ml(s)));a.wrapS=a.wrapT=Pn,a.anisotropy=Math.min(8,this.r.capabilities.getMaxAnisotropy()),Object.assign(a,r),a.needsUpdate=!0,t[s]=a,e(.04)};await Promise.all(["lames","chevron","batons","bois","lin","boucle","beton","pierre"].map(s=>i(s)).concat([i("dehors",{colorSpace:Lt,wrapT:wi,generateMipmaps:!0})])),this.motifs(),await this.lumiere(),e(.1),this.construirePieces(),this.coque(),this.dehors(),this.equipements(),this.fairePortes(),this.soleil(),e(.1),this.R=new qo(this),this.niveau="",this.changerNiveau("rdc"),this.majLumiere()}async lumiere(){let e=this.P.W,t=this.P.LH,i=new Uint8Array(e*t*4),s=document.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});r.imageSmoothingQuality="high";let a=0;for(let h of"DISE"){let u=await yl(Ml("lm_"+h));r.drawImage(u,0,0,e,t);let d=r.getImageData(0,0,e,t).data;for(let p=0,m=a;p<d.length;p+=4,m+=4)i[m]=d[p+1];a++}this.lm=i;let o=new Ti(i,e,t,mi);o.magFilter=Et,o.minFilter=fi,o.generateMipmaps=!0,o.anisotropy=4,o.flipY=!1,o.needsUpdate=!0,ft.uLm.value=o;let c=this.D.ech,l=this.D.equip.ech;ft.uM.value.set(c.D,c.I,c.S,c.E),ft.uMv.value.set(l.D,l.I,l.S,l.E)}motifs(){let e=(a,o)=>{let c=document.createElement("canvas");c.width=c.height=512;let l=c.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,512,512),l.fillStyle=l.strokeStyle="#fff",l.lineCap="round";for(let u of[-512,0,512])for(let d of[-512,0,512])l.save(),l.translate(u,d),o(l),l.restore();let h=new ji(c);h.wrapS=h.wrapT=Pn,h.anisotropy=8,this.tex[a]=h};this.fresque();let t=7,i=()=>(t=t*16807%2147483647)/2147483647,s=[[70,470,-1.35,250],[215,330,-1.75,270],[350,500,-1.25,260],[470,250,-1.8,240],[95,190,-1.5,190],[330,215,-1.45,200]].map(a=>[...a,i()]);e("feuilles",a=>{for(let[o,c,l,h,u]of s){a.lineWidth=2.6,a.beginPath();let d=o,p=c,m=l,v=[];a.moveTo(d,p);for(let f=0;f<26;f++)d+=Math.cos(m)*h/26,p+=Math.sin(m)*h/26,m+=(u-.5)*.055,a.lineTo(d,p),v.push([d,p,m]);a.stroke(),v.forEach(([f,g,_],y)=>{if(y<3||y%2)return;let x=30*(1-y/40)*(y<6?.7:1);for(let w of[-1,1])a.save(),a.translate(f,g),a.rotate(_+w*.85),a.beginPath(),a.moveTo(0,0),a.bezierCurveTo(x*.3,-x*.26,x*.8,-x*.2,x*1.25,0),a.bezierCurveTo(x*.8,x*.2,x*.3,x*.26,0,0),a.fill(),a.restore()})}}),e("ecailles",a=>{a.lineWidth=4.2;for(let o=5;o>=-1;o--)for(let c=-1;c<5;c++){let l=c*128+(o%2?64:0),h=o*85.33+85;a.fillStyle="#000",a.beginPath(),a.arc(l,h,64,Math.PI,0),a.fill();for(let u of[62,47,32,17])a.beginPath(),a.arc(l,h,u,Math.PI,0),a.stroke()}});let r=[];for(let a=0;a<11;a++)for(let o=0;o<11;o++)r.push([(o+.5+(i()-.5)*.55)*46.5,(a+.5+(i()-.5)*.55)*46.5,i()*3.14,13+i()*8]);e("traits",a=>{a.lineWidth=6.5;for(let[o,c,l,h]of r)a.beginPath(),a.moveTo(o-Math.cos(l)*h*.5,c-Math.sin(l)*h*.5),a.lineTo(o+Math.cos(l)*h*.5,c+Math.sin(l)*h*.5),a.stroke()})}fresque(){if(this.tex.palmiers)return;let e=1024,t=768,i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d"),r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=(f,g,_,y,x,w=.9,A=15,b=.3)=>{s.strokeStyle=s.fillStyle=x,s.lineWidth=y*.018;let M=f,C=g,T=_,P=[];s.beginPath(),s.moveTo(M,C);for(let F=0;F<=24;F++){let B=y/24;M+=Math.cos(T)*B,C+=Math.sin(T)*B,T+=(Math.cos(_)>=0?1:-1)*w/24,s.lineTo(M,C),P.push([M,C,T])}s.stroke();for(let F=2;F<=24;F+=1){let[B,I,q]=P[F],K=F/24,V=y*b*Math.sin(Math.PI*Math.min(1,.18+K*.86))*(.9+.2*a());for(let se of[-1,1])s.save(),s.translate(B,I),s.rotate(q+se*(.95-.35*K)),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(V*.45,-V*.11,V,0),s.quadraticCurveTo(V*.45,V*.11,0,0),s.fill(),s.restore()}},c=(f,g,_,y,x,w,A)=>{s.fillStyle=w,s.beginPath(),s.moveTo(f-x*.7,g),s.quadraticCurveTo((f+_)/2-x*.4+18,(g+y)/2,_-x*.42,y),s.lineTo(_+x*.42,y),s.quadraticCurveTo((f+_)/2+x*.5+18,(g+y)/2,f+x*.7,g),s.fill(),s.strokeStyle=A,s.lineWidth=2.2;for(let b=.03;b<.98;b+=.034){let M=(1-b)*(1-b)*f+2*b*(1-b)*((f+_)/2+18)+b*b*_,C=g+(y-g)*b,T=x*(.68-.26*b);s.beginPath(),s.moveTo(M-T,C-3),s.quadraticCurveTo(M,C+7,M+T,C-3),s.stroke()}},l="#A9553A",h="#C27B5A",u="#7F8F6B",d="#A6AF8C",p="#C8A063",m="#7A4B33";for(let[f,g,_,y,x]of[[150,768,250,d,9],[905,768,270,d,9],[640,768,190,p,7]])for(let w=0;w<x;w++)o(f,g,-Math.PI/2+(w-(x-1)/2)*.3,_*(.8+.25*a()),y,.5,11,.2);c(560,768,520,250,34,h,m);for(let[f,g]of[[-2.95,270],[-2.55,290],[-2.1,260],[-1.7,235],[-1.3,240],[-.95,275],[-.55,295],[-.15,265],[.25,190],[-3.35,195]])o(520,255,f,g,f<-1.57?l:"#B5623F",1.25,15,.26);s.fillStyle=m;for(let[f,g]of[[500,268],[522,282],[544,266],[512,292],[535,296]])s.beginPath(),s.arc(f,g,13,0,7),s.fill();c(262,768,292,452,20,p,m);for(let[f,g]of[[-2.9,150],[-2.4,165],[-1.9,150],[-1.4,145],[-.9,160],[-.4,165],[.1,130],[-3.3,115]])o(292,455,f,g,u,1.2,13,.26);for(let f=0;f<9;f++)o(800,768,-Math.PI/2+(f-4)*.26,215*(.8+.3*a()),u,.55,13,.24);for(let f=0;f<7;f++)o(395,768,-Math.PI/2+(f-3)*.3,120*(.8+.3*a()),h,.5,9,.24);let v=new ji(i);v.anisotropy=8,v.premultiplyAlpha=!0,this.tex.palmiers=v}construirePieces(){let e=0,t={sej:[1.9,3.6],hall:[4.1,7],cui:[6.1,1.4],ros:[25.6,2],pal:[23.7,4.5]};for(let[i,s]of Object.entries(this.P.rooms)){let r=s.poly.map(l=>l[0]),a=s.poly.map(l=>l[1]),o=wl();o.uRo.value=e++,o.uBn.value.set(Math.min(...r),0,Math.min(...a)),o.uBx.value.set(Math.max(...r),s.H,Math.max(...a));let c=t[i]||[(o.uBn.value.x+o.uBx.value.x)/2,(o.uBn.value.z+o.uBx.value.z)/2];o.uPr.value.set(c[0],1.25,c[1]),this.pieces[i]={R:o,k:i,poly:s.poly,moy:[0,0,0,0],env:null,centre:c,mats:new Set,alb:{},niv:s.niv,vide:s.vide},s.vide||this.sale.add(i)}this.cible=new Qn(this.mobile?96:128,{type:Xt,generateMipmaps:!1}),this.cube=new Nn(.05,120,this.cible),this.cube.layers.enable(1),this.cube.children.forEach(i=>{i.layers.disableAll(),i.layers.enable(1)}),this.s.add(this.cube),this.pm=new Os(this.r)}luv(e,t,i){let[s,r,a,o,c]=e.lm,l=c?i/e.h:t/e.w,h=c?t/e.w:i/e.h;return[(s+.5+l*(a-1))/this.P.W,(r+.5+h*(o-1))/this.P.LH]}lire(e,t,i){let[s,r]=this.luv(e,t,i),a=(Math.min(this.P.LH-1,Math.floor(r*this.P.LH))*this.P.W+Math.min(this.P.W-1,Math.floor(s*this.P.W)))*4,o=ft.uM.value,c=e.kind==="tableau_ext"?6:1;return[0,1,2,3].map(l=>(this.lm[a+l]/255)**2*o.getComponent(l)*(l<3?c:1))}geo(e,t){let i=[],s=[],r=[],a=[],o=[];for(let l of t){let h=i.length/3,u=Ko(l);for(let[d,p]of u){for(let m=0;m<3;m++)i.push(e.O[m]+e.U[m]*d+e.V[m]*p);s.push(...e.n),r.push(d,p),a.push(...this.luv(e,d,p))}for(let d=1;d<u.length-1;d++)e.flip?o.push(h,h+d+1,h+d):o.push(h,h+d,h+d+1)}let c=new Wt;return c.setAttribute("position",new st(i,3)),c.setAttribute("normal",new st(s,3)),c.setAttribute("uv",new st(r,2)),c.setAttribute("lm",new st(a,2)),c.setIndex(o),c}coque(){let e={};for(let t of this.P.surf){let i={id:t[0],room:t[1],kind:t[2],O:t[3],U:t[4],V:t[5],w:t[6],h:t[7],rects:t[8],flip:t[9],n:t[10],lm:t[11]};this.surf[i.id]=i;let s=this.pieces[i.room],r=i.kind==="tableau_ext",a=i.mat=Wo(s.R,{rough:i.kind==="sol"?.4:i.kind==="mur"?.86:.9,refl:i.kind==="sol"?1:0});if(a.shadowSide=wt,r&&(a.userData.u.uOc.value=6),i.kind==="huisserie"&&(a.userData.u.uC1.value.set("#EFEEEA"),a.userData.u.uRu.value=.45),r&&i.kind!=="sol"&&a.userData.u.uC1.value.set(i.kind==="plafond"?"#EDE9E0":"#E3D9C8"),i.kind==="plafond"&&!r&&a.userData.u.uC1.value.set("#F1F0EC"),s.mats.add(a),i.mesh=new tt(this.geo(i,i.rects),a),i.mesh.userData={surf:i},i.mesh.layers.enable(1),i.mesh.castShadow=i.mesh.receiveShadow=!0,this.g.add(i.mesh),["mur","sol","plafond"].includes(i.kind)){let o=e[i.room]=e[i.room]||{l:[0,0,0,0],a:0},c=9;for(let l=0;l<c;l++)for(let h=0;h<c;h++){let u=i.w*(l+.5)/c,d=i.h*(h+.5)/c;if(!i.rects.some(v=>Pl(v,u,d)))continue;let p=this.lire(i,u,d),m=i.w*i.h/81*(i.kind==="mur"?1:.6);o.a+=m,p.forEach((v,f)=>o.l[f]+=v*m)}}}for(let t in e)this.pieces[t].moy=e[t].l.map(i=>i/e[t].a);this.plinthes(),this.decors(),this.chapeaux()}plinthes(){this.mPl={};for(let e of Object.values(this.surf)){if(e.kind!=="mur"||this.pieces[e.room].vide||e.O[1])continue;let t=!1,i=.075,s=.011,r=this.pieces[e.room],a=e.room,o=this.mPl[a]=this.mPl[a]||Wo(r.R,{rough:t?.35:.5});o.userData.u.uC1.value.set(t?"#77787B":"#F1F0ED"),r.mats.add(o);let c=e.rects.map(Ko).map(y=>y.filter(x=>x[1]<.001).map(x=>x[0])).filter(y=>y.length>1).map(y=>[Math.min(...y),Math.max(...y)]).sort((y,x)=>y[0]-x[0]),l=[];for(let y of c)l.length&&Math.abs(l[l.length-1][1]-y[0])<1e-4?l[l.length-1][1]=y[1]:l.push([...y]);if(!l.length)continue;let h=[],u=[],d=[],p=[],m=[],v=e.n,f=(y,x,w)=>[e.O[0]+e.U[0]*y+v[0]*w,x,e.O[2]+e.U[2]*y+v[2]*w];for(let[y,x]of l){let w=(A,b,M)=>{let C=h.length/3;A.forEach((T,P)=>{h.push(...T),u.push(...b),d.push(0,0),p.push(...this.luv(e,M[P][0],M[P][1]))}),m.push(C,C+1,C+2,C,C+2,C+3)};w([f(y,0,s),f(x,0,s),f(x,i,s),f(y,i,s)],v,[[y,.02],[x,.02],[x,.09],[y,.09]]),w([f(y,i,s),f(x,i,s),f(x,i,0),f(y,i,0)],[0,1,0],[[y,.16],[x,.16],[x,.16],[y,.16]]);for(let[A,b]of[[y,-1],[x,1]])w(b>0?[f(A,0,s),f(A,0,0),f(A,i,0),f(A,i,s)]:[f(A,0,0),f(A,0,s),f(A,i,s),f(A,i,0)],[e.U[0]*b,0,e.U[2]*b],[[A,.05],[A,.05],[A,.09],[A,.09]])}let g=new Wt;for(let[y,x,w]of[["position",h,3],["normal",u,3],["uv",d,2],["lm",p,2]])g.setAttribute(y,new st(x,w));g.setIndex(m);let _=new tt(g,o);_.layers.enable(1),_.receiveShadow=!0,this.g.add(_)}}decors(){this.dec={};let e=this.P.DX,t=(r,a,o,c,l,h,u)=>{let d=this.pieces[a].R,p=this.dec[r];p||(p=this.dec[r]=Wo(d,{rough:.2}),p.polygonOffset=!0,p.polygonOffsetFactor=-1,this.pieces[a].mats.add(p),this.appliquerMotif({mat:p},{t:13,p:[.1,.1,.0022,0],c1:"#7F8F6B",c2:"#D9D0BF"}));for(let m of Object.values(this.surf)){if(m.room!==a||m.kind!=="mur"||!o(m))continue;let v=Math.abs(m.U[0])>.5?m.U[0]:m.U[2],f=Math.abs(m.U[0])>.5?m.O[0]:m.O[2],[g,_]=[(c-f)*v,(l-f)*v].sort((M,C)=>M-C),y=[];for(let M of m.rects){if(M.length>4)continue;let C=[Math.max(M[0],g,0),Math.max(M[1],h),Math.min(M[2],_,m.w),Math.min(M[3],u)];C[2]-C[0]>.002&&C[3]-C[1]>.002&&y.push(C)}if(!y.length)continue;let x={...m,O:m.O.map((M,C)=>M+m.n[C]*.007)},w=this.geo(x,y),A=w.attributes.uv;for(let M=0;M<A.count;M++)A.setXY(M,A.getX(M)-Math.max(g,0),A.getY(M)-h);let b=new tt(w,p);b.layers.enable(1),b.receiveShadow=!0,b.userData={faience:r,room:a},this.g.add(b)}},i=r=>a=>Math.abs(a.O[0]-r)<.01&&Math.abs(a.U[2])>.5,s=r=>a=>Math.abs(a.O[2]-r)<.01&&Math.abs(a.U[0])>.5;t("cred","cui",i(7.33),.62,2.64,.9,1.46),t("cred","cui",s(2.64),6.69,7.33,.9,1.46),t("bain","sdb",i(e+7.33),3.31,4.91,.525,2.14),t("bain","sdb",s(3.31),e+6.61,e+7.33,.525,2.14),t("bain","sdb",s(4.91),e+6.62,e+7.33,.525,2.14),t("sou","sdb",s(4.91),e+4.85,e+6.62,.075,1.19),t("sou","sdb",s(3.31),e+4.85,e+6.61,.075,1.19),t("sou","sdb",i(e+4.85),3.31,4.91,.075,1.19)}chapeaux(){let e=[],t=this.P.pente,i=this.P.DX,s=a=>Math.min(2.26,Math.max(t.a[0]+t.a[1]*.22,t.a[0]+t.a[1]*a),Math.max(t.b[0]+t.b[1]*8.45,t.b[0]+t.b[1]*a));for(let[a,o,c]of[["rdc",-.3,7.63],["et",i-.42,i+7.63]]){let l=Object.values(this.P.rooms).filter(m=>m.niv===a).map(m=>m.poly),h=new Set([o,c]),u=new Set([-.3,8.97,...a==="et"?t.y:[]]);l.forEach(m=>m.forEach(v=>{h.add(v[0]),u.add(v[1])}));for(let m of Object.values(this.P.windows))this.P.rooms[m.room].niv===a&&(m.axe==="x"?u:h).add(m.s[0]).add(m.s[1]);let d=[...h].sort((m,v)=>m-v),p=[...u].sort((m,v)=>m-v);for(let m=0;m<d.length-1;m++)for(let v=0;v<p.length-1;v++){let f=(d[m]+d[m+1])/2,g=(p[v]+p[v+1])/2;if(l.some(C=>zs(C,f,g)))continue;let[_,y,x,w]=[d[m],p[v],d[m+1],p[v+1]],A=a==="et"?s:()=>2.26,b=A(y),M=A(w);e.push(_,b,y,_,M,w,x,M,w,_,b,y,x,M,w,x,b,y)}}let r=new Wt;r.setAttribute("position",new st(e,3)),this.chap=new tt(r,new qi({color:"#3A3F41",toneMapped:!1,side:wt})),this.chap.visible=!1,this.s.add(this.chap)}dehors(){let e=this.ext=new si,t=new Ds(60,60,120*Math.tan(40*Math.PI/180),96,12,!0),i=t.attributes.uv,s=t.attributes.position;for(let c=0;c<i.count;c++){let l=s.getX(c),h=s.getZ(c),u=s.getY(c),d=Math.atan2(h,l)*180/Math.PI,p=Math.atan2(u,60)*180/Math.PI;s.setXYZ(c,l,u,h),i.setXY(c,i.getX(c),(p+40)/80)}this.mDeh=new qt({side:Jt,uniforms:{t:{value:this.tex.dehors},k:{value:1},c:{value:Lb("#fff")},n:{value:0}},vertexShader:"varying vec3 p; varying float v; void main(){ p=position; v=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float k,n; uniform vec3 c; varying vec3 p; varying float v; void main(){ float a=atan(p.z,p.x)/6.2831853+.5; vec2 q=vec2(a,v); vec3 e=textureGrad(t,q,dFdx(vec2(0.,v))*0.+vec2(.0006,0.),vec2(0.,.0012)).rgb; float s=dot(e,vec3(.33)); float ciel=smoothstep(.50,.56,v); e=mix(e,vec3(s),.10); e=e*(1.+.55*s*s); e=mix(e,vec3(dot(e,vec3(.3,.5,.2)))*vec3(.62,.8,1.25)*mix(1.,.35,ciel),n); gl_FragColor=vec4(e*k*c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});let r=new tt(t,this.mDeh);e.add(r),this.mCap=new qi({color:"#dfe7ee",side:wt});let a=new tt(new Ps(80,48),this.mCap);a.rotation.x=Math.PI/2,a.position.y=50.3,e.add(a),this.mGr=new qi({color:"#5b6a44",side:wt});let o=new tt(new Ps(80,48),this.mGr);o.rotation.x=-Math.PI/2,o.position.y=-50.3,e.add(o),e.position.set(3.6,1.55,4.3),e.traverse(c=>c.layers.enable(1)),this.s.add(e)}geoTampon(e,t,i,s,r){let a=new Uint16Array(e.v),o=new Int8Array(e.v),c=new Uint8Array(e.v),l=new Int16Array(e.v),h=new Float32Array(t.nv*3),u=new Float32Array(t.nv*3);for(let p=0;p<t.nv;p++){let m=(t.v0+p)*16;for(let v=0;v<3;v++)h[p*3+v]=i[v]+a[m/2+v]/65535*s[v],u[p*3+v]=o[m+8+v]/127}let d=new Wt;if(d.setAttribute("position",new Vt(h,3)),d.setAttribute("normal",new Vt(u,3)),r){let p=new Uint8Array(t.nv*4);for(let m=0;m<t.nv;m++)for(let v=0;v<4;v++)p[m*4+v]=c[(t.v0+m)*16+12+v];d.setAttribute("lum",new Vt(p,4,!0))}else{let p=new Uint8Array(t.nv),m=new Float32Array(t.nv*2);for(let v=0;v<t.nv;v++){let f=(t.v0+v)*16;p[v]=c[f+6],m[v*2]=l[f/2+6]/2048,m[v*2+1]=l[f/2+7]/2048}d.setAttribute("ao",new Vt(p,1,!0)),d.setAttribute("uv",new Vt(m,2))}return d.setIndex(new Vt(e.i.slice(t.i0,t.i0+t.ni),1)),d}equipements(){let e=this.D.equip,t=this.D.maille("equip"),i={pvc:["#F2F3F3",.32,0],blanc:["#F1F0EC",.4,0],radiateur:["#F4F4F2",.3,0],porte:["#EFEEEA",.42,0],front_bas:["#A6AEB5",.42,0],front_haut:["#737C80",.45,0],caisson:["#E9EAE8",.5,0],plan:["#2A282A",.33,0],inox:["#C6C5C1",.3,1],chrome:["#DADBDD",.1,1],noir:["#121214",.1,0],email:["#F5F5F3",.1,0],alu:["#BDBFC1",.35,1],plastique:["#EFEFEC",.4,0],miroir:["#F2F5F5",.03,1],tablier:["#8F8C88",.3,0],gris:["#77797B",.5,0],gc:["#41474D",.45,.2],enduit:["#D9CDB8",.95,0],caillebotis:["#4A4E52",.6,.4],joint:["#33343a",.7,0],bois_e:["#8A6240",.44,0,1,"#4E3220"],marche:["#B08A5E",.42,0,1,"#7C5A38"],laiton:["#C29A55",.28,1],poutre:["#EDECE8",.85,0],front_sdb:["#80563A",.44,0,1,"#4A2F1D"],plan_s:["#E7E1D6",.24,0,2,"#B8694A"],terre:["#B06A48",.75,0],limon:["#EFEDE8",.5,0]};i.plan=["#E7E1D6",.24,0,2,"#B8694A"],i.front_haut=["#80563A",.44,0,1,"#4A2F1D"],i.front_bas=["#7F8F6B",.42,0];for(let r of e.g){let a=i[r.m]||["#ccc",.5,0],o=this.pieces[r.r],c=dd(o.R,{color:a[0],roughness:a[1],metalness:a[2],envMapIntensity:1},a[3]||0,this.tex.bois);a[4]&&c.userData.u.uC3.value.set(a[4]),o.mats.add(c),(this.fix[r.m]=this.fix[r.m]||[]).push(c);let l=new tt(this.geoTampon(t,r,e.lo,e.sc,!0),c);l.castShadow=!["joint","caillebotis","miroir","gc"].includes(r.m),l.receiveShadow=!0,l.layers.enable(1),l.userData={equip:r.m,room:r.r},this.g.add(l),r.m==="miroir"&&(this.miroirSdb=l,l.material=Cl(),l.userData.n=new U(0,0,-1))}let s=new Yi({color:"#dfe9ea",roughness:.03,transparent:!0,opacity:.1,depthWrite:!1});this.mDep=new qi({color:"#E8EEF0",transparent:!0,opacity:.93}),this.vitres=[];for(let r of this.D.vitres){if(r.q){let d=new Wt;d.setAttribute("position",new st(r.q.flatMap(v=>[v[0],v[2],v[1]]),3)),d.setIndex([0,1,2,0,2,3]),d.computeVertexNormals();let p=s.clone();p.side=wt;let m=new tt(d,p);m.layers.enable(1),this.pieces[r.room].mats.add(p),m.renderOrder=3,this.g.add(m),this.vitres.push(m);continue}let[a,o]=r.p,c=Math.hypot(o[0]-a[0],o[1]-a[1]),l=o[2]-a[2],h=r.depoli?this.mDep:s.clone(),u=new tt(new Ri(c,l),h);u.position.set((a[0]+o[0])/2,(a[2]+o[2])/2,(a[1]+o[1])/2),u.rotation.y=Math.abs(a[0]-o[0])<.01?Math.PI/2:0,h.side=wt,u.layers.enable(1),r.depoli||this.pieces[r.room].mats.add(h),u.renderOrder=3,this.g.add(u),this.vitres.push(u)}}fairePortes(){this.mPorte=[];for(let[e,t]of Object.entries(this.P.doors)){let i=t.s[1]-t.s[0]-.012,s=.04,r=this.pieces[t.dir>0?t.rooms[1]:t.rooms[0]],a=Bi(r.R,{color:"#EFEEEA",roughness:.42});a.userData.porte=1,r.mats.add(a),this.mPorte.push(a);let o=Bi(r.R,{color:"#BDBFC1",roughness:.32,metalness:1});r.mats.add(o);let c=new si,l=x=>(x.setAttribute("ao",new Vt(new Float32Array(x.attributes.position.count).fill(.95),1)),x),h=new tt(l(new Ki(i,2.025,s)),a);h.position.set(i/2,2.025/2+.007,0),h.castShadow=!0,h.receiveShadow=!0,h.layers.enable(1),c.add(h);for(let x of[1,-1]){let w=new tt(l(new Ki(.04,.2,.006)),o);w.position.set(i-.055,1.02,x*(s/2+.003));let A=new tt(l(new Ds(.0095,.0095,.05,14)),o);A.rotation.x=Math.PI/2,A.position.set(i-.055,1.05,x*(s/2+.025));let b=new tt(l(new fr(.0095,.11,4,12)),o);b.rotation.z=Math.PI/2,b.position.set(i-.115,1.05,x*(s/2+.052)),c.add(w,A,b)}let u=t.hinge==="a"?t.s[0]+.006:t.s[1]-.006,d=t.hinge==="a"?1:-1,p=t.dir>0?t.f[1]-s/2-.004:t.f[0]+s/2+.004;t.axe==="y"?c.position.set(u,0,p):c.position.set(p,0,u);let m=t.axe==="y"?d>0?0:Math.PI:d>0?-Math.PI/2:Math.PI/2,v=t.axe==="x"?t.dir:0,f=t.axe==="y"?t.dir:0,_=Math.atan2(-f,v)-m;for(;_>Math.PI;)_-=2*Math.PI;for(;_<-Math.PI;)_+=2*Math.PI;c.userData={porte:e},c.traverse(x=>{x.userData.porte=e});let y=t.o??1;this.portes[e]={G:c,ferme:m,dl:_*.985,o:y,cible:y,d:t},c.rotation.y=m+_*.985*y,this.s.add(c)}}soleil(){let e=this.sol=new jn("#FFE3BD",0);e.castShadow=!0,e.shadow.mapSize.set(this.mobile?2048:2560,this.mobile?2048:2560);let t=e.shadow.camera;t.left=-6.4,t.right=6.4,t.top=4.6,t.bottom=-4.6,t.near=.5,t.far=34,e.shadow.bias=-9e-4,e.shadow.normalBias=this.mobile?.034:.022,e.shadow.radius=3,this.alS=27*Math.PI/180,this.solP=new U,this.s.add(e,e.target);let i=this.P.DX;for(let[s,r,a,o,c,l]of[[7.9,9.2,3.67,4.33,.4,2.688],[8,this.P.pente.y[1]-this.P.pente.y[0]+.1,i+3.6,(this.P.pente.y[0]+this.P.pente.y[1])/2,.3,2.41],[.1,1.6,i-.26,0,1.2,.4],[.1,1.6,i-.26,9.3,1.2,.4]]){let h=new tt(new Ki(s,c,r),new qi);h.position.set(a,l,o),h.castShadow=!0,h.material.colorWrite=!1,h.material.depthWrite=!1,h.material.shadowSide=Ji,this.s.add(h)}}majLumiere(){let e=this.mode,t=ft.uW.value,i=e==="soir";e==="jour"&&t.set(1,1,0,0),e==="soleil"&&t.set(1,1,1.5,0),i&&t.set(.012,.012,0,this.plafonniers===!1?.05:.34),this.sol.intensity=e==="soleil"?3.2*1.5:0,ft.uCj.value.set(i?"#9fb6e8":e==="soleil"?"#fdfcff":"#fdfdfb");for(let r of["hall","sdb","bua","pal","cag","cgb"])this.pieces[r].R.uEx.value=i?0:r==="sdb"||r==="bua"?.05:.022;let s=this.mDeh.uniforms;this.kDeh=i?.16:e==="soleil"?1.35:1.25,s.n.value=i?1:0,s.c.value.set(e==="soleil"?"#fff6e6":"#ffffff"),this.mCap.color.set(i?"#070b14":"#dfe9f2"),this.mGr.color.set(i?"#050607":"#5b6a44"),this.mDep.color.set(i?"#1a2130":"#F3F7F8"),this.r.shadowMap.needsUpdate=!0,this.lampes(),this.rebond();for(let r in this.pieces)this.pieces[r].vide||this.sale.add(r)}lampes(){let e=[];for(let t of this.items.values()){let i=t.def;if(!i.lampe)continue;let s=t.on!==void 0?t.on:this.mode==="soir";for(let h of t.papier)h.emissive.set("#FFC98C"),h.emissiveIntensity=s?this.mode==="soir"?.95:1.1:0;if(!s||this.niveau&&this.pieces[t.room]&&this.pieces[t.room].niv!==this.niveau)continue;let[r,a,o,c]=i.lampe,l=Ib(r,o,-a).applyMatrix4(t.G.matrixWorld);e.push([l,c,t.room])}for(let t=0;t<es;t++){let i=e[t];if(i){ft.uLP.value[t].set(i[0].x,i[0].y,i[0].z,i[1]*(this.mode==="soir"?1.15:.16));let s=ft.uCe.value;ft.uLC.value[t].set(s.r,s.g*.96,s.b*.9,this.pieces[i[2]]?this.pieces[i[2]].R.uRo.value:-9)}else ft.uLC.value[t].w=-99}this.nbL=e}rebond(){let e={mur:.8,sol:.17,plafond:.84};for(let[t,i]of Object.entries(this.pieces)){let s=[0,0,0],r=0;for(let o of Object.values(this.surf)){if(o.room!==t||!["mur","sol","plafond"].includes(o.kind))continue;let c=o.rects.reduce((h,u)=>h+Fb(u),0)*(o.kind==="sol"?1.25:1),l=o.moyCol||o.mat.userData.u.uC1.value;s[0]+=l.r*c,s[1]+=l.g*c,s[2]+=l.b*c,r+=e[o.kind]*c}let a=s.map(o=>Math.min(1.25,Math.max(.12,o/r)));{let o=(a[0]+a[1]+a[2])/3;i.R.uBo.value.setRGB(...a.map(c=>(c*.62+o*.38)*Math.pow(o,.35)))}}this.expos()}expos(){let e=ft.uW.value;for(let[t,i]of Object.entries(this.pieces)){let s=i.moy,r=i.R.uBo.value,a=e.w+i.R.uEx.value,o=s[0]*e.x+(s[1]*e.y+s[2]*e.z)*(r.r+r.g+r.b)/3+s[3]*a*.8;for(let l of this.nbL||[])l[2]===t&&(o+=l[1]*(this.mode==="soir"?.62:.16)*.34);this.mode==="soleil"&&t==="sej"&&(o+=.05);let c=this.mode==="soir"?.5:.98;i.l=o,i.ex=c/Math.max(o,.0035)**.9*(this.mode==="soir"?.62**.9/.62:.03**.9/.03)}}capturer(e){let t=this.pieces[e];this.cube.position.copy(t.R.uPr.value);let i=this.r.toneMapping,s=this.r.toneMappingExposure,r=this.r.shadowMap.needsUpdate,a=this.r.clippingPlanes;this.r.clippingPlanes=[],this.r.toneMapping=ai;let o=[];this.chap.visible&&(this.chap.visible=!1,o.push(this.chap));let c=[];for(let u of Object.values(this.surf))u.kind==="plafond"&&!u.mesh.visible&&(u.mesh.visible=!0,c.push(u.mesh));let l=this.ext.visible;this.ext.visible=!0;{let u=this.mode==="soir"?.02:this.mode==="soleil"?1.15:.95;this.mDeh.uniforms.k.value=u,this.mCap.color.set("#dfe9f2").multiplyScalar(u),this.mGr.color.set("#5b6a44").multiplyScalar(u),this.mDep.color.set("#F3F7F8").multiplyScalar(u)}this.cube.update(this.r,this.s),this.ext.visible=l,c.forEach(u=>u.visible=!1),o.forEach(u=>u.visible=!0),this.r.clippingPlanes=a,this.r.toneMapping=i;let h=this.pm.fromCubemap(this.cible.texture);t.env&&t.env.dispose(),t.env=h,this.calibrer(t);for(let u of t.mats)u.isShaderMaterial||(u.envMap=h.texture,u.userData.neuf!==1&&(u.needsUpdate=!0,u.userData.neuf=1));for(let u of Object.values(this.pieces))if(!u.env)for(let d of u.mats)!d.isShaderMaterial&&!d.envMap&&(d.envMap=h.texture,d.needsUpdate=!0,d.userData.neuf=1);this.secours=h.texture;for(let u of this.items.values())this.pieces[u.room].env||this.lierPiece(u)}pieceDe(e,t){for(let[i,s]of Object.entries(this.P.rooms))if(i!=="cgb"&&i!=="cag"&&zs(s.poly,e,t))return i;return null}appliquerMotif(e,t){let i=e.mat.userData.u;i.uTy.value=t.t,i.uC1.value.set(t.c1||"#EDECE8"),i.uC2.value.set(t.c2||"#ffffff"),i.uPa.value.set(...t.p||[0,0,0,0]),[16,17].includes(t.t)&&e.w&&(i.uPa.value.z=e.w*(t.pos??.5)),t.t===5?i.uTex.value=this.tex.bois:t.tex&&this.tex[t.tex]&&(i.uTex.value=this.tex[t.tex]),e.kind==="mur"&&(e.mat.envMapIntensity=[5,6,13].includes(t.t)?1:.45),t.r?i.uRu.value=t.r:e.kind==="mur"&&(i.uRu.value=t.t===5?.5:t.t===13?.26:t.t===6?.18:[14,15,17].includes(t.t)?.93:.86);let s=i.uC1.value,r=i.uC2.value,a={1:.42,2:.5,3:.3,4:.42,5:.45,7:.5,8:.5,10:.12,11:.5,12:.4,14:.35,16:.15,17:.35,18:.3}[t.t]||0;e.moyCol=s.clone().lerp(r,a)}defMeuble(e){return this.D.meubles[e]}maillesMeuble(e){if(this.cacheM=this.cacheM||{},this.cacheM[e])return this.cacheM[e];let t=this.D.meubles[e],i=this.D.maille("m_"+e);return this.cacheM[e]=t.g.map(s=>({m:s.m,geo:this.geoTampon(i,s,t.lo,t.sc,!1)}))}materiau(e,t,i,s){let r=this.tex,a={metal:["#2B2B2C",.44,0],laiton:["#C29A55",.3,1],chrome:["#D6D7D9",.14,1],blanc:["#EFEDE8",.32,0],noir:["#1A1A1B",.38,0],terre:["#B06A48",.8,0],ceram:["#E9E2D5",.35,0],feuille:["#46653A",.48,0],feuille2:["#5C7A45",.48,0],tige:["#6B5A3E",.8,0],feuille3:["#76855A",.6,0],feuille4:["#93A07C",.6,0],paille:["#D9C6A5",.9,0],toile:["#F4F2EE",.9,0],flamme:["#FFB765",.6,0],papier:["#F6EDDD",.9,0],ecran:["#08090B",.08,0],rotin:["#C39A62",.7,0],livre1:["#A65B3C",.7,0],livre2:["#5E6B52",.7,0],livre3:["#D9CFBC",.7,0],livre4:["#3F4A56",.7,0],terreau:["#33291F",1,0],miroir:["#F2F5F5",.03,1],inox:["#A6A9AA",.44,.55]},o=(h,u,d=1)=>Bi(s,{color:u,roughness:.94},{tex:h==="boucle"?r.boucle:r.lin,ech:(h==="boucle"?5.5:4)*d,genre:1,rel:h==="boucle"?.0055:.0016});if(e==="tissu")return o(t.tex||"lin",i.tissu||(t.lit===1?"#B7AB98":"#CDBfA8"));if(e==="tissu2")return o("lin",i.tissu2||"#A95F42");if(e==="tissu3")return o("lin",t.lit===1?i.drap||"#F6F2EA":i.tissu3||"#E9E1D2");if(e==="drap")return o("lin",i.drap||"#F1EDE4",1.3);if(e==="bois"||e==="bois2"){let h=i.bois||["#C8A478","#A17C50"],u=h[0]==="#EEEBE4"||h[0]==="#38332F";return Bi(s,{color:h[0],roughness:u?.42:.46},{tex:r.bois,ech:.9,c2:h[1],genre:2,rel:3e-4})}if(e==="tapis")return Bi(s,{color:"#fff",roughness:.96},{tex:this.texTapis(i.tapis||"berbere",i.tissu||"#E9E1D2",i.tissu2||"#6B5344",t.dim[0]/t.dim[1],t.id==="tapis_r"),genre:3});if(e==="miroir")return Cl();if(e==="art")return Bi(s,{color:"#fff",roughness:.6},{tex:this.texArt(i.art||0),genre:3});if(e==="verre")return Object.assign(Bi(s,{color:"#dfe9ea",roughness:.03}),{transparent:!0,opacity:.2,depthWrite:!1});if(e==="maille")return Object.assign(Bi(s,{color:i.maille||"#9AA0A4",roughness:.9},{tex:r.lin,ech:9,genre:1}),{transparent:!0,opacity:.8,side:wt});if(e==="cannage"||e==="bambou"){let h=e==="bambou",u=Bi(s,{color:h?"#D3A768":"#E0C596",roughness:.62},{tex:this.texCanne(h),ech:h?30:36,genre:4});return u.alphaTest=.5,u.side=wt,u}let c=a[e]||["#999",.6,0],l=Bi(s,{color:e==="metal"&&i.metal||c[0],roughness:c[1],metalness:c[2]});return(e.startsWith("feuille")||e==="paille")&&(l.side=wt),e==="flamme"&&(l.emissive.set("#FF9A3D"),l.emissiveIntensity=.12),l}uvObjet(e,t,i){let s=e.attributes.position,r=e.attributes.uv;if(i.tapis)for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i.dim[0]+.5,s.getZ(a)/i.dim[1]+.5);else for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/(i.dim[0]-.03)+.5,s.getY(a)/(i.dim[2]-.03)+.5)}poser(e){let t=this.items.get(e.i),i=this.D.meubles[e.t];if(!i)return;i.id=e.t;let s=e.t+JSON.stringify(e.c||{})+(e.r5||"");if(t&&t.cle!==s&&(this.oter(e.i),t=null),!t){let c=new si,l=this.pieceDe(e.x,e.y)||"sej";t={G:c,def:i,cle:s,papier:[],mats:[],room:l,R:wl()},Object.assign(t.R.uRo,{value:0});let h=t.R;for(let{m:u,geo:d}of this.maillesMeuble(e.t)){let p=this.materiau(u,i,{...i.c0||{},...e.c||{}},h);(u==="tapis"||u==="art")&&!d.userData.fait&&(this.uvObjet(d,1,i),d.attributes.uv.needsUpdate=!0,d.userData.fait=1);let m=new tt(d,p);m.castShadow=!i.tapis,m.receiveShadow=!0,m.userData.item=e.i,u==="papier"&&i.lampe&&(t.papier.push(p),m.castShadow=!1),u==="miroir"&&(t.miroir=m),t.mats.push(p),c.add(m),i.mur!==void 0&&e.t.startsWith("rideaux")&&(p.side=wt)}if(i.omb){let u=this.D.lire("o_"+e.t),d=new Ti(new Uint8Array(u),48,48,yr);d.magFilter=d.minFilter=Et,d.unpackAlignment=1,d.needsUpdate=!0;let[p,m,v,f]=i.omb,g=new Ri(v-p,f-m),_=i.mur!==void 0,y=new qt({transparent:!0,depthWrite:!1,uniforms:{t:{value:d},k:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float k; varying vec2 u; void main(){ float a=texture2D(t,u).r; a=mix(1.,a*a*.35+a*.65,k); gl_FragColor=vec4(vec3(a),1.); }",blending:xr,premultipliedAlpha:!0,toneMapped:!1}),x=new tt(g,y);_?x.position.set((p+v)/2,(m+f)/2,.0012):(x.rotation.x=-Math.PI/2,x.position.set((p+v)/2,.0025,-(m+f)/2)),x.renderOrder=1,x.raycast=()=>{},t.omb=x,i.tapis&&(y.uniforms.k.value=.5),c.add(x)}this.items.set(e.i,t),this.gm.add(c)}t.e=e,t.on=e.on;let r=t.G;r.position.set(e.x,(i.plafond?this.hauteur(this.pieceDe(e.x,e.y)||"sej",e.x,e.y)-.002:0)+(e.z||0),e.y),r.rotation.y=-(e.r||0)*Math.PI/180;let a=e.s||[1,1,1];r.scale.set(a[0]*(e.m?-1:1),a[2],a[1]),r.updateMatrixWorld(!0);let o=this.pieceDe(e.x,e.y)||this.pieceDe(e.x+Math.sin(-r.rotation.y)*-.1,e.y+Math.cos(r.rotation.y)*.1)||t.room;if(t.room=o,this.lierPiece(t),t.omb&&i.mur===void 0){let c=[...this.items.values()].some(l=>l!==t&&l.def.tapis&&Math.hypot(l.e.x-e.x,l.e.y-e.y)<Math.max(...l.def.dim)*.62);t.omb.position.y=((i.tapis?.001:c?.0148:.0025)+(e.z?.0012:0))/a[2]}return t}lierPiece(e){let t=this.pieces[e.room];if(!t)return;let i=e.R;i.uRo.value=t.R.uRo.value,i.uBn.value.copy(t.R.uBn.value),i.uBx.value.copy(t.R.uBx.value),i.uPr.value.copy(t.R.uPr.value),i.uKi.value=t.R.uKi.value,i.uMo.value.copy(t.R.uMo.value);let s=1,r=this.surf["sol_"+e.room];if(r){let a=(o,c)=>{let l=Math.min(r.w-.05,Math.max(.05,o-r.O[0])),h=Math.min(r.h-.05,Math.max(.05,c-r.O[2])),u=this.lire(r,l,h),d=ft.uW.value;return u[0]*d.x+u[1]*d.y*.9+u[2]*d.z*.5+u[3]*(d.w+t.R.uEx.value)+.004};s=Math.min(1.7,Math.max(.62,(a(e.e.x,e.e.y)/a(t.centre[0],t.centre[1]))**.55))}e.k=s;for(let a of e.mats){if(a.isShaderMaterial)continue;let o=t.env?t.env.texture:this.secours;if(o&&a.envMap!==o){let c=!a.envMap;a.envMap=o,c&&(a.needsUpdate=!0)}a.envMapIntensity=s}}oter(e){let t=this.items.get(e);t&&(this.gm.remove(t.G),t.mats.forEach(i=>i.dispose()),t.omb&&(t.omb.material.uniforms.t.value.dispose(),t.omb.material.dispose(),t.omb.geometry.dispose()),this.items.delete(e))}ombres(){this.r.shadowMap.needsUpdate=!0}texTapis(e,t,i,s,r){this.cTap=this.cTap||{};let a=[e,t,i,s.toFixed(2),r].join();if(this.cTap[a])return this.cTap[a];let o=768,c=Math.round(o/s),l=document.createElement("canvas");l.width=o,l.height=c;let h=l.getContext("2d");h.fillStyle=t,h.fillRect(0,0,o,c),h.strokeStyle=h.fillStyle=i;let u=o/(r?1.6:2.3)*1;if(e==="berbere"){h.lineWidth=u*.016;let f=u*.36;h.beginPath();for(let g=-12;g<24;g++)for(let _ of[1,-1]){let y=g*f,x=0;for(h.moveTo(y,x);x<c+20;){let w=x+14;y+=_*14*.72+Math.sin(x*.09+g*3)*.9,x=w,h.lineTo(y,x)}}h.stroke()}if(e==="raye"){for(let f=0;f<40;f++){let g=f*u*.11,_=[.045,.02,.07,.02][f%4]*u;h.globalAlpha=[.9,.45,.8,.3][f%4],h.fillRect(0,g,o,_)}h.globalAlpha=1}if(e==="bord"){let f=u*.09;if(r){h.lineWidth=u*.028;for(let g of[.44,.4])h.beginPath(),h.arc(o/2,c/2,o*g,0,7),h.stroke()}else h.lineWidth=u*.03,h.strokeRect(f,f,o-2*f,c-2*f),h.lineWidth=u*.01,h.strokeRect(f*1.55,f*1.55,o-3.1*f,c-3.1*f)}if(e==="kilim"||e==="kilim2"){let f=e==="kilim"?["#A9553A","#7F8F6B","#5A3E28","#C8A063",i]:["#2F5A4E","#B5623F","#C8A063","#5A3E28",i],g=r?13:Math.max(9,Math.round(o/64)),_=o/g,y=_/8,x=(M,C,T,P)=>{h.fillStyle=P;for(let F=-T;F<=T;F++){let B=(T-Math.abs(F))*2+1;h.fillRect(M-B*y/2,C+F*y-y/2,B*y,y+.6)}},w=o/4,A=c/Math.max(3,Math.round(c/(o/4)));for(let M=0;M*A<c+1;M++)for(let C=0;C<4;C++){let T=w*(C+.5),P=A*(M+.5),F=Math.floor(Math.min(w,A)/y/2)-1,B=(C+M)%4;x(T,P,F,f[B]),x(T,P,F-3,t),x(T,P,F-5,f[(B+1)%4]),x(T,P,Math.max(1,F-9),t),x(T,P,Math.max(1,F-11),f[(B+2)%4]);for(let[I,q]of[[0,0],[1,0],[0,1],[1,1]])x(T+(I-.5)*w,P+(q-.5)*A,4,f[(B+3)%4]),x(T+(I-.5)*w,P+(q-.5)*A,2,t)}let b=y*7;h.fillStyle=f[0],h.fillRect(0,0,o,b),h.fillRect(0,c-b,o,b),h.fillRect(0,0,b,c),h.fillRect(o-b,0,b,c),h.fillStyle=t;for(let M=0;M<o;M+=y*6)for(let C of[b*.5,c-b*.5])x(M+y*3,C,2,(M/y/6|0)%2?f[3]:t);for(let M=0;M<c;M+=y*6)for(let C of[b*.5,o-b*.5])x(C,M+y*3,2,(M/y/6|0)%2?f[3]:t);h.fillStyle=f[2],h.fillRect(b,b,o-2*b,y),h.fillRect(b,c-b-y,o-2*b,y),h.fillRect(b,b,y,c-2*b),h.fillRect(o-b-y,b,y,c-2*b)}if(e==="arcs"){let f=[[.3,.62,.4,.16],[.72,.4,.34,.17],[.52,1,.3,.12]];for(let[g,_,y,x]of f)h.lineWidth=u*x*.55,h.globalAlpha=.88,h.beginPath(),h.arc(o*g,c*_,c*y,Math.PI,0),h.stroke(),h.lineWidth=u*.02,h.beginPath(),h.arc(o*g,c*_,c*y*.45,Math.PI,0),h.stroke();h.globalAlpha=1}let d=h.getImageData(0,0,o,c),p=d.data,m=3;for(let f=0;f<p.length;f+=4){m=m*16807%2147483647;let g=f/4%o,_=f/4/o|0,y=(m/2147483647-.5)*20+(g&1^_&1?5:-5)+(_%3===0?-7:0);p[f]+=y,p[f+1]+=y,p[f+2]+=y}h.putImageData(d,0,0);let v=new ji(l);return v.colorSpace=Lt,v.anisotropy=8,this.cTap[a]=v}texCanne(e){let t=e?"b":"c";if(this.cCa=this.cCa||{},this.cCa[t])return this.cCa[t];let i=128,s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d");r.fillStyle="#6d5230",e&&r.fillRect(0,0,i,i);let a=(c,l,h,u,d,p)=>{for(let m of[-i,0,i])for(let v of[-i,0,i])r.strokeStyle="#5b4426",r.lineWidth=d+5,r.beginPath(),r.moveTo(c+m,l+v),r.lineTo(h+m,u+v),r.stroke(),r.strokeStyle=p,r.lineWidth=d,r.beginPath(),r.moveTo(c+m,l+v),r.lineTo(h+m,u+v),r.stroke()};if(e){for(let c=0;c<4;c++)a(c*32,0,c*32+64,i,13,"#f4e6cc"),a(c*32+64,0,c*32,i,13,"#ffffff");r.globalCompositeOperation="destination-out";for(let c=0;c<4;c++)for(let l=0;l<4;l++)r.beginPath(),r.arc(c*32+16,l*32+(c&1?16:0),4.5,0,7),r.fill()}else{for(let l of[0,64])a(l+10,0,l+10,i,9,"#ffffff"),a(l+30,0,l+30,i,9,"#f3e7d2"),a(0,l+10,i,l+10,9,"#fbf1e0"),a(0,l+30,i,l+30,9,"#ffffff");a(0,0,i,i,8,"#efe0c6"),a(0,64,64,i,8,"#efe0c6"),a(64,0,i,64,8,"#efe0c6"),a(i,0,0,i,8,"#f6ead6"),a(64,0,0,64,8,"#f6ead6"),a(i,64,64,i,8,"#f6ead6")}let o=new ji(s);return o.wrapS=o.wrapT=Pn,o.colorSpace=Lt,o.anisotropy=8,this.cCa[t]=o}film(){let i=document.createElement("canvas");i.width=960,i.height=640;let s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,640);[[0,"#5f7f95"],[.35,"#d8c3a2"],[.55,"#e8a878"],[.75,"#c56a4a"]].forEach(([o,c])=>r.addColorStop(o,c)),s.fillStyle=r,s.fillRect(0,0,960,640),s.fillStyle="#fbe3b8",s.beginPath(),s.arc(640,270,46,0,7),s.fill(),[["#b9775c",360,60,.006],["#8f5a4c",420,52,.009],["#5f4a44",480,44,.007],["#33312f",545,30,.012]].forEach(([o,c,l,h],u)=>{s.fillStyle=o,s.beginPath(),s.moveTo(0,640);for(let d=0;d<=960;d+=8)s.lineTo(d,c+Math.sin(d*h+u*2)*l+Math.sin(d*h*2.7+u)*l*.35);s.lineTo(960,640),s.fill()});let a=new ji(i);return a.colorSpace=Lt,a.anisotropy=8,a}texArt(e){if(this.cArt=this.cArt||{},this.cArt[e])return this.cArt[e];if(e===9)return this.cArt[9]=this.film();let t=480,i=680,s=document.createElement("canvas");s.width=t,s.height=i;let r=s.getContext("2d");r.fillStyle="#F1EBDE",r.fillRect(0,0,t,i);let a=[["#B8694A","#2F3E46","#D9A441"],["#42573F","#C9AD92","#B8694A"],["#23304A","#A5BFCC","#DDB05C"],["#5E3040","#E0A98A","#2F3E46"]][e%4],o=(l,h,u,d,p)=>{r.fillStyle=p,r.fillRect(l,h,u,d)};if(r.lineCap="round",e%4===0&&(r.fillStyle=a[0],r.beginPath(),r.arc(240,270,130,Math.PI,0),r.lineTo(370,470),r.lineTo(110,470),r.fill(),r.fillStyle=a[2],r.beginPath(),r.arc(300,210,58,0,7),r.fill(),r.fillStyle=a[1],r.beginPath(),r.ellipse(200,520,150,26,-.08,0,7),r.fill()),e%4===1){r.strokeStyle=a[0],r.lineWidth=5;for(let l=0;l<3;l++){let h=170+l*70;r.beginPath(),r.moveTo(h,580),r.quadraticCurveTo(h-20+l*18,360,h-40+l*42,130+l*30),r.stroke(),r.fillStyle=l===1?a[2]:a[0];for(let u=0;u<8;u++){let d=u/8,p=h-40*d+l*42*d,m=560-430*d+l*30*d;for(let v of[-1,1])r.save(),r.translate(p,m),r.rotate(v*.9-1.57),r.beginPath(),r.ellipse(34,0,36,11,0,0,7),r.fill(),r.restore()}}}if(e%4===2){for(let l=0;l<7;l++)r.fillStyle=[a[0],a[1],"#7F95A1"][l%3],r.globalAlpha=.92,r.beginPath(),r.moveTo(50,300+l*42),r.bezierCurveTo(160,230+l*50,300,390+l*28,430,290+l*44),r.lineTo(430,620),r.lineTo(50,620),r.fill();r.globalAlpha=1,r.fillStyle=a[2],r.beginPath(),r.arc(320,180,62,0,7),r.fill()}e%4===3&&(r.strokeStyle=a[0],r.lineWidth=9,r.beginPath(),r.moveTo(150,540),r.bezierCurveTo(60,320,250,300,220,180),r.bezierCurveTo(200,90,340,90,330,200),r.bezierCurveTo(320,330,400,380,320,540),r.stroke(),r.fillStyle=a[1],r.beginPath(),r.arc(165,250,64,0,7),r.fill(),r.fillStyle=a[2],r.fillRect(110,556,270,12));let c=new ji(s);return c.colorSpace=Lt,c.anisotropy=8,this.cArt[e]=c}taille(e,t){let i=this.mobile?Math.min(devicePixelRatio,2.25,Math.sqrt(19e5/(e*t))):Math.min(devicePixelRatio,2);this.r.setPixelRatio(i),this.r.setSize(e,t,!1);let s=e/t;this.cam.aspect=s,this.cam.fov=this.vue==="plan"?36:s>=1?60:Math.max(62,Math.min(86,2*Math.atan(Math.tan(.401)/s)*180/Math.PI)),this.fov0=this.cam.fov,this.cam.updateProjectionMatrix()}modeVue(e){this.vue=e;let t=e==="plan";this.chap.visible=t,this.ext.visible=!t;let i=this.P.DX-5;this.r.clippingPlanes=t?[new Ft(new U(0,-1,0),2.255),this.niveau==="et"?new Ft(new U(1,0,0),-i):new Ft(new U(-1,0,0),i)]:[];for(let s of Object.values(this.surf))(s.kind==="plafond"||s.id.endsWith("_h"))&&(s.mesh.visible=!t)}rendu(e,t,i=!0,s=i){let r=[...this.sale].filter(c=>this.pieces[c].niv===this.niveau);if(this.attend=r.length,r.length){let c=this.sale.has(e)?e:r[0];this.sale.delete(c);let l=this.vue==="plan";l&&this.modeVue("visite"),this.capturer(c),l&&this.modeVue("plan");for(let h of this.items.values())h.room===c&&this.lierPiece(h)}let a=this.vue==="plan"?(this.niveau==="et"?this.pieces.sej.ex*(this.mode==="soir"?1:1.05):this.pieces.sej.ex)*.9:(this.pieces[e]||this.pieces.sej).ex;this.expo+=(a-this.expo)*Math.min(1,t*(this.pret?3.2:1e3)),this.pret=!0,this.r.toneMappingExposure=this.expo;let o=this.kDeh/this.expo*(this.mode==="soir"?.45:1.22);this.mDeh.uniforms.k.value=o,this.mCap.color.set(this.mode==="soir"?"#0a0f1c":"#cfdfee").multiplyScalar(o),this.mGr.color.set(this.mode==="soir"?"#050607":"#5b6a44").multiplyScalar(o),this.mDep.color.set(this.mode==="soir"?"#1a2130":"#F3F7F8").multiplyScalar(o*.95);for(let c of Object.values(this.portes))Math.abs(c.cible-c.o)>.001&&(c.o+=(c.cible-c.o)*Math.min(1,t*6),Math.abs(c.cible-c.o)<.004&&(c.o=c.cible),c.G.rotation.y=c.ferme+c.dl*c.o,this.bouge=1,this.mode==="soleil"&&this.ombres());this.R.image(this.expo,i&&(s||!this.mobile),null,i)}calibrer(e){this.cS||(this.cS=new Ni,this.cM=new Yi({color:"#fff",roughness:1,metalness:0}),this.cS.add(new tt(new pr(1,24,16),this.cM)),this.cC=new Oi(-1.2,1.2,1.2,-1.2,.1,10),this.cR=new Ut(24,24,{type:oi}));let t=!this.cM.envMap;this.cM.envMap=e.env.texture,t&&(this.cM.needsUpdate=!0);let i=new Float32Array(576*4),s=0,r=0,a=0,o=0,c=0,l=this.r.getClearColor(new De).clone(),h=this.r.getClearAlpha();this.r.setClearColor("#000",0);for(let v=0;v<4;v++){this.cC.position.set(Math.cos(v*1.5708)*4,1.2,Math.sin(v*1.5708)*4),this.cC.lookAt(0,0,0),this.r.setRenderTarget(this.cR),this.r.clear(),this.r.render(this.cS,this.cC),this.r.readRenderTargetPixels(this.cR,0,0,24,24,i);for(let f=0;f<i.length;f+=4)i[f+3]>.99&&(s+=(i[f]+i[f+1]+i[f+2])/3,a+=i[f],o+=i[f+1],c+=i[f+2],r++)}this.r.setRenderTarget(null),this.r.setClearColor(l,h);let u=ft.uW.value,d=e.moy,p=e.R.uBo.value,m=d[0]*u.x+(d[1]*u.y+d[2]*u.z)*(p.r+p.g+p.b)/3+d[3]*(u.w+e.R.uEx.value);e.mes=s/r,e.R.uMo.value.setRGB(a/r,o/r,c/r),e.vise=m,e.R.uKi.value=Math.min(3.2,Math.max(.68,1.08*m/Math.max(s/r,1e-5)))}};var Le={chene:["#C8A478","#A17C50"],clair:["#DDC29A","#BF9D70"],noyer:["#80563A","#4E3220"],brun:["#6B4630","#3E2618"]},xd="#C46A4F",Lr="#7F8F6B",ts="#EAE4D8",Nb="#5A3E28",Ub="#C08A5A",Ob=0,Bb=20,ne=(n,e,t,i=0,s={})=>({i:"a"+ ++Ob,t:n,x:e,y:t,r:i,...s}),Se=(n,e,t,i=0,s={})=>ne(n,e+Bb,t,i,s),Fr=()=>({v:1,w:{mur_sej_0:{f:"pierre",a:"#E6DAC4",b:"#9A866B"},mur_sej_11:{f:"pierre",a:"#E6DAC4",b:"#9A866B"},mur_sej_5:{f:"uni",a:"#2A2B2E"},mur_sej_6:{f:"uni",a:"#2A2B2E"},...Object.fromEntries([0,1,2,3].map(n=>["mur_gri_"+n,{f:"uni",a:"#77757A"}])),...Object.fromEntries([0,1,2,3,4,5].map(n=>["mur_ros_"+n,{f:"uni",a:"#E3D3C6"}])),...Object.fromEntries([0,1,2,3].map(n=>["mur_bei_"+n,{f:"uni",a:"#E6DDCF"}]))},s:{},p:{},x:{},i:[],m:"jour"}),Dl=(n,e)=>{let t={};for(let i of n.surf)if(i[2]==="mur"&&!n.rooms[i[1]].vide){let s=e[i[0]]||e[i[1]]||e.tout;s&&(t[i[0]]=typeof s=="string"?{f:"uni",a:s}:s)}return t},Il=n=>Object.fromEntries(Object.entries(n).flatMap(([e,t])=>e.split(" ").map(i=>[i,{id:t}]))),Gs=n=>({f:"chaux",a:n}),Hs={f:"pierre",a:"#E9DEC9",b:"#A08C70"},Jo=[{id:"moodboard",nom:"Votre moodboard",txt:"Terracotta, sauge-olive, kilims, zellige, jarres et olivier.",pal:[ts,xd,Lr,Nb],f:n=>({v:1,m:"jour",x:{cui:["#7F8F6B","#80563A","#4A2F1D"],plan:["#E7E1D6","#B8694A",2],cred:["#6F7F4E","#D6CFBC"],bois:["#80563A","#4E3220"],bain:["#B5583A","#E0D3C2"],sou:["#6F7F4E","#D6CFBC"],vasque:["#80563A","#4E3220"],marche:["#A9693B","#794520"]},p:{},s:Il({"sej hall gri ch3 ros bei pal ni pr stu":"hongrie_m",cui:"dalle",sdb:"terrazzo",bua:"tomette"}),w:Dl(n,{tout:ts,mur_sej_0:Hs,mur_sej_11:Hs,mur_cui_2:Gs(xd),mur_sej_5:Gs(Lr),mur_sej_6:Gs(Lr),mur_stu_1:Gs(Lr),mur_gri_0:ts,gri:{f:"bas",a:ts,b:Lr,h:.95},mur_ch3_1:{f:"palmiers",a:ts},mur_ros_1:{f:"arche",a:ts,b:Ub},mur_bei_1:Gs("#B0573D"),bua:ts}),i:[ne("canape3",.5,6.98,-90,{c:{tissu:"#A6492F",tissu2:"#C08A3A",tissu3:"#E9E1D2",bois:Le.noyer}}),ne("tapis_g",1.62,7.1,90,{c:{tapis:"kilim",tissu:"#EADFC9",tissu2:"#A9553A"},s:[.92,.92,1]}),ne("table_basse_r",1.6,7.1,0,{c:{bois:Le.noyer},s:[.8,.8,1]}),ne("ecran_p",2.485,6.95,90,{z:1.52}),ne("projecteur",.72,6.95,-90),ne("lampadaire",.24,5.85,0),ne("cadre_m",.002,6.75,-90,{z:1.62,c:{art:1,bois:Le.noyer}}),ne("cadre_m",.002,7.45,-90,{z:1.62,c:{art:0,bois:Le.noyer}}),ne("poele",.36,.5,-45),ne("olivier",2.92,.5,0,{s:[.9,.9,1]}),ne("jarre_p",3.52,.3,0),ne("fauteuil_r",1.35,1.55,152,{c:{tissu:"#A6492F",tissu2:"#C08A3A",bois:Le.noyer}}),ne("tapis_r",1.55,3.55,0,{c:{tapis:"kilim2",tissu:"#EADFC9",tissu2:"#2F5A4E"}}),ne("table_enf",1.55,3.5,0,{c:{bois:Le.noyer}}),ne("chaise_enf",1.55,3.02,0,{c:{bois:Le.noyer,tissu2:"#7F8F6B"}}),ne("chaise_enf",1.55,3.98,180,{c:{bois:Le.noyer,tissu2:"#C46A4F"}}),ne("etagere_b",3.4,4.92,180,{c:{bois:Le.noyer},s:[.98,1,1]}),ne("table_rect",3.84,1.92,0,{s:[1,.95,1],c:{bois:Le.noyer}}),ne("ik_voxlov",3.42,1.22,0,{c:{bois:Le.noyer}}),ne("ik_voxlov",4.16,1.22,0,{c:{bois:Le.noyer}}),ne("ik_voxlov",3.42,2.62,180,{c:{bois:Le.noyer}}),ne("ik_voxlov",2.8,1.92,-90,{c:{bois:Le.noyer}}),ne("globes",3.9,1.92,0),ne("cadre_g",4.7,2.712,0,{z:1.5,c:{art:1}}),ne("applique",6.35,2.638,180,{z:1.72}),ne("chaussures",4.61,6.35,90,{c:{bois:Le.noyer}}),ne("miroir_rond",4.788,6.35,90,{z:1.55}),ne("patere",4.788,5.68,90,{z:1.65,c:{bois:Le.noyer}}),ne("tapis_c",4.05,6.75,90,{c:{tapis:"kilim",tissu:"#EADFC9",tissu2:"#A9553A"},s:[.95,.95,1]}),ne("lave_linge",7.025,3.04,90),ne("seche_linge",7.025,3.04,90,{z:.85}),ne("bureau",7.02,7.35,90,{c:{bois:Le.noyer},s:[1.1,1,1]}),ne("ik_flintan",6.35,7.35,-90,{c:{tissu:"#7F8F6B",maille:"#5f6b50"}}),ne("ik_lagkapten",6.52,5.03,0,{c:{bois:Le.noyer}}),ne("chaise_tissu",6.15,5.62,180,{c:{tissu:"#A6492F"}}),ne("chaise_tissu",6.95,5.62,180,{c:{tissu:"#A6492F"}}),ne("micro",6.15,5,90,{z:.73}),ne("micro",6.95,5,90,{z:.73}),ne("feutre",6.35,4.682,0,{z:1.5,c:{tissu:"#7F8F6B",tissu2:"#C46A4F"}}),ne("feutre",4.922,7,-90,{z:1.45,c:{tissu:"#C9AD92",tissu2:"#7F8F6B"},s:[1.2,1,1]}),ne("lampe",7.15,6.8,0,{z:.75}),ne("plante_monstera",5.32,8.2,0,{s:[.72,.72,.9]}),ne("ik_sinnerlig",6.12,6.6,0),Se("lit160",6.22,6.62,90,{c:{tissu:"#8A5A3C",tissu2:"#8A3A24",drap:"#F1E7D8",bois:Le.noyer}}),Se("chevet",7.11,5.46,90,{c:{bois:Le.noyer}}),Se("lampe",7.11,5.46,0,{z:.49}),Se("ik_storklinta6",3.64,6.35,-90,{c:{bois:Le.noyer}}),Se("pampa",3.72,5.3,0,{s:[.9,.9,.9]}),Se("tapis_g",4.95,6.62,90,{c:{tapis:"kilim",tissu:"#EADFC9",tissu2:"#7a2f20"}}),Se("suspension",5.35,6.4,0),Se("cadre_g",5.75,4.962,0,{z:1.5,c:{art:1}}),Se("lit90",.95,.98,90,{c:{tissu:"#7F8F6B",tissu2:"#C08A3A",bois:Le.noyer}}),Se("table_enf",1.75,2.45,0,{c:{bois:Le.noyer}}),Se("chaise_enf",1.75,2.95,180,{c:{bois:Le.noyer,tissu2:"#7F8F6B"}}),Se("tapis_r",1.75,2.55,0,{c:{tapis:"kilim2",tissu:"#EADFC9",tissu2:"#2F5A4E"}}),Se("coffre_j",.62,3.82,180,{c:{bois:Le.noyer}}),Se("ik_sinnerlig",1.6,2.3,0),Se("rideaux",0,3.385,-90,{c:{tissu:"#E9E1D2"}}),Se("lit90",.95,7.72,90,{c:{tissu:"#C46A4F",tissu2:"#7F8F6B",bois:Le.noyer}}),Se("ik_storklinta3",2.24,6.25,90,{c:{bois:Le.noyer}}),Se("tapis_r",1.05,6.1,0,{c:{tapis:"kilim",tissu:"#EADFC9",tissu2:"#A9553A"}}),Se("pouf",1.35,5.75,0,{c:{tissu:"#7F8F6B"}}),Se("tipi",.6,4.85,20,{s:[.92,.92,1]}),Se("suspension",1.2,6,0),Se("ik_friheten",6.1,1.95,90,{c:{tissu:"#7F8F6B"}}),Se("coffre_j",6.55,.5,0,{c:{bois:Le.noyer}}),Se("tapis_g",5.05,1.7,0,{c:{tapis:"kilim",tissu:"#EADFC9",tissu2:"#A9553A"},s:[.85,.9,1]}),Se("suspension",5.4,2,0),Se("barriere",2.94,5.2,0,{c:{bois:Le.noyer}})]})},{id:"ikea",nom:"Tout IKEA",txt:"Meubles IKEA aux vraies cotes, avec la liste et le total.",pal:["#F3EFE6","#E3CFAF","#7F8F6B","#AEB4B4"],f:n=>({v:1,m:"jour",x:{cui:["#EDEBE6","#C8A478","#A17C50"],plan:["#E9E6E0"],cred:["#8FA07E","#DAD5C6"],bois:["#C8A478","#A17C50"],bain:["#8FA07E","#DAD5C6"],sou:["#E8DFCF","#CFC5B2"],vasque:["#C8A478","#A17C50"],marche:["#C8A478","#A17C50"]},p:{},s:Il({"sej hall gri ch3 ros bei pal ni pr stu":"miel",cui:"dalle",sdb:"terrazzo",bua:"carreau_b"}),w:Dl(n,{tout:"#F1EBDD",mur_sej_0:Hs,mur_sej_11:Hs,mur_sej_5:"#A3AE93",mur_sej_6:"#A3AE93",mur_cui_2:"#C9AD92",mur_bei_1:"#C9AD92",mur_stu_1:"#A3AE93",gri:{f:"bas",a:"#F1EBDD",b:"#A3AE93",h:.95},mur_ch3_1:{f:"palmiers",a:"#F1EBDD"}}),i:[ne("ik_landskrona",.48,6.92,-90),ne("ik_lohals",1.62,7.1,90),ne("ik_lack",1.55,7.1,90),ne("ecran_p",2.485,6.95,90,{z:1.52}),ne("projecteur",.72,6.95,-90),ne("ik_nymane",.2,5.88,0),ne("poele",.36,.5,-45),ne("olivier",2.92,.5,0,{s:[.9,.9,1]}),ne("ik_poang",1.45,1.6,150),ne("ik_kallax147",2.92,4.915,180),ne("ik_gladom",.42,1.35,0),ne("ik_lisabo",3.9,1.92,0),ne("ik_lisabo_c",3.55,1.24,0),ne("ik_lisabo_c",4.22,1.24,0),ne("ik_lisabo_c",3.55,2.6,180),ne("ik_lisabo_c",2.98,1.92,-90),ne("ik_sinnerlig",3.9,1.92,0),ne("ik_bissa",4.64,6.35,90),ne("ik_nissedal",4.788,5.85,90,{z:1.1}),ne("lave_linge",7.025,3.04,90),ne("seche_linge",7.025,3.04,90,{z:.85}),ne("ik_lagkapten",7.02,7.34,90),ne("ik_markus",6.35,7.34,-90),ne("ik_tertial",7.1,6.82,90,{z:.73}),ne("ik_micke",6.65,4.945,0),ne("ik_odger",6.75,5.5,180),ne("ik_strandmon",5.6,7,-60,{c:{tissu:"#7F8F6B"}}),ne("feutre",6.4,4.682,0,{z:1.55,c:{tissu:"#93A084",tissu2:"#E9E1D2"}}),Se("ik_malm",6.26,6.62,90),Se("ik_hemnes_ch",7.14,5.44,90),Se("ik_fado",7.14,5.44,0,{z:.7}),Se("ik_storklinta6",3.64,6.35,-90),Se("ik_stockholm_m",3.372,6.35,-90,{z:1.5}),Se("ik_stoense",4.95,6.62,90,{}),Se("suspension",5.35,6.4,0),Se("ik_hemnes_b",.95,.72,0),Se("ik_trofast",.62,3.8,180),Se("ik_kyrre",1.9,2.6,0),Se("tapis_r",1.75,2.35,0,{c:{tapis:"bord",tissu:"#E9E1D2",tissu2:"#7F8F6B"}}),Se("rideaux",0,3.385,-90,{c:{tissu:"#E9E1D2"}}),Se("ik_sniglar",.55,7.63,180),Se("ik_storklinta3",2.24,6.25,90),Se("tapis_r",1.05,6.05,0,{c:{tapis:"arcs",tissu:"#E9E1D2",tissu2:"#C46A4F"}}),Se("ik_kallax77",.62,4.32,0),Se("suspension",1.2,6,0),Se("ik_friheten",6.1,1.95,90),Se("ik_lack_a",4.75,1.55,0),Se("suspension",5.4,2,0),Se("barriere",2.94,5.2,0,{c:{bois:Le.clair}})]})},{id:"claire",nom:"Sauge et ch\xEAne",txt:"Murs cr\xE8me, bois blond, touches de vert et de miel.",pal:["#F1EBDD","#C8A478","#A3AE93","#DDB05C"],f:n=>({v:1,m:"jour",x:{cui:["#97A58A","#C8A478","#A17C50"],plan:["#CFC3AE"],cred:["#EDE9E0","#D9D3C6"],bois:["#C8A478","#A17C50"],bain:["#8FA07E","#DAD5C6"],sou:["#8FA07E","#DAD5C6"],vasque:["#C8A478","#A17C50"],marche:["#C8A478","#A17C50"]},p:{},s:Il({"sej hall gri ch3 ros bei pal ni pr stu":"baton",cui:"dalle",sdb:"dalle",bua:"dalle"}),w:Dl(n,{tout:"#F1EBDD",mur_sej_11:Hs,mur_sej_0:Hs,mur_cui_2:Gs("#A3AE93"),mur_sej_5:"#A3AE93",mur_sej_6:"#A3AE93",mur_bei_1:{f:"feuilles",a:"#F1EBDD",b:"#A3AE93"},mur_gri_2:"#A3AE93",mur_ch3_1:{f:"palmiers",a:"#F1EBDD"},mur_ros_1:"#E2C6B9",mur_stu_1:"#A3AE93"}),i:[ne("canape3",.5,6.98,-90,{c:{tissu:"#E9E1D2",tissu2:"#DDB05C",tissu3:"#93A084",bois:Le.chene}}),ne("tapis_g",1.62,7.1,90,{c:{tapis:"berbere",tissu:"#EFE7D8",tissu2:"#6B5344"},s:[.92,.92,1]}),ne("table_basse_r",1.6,7.1,0,{c:{bois:Le.chene},s:[.8,.8,1]}),ne("ecran_p",2.485,6.95,90,{z:1.52}),ne("projecteur",.72,6.95,-90),ne("lampadaire",.24,5.85,0),ne("poele",.36,.5,-45),ne("plante_oiseau",2.92,.55,0,{s:[.72,.72,1]}),ne("fauteuil",1.45,1.55,150,{c:{tissu:"#93A084",bois:Le.chene}}),ne("etagere_b",3.4,4.92,180,{c:{bois:Le.chene},s:[.98,1,1]}),ne("tapis_r",1.55,3.55,0,{c:{tapis:"arcs",tissu:"#EFE7D8",tissu2:"#93A084"}}),ne("tipi",1.3,3.45,30),ne("table_rect",3.84,1.92,0,{s:[1,.95,1],c:{bois:Le.chene}}),ne("chaise",3.42,1.22,0,{c:{bois:Le.chene}}),ne("chaise",4.16,1.22,0,{c:{bois:Le.chene}}),ne("chaise",3.42,2.62,180,{c:{bois:Le.chene}}),ne("chaise",2.8,1.92,-90,{c:{bois:Le.chene}}),ne("suspension",3.84,1.92,0),ne("console",4.62,6.35,90,{c:{bois:Le.chene}}),ne("miroir_rond",4.788,6.35,90,{z:1.55}),ne("tapis_c",3.98,6.75,90,{c:{tapis:"bord",tissu:"#EFE7D8",tissu2:"#93A084"},s:[.95,.95,1]}),ne("lave_linge",7.025,3.04,90),ne("seche_linge",7.025,3.04,90,{z:.85}),ne("bureau",7.02,7.35,90,{c:{bois:Le.chene}}),ne("chaise_bureau",6.35,7.35,-90,{c:{tissu:"#93A084"}}),ne("canape2",6.88,5.62,90,{c:{tissu:"#93A084",tissu2:"#DDB05C",bois:Le.chene}}),ne("feutre",6.1,4.682,0,{z:1.55,c:{tissu:"#E9E1D2",tissu2:"#93A084"}}),Se("lit160",6.22,6.62,90,{c:{tissu:"#C9AD92",tissu2:"#93A084",bois:Le.chene}}),Se("chevet",7.11,5.46,90,{c:{bois:Le.chene}}),Se("lampe",7.11,5.46,0,{z:.49}),Se("commode",3.62,6.35,-90,{c:{bois:Le.chene}}),Se("tapis_g",4.95,6.62,90,{c:{tapis:"berbere",tissu:"#EFE7D8",tissu2:"#6B5344"}}),Se("suspension",5.35,6.4,0),Se("lit90",.95,.98,90,{c:{tissu:"#93A084",tissu2:"#DDB05C",bois:Le.clair}}),Se("coffre_j",.62,3.82,180,{c:{bois:Le.clair}}),Se("table_enf",1.75,2.45,0,{c:{bois:Le.clair}}),Se("chaise_enf",1.75,2.95,180,{c:{bois:Le.clair,tissu2:"#DDB05C"}}),Se("suspension",1.6,2.3,0),Se("rideaux",0,3.385,-90,{c:{tissu:"#E9E1D2"}}),Se("lit90",.95,7.72,90,{c:{tissu:"#E2C6B9",tissu2:"#93A084",bois:Le.clair}}),Se("commode",2.25,6.2,90,{c:{bois:Le.clair}}),Se("tapis_r",1.05,6.1,0,{c:{tapis:"arcs",tissu:"#EFE7D8",tissu2:"#C46A4F"}}),Se("suspension",1.2,6,0),Se("canape2",6.88,2.35,90,{c:{tissu:"#D3AB9C",tissu2:"#E9E1D2",bois:Le.chene}}),Se("tapis_g",5.4,2.15,90,{c:{tapis:"raye",tissu:"#EFE7D8",tissu2:"#C9AD92"},s:[.9,.9,1]}),Se("coffre_j",6.45,.5,0,{c:{bois:Le.clair}}),Se("suspension",5.4,2,0),Se("barriere",2.94,5.2,0,{c:{bois:Le.clair}})]})}];var Dd=document.createElement("style");Dd.textContent=ld;document.head.append(Dd);var z=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="style"?i.style.cssText=r:s==="html"?i.innerHTML=r:s==="aria-pressed"||s==="aria-selected"?i.setAttribute(s,String(!!r)):r!==!1&&r!=null&&i.setAttribute(s,r===!0?"":r);return i.append(...t.flat().filter(s=>s!=null&&s!==!1)),i},kb={undo:'<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12h-2" transform="translate(0 -4)"/>',redo:'<path d="m15 7 5 5-5 5"/><path d="M20 12H10a6 6 0 0 0 0 12h2" transform="translate(0 -4)"/>',photo:'<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.6"/><path d="M8.5 7 10 4.5h4L15.500 7"/>',part:'<path d="M12 15V4m0 0L8 8m4-4 4 4"/><path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',av:'<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><path d="M12 3v18"/><path d="M4 16l5-5"/>',murs:'<path d="M5 4h11v6H5z"/><path d="M16 7h3v6h-7v3"/><rect x="10.500" y="16" width="3" height="5" rx="1"/>',sols:'<path d="M3 8h18M3 16h18M8 3v5M15 8v8M9 16v5"/><rect x="3" y="3" width="18" height="18" rx="2"/>',meubles:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M6 18v2m12-2v2"/>',amb:'<path d="M12 3a9 9 0 1 0 0 18c1.700 0 2-1.200 1.400-2.300-.7-1.300.1-2.700 1.600-2.700H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><circle cx="8" cy="10" r="1"/><circle cx="12.500" cy="7.500" r="1"/><circle cx="16.500" cy="10.500" r="1"/>',lum:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',fer:'<path d="M6 6l12 12M18 6 6 18"/>',tg:'<path d="M4 12a8 8 0 1 0 3-6.200"/><path d="M4 4v5h5"/>',td:'<path d="M20 12a8 8 0 1 1-3-6.200"/><path d="M20 4v5h-5"/>',dup:'<rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',sup:'<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13"/>'},ss=n=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.innerHTML=kb[n],e},vi=innerWidth,ci=innerHeight,zb=()=>innerWidth<900,ki=()=>innerWidth>=900||innerWidth>innerHeight&&innerWidth>=640,Zl=()=>zb()?304:360,Gb=n=>JSON.parse(JSON.stringify(n)),Mt=n=>Math.round(n*100),Gl=(n,e=2)=>n.toFixed(e).replace(".",","),Me,N,ye=Fr(),bt=null,Pt=null,xt="sej",Ks="murs",Nr="Salon",as=[],Vr=[],Vs=null,yt=!0,Ll=!1,Fl=!1,Id=new Set(["canape3","canape2","canape_angle","meuble_tv","biblio","buffet","lit160","lit140","lit90","chevet","commode","armoire","bureau","console","banc","chaussures","frigo","lave_linge","lave_vaisselle","lit_bebe","tv","etagere_b","coffre_j"]),Hb=new Set(["buffet","console","table_basse","suspension","suspension_dome"]),kr=z("div",{id:"ch"},z("div",{},z("p",{},"La maison se pr\xE9pare"),z("u")));document.body.append(kr);var Nl=.04,Ul=n=>{Nl=Math.min(1,Nl+n),kr.querySelector("u").style.setProperty("--k",(Nl*100).toFixed(0)+"%")},bi=z("canvas",{id:"c",tabindex:"0","aria-label":"Vue 3D de la maison"});document.body.prepend(bi);(async()=>{try{Me=await hd();for(let e in Me.meubles){let t=Me.meubles[e];if(t.ik){t.dos&&Id.add(e),t.pl&&(Xl[e]=t.pl);continue}e.startsWith("lit")&&(t.lit=1),e==="canape_angle"&&(t.L=[.94,.95]);let i=[t.sc[0],t.sc[2],t.sc[1]];!Hb.has(e)&&i.some((s,r)=>Math.abs(s-t.dim[r])>.012)&&(t.dim=i.map(s=>Math.round(s*100)/100))}Ul(.2),N=new Yo(bi,Me),await N.init(Ul)}catch(e){console.error(e),kr.querySelector("p").textContent="La 3D n'a pas pu d\xE9marrer sur cet appareil. Essayez avec un navigateur \xE0 jour (Chrome, Safari, Edge ou Firefox).";return}Jb(),px();let n=jb()||qb();n?ye=n:ye=Fr(),xi(),qr("sej",!0),_n(),addEventListener("resize",_n),Nd(performance.now()),Ul(1),setTimeout(()=>{kr.style.opacity=0,setTimeout(()=>kr.remove(),550)},250),n||Rx(),window.__A={M:N,get S(){return ye},set S(e){ye=e,xi()},cam:ee,aller:qr,D:Me,vue:e=>eh(e),AMBIANCES:Jo,choisirItem:rs,onglet:e=>js(e),amb:e=>{ye=Jo[e].f(Me.plan),xi()},regarde:Ql}})();var Vb={ni:"mur_gri_0",pr:"mur_ros_1",cgb:"mur_hall_1",cag:"mur_hall_1"},Wb={cui:"dalle",sdb:"terrazzo",bua:"carreau_b"},Hl=n=>ye.s[n]&&ye.s[n].id||Wb[n]||(Me.plan.rooms[n]&&Me.plan.rooms[n].niv==="et"?"merbau":"miel");function xi(){bt&&!ye.i.some(h=>h.i===bt)&&(bt=null);for(let h of Object.values(N.surf)){if(h.kind==="mur"){let u=ye.w[h.id]||ye.w[Vb[h.room]]||{},d=Xo.find(p=>p.id===(u.f||"uni"));N.appliquerMotif(h,{...d,c1:u.a||d.c1||"#EDECE8",c2:u.b||d.c2,p:d.id==="bas"?[u.h||1.05,0,0,0]:d.p})}if(h.kind==="sol"){let u=ye.s[h.room]||{},d=Ir.find(p=>p.id===Hl(h.room));N.appliquerMotif(h,{...d,c1:u.a||d.c1,c2:u.b||d.c2})}if(h.kind==="plafond"&&(h.mat.userData.u.uC1.value.set(ye.p[h.room]||"#F1F0EC"),h.moyCol=null),h.kind==="seuil"){let u=ye.s[h.room]||{},d=Ir.find(p=>p.id===Hl(h.room));N.appliquerMotif(h,{...d,c1:u.a||d.c1,c2:u.b||d.c2})}}let n=(h,u,d,p)=>{for(let m of N.fix[h]||[])m.color.set(u),d&&m.userData.u.uC3.value.set(d),p!==void 0&&(m.userData.u.uGn.value=p)},e=ye.x.cui||["#EDEBE6","#EDEBE6"];n("front_bas",e[0]),n("front_haut",e[1],e[2]||e[1],e[2]?1:0);let t=ye.x.plan||["#E9E6E0"];n("plan",t[0],t[1],t[2]||0);let i=ye.x.bois||["#B48A5C","#7C5A38"];n("bois_e",i[0],i[1]);let s=ye.x.marche||["#B08A5E","#7C5A38"];n("marche",s[0],s[1]);let r=ye.x.vasque||["#B48A5C","#7C5A38"];n("front_sdb",r[0],r[1]),[...N.mPorte,...N.fix.porte].forEach(h=>h.color.set(ye.x.porte||"#EFEEEA"));let a=ye.w.mur_sej_5||{};n("poutre",((a.f||"uni")==="uni"||a.f==="chaux")&&a.a||"#EDECE8");let o=(h,u)=>{let d=ye.x[h]||u;N.appliquerMotif({mat:N.dec[h]},{t:d[2]||13,p:d[2]===6?[.15,.075,.002,.5]:[.1,.1,.0022,0],c1:d[0],c2:d[1]||"#D9D0BF",r:d[2]===6?.16:.2})};o("cred",["#EDE9E0","#D9D3C6"]),o("bain",["#EDE9E0","#D9D3C6"]),o("sou",["#EDE9E0","#D9D3C6"]),n("tablier",(ye.x.bain||["#EDE9E0"])[0]);let c=new Set(ye.i.map(h=>h.i));for(let h of[...N.items.keys()])c.has(h)||N.oter(h);let l=ye.i.filter(h=>Me.meubles[h.t]);l.sort((h,u)=>(Me.meubles[u.t].tapis?1:0)-(Me.meubles[h.t].tapis?1:0)),l.forEach(h=>N.poser(h)),N.mode=ye.m||"jour",N.majLumiere(),N.ombres(),vn(),yt=!0,Ws=null}function en(){as.push(JSON.stringify(ye)),as.length>60&&as.shift(),Vr=[],Xs()}function Bn(n){en(),n(ye),xi(),Pi(),ot()}var vd;function Pi(){clearTimeout(vd),vd=setTimeout(()=>{try{localStorage.setItem("maison",JSON.stringify(ye))}catch{}},250)}var qb=()=>{try{let n=JSON.parse(localStorage.getItem("maison"));return n&&n.v===1?n:null}catch{return null}};function Zo(n=1){let e=n>0?as:Vr,t=n>0?Vr:as;e.length&&(t.push(JSON.stringify(ye)),ye=JSON.parse(e.pop()),xi(),Pi(),ot(),Xs())}var Xb=async n=>{let e=new Blob([JSON.stringify(n)]).stream().pipeThrough(new CompressionStream("deflate-raw")),t=new Uint8Array(await new Response(e).arrayBuffer()),i="";return t.forEach(s=>i+=String.fromCharCode(s)),btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},Ld=async n=>{let e=Uint8Array.from(atob(n.trim().replace(/-/g,"+").replace(/_/g,"/")),i=>i.charCodeAt(0)),t=JSON.parse(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text());if(t.v!==1||!Array.isArray(t.i))throw 0;return t};function jb(){let n=location.hash.match(/v=([\w-]+)/);return n&&Ld(n[1]).then(e=>{ye=e,xi(),ot(),history.replaceState(null,"",location.pathname),Ci("Version partag\xE9e ouverte")}).catch(()=>Ci("Ce lien est incomplet, je garde votre version.")),null}var ee={x:3.9,y:4.4,yaw:0,pit:-.06,z:1.58,vy:0,vp:0,f:0,fz:1,px:3.67,py:4.33,d:19,t:1e-4,a:0},gn=null,Ws=null,ic=null,Qi=.1,At=280,os=95,Wr=.5,Vl=(n,e)=>[Math.round(n/Qi),Math.round((e+Wr)/Qi)],Kb=()=>Object.values(Me.plan.doors).map(n=>n.axe==="x"?[n.f[0]-.06,n.s[0],n.f[1]+.06,n.s[1]]:[n.s[0],n.f[0]-.06,n.s[1],n.f[1]+.06]),$l=[],Yb=()=>{let n=Me.plan.DX;$l=[[6.7,0,7.33,2.64,"la cuisine"],[4.66,1.13,5.64,2.64,"l'\xEElot"],[2.49,5.12,3.38,7.92,"l'escalier"],[2.49,7.88,3.6,8.67,"l'escalier"],[6.72,3.37,7.33,4.61,"le bac et la colonne"],[n+6.63,3.31,n+7.33,4.91,"la baignoire"],[n+4.95,3.31,n+5.37,4.02,"les WC"],[n+5.6,4.44,n+6.62,4.91,"le meuble vasque"]]};function _d(n,e){for(let t in Me.plan.rooms){let i=Me.plan.rooms[t];if(!i.vide&&zs(i.poly,n,e))return N.hauteur(t,n,e)>1.72&&!$l.some(s=>n>s[0]&&n<s[2]&&e>s[1]&&e<s[3])}return Fd.some(t=>n>=t[0]&&n<=t[2]&&e>=t[1]&&e<=t[3])}var Fd;function Jb(){Yb(),Fd=Kb(),ic=new Uint8Array(At*os);for(let n=0;n<os;n++)for(let e=0;e<At;e++){let t=e*Qi,i=n*Qi-Wr,s=.19;_d(t,i)&&[[s,0],[-s,0],[0,s],[0,-s]].every(([r,a])=>_d(t+r,i+a))&&(ic[n*At+e]=1)}}function Zb(){let n=new Uint8Array(At*os);for(let e of ye.i){let t=Me.meubles[e.t];if(!t||t.tapis||t.plafond||t.mur!==void 0||(e.z||0)>.3)continue;let[i,s]=tn(e),r=(e.r||0)*Math.PI/180,a=Math.cos(r),o=Math.sin(r),c=Math.hypot(i,s)/2+.2;for(let l=0;l<os;l++){let h=l*Qi-Wr-e.y;if(!(Math.abs(h)>c))for(let u=0;u<At;u++){let d=u*Qi-e.x;if(Math.abs(d)>c)continue;let p=d*a+h*o,m=-d*o+h*a;Math.abs(p)<i/2+.1&&Math.abs(m)<s/2+.1&&(n[l*At+u]=1)}}}return n}function $b(n,e,t,i){for(let s of[!0,!1]){let r=s?Ws=Ws||Zb():null,a=x=>ic[x]&&(!r||!r[x]),o=(x,w)=>{let A=-1,b=1e9,[M,C]=Vl(x,w);for(let T=Math.max(0,C-12);T<Math.min(os,C+13);T++)for(let P=Math.max(0,M-12);P<Math.min(At,M+13);P++){let F=T*At+P;if(a(F)){let B=(P-x/Qi)**2+(T-(w+Wr)/Qi)**2;B<b&&(b=B,A=F)}}return A},c=o(n,e),l=o(t,i);if(c<0||l<0)continue;let h=new Float32Array(At*os).fill(1e9),u=new Int32Array(At*os).fill(-1),d=[[0,c]];h[c]=0;let p=l%At,m=l/At|0,v=!1;for(;d.length;){let x=0;for(let M=1;M<d.length;M++)d[M][0]<d[x][0]&&(x=M);let[,w]=d[x];if(d[x]=d[d.length-1],d.pop(),w===l){v=!0;break}let A=w%At,b=w/At|0;for(let M=-1;M<=1;M++)for(let C=-1;C<=1;C++){if(!C&&!M)continue;let T=(b+M)*At+A+C;if(!a(T)||C&&M&&(!a(b*At+A+C)||!a((b+M)*At+A)))continue;let P=h[w]+(C&&M?1.414:1);P<h[T]-1e-4&&(h[T]=P,u[T]=w,d.push([P+Math.hypot(A+C-p,b+M-m),T]))}}if(!v)continue;let f=[];for(let x=l;x>=0;x=u[x])f.unshift([x%At*Qi,(x/At|0)*Qi-Wr]);let g=(x,w)=>{let A=Math.ceil(Math.hypot(x[0]-w[0],x[1]-w[1])/.05);for(let b=0;b<=A;b++){let[M,C]=Vl(x[0]+(w[0]-x[0])*b/A,x[1]+(w[1]-x[1])*b/A);if(!a(C*At+M))return!1}return!0},_=[f[0]],y=0;for(;y<f.length-1;){let x=f.length-1;for(;x>y+1&&!g(f[y],f[x]);)x--;_.push(f[x]),y=x}return _}return null}var Qb={sej:[3.9,4.7,.9,1.3],cui:[3.2,.75,7,1.75],hall:[4.35,8.2,3.6,3.2],bua:[5.25,4.3,6.9,3.3],stu:[5.25,5,6.7,8.2],gri:[22.9,3.6,20.6,1.4],ch3:[22.1,4.6,20.7,7.6],ros:[24.4,3.7,26.3,1.3],sdb:[25.15,4.55,26.6,3.7],bei:[24,5.3,26.2,7.6],pal:[24.45,4.5,22.6,4.45]};function Ql(n,e,t,i,s=-.07){ee.x=n,ee.y=e,ee.yaw=Math.atan2(t-n,-(i-e)),ee.pit=s,ee.vy=ee.vp=0,yt=!0}function qr(n,e){let t=Qb[n];t&&(N.vue!=="visite"&&eh("visite"),gn=null,xt=n,N.changerNiveau(Me.plan.rooms[n].niv),Ql(...t,vi<ci?-.2:-.07),Pt=null,vn(),ot(),kn())}function eh(n){N.modeVue(n==="visite"?"visite":"plan"),N.sous=n,n==="plan"&&(ee.t=.02,ee.a=0),n==="maquette"&&(ee.t=.74,ee.a=N.niveau==="et"?-.42:-.55),n!=="visite"&&th(),gn=null,_n(),document.querySelectorAll("#vue button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.v===n)),vn(),yt=!0,kn()}function th(){let n=vi,e=ci,t=ki()?Zl():0,i=ki()?0:54,s=n-t,r=e-i-60,a=Math.tan(18*Math.PI/180),o=s<r*.86,c=N.sous==="maquette",l=c?12.6:9,h=c?11.2:10.4;ee.d=Math.max(h/(2*a)*(e/r),l/(2*a)*(n/s)/(n/e)),ee.px=3.6+(N.niveau==="et"?Me.plan.DX:0),ee.py=4.33,ee.ox=t/2,ee.oy=-i/2+22}function Kr(){let n=N.cam;if(N.vue==="visite"){if(qs)n.clearViewOffset();else{let e=vi,t=ci;ki()?n.setViewOffset(e,t,-Zl()/2,0,e,t):n.clearViewOffset()}n.position.set(ee.x,ee.z,ee.y),n.rotation.set(ee.pit,-ee.yaw,0,"YXZ"),n.near!==.04&&(n.near=.04,n.far=160)}else{let e=Math.sin(ee.t),t=Math.cos(ee.t);n.position.set(ee.px+ee.d*e*Math.sin(ee.a),ee.d*t,ee.py+ee.d*e*Math.cos(ee.a)),n.up.set(0,1,0),ee.t<.05&&n.up.set(-Math.sin(ee.a),0,-Math.cos(ee.a)),n.lookAt(ee.px,0,ee.py),n.near=1,n.far=80;let i=vi,s=ci;n.setViewOffset(i,s,-ee.ox||0,-ee.oy||0,i,s)}n.updateProjectionMatrix(),n.updateMatrixWorld()}var gi=new Set,yd=0,Md=0;function Nd(n){requestAnimationFrame(Nd);let e=Math.min(.05,(n-yd)/1e3);if(yd=n,document.hidden)return;let t=!1;if(N.vue==="visite"){let a=(gi.has("arrowup")||gi.has("z")||gi.has("w")?1:0)-(gi.has("arrowdown")||gi.has("s")?1:0),o=(gi.has("d")?1:0)-(gi.has("q")||gi.has("a")?1:0),c=(gi.has("arrowright")?1:0)-(gi.has("arrowleft")?1:0);if(c&&(ee.yaw+=c*e*1.7,t=!0),a||o){gn=null;let h=Math.sin(ee.yaw),u=-Math.cos(ee.yaw),d=Math.hypot(a,o),p=e*1.9/d;ex((h*a-u*o)*p,(u*a+h*o)*p),t=!0}if(gn){let h=gn[0],u=h[0]-ee.x,d=h[1]-ee.y,p=Math.hypot(u,d),m=Math.min(1,ee.f+=e*3)*1.9*e;p<=m?(ee.x=h[0],ee.y=h[1],gn.shift(),gn.length||(gn=null,ee.f=0)):(ee.x+=u/p*m,ee.y+=d/p*m),t=!0}if(Math.abs(ee.vy)+Math.abs(ee.vp)>1e-4&&!xn.size){ee.yaw+=ee.vy,ee.pit=Math.max(-1.35,Math.min(1.35,ee.pit+ee.vp));let h=Math.exp(-e*7);ee.vy*=h,ee.vp*=h,t=!0}let l=N.pieceDe(ee.x,ee.y);l&&l!==xt&&!Me.plan.rooms[l].vide&&(xt=l,kn(),Ks!=="meubles"&&!Pt&&ot())}let i=N.vue!=="visite"?0:N.pieces[xt].ex,s=N.attend>0||N.vue==="visite"&&Math.abs(N.expo-i)>i*.01&&i||Object.values(N.portes).some(a=>Math.abs(a.cible-a.o)>.001),r=t||yt||s;if(r||N.R.n<(N.mobile?16:28)){Kr();let a=n-Md<120;Md=n,N.rendu(xt,e,r,t||s||it&&it.mv>4),N.R.mesurer(e*1e3,r&&a&&!s)&&_n(),yt=!1,r&&(fx(),mx())}}function ex(n,e){let t=(i,s)=>{let[r,a]=Vl(i,s);return ic[a*At+r]};t(ee.x+n,ee.y+e)?(ee.x+=n,ee.y+=e):t(ee.x+n,ee.y)?ee.x+=n:t(ee.x,ee.y+e)&&(ee.y+=e)}function _n(){let n=ki()?14:ix();vi=innerWidth,ci=ki()?innerHeight:Math.round(innerHeight-n+16),bi.style.height=ci+"px",N.taille(vi,ci),N.vue==="visite"&&(N.cam.fov=Math.max(30,Math.min(94,N.fov0*ee.fz))),tx=ki()?0:n,document.documentElement.style.setProperty("--bas",n+"px"),N.vue!=="visite"&&th(),yt=!0}var tx=0,ix=()=>{let n=document.getElementById("pan");return n?n.getBoundingClientRect().height:0},xn=new Map,it=null,cs=new br;cs.layers.enableAll();var ih=(n,e,t)=>(Kr(),cs.setFromCamera(new ke(n/vi*2-1,-(e/ci)*2+1),N.cam),cs.intersectObjects(t||[...N.gm.children,...N.g.children,...Object.values(N.portes).map(i=>i.G)],!0).filter(i=>i.object.visible&&!N.vitres.includes(i.object)));bi.addEventListener("pointerdown",n=>{bi.focus({preventScroll:!0});try{bi.setPointerCapture(n.pointerId)}catch{}if(xn.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t:performance.now()}),ee.vy=ee.vp=0,xn.size===1){if(it={type:"vue",mv:0,bt:n.button},bt){let e=ih(n.clientX,n.clientY)[0];e&&e.object.userData.item===bt&&ox(n,e)}}else it&&it.type==="item"&&zd(),it={type:"pince",d:Ud(),mv:9}});var Ud=()=>{let[n,e]=[...xn.values()];return Math.hypot(n.x-e.x,n.y-e.y)};bi.addEventListener("pointermove",n=>{let e=xn.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;if(e.x=n.clientX,e.y=n.clientY,!!it){if(it.mv=Math.max(it.mv,Math.hypot(e.x-e.x0,e.y-e.y0)),it.type==="pince"&&xn.size===2){let s=Ud();Bd(it.d/s),it.d=s,N.vue!=="visite"&&Sd(t/2,i/2);return}if(!(it.mv<5)){if(it.type==="item")return cx(n);if(N.vue==="visite"){let s=N.cam.fov*Math.PI/180/ci*1.15;ee.yaw-=t*s,ee.pit=Math.max(-1.35,Math.min(1.35,ee.pit+i*s)),ee.vy=-t*s*.8,ee.vp=i*s*.8}else N.sous==="maquette"&&it.bt!==2?(ee.a-=t*.006,ee.t=Math.max(.06,Math.min(1.25,ee.t-i*.005))):Sd(t,i);yt=!0}}});function Sd(n,e){let t=2*ee.d*Math.tan(18*Math.PI/180)/ci,i=Math.cos(ee.a),s=Math.sin(ee.a);ee.px-=(n*i+e*s)*t,ee.py-=(-n*s+e*i)*t;let r=N.niveau==="et"?Me.plan.DX:0;ee.px=Math.max(r-1,Math.min(r+8.5,ee.px)),ee.py=Math.max(-1,Math.min(10,ee.py)),yt=!0}var Od=n=>{let e=xn.get(n.pointerId);if(xn.delete(n.pointerId),!(!e||!it)){if(it.type==="item"){zd(),it=null;return}it.mv<6&&performance.now()-e.t<600&&it.type==="vue"&&n.type==="pointerup"&&nx(e.x,e.y),performance.now()-e.t>60&&it.mv<6&&(ee.vy=ee.vp=0),xn.size?it={type:"vue",mv:9}:it=null}};bi.addEventListener("pointerup",Od);bi.addEventListener("pointercancel",Od);bi.addEventListener("contextmenu",n=>n.preventDefault());bi.addEventListener("wheel",n=>{n.preventDefault(),Bd(Math.exp(Math.sign(n.deltaY)*.09))},{passive:!1});function Bd(n){N.vue==="visite"?(ee.fz=Math.max(.42,Math.min(1.3,ee.fz*n)),N.cam.fov=Math.max(30,Math.min(94,N.fov0*ee.fz))):ee.d=Math.max(5,Math.min(48,ee.d*n)),yt=!0}function nx(n,e){let t=ih(n,e)[0];if(!t)return;let i=t.object.userData;if(i.item){rs(i.item);return}if(N.vue==="visite"&&["marche","limon"].includes(i.equip)&&!bt){sx();return}if(i.porte&&N.vue==="visite"){let s=N.portes[i.porte];s.cible=s.cible>.5?0:1,yt=!0;return}if(i.surf&&i.surf.kind==="mur"&&!Me.plan.rooms[i.surf.room].vide){if(bt){rs(null);return}Pt=i.surf.id,xt=N.vue==="visite"?xt:i.surf.room,Ks="murs",js("murs"),vn(!0);return}if(i.surf&&i.surf.kind==="sol"){if(bt){rs(null);return}if(N.vue==="visite"){let s=$b(ee.x,ee.y,t.point.x,t.point.z);s&&s.length>1&&(s.shift(),gn=s,ee.f=.2,Pt=null,vn())}else xt=i.surf.room,Pt=null,vn(),ot(),kn(),yt=!0;return}if(i.equip&&["front_bas","front_haut","plan","tablier","front_sdb"].includes(i.equip)||i.faience){let s=i.room;(s==="cui"||s==="sdb")&&(xt=N.vue==="visite"?xt:s,Ed=s),bt=null,Pt=null,js("murs"),requestAnimationFrame(()=>document.getElementById(Ed==="sdb"?"z-fa":"z-cui")?.scrollIntoView({behavior:"smooth",block:"center"}));return}bt&&rs(null)}var Ed=null,Wl=z("div",{id:"voile"});document.body.append(Wl);function ql(n,e){N.niveau!==n&&(Wl.classList.add("on"),setTimeout(()=>{N.vue==="visite"?e?(xt=e[0],N.changerNiveau(n),Ql(...e.slice(1)),ot(),kn()):qr(n==="et"?"pal":"hall"):(N.changerNiveau(n),xt=n==="et"?"pal":"sej",N.sale.size,N.modeVue("plan"),th(),ot(),kn());for(let t=0;t<4;t++)Kr(),N.rendu(xt,1,!0,!0);yt=!0,setTimeout(()=>Wl.classList.remove("on"),60)},190))}var sx=()=>N.niveau==="et"?ql("rdc",["hall",3.95,7.6,4,5.6,-.08]):ql("et",["pal",22.94,4.85,24.4,4.5,-.08]),wd;function vn(n){for(let e of Object.values(N.surf))e.kind==="mur"&&(e.mat.userData.u.uSel.value=0);if(clearTimeout(wd),Pt&&N.surf[Pt]&&n){let e=N.surf[Pt].mat.userData.u.uSel;e.value=.2,wd=setTimeout(()=>{e.value=0,yt=!0},420)}yt=!0}var yn=()=>ye.i.find(n=>n.i===bt),tn=n=>{let e=Me.meubles[n.t].dim,t=n.s||[1,1,1];return[e[0]*t[0],e[1]*t[1],e[2]*t[2]]},nh=(n,e={})=>{let[t,i]=tn(n),s=((e.r??n.r)||0)*Math.PI/180,r=Math.abs(Math.cos(s)),a=Math.abs(Math.sin(s));return[(t*r+i*a)/2,(t*a+i*r)/2]},rx=[["x",4.171,0,2.72],["y",5.12,3.42,4.79],["y",5.17,2.5,3.42],["x",2.92,5.17,8.67],["x",3.42,5.12,5.17]],ax=n=>n.pos<15&&rx.some(e=>e[0]==="x"===n.v&&Math.abs(e[1]-n.pos)<.01&&n.s0>e[2]-.02&&n.s1<e[3]+.02)||!n.v&&Math.abs(n.pos-5.22)<.01&&n.s0>20;function kd(n){let e=Me.plan.rooms[n].poly;return e.map((t,i)=>{let s=e[(i+1)%e.length],r=Math.abs(t[0]-s[0])<1e-6,a=Math.hypot(s[0]-t[0],s[1]-t[1]),o=[-(s[1]-t[1])/a,(s[0]-t[0])/a];return{v:r,pos:r?t[0]:t[1],s0:Math.min(r?t[1]:t[0],r?s[1]:s[0]),s1:Math.max(r?t[1]:t[0],r?s[1]:s[0]),n:o,i,l:a}}).filter(t=>!ax(t))}function Xr(n,e,t,i=!0){let s=N.pieceDe(e,t)||N.items.get(n.i)?.room||xt,r=Me.meubles[n.t],[a,o]=nh(n),c=e,l=t,h=r.tapis?.012:.013;for(let u=0;u<2;u++)for(let d of kd(s)){let p=d.v?c:l,m=d.v?a:o,v=d.v?l:c,f=d.v?o:a,g=d.v?d.n[0]:d.n[1];if(v+f<d.s0+.03||v-f>d.s1-.03)continue;let _=(p-d.pos)*g;if(_<-.05)continue;let y=_-m;if(y<h||i&&y<.1&&u===0){let x=d.pos+g*(m+h);d.v?c=x:l=x}}return[c,l]}function ox(n,e){let t=yn();if(!t)return;it={type:"item",mv:0,avant:JSON.stringify(ye),dx:0,dy:0,h:e.point.y};let i=Me.meubles[t.t],s=Qo(n.clientX,n.clientY,i.mur!==void 0||i.plafond?null:Math.min(e.point.y,1.2));s&&i.mur===void 0&&(it.dx=t.x-s.x,it.dy=t.y-s.z)}var Ad=new Ft,Td=new U;function Qo(n,e,t){return Kr(),cs.setFromCamera(new ke(n/vi*2-1,-(e/ci)*2+1),N.cam),Ad.set(new U(0,1,0),-(t??0)),cs.ray.intersectPlane(Ad,Td)?Td.clone():null}function cx(n){let e=yn();if(!e)return;let t=Me.meubles[e.t];if(e.bouge=1,t.mur!==void 0){let i=Object.values(N.surf).filter(s=>s.kind==="mur").map(s=>s.mesh);if(N.vue==="visite"){cs.setFromCamera(new ke(n.clientX/vi*2-1,-(n.clientY/ci)*2+1),N.cam);let s=i.map(r=>lx(r.userData.surf,cs.ray)).filter(Boolean).sort((r,a)=>r.d-a.d)[0];s&&sh(e,s.s,s.u,t.mur===0?0:s.v)}else{let s=Qo(n.clientX,n.clientY,1.2);s&&rh(e,s.x,s.z,t.mur===0?0:e.z)}}else if(t.plafond){let i=Qo(n.clientX,n.clientY,N.vue==="visite"?2.4:0);i&&N.pieceDe(i.x,i.z)&&(e.x=i.x,e.y=i.z)}else{let i=Qo(n.clientX,n.clientY,Math.min(it.h,1.2));if(i){let s=i.x+it.dx,r=i.z+it.dy,a=6;if(Math.hypot(s-ee.x,r-ee.y)>a&&N.vue==="visite"){let c=a/Math.hypot(s-ee.x,r-ee.y);s=ee.x+(s-ee.x)*c,r=ee.y+(r-ee.y)*c}let o=N.pieceDe(s,r);if(!o||Me.plan.rooms[o].vide&&o!=="pr"&&o!=="ni"){let[c,l]=[N.pieceDe(e.x,r),N.pieceDe(s,e.y)];if(c)s=e.x;else if(l)r=e.y;else return}if(Id.has(e.t)&&(e.z||0)<.05){let[,c]=tn(e);for(let l of kd(N.pieceDe(s,r)||xt)){let h=l.v?r:s;if(h<l.s0||h>l.s1||l.l<tn(e)[0]*.55)continue;let u=((l.v?s:r)-l.pos)*(l.v?l.n[0]:l.n[1]);if(u<c/2+.12&&u>-.05){e.r=Math.round(Math.atan2(-l.n[0],l.n[1])*180/Math.PI);break}}}[e.x,e.y]=Xr(e,s,r)}}N.poser(e),N.mode==="soleil"&&performance.now()-(it.so||0)>70&&(N.ombres(),it.so=performance.now()),yt=!0}function lx(n,e){if(Me.plan.rooms[n.room].vide||Me.plan.rooms[n.room].niv!==N.niveau)return null;let t=new U(...n.n),i=new U(...n.O),s=e.direction.dot(t);if(s>-.02)return null;let r=i.sub(e.origin).dot(t)/s;if(r<.2||r>9)return null;let a=e.at(r,new U).sub(new U(...n.O)),o=a.dot(new U(...n.U)),c=a.y;return o<0||o>n.w||c<-.05||c>n.h+.05||n.rects.reduce((h,u)=>h+(u.length===4?(u[2]-u[0])*(u[3]-u[1]):n.w*n.h),0)/(n.w*n.h)<.4&&!n.rects.some(h=>Pl(h,o,c))?null:{s:n,u:o,v:c,d:r}}function sh(n,e,t,i){let[s,,r]=tn(n),a=Me.meubles[n.t];t=Math.max(s/2+.01,Math.min(e.w-s/2-.01,t)),s>e.w&&(t=e.w/2);let o=.002;if(n.t.startsWith("rideaux")){o=.145;for(let c of Object.values(Me.plan.windows)){if(c.room!==e.room||c.kind==="petite")continue;let l=(c.s[0]+c.s[1])/2,[h,u]=c.axe==="x"?[c.pos,l]:[l,c.pos],d=(h-e.O[0])*e.U[0]+(u-e.O[2])*e.U[2],p=(h-e.O[0])*e.n[0]+(u-e.O[2])*e.n[2];Math.abs(p)<.05&&Math.abs(d-t)<.45&&(t=d)}}else i=Math.max(r/2+.05,Math.min(e.h-r/2-.03,i)),Math.abs(i-a.mur)<.06&&(i=a.mur),n.z=+i.toFixed(3);n.x=e.O[0]+e.U[0]*t+e.n[0]*o,n.y=e.O[2]+e.U[2]*t+e.n[2]*o,n.r=Math.round(Math.atan2(-e.n[0],e.n[2])*180/Math.PI)}function rh(n,e,t,i){let s=null;for(let r of Object.values(N.surf)){if(r.kind!=="mur"||Me.plan.rooms[r.room].vide||!r.rects.length)continue;let a=(e-r.O[0])*r.U[0]+(t-r.O[2])*r.U[2],o=(e-r.O[0])*r.n[0]+(t-r.O[2])*r.n[2];a<-.1||a>r.w+.1||o<-.25||(!s||Math.abs(o)<s.d)&&(s={s:r,u:a,d:Math.abs(o)})}s&&sh(n,s.s,s.u,i??1.5)}function zd(){let n=yn();it&&it.type==="item"&&n&&n.bouge&&(delete n.bouge,as.push(it.avant),Vr=[],Xs(),n.x=+n.x.toFixed(3),n.y=+n.y.toFixed(3),nc(),N.ombres(),Ws=null,Pi(),ot()),yt=!0}function nc(){let n=yn();if(!n)return;if(Me.meubles[n.t].pose!==void 0){let t=0;for(let i of ye.i){if(i.i===n.i)continue;let s=Me.meubles[i.t];if(s.tapis||s.plafond||s.mur!==void 0||s.pose!==void 0||!["meuble_tv","chevet","commode","buffet","console","table_rect","table_ronde","table_basse","table_basse_r","bout_canape","bureau","table_balcon","chaussures","lave_linge"].includes(i.t)&&!s.pl)continue;let[r,a,o]=tn(i),c=(i.r||0)*Math.PI/180,l=Math.cos(c),h=Math.sin(c),u=n.x-i.x,d=n.y-i.y;Math.abs(u*l+d*h)<r/2&&Math.abs(-u*h+d*l)<a/2&&(t=Math.max(t,Xl[i.t]?Xl[i.t]*(i.s?i.s[2]:1):o))}n.z=t}N.items.size&&ye.i.forEach(t=>{(t.i===n.i||Me.meubles[t.t].tapis||Me.meubles[n.t].tapis)&&N.poser(t)})}var Xl={lave_linge:.85,buffet:.746,table_basse:.402,console:.8};function hx(n){let e=Me.meubles[n],t={i:Math.random().toString(36).slice(2,8),t:n,x:0,y:0,r:0},i=N.vue==="visite"?xt:xt||"sej",s=N.pieces[i],r=s.centre[0],a=s.centre[1];if(N.vue==="visite"){for(let o=2.4;o>.7;o-=.2){let c=ee.x+Math.sin(ee.yaw)*o,l=ee.y-Math.cos(ee.yaw)*o;if(N.pieceDe(c,l)===i){r=c,a=l;break}}t.r=Math.round(ee.yaw*180/Math.PI/90)*90}if(en(),ye.i.push(t),bt=t.i,e.plafond){t.x=s.centre[0],t.y=s.centre[1];let o={sej:[1.9,3.4],hall:[4.1,6.9],cui:[5.15,1.9],stu:[6.12,6.4],gri:[21.6,2.3],ros:[25.65,2.2],ch3:[21.2,6],bei:[25.35,6.4],pal:[23.7,4.5]}[i];o&&([t.x,t.y]=o)}else if(e.mur!==void 0){if(n.startsWith("rideaux")){let c=Object.values(Me.plan.windows).filter(l=>l.room===i&&l.kind!=="petite"&&!ye.i.some(h=>h.t.startsWith("rideaux")&&Math.hypot(h.x-(l.axe==="x"?l.pos:(l.s[0]+l.s[1])/2),h.y-(l.axe==="x"?(l.s[0]+l.s[1])/2:l.pos))<.4)).sort((l,h)=>n==="rideaux_g"==(l.kind==="pf")?-1:1)[0];if(c){let l=(c.s[0]+c.s[1])/2;c.axe==="x"?(r=c.pos-c.out*.02,a=l):(r=l,a=c.pos-c.out*.02)}}let o=ih(ki()?vi/2+Zl()/2:vi/2,ci*.4,Object.values(N.surf).filter(c=>c.kind==="mur").map(c=>c.mesh))[0];!n.startsWith("rideaux")&&o&&N.vue==="visite"?sh(t,o.object.userData.surf,o.object.userData.surf.w>.9?(o.point.x-o.object.userData.surf.O[0])*o.object.userData.surf.U[0]+(o.point.z-o.object.userData.surf.O[2])*o.object.userData.surf.U[2]:.5,e.mur):rh(t,r,a,e.mur)}else t.x=r,t.y=a,(n==="lave_linge"||n==="seche_linge")&&i==="bua"?(t.x=7.025,t.y=3.04,t.r=90):[t.x,t.y]=Xr(t,r,a,!1);N.poser(t),nc(),N.lampes(),N.expos(),N.ombres(),Ws=null,Pi(),ki()||document.getElementById("pan").classList.remove("bas"),ot(),_n(),Ci(e.mur!==void 0?"Glissez pour le d\xE9placer sur le mur":"Glissez-le pour le placer")}function rs(n){bt=n,Pt=null,vn(),n?(Ks="meubles",js("meubles")):ot(),yt=!0}var is=(n,e=!0)=>{let t=yn();if(!t)return;e&&en(),n(t);let i=Me.meubles[t.t];i.mur===void 0&&!i.plafond&&([t.x,t.y]=Xr(t,t.x,t.y,!1)),N.poser(t),nc(),N.lampes(),N.expos(),N.ombres(),Ws=null,Pi(),yt=!0};function ec(n){is(e=>{e.r=(Math.round((e.r||0)+n)+540)%360-180}),ot()}function Gd(){let n=bt;bt=null,Bn(e=>{e.i=e.i.filter(t=>t.i!==n)})}function ah(n,e=0){let[t,i]=tn(n),s=(n.r||0)*Math.PI/180,r=Math.cos(s),a=Math.sin(s);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([o,c])=>{let l=o*(t/2-e),h=c*(i/2-e);return[n.x+l*r-h*a,n.y+l*a+h*r]})}function Rd(n,e=0){let t=Me.meubles[n.t];if(!t.L)return[ah(n,e)];let i=n.s||[1,1,1],s=t.dim[0]*i[0],r=t.dim[1]*i[1],a=t.L[0]*i[1],o=t.L[1]*i[0],c=n.m?-1:1,l=(n.r||0)*Math.PI/180,h=Math.cos(l),u=Math.sin(l),d=(p,m,v,f)=>[[p+e,m+e],[v-e,m+e],[v-e,f-e],[p+e,f-e]].map(([g,_])=>[n.x+g*h-_*u,n.y+g*u+_*h]);return[d(-s/2,-r/2,s/2,-r/2+a),c>0?d(s/2-o,-r/2,s/2,r/2):d(-s/2,-r/2,-s/2+o,r/2)]}var $o=(n,e)=>n.some(t=>e.some(i=>ux(t,i)));function ux(n,e){for(let t of[n,e])for(let i=0;i<4;i++){let s=t[i],r=t[(i+1)%4],a=[r[1]-s[1],s[0]-r[0]],o=d=>{let p=d.map(m=>m[0]*a[0]+m[1]*a[1]);return[Math.min(...p),Math.max(...p)]},[c,l]=o(n),[h,u]=o(e);if(l<=h||u<=c)return!1}return!0}function dx(n){let e=Me.meubles[n.t];if(n.t==="barriere")return[];if(e.tapis||e.plafond||e.mur!==void 0||e.pose!==void 0)return[];if(n.t==="lampadaire_arc")return[];let t=[],i=Rd(n,.025);for(let a of ye.i){if(a.i===n.i)continue;let o=Me.meubles[a.t];if(o.tapis||o.plafond||o.mur!==void 0||o.pose!==void 0||a.t==="lampadaire_arc")continue;let c=h=>Me.meubles[h].ch||/^chaise|^tabouret/.test(h),l=h=>Me.meubles[h].tb||/^table_r|^table_balcon|^bureau/.test(h);c(a.t)&&l(n.t)||c(n.t)&&l(a.t)||$o(i,Rd(a,.025))&&t.push("Touche : "+o.nom.toLowerCase())}let s=tn(n)[2];for(let[a,o]of Object.entries(Me.plan.doors)){let c=o.s[1]-o.s[0],l=o.dir>0?o.f[1]:o.f[0],h=o.axe==="x"?[Math.min(l,l+o.dir*c),o.s[0],Math.max(l,l+o.dir*c),o.s[1]]:[o.s[0],Math.min(l,l+o.dir*c),o.s[1],Math.max(l,l+o.dir*c)];if($o(i,[[[h[0],h[1]],[h[2],h[1]],[h[2],h[3]],[h[0],h[3]]]])){t.push("G\xEAne une porte qui s'ouvre ici");break}}if((n.z||0)<.3){for(let a of $l)if($o(i,[[[a[0]+.03,a[1]+.03],[a[2]-.03,a[1]+.03],[a[2]-.03,a[3]-.03],[a[0]+.03,a[3]-.03]]])){t.push("Touche "+a[4]);break}}for(let a of Object.values(Me.plan.windows)){if(a.kind!=="pf")continue;let o=a.pos,c=o-a.out*.55;if(n.x<15&&s>.25&&$o(i,[[[a.s[0]+.15,Math.min(o,c)],[a.s[1]-.15,Math.min(o,c)],[a.s[1]-.15,Math.max(o,c)],[a.s[0]+.15,Math.max(o,c)]]])){t.push("Devant une porte-fen\xEAtre : gardez le passage libre");break}}let r=N.pieceDe(n.x,n.y);if(r){let a=Math.min(...ah(n,.01).map(([o,c])=>N.hauteur(r,o,c)));(n.z||0)+s>a+.005&&t.push(`Trop haut ici : ${Mt(a)} cm sous la pente, il en faut ${Mt((n.z||0)+s)}`)}return t}var zr=document.createElementNS("http://www.w3.org/2000/svg","svg");zr.id="ov";document.body.append(zr);var Ur=new U,Cd=(n,e,t)=>(Ur.set(n,t,e).applyMatrix4(N.cam.matrixWorldInverse),Ur.z>-.12?null:(Ur.applyMatrix4(N.cam.projectionMatrix),[(Ur.x+1)/2*vi,(1-Ur.y)/2*ci]));function fx(){let n=yn();if(!n||qs){zr.childNodes.length&&zr.replaceChildren();return}let e=Me.meubles[n.t],t="",i=(o,c,l)=>{let h=Cd(...o),u=Cd(...c);if(!h||!u||Math.hypot(h[0]-u[0],h[1]-u[1])<16)return;let d=l.length*7.6+12,p=(h[0]+u[0])/2,m=(h[1]+u[1])/2;t+=`<line x1="${h[0]}" y1="${h[1]}" x2="${u[0]}" y2="${u[1]}"/><rect x="${p-d/2}" y="${m-11}" width="${d}" height="22" rx="6"/><text x="${p}" y="${m+.5}">${l}</text>`},[s,r,a]=tn(n);if(e.mur!==void 0){if(e.mur!==0){let o=(n.z||0)-a/2;i([n.x,n.y,0],[n.x,n.y,o],Mt(o)+" cm")}}else if(!e.plafond){let[o,c]=nh(n),l=(n.z||0)+.02,h=(n.r||0)%90===0;if(!n.z)for(let[u,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=[n.x+u*o,n.y+d*c],m=0,v=ye.i.filter(f=>f.i!==n.i&&!Me.meubles[f.t].tapis&&!Me.meubles[f.t].plafond&&Me.meubles[f.t].mur===void 0&&!f.z).map(f=>ah(f));for(;m<6;){m+=.02;let f=p[0]+u*m,g=p[1]+d*m;if(!N.pieceDe(f,g)||!e.tapis&&v.some(_=>zs(_,f,g)))break}m=Math.max(0,m-.01),m>.05&&m<5.9&&i([p[0],p[1],l],[p[0]+u*m,p[1]+d*m,l],Mt(m)+" cm")}}zr.innerHTML=t}var qs=!1,jl,Ol,Kl,Ci=n=>{let e=document.getElementById("msg");e.textContent=n,e.classList.add("on"),clearTimeout(Ci.t),Ci.t=setTimeout(()=>e.classList.remove("on"),2600)},Yl,Jl,Xs=()=>{Yl.disabled=!as.length,Jl.disabled=!Vr.length};function px(){let n=(l,h,u,d={})=>z("button",{class:"ic",title:h,"aria-label":h,onclick:u,...d},ss(l));Yl=n("undo","Annuler",()=>Zo(1)),Jl=n("redo","R\xE9tablir",()=>Zo(-1));let e=n("av","Maintenir pour voir la maison sans d\xE9coration",()=>{}),t=()=>{if(Vs)return;Vs=ye,ye=Fr(),ye.m=Vs.m;let l=bt;bt=null,xi(),bt=l,qs=!0},i=()=>{Vs&&(ye=Vs,Vs=null,qs=!1,xi())};e.addEventListener("pointerdown",t);for(let l of["pointerup","pointerleave","pointercancel","blur"])e.addEventListener(l,i);e.addEventListener("keydown",l=>{(l.key===" "||l.key==="Enter")&&t()}),e.addEventListener("keyup",i),e.addEventListener("contextmenu",l=>l.preventDefault()),e.style.touchAction="none",jl=z("div",{id:"ou",class:"pill",role:"status"}),document.body.append(z("div",{id:"haut",class:"bar"},jl,z("div",{class:"pill"},Yl,Jl,e,n("photo","Prendre une photo",Px),n("part","Partager ou reprendre une version",Cx))));let s=[["murs","Murs"],["sols","Sols"],["meubles","Meubles"],["amb","Ambiances"],["lum","Lumi\xE8re"]],r=z("section",{id:"pan","aria-label":"Outils"},z("button",{id:"poi","aria-label":"Ouvrir ou replier les outils",onclick:()=>{r.classList.toggle("bas"),_n()}}),z("div",{id:"tabs",role:"tablist"},s.map(([l,h])=>z("button",{class:"tab",role:"tab","data-k":l,onclick:()=>{if(Ks===l&&!ki()&&!r.classList.contains("bas")){r.classList.add("bas"),_n();return}l!=="meubles"&&(bt=null),l!=="murs"&&(Pt=null),js(l),vn()}},ss(l),h))),z("div",{id:"corps",role:"tabpanel"}));document.body.append(r),ki()||r.classList.add("bas"),Ol=z("div",{id:"mini",class:"pill"});let a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("viewBox","-.55 -.45 8.3 9.6");let o=l=>{let h=l==="et"?Me.plan.DX:0;return`<g data-n="${l}" transform="translate(${-h} 0)"><path class="m" d="M${h-.3}-.3h7.93v9.27h-7.93z"/>`+Object.entries(Me.plan.rooms).filter(([,u])=>u.niv===l&&!u.vide).map(([u,d])=>`<path class="r" data-r="${u}" tabindex="0" role="button" aria-label="Aller : ${d.nom}" d="M${d.poly.map(p=>p.join(" ")).join("L")}z"><title>${d.nom}</title></path>`).join("")+`<path class="esc" d="M${h+2.56} 5.3h.76v2.6h-.76zM${h+2.56} 5.8h.76M${h+2.56} 6.3h.76M${h+2.56} 6.8h.76M${h+2.56} 7.3h.76"/></g>`};a.innerHTML=o("rdc")+o("et")+'<g id="moi"><path d="M0 0 -.75-1.5A1.68 1.68 0 0 1 .75-1.5z" fill="#2C48D955"/><circle r=".26" fill="#2C48D9"/></g>';let c=l=>{let h=l.target.dataset&&l.target.dataset.r;h&&(N.vue==="visite"?qr(h):(xt=h,Pt=null,ot(),kn()))};a.addEventListener("click",c),a.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&c(l)}),Ol.append(a),document.body.append(Ol),Kl=a.querySelector("#moi"),document.body.append(z("div",{id:"niv",class:"pill",role:"group","aria-label":"Niveau"},[["et","\xC9tage"],["rdc","Rez-de-ch."]].map(([l,h])=>z("button",{"data-n":l,onclick:()=>ql(l)},h)))),document.body.append(z("div",{id:"vue",class:"pill",role:"group","aria-label":"Type de vue"},[["visite","Visite"],["plan","Plan"],["maquette","Maquette"]].map(([l,h])=>z("button",{"data-v":l,"aria-pressed":l==="visite",onclick:()=>l==="visite"?qr(xt):eh(l)},h))),z("div",{id:"msg",role:"status"})),Xs(),js("murs",!0),kn(),addEventListener("keydown",l=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&document.activeElement.type!=="range")return;let h=l.key.toLowerCase();if((l.ctrlKey||l.metaKey)&&h==="z"){l.preventDefault(),Zo(l.shiftKey?-1:1);return}if((l.ctrlKey||l.metaKey)&&h==="y"){l.preventDefault(),Zo(-1);return}if(!(l.ctrlKey||l.metaKey||l.altKey)){if(bt){if(h==="r"){ec(l.shiftKey?-15:15);return}if(h==="delete"||h==="backspace"){Gd();return}if(h==="escape"){rs(null);return}let u={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[h];if(u&&Me.meubles[yn().t].mur===void 0){l.preventDefault();let d=N.vue==="visite"?Math.round(ee.yaw/(Math.PI/2))*Math.PI/2:0,p=Math.round(Math.cos(d)),m=Math.round(Math.sin(d));is(v=>{v.x+=(u[0]*p-u[1]*m)*.05,v.y+=(u[0]*m+u[1]*p)*.05});return}}(document.activeElement===bi||document.activeElement===document.body)&&(h.startsWith("arrow")&&l.preventDefault(),gi.add(h))}}),addEventListener("keyup",l=>gi.delete(l.key.toLowerCase())),addEventListener("blur",()=>gi.clear())}function kn(){let n=Me.plan.rooms[xt];jl.replaceChildren(...[z("b",{},N.vue==="visite"?n.nom:N.niveau==="et"?"\xC9tage":"Rez-de-chauss\xE9e"),N.vue==="visite"&&z("span",{},N.vue==="visite"?Gl(n.aire,1)+" m\xB2":""),N.vue==="visite"&&z("span",{class:"s"},"plafond "+Gl(n.H,2)+" m")].filter(Boolean)),document.querySelectorAll("#mini g[data-n]").forEach(e=>{e.style.display=e.dataset.n===N.niveau?"":"none"}),document.querySelectorAll("#niv button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.n===N.niveau)),document.querySelectorAll("#mini .r").forEach(e=>e.classList.toggle("ici",e.dataset.r===xt))}function mx(){Kl.setAttribute("transform",`translate(${(ee.x-(N.niveau==="et"?Me.plan.DX:0)).toFixed(2)} ${ee.y.toFixed(2)}) rotate(${(ee.yaw*180/Math.PI).toFixed(1)})`),Kl.style.display=N.vue==="visite"?"":"none"}function js(n,e){Ks=n,document.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",t.dataset.k===n)),e||document.getElementById("pan").classList.remove("bas"),ot(!0),_n()}function ot(n){let e=document.getElementById("corps");if(!e)return;let t=e.scrollTop,i={murs:vx,sols:_x,meubles:bt&&yn()?wx:Ex,amb:Ax,lum:Tx}[Ks];e.replaceChildren(...i().flat().filter(Boolean)),e.scrollTop=n?0:t}var bn=(n,e,t,i)=>z("button",{class:"sw","aria-pressed":t,onclick:i,title:n},z("i",{style:`background:${Array.isArray(e)?`linear-gradient(135deg,${e[0]} 50%,${e[1]} 50%)`:e}`}),n),Hd=(n,e)=>{let t=z("input",{type:"color",value:n,"aria-label":"Autre couleur"}),i=!1;return t.addEventListener("input",()=>{i||(en(),i=!0),e(t.value),xi(),Pi()}),t.addEventListener("change",()=>{i=!1,ot()}),z("label",{class:"ch"},"Autre couleur",t)},gx=(n,e)=>fd.map(([t,i])=>[z("h3",{},t),z("div",{class:"gr co"},i.map(([s,r])=>bn(s,r,(n||"").toUpperCase()===r.toUpperCase(),()=>e(r))))]).flat(),bx=n=>{let e=N.surf[n];if(!e)return"";let t=e.n;return`Mur ${Math.abs(t[0])>.5?t[0]>0?"c\xF4t\xE9 pignon":"c\xF4t\xE9 voisin":t[2]>0?"c\xF4t\xE9 jardin":"c\xF4t\xE9 rue"}, ${Gl(e.w)} m`},xx=n=>Object.values(N.surf).filter(e=>e.kind==="mur"&&e.room===n);function Vd(n,e,t){return Ix(n,e,t,n.t===7?1.3:n.t===3?1.1:n.t===5||n.t===10||n.t===12?.5:n.t===14?1.5:n.t===16?2.2:n.t===17?2:n.t===18?1.5:n.t===15?1.4:n.t===1?2.4:1)}function vx(){let n=xt,e=Pt&&N.surf[Pt]&&N.surf[Pt].room===n,t=e?[Pt]:xx(n).map(u=>u.id),i=ye.w[t[0]]||{},s=t.every(u=>JSON.stringify(ye.w[u]||{})===JSON.stringify(i)),r=Xo.find(u=>u.id===(i.f||"uni")),a=u=>Bn(d=>{for(let p of t)d.w[p]={...d.w[p]||{},...u}}),o=i.a||r.c1||"#EDECE8",c=i.b||r.c2,l=[z("h2",{},e?bx(Pt):`Murs : ${Me.plan.rooms[n].nom.toLowerCase()}`),z("p",{class:"t"},e?"Ce mur seulement.":"Touchez un mur dans la vue pour ne changer que celui-l\xE0."),z("div",{class:"li",style:"margin-bottom:6px"},e&&z("button",{class:"bt",onclick:()=>{Pt=null,vn(),ot(!0)}},"Tous les murs de la pi\xE8ce"),z("button",{class:"bt",onclick:()=>{Bn(u=>{for(let d of Object.values(N.surf))d.kind==="mur"&&!["sdb"].includes(d.room)&&!Me.plan.rooms[d.room].vide&&Me.plan.rooms[d.room].niv===Me.plan.rooms[n].niv&&(u.w[d.id]={f:i.f||"uni",a:o,b:c,h:i.h})}),Ci("Appliqu\xE9 \xE0 tout le niveau")}},"Tout ce niveau")),z("h3",{},"Finition"),z("div",{class:"gr ve"},Xo.map(u=>z("button",{class:"vg","aria-pressed":s&&u.id===r.id,onclick:()=>a({f:u.id,a:["uni","bas","raies","feuilles","ecailles","traits","chaux","arche","palmiers"].includes(u.id)?["uni","bas","raies","feuilles","ecailles","traits","chaux","arche","palmiers"].includes(r.id)?o:"#EDECE8":u.c1,b:u.c2})},Vd(u,u.c1||"#EDE8DE",u.c2),u.nom)))];if(r.id==="bas"){let u=z("output",{},Mt(i.h||1.05)+" cm"),d=z("input",{type:"range",min:60,max:200,step:5,value:Mt(i.h||1.05),"aria-label":"Hauteur du bas"}),p=!1;d.oninput=()=>{p||(en(),p=!0),u.textContent=d.value+" cm";for(let m of t)ye.w[m]={...ye.w[m]||{},f:"bas",h:d.value/100};xi(),Pi()},d.onchange=()=>{p=!1},l.push(z("div",{class:"ch",style:"margin-top:8px"},z("label",{},"Hauteur"),d,u))}{let u=["bas","raies","feuilles","ecailles","traits","arche"].includes(r.id);u&&l.push(z("h3",{},"Couleur \xE0 changer"),z("div",{class:"seg"},[[!1,r.id==="bas"?"Le haut":"Le fond"],[!0,r.id==="bas"?"Le bas":"Le motif"]].map(([m,v])=>z("button",{"aria-pressed":Fl===m,onclick:()=>{Fl=m,ot()}},v))));let d=u&&Fl,p=r.id==="tasseaux"?null:d?"b":"a";p?l.push(...gx(s?d?c:o:null,m=>a({f:r.id,[p]:m})),Hd(d?c:o,m=>{for(let v of t)ye.w[v]={...ye.w[v]||{},f:r.id,[p]:m}})):l.push(z("h3",{},"Bois"),z("div",{class:"gr co"},On.map(m=>bn(m[0],[m[1],m[2]],o===m[1],()=>a({f:r.id,a:m[1],b:m[2]})))))}l.push(z("h3",{},"Plafond"),z("div",{class:"gr co"},[["Blanc","#F1F0EC"],["Craie","#F1EBDD"],["Poudre","#E2C6B9"],["Sauge","#A3AE93"],["Nuit","#23304A"]].map(([u,d])=>bn(u,d,(ye.p[n]||"#F1F0EC")===d,()=>Bn(p=>{p.p[n]=d})))),z("h3",{},"Portes"),z("div",{class:"gr co"},[["Blanc","#EFEEEA"],["Lin","#D9CDB8"],["Sauge","#97A58A"],["Nuit","#2B3A52"],["Noir","#2C2D2E"]].map(([u,d])=>bn(u,d,(ye.x.porte||"#EFEEEA")===d,()=>Bn(p=>{p.x.porte=d})))));let h=(u,d,p,m,v)=>[z("h3",v?{id:v}:{},u),z("div",{class:"gr co"},p.map(([f,...g])=>bn(f,g[1]&&typeof g[1]=="string"&&g[2]!==6&&d!=="cred"&&d!=="bain"&&d!=="sou"?[g[0],g[1]]:g[0],(ye.x[d]||m)[0]===g[0]&&((ye.x[d]||m)[1]||"")===(g[1]||""),()=>Bn(_=>{_.x[d]=g}))))];return n==="cui"&&l.push(...h("Fa\xE7ades de cuisine et colonne","cui",gd,["#EDEBE6","#EDEBE6"],"z-cui"),...h("Plan de travail","plan",bd,["#E9E6E0"]),...h("Cr\xE9dence","cred",jo,["#EDE9E0","#D9D3C6"]),...h("\xC9tag\xE8res et \xEElot, bois","bois",On,["#B48A5C","#7C5A38"])),n==="sdb"&&l.push(...h("Zellige de la baignoire","bain",jo,["#EDE9E0","#D9D3C6"],"z-fa"),...h("Zellige du bas des murs","sou",jo,["#EDE9E0","#D9D3C6"]),...h("Meuble vasque","vasque",On,["#B48A5C","#7C5A38"])),(n==="hall"||n==="pal")&&l.push(...h("Marches de l'escalier","marche",On,["#B08A5E","#7C5A38"])),l}function _x(){let n=xt,e=ye.s[n]||{},t=Hl(n),i=Me.plan.rooms[n].niv,s=i==="et"?["gri","ch3","ros","bei","pal","ni","pr"]:["sej","hall","stu"],r=(c,l,h)=>Bn(u=>{let d={id:c};if(l&&(d.a=l,d.b=h),Ll)for(let p of[...s,...s.includes(n)?[]:[n]])u.s[p]=d;else u.s[n]=d,n==="gri"&&(u.s.ni=d),n==="ros"&&(u.s.pr=d)}),a=Ir.find(c=>c.id===t),o=[z("h2",{},`Sol : ${Me.plan.rooms[n].nom.toLowerCase()}`),z("div",{class:"seg",style:"margin:10px 0 14px"},[[!1,"Cette pi\xE8ce"],[!0,"Tout ce niveau"]].map(([c,l])=>z("button",{"aria-pressed":Ll===c,onclick:()=>{Ll=c,ot()}},l))),z("div",{class:"gr ve"},Ir.map(c=>z("button",{class:"vg","aria-pressed":c.id===t,onclick:()=>r(c.id)},Vd(c,c.c1,c.c2),c.nom)))];return a.t===7&&o.push(z("h3",{},"Teinte du bois"),z("div",{class:"gr co"},On.map(c=>bn(c[0],[c[1],c[2]],(e.a||a.c1)===c[1],()=>r(t,c[1],c[2]))))),[6,8,9,10,11,12,18].includes(a.t)&&o.push(z("h3",{},"Couleur"),z("div",{class:"gr co"},[["D'origine",a.c1],["Cr\xE8me","#DDD5C6"],["Blanc","#E9E6E0"],["Gris","#A9A7A4"],["Terre","#B0633F"],["Sauge","#97A58A"],["Bleu","#6F8C9C"],["Nuit","#2B3A52"],["Anthracite","#4A4C4E"],["Miel","#DDB05C"]].map(([c,l])=>bn(c,l,(e.a||a.c1)===l,()=>r(t,l,a.c2))))),o}var yx=["Salon","Chambre","D\xE9co","Lumi\xE8res","Entr\xE9e","Cuisine et eau","Balcon"],Mx=n=>n.dim[2]<.05?`${Mt(n.dim[0])} \xD7 ${Mt(n.dim[1])} cm`:n.mur!==void 0?`${Mt(n.dim[0])} \xD7 ${Mt(n.dim[2])} cm`:`${Mt(n.dim[0])} \xD7 ${Mt(n.dim[1])} \xD7 ${Mt(n.dim[2])} cm`,Bl="ikea",Sx=["kivik","soderhamn","landskrona","ektorp","klippan","glostad3","glostad","friheten","poang","strandmon","ekenaset","lack","vittsjo","lack_a","gladom","lisabo","docksta","lisabo_c","voxlov","odger","teodores","stefan","kyrre","besta","kallax77","kallax147","kallax4","billy80","billy40","ivar","malm","tarva","slattum","hemnes_b","sniglar","hemnes_ch","knarrevik","storklinta6","storklinta3","hemnes8","hemnes3","pax","brimnes","kleppstad"].map(n=>"ik_"+n),Pd=n=>{let e=Sx.indexOf(n);return e<0?99:e},tc=n=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR"}),Wd=(n,e,t)=>z("a",{class:t,href:n,target:"_blank",rel:"noopener noreferrer"},e);function Ex(){let n=Bl==="ikea",e=Object.entries(Me.meubles).filter(([,a])=>!!a.ik===n).sort((a,o)=>Pd(a[0])-Pd(o[0])),t=yx.filter(a=>e.some(([,o])=>o.cat===a));t.includes(Nr)||(Nr=t[0]);let i=[z("div",{class:"seg",style:"margin:0 0 12px"},[["ikea","IKEA"],["libre","Autres mod\xE8les"]].map(([a,o])=>z("button",{"aria-pressed":Bl===a,onclick:()=>{Bl=a,ot(!0)}},o))),z("div",{class:"fil"},t.map(a=>z("button",{"aria-pressed":a===Nr,onclick:()=>{Nr=a,ot(!0)}},a))),z("div",{class:"gr me"},e.filter(([,a])=>a.cat===Nr).map(([a,o])=>z("button",{class:"ca",onclick:()=>hx(a)},Dx(a),z("b",{},o.nom),z("span",{},Mx(o)),n&&z("span",{class:"px"},tc(o.ik[0]))))),z("p",{class:"t",style:"margin-top:14px"},n?"Formes redessin\xE9es d'apr\xE8s les fiches IKEA, aux dimensions officielles. Prix relev\xE9s sur ikea.com/fr le 27 d\xE9cembre 2026, \xE0 v\xE9rifier avant achat.":"Dimensions en largeur, profondeur, hauteur. Toutes se r\xE8glent une fois le meuble pos\xE9.")],s={};for(let a of ye.i)Me.meubles[a.t].ik&&(s[a.t]=(s[a.t]||0)+1);let r=Object.keys(s);return r.length&&i.push(z("h3",{},"Ma liste IKEA"),z("ul",{class:"li2"},r.map(a=>{let o=Me.meubles[a];return z("li",{},Wd(o.ik[1],(s[a]>1?s[a]+" \xD7 ":"")+o.nom),z("span",{},tc(o.ik[0]*s[a])))}),z("li",{class:"to"},z("b",{},"Total"),z("b",{},tc(r.reduce((a,o)=>a+Me.meubles[o].ik[0]*s[o],0))))),z("p",{class:"t"},"Matelas, literie, ampoules, objets de d\xE9coration et livraison non compris.")),ye.i.length&&i.push(z("button",{class:"bt s",onclick:()=>{ye.i.length&&Bn(a=>{a.i=[]}),Ci("Meubles retir\xE9s. Annuler les ram\xE8ne.")}},"Retirer tous les meubles")),i}function wx(){let n=yn(),e=Me.meubles[n.t],[t,i,s]=tn(n),r={...e.c0||{},...n.c||{}},a=(m,v)=>{is(f=>{f.c={...f.c||{},[m]:v}}),ot()},o=new Set(e.g.map(m=>m.m)),c=dx(n),l=e.lit===1,h=[z("div",{class:"li",style:"justify-content:space-between;flex-wrap:nowrap;align-items:flex-start"},z("h2",{},e.nom),z("button",{class:"bt p",onclick:()=>rs(null)},"Termin\xE9")),z("p",{class:"t",style:"font-variant-numeric:tabular-nums"},e.mur!==void 0?`${Mt(t)} \xD7 ${Mt(s)} cm`:e.tapis?`${Mt(t)} \xD7 ${Mt(i)} cm`:`${Mt(t)} \xD7 ${Mt(i)} \xD7 ${Mt(s)} cm${l&&n.t!=="lit_bebe"?e.ik?", cadre seul":", couette comprise":""}`)];h.push(z("div",{class:"li"},e.mur===void 0&&z("button",{class:"bt","aria-label":"Tourner \xE0 gauche",onclick:()=>ec(-15)},ss("tg")),e.mur===void 0&&z("button",{class:"bt","aria-label":"Tourner \xE0 droite",onclick:()=>ec(15)},ss("td")),e.mur===void 0&&z("button",{class:"bt",onclick:()=>ec(90)},"90\xB0"),z("button",{class:"bt","aria-label":"Dupliquer",onclick:()=>{en();let m=Gb(n);if(m.i=Math.random().toString(36).slice(2,8),e.mur===void 0){let v=nh(n);[m.x,m.y]=Xr(m,n.x+v[0]*2+.08,n.y,!1),Math.abs(m.x-n.x)<v[0]&&([m.x,m.y]=Xr(m,n.x,n.y+v[1]*2+.08,!1))}else{let v=-(n.r||0)*Math.PI/180;rh(m,n.x+Math.cos(v)*(t+.08),n.y-Math.sin(v)*(t+.08),n.z)}ye.i.push(m),bt=m.i,N.poser(m),nc(),N.ombres(),Pi(),ot(),yt=!0}},ss("dup")),z("button",{class:"bt s","aria-label":"Supprimer",onclick:Gd},ss("sup")),e.miroir&&z("button",{class:"bt",onclick:()=>{is(m=>{m.m=m.m?0:1}),ot()}},"Inverser l'angle"),e.lampe&&z("button",{class:"bt",onclick:()=>{let m=n.on!==void 0?n.on:N.mode==="soir";is(v=>{v.on=!m}),ot()}},(n.on!==void 0?n.on:N.mode==="soir")?"\xC9teindre":"Allumer"))),e.ik&&h.push(z("div",{class:"ik"},z("b",{},tc(e.ik[0])),Wd(e.ik[1],"Voir sur ikea.com"))),c.forEach(m=>h.push(z("p",{class:"al"},m)));let u=(m,v,f,g=pd)=>[z("h3",{},m),z("div",{class:"gr co"},g.map(([_,y])=>bn(_,y,(r[v]||f)===y,()=>a(v,y)))),Hd(r[v]||f,_=>{n.c={...n.c||{},[v]:_}})];if(e.tapis&&h.push(z("h3",{},"Motif"),z("div",{class:"fil"},md.map(m=>z("button",{"aria-pressed":(r.tapis||"berbere")===m.id,onclick:()=>a("tapis",m.id)},m.nom))),...u("Fond","tissu","#E9E1D2"),...u("Motif, couleur","tissu2","#6B5344")),o.has("tissu")&&h.push(...u(l?"T\xEAte de lit":(n.t.startsWith("rideaux"),"Tissu"),"tissu",l?"#B7AB98":"#CDBfA8")),o.has("bois")&&h.push(z("h3",{},"Bois"),z("div",{class:"gr co"},On.map(m=>bn(m[0],[m[1],m[2]],(r.bois||On[0].slice(1))[0]===m[1],()=>a("bois",[m[1],m[2]]))))),o.has("tissu2")&&h.push(...u(l?"Plaid":"Coussin","tissu2","#A95F42")),l&&o.has("tissu3")&&h.push(...u("Couette","drap","#F6F2EA")),o.has("art")&&h.push(z("h3",{},"Image"),z("div",{class:"seg"},[0,1,2,3].map(m=>z("button",{"aria-pressed":(r.art||0)===m,onclick:()=>a("art",m)},String(m+1))))),o.has("metal")&&!o.has("tissu")&&h.push(...u("M\xE9tal","metal","#2B2B2C",[["Noir","#2B2B2C"],["Blanc","#E9E6E0"],["Sauge","#93A084"],["Terracotta","#A95F42"],["Moutarde","#BE8D35"],["Sapin","#2F5A4E"]])),e.ik)return h.push(z("p",{class:"t",style:"margin-top:16px"},"Dimensions officielles, non modifiables. Les teintes sont libres : v\xE9rifiez celles qui existent en magasin.")),h;h.push(z("h3",{},"Dimensions exactes"));let d=n.s||[1,1,1],p=e.tapis?[["Longueur",0],["Largeur",1]]:e.mur!==void 0?[["Largeur",0],["Hauteur",2]]:[["Largeur",0],["Profondeur",1],["Hauteur",2]];for(let[m,v]of p){let f=e.dim[v],g=z("output",{},Mt(f*d[v])+" cm"),_=z("input",{type:"range",min:Math.round(f*60),max:Math.round(f*150),step:1,value:Mt(f*d[v]),"aria-label":m}),y=!1;_.oninput=()=>{y||(en(),y=!0),g.textContent=_.value+" cm",is(x=>{let w=[...x.s||[1,1,1]];w[v]=+(_.value/100/f).toFixed(4),x.s=w},!1)},_.onchange=()=>{y=!1,ot()},h.push(z("div",{class:"ch"},z("label",{},m),_,g))}return n.s&&h.push(z("button",{class:"bt",onclick:()=>{is(m=>{delete m.s}),ot()}},"Taille d'origine")),h}function Ax(){return[z("h2",{},"Partir d'une ambiance"),z("p",{class:"t"},"Murs, sols et meubles d'un coup. Tout reste modifiable ensuite, et Annuler ram\xE8ne votre version."),z("div",{class:"am"},qd())]}var qd=(n=()=>{})=>[...Jo.map(e=>z("button",{onclick:()=>{bt=null,Pt=null,en();let t=ye.m;ye=e.f(Me.plan),ye.m=t,xi(),Pi(),Xs(),ot(),n(),Ci(e.nom)}},z("i",{},e.pal.map(t=>z("u",{style:"background:"+t}))),z("div",{},z("b",{},e.nom),z("span",{},e.txt)))),z("button",{onclick:()=>{bt=null,Pt=null,en();let e=ye.m;ye=Fr(),ye.m=e,xi(),Pi(),Xs(),ot(),n()}},z("i",{},["#EDECE8","#B98A55","#6B6864","#6A2F22"].map(e=>z("u",{style:"background:"+e}))),z("div",{},z("b",{},"Murs et sols d'aujourd'hui"),z("span",{},"D'apr\xE8s les photos, sans meuble. La cuisine et la salle de bain restent celles du projet, en blanc.")))];function Tx(){return[z("h2",{},"Lumi\xE8re"),z("div",{class:"seg",style:"margin:10px 0 12px"},[["jour","Jour"],["soleil","Soleil d'apr\xE8s-midi"],["soir","Soir"]].map(([n,e])=>z("button",{"aria-pressed":(ye.m||"jour")===n,onclick:()=>{ye.m=n,N.mode=n,N.majLumiere(),Pi(),ot(),yt=!0}},e))),z("p",{class:"t"},{jour:"Ciel couvert, lumi\xE8re douce.",soleil:"Le pignon regarde le sud-ouest : le soleil entre l'apr\xE8s-midi par la grande baie.",soir:"Les lampes que vous posez s'allument. Touchez-en une pour l'\xE9teindre."}[ye.m||"jour"]),ye.m==="soir"&&z("label",{class:"ch"},"Plafonniers allum\xE9s",(()=>{let n=z("input",{type:"checkbox"});return n.checked=N.plafonniers!==!1,n.onchange=()=>{N.plafonniers=n.checked,N.majLumiere(),yt=!0},n})()),z("h3",{},"Portes"),z("div",{class:"li"},z("button",{class:"bt",onclick:()=>{for(let n of Object.values(N.portes))n.cible=1;yt=!0}},"Tout ouvrir"),z("button",{class:"bt",onclick:()=>{for(let n of Object.values(N.portes))n.cible=0;yt=!0}},"Tout fermer")),z("p",{class:"t",style:"margin-top:10px"},"Dans la visite, touchez une porte pour l'ouvrir ou la fermer, et l'escalier pour changer de niveau. Le jardin est une vue d'illustration.")]}function Rx(){let n=z("dialog",{"aria-labelledby":"bt"},z("div",{},z("h2",{id:"bt"},"Votre maison, \xE0 essayer"),z("p",{class:"t"},ki()?"Glissez pour regarder, cliquez au sol pour marcher, cliquez un mur ou un meuble pour le changer. Cliquez l'escalier pour monter.":"Glissez pour regarder, touchez le sol pour marcher, touchez un mur ou un meuble pour le changer. Touchez l'escalier pour monter."),z("div",{class:"am",style:"margin-top:16px"},qd(()=>n.close()))));document.body.append(n),n.addEventListener("close",()=>n.remove()),n.addEventListener("click",e=>{e.target===n&&n.close()}),n.showModal()}async function Cx(){let n=await Xb(ye),e=location.protocol.startsWith("http"),t=e?location.origin+location.pathname+"#v="+n:n,i=z("textarea",{readonly:!0,"aria-label":"Votre version"});i.value=t;let s=z("textarea",{placeholder:"Collez ici un lien ou un code re\xE7u","aria-label":"Version re\xE7ue"}),r=z("dialog",{},z("div",{},z("button",{class:"ic fer","aria-label":"Fermer",onclick:()=>r.close()},ss("fer")),z("h2",{},"Partager votre version"),z("p",{class:"t"},e?"Ce lien contient vos couleurs et vos meubles.":"Ce code contient vos couleurs et vos meubles. La personne le colle dans son propre fichier."),i,z("div",{class:"li",style:"margin-top:10px"},z("button",{class:"bt p",onclick:async()=>{try{await navigator.clipboard.writeText(t)}catch{i.select(),document.execCommand("copy")}Ci("Copi\xE9"),r.close()}},e?"Copier le lien":"Copier le code")),z("h3",{},"Reprendre une version"),s,z("div",{class:"li",style:"margin-top:10px"},z("button",{class:"bt",onclick:async()=>{try{let a=await Ld(s.value.split("v=").pop());en(),ye=a,xi(),Pi(),ot(),r.close(),Ci("Version ouverte")}catch{Ci("Ce code n'est pas lisible. V\xE9rifiez qu'il est complet.")}}},"Ouvrir"))));document.body.append(r),r.addEventListener("close",()=>r.remove()),r.showModal()}function Px(){let n=vi,e=ci,i=n<e?1440:2400,s=Math.round(i*e/n),r=N.r.getPixelRatio();qs=!0;let a=N.R.niv;N.r.setPixelRatio(1),N.r.setSize(i,s,!1),Kr(),N.R.niv=3,N.R.net=1;for(let o=0;o<32;o++)N.R.image(N.expo,o===0);N.R.net=0,N.R.niv=a,bi.toBlob(o=>{let c=z("a",{href:URL.createObjectURL(o),download:`maison-${Me.plan.rooms[xt].nom.toLowerCase().replace(/ /g,"-")}.jpg`});c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),4e3),N.r.setPixelRatio(r),qs=!1,_n(),Ci("Photo enregistr\xE9e")},"image/jpeg",.92)}var Gr={},ns,Br,jr,Hr=[];function Xd(){ns=new Ni,ns.background=new De("#ECE9E2"),Br=new Nt(26,1.18,.05,40),jr=new Ut(236,200,{samples:4,type:Xt})}function jd(n,e=1){let t=new Uint16Array(188800);N.r.readRenderTargetPixels(jr,0,0,236,200,t);let i=n.getContext("2d"),s=i.createImageData(236,200),r=ar.fromHalfFloat;for(let a=0;a<200;a++)for(let o=0;o<236;o++){let c=((199-a)*236+o)*4,l=(a*236+o)*4;for(let h=0;h<3;h++){let u=Math.min(1,r(t[c+h])*e);s.data[l+h]=255*(u<.0031?u*12.92:1.055*u**(1/2.4)-.055)}s.data[l+3]=255}i.putImageData(s,0,0)}function Dx(n){let e=z("canvas",{width:236,height:200,class:"vi","aria-hidden":"true"});return Gr[n]?(e.getContext("2d").drawImage(Gr[n],0,0),e):(Hr.push([n,e]),Hr.length===1&&requestAnimationFrame(Kd),e)}function Kd(){let n=performance.now();for(;Hr.length&&performance.now()-n<14;){let[e,t]=Hr.shift();if(t.isConnected){if(ns||Xd(),!Gr[e]){let i=Me.meubles[e];i.id=e;let s=N.pieces.sej.R,r=new si,a=[],o=N.pieces.sej.env||N.pieces.gri.env;for(let{m:x,geo:w}of N.maillesMeuble(e)){let A=N.materiau(x,i,i.c0||{},s);A.isShaderMaterial?A.uniforms.f.value.set("#aeb6b6").multiplyScalar(1/N.pieces.sej.ex):(A.envMap=o&&o.texture,A.envMapIntensity=1),(x==="tapis"||x==="art")&&!w.userData.fait&&(N.uvObjet(w,1,i),w.attributes.uv.needsUpdate=!0,w.userData.fait=1),a.push(A),r.add(new tt(w,A))}let c=new jn("#fff",.1);c.position.set(-2,3,3),ns.clear(),ns.add(r,c);let l=new Wi().setFromObject(r),h=l.getCenter(new U),u=l.getSize(new U),d=Math.max(u.length()/2,.12),p=i.mur!==void 0?new U(.25,.08,1):i.tapis?new U(.25,.9,.75):new U(-.55,.42,1);Br.position.copy(h).add(p.normalize().multiplyScalar(d/Math.sin(13*Math.PI/180)*(u.y>1.6*Math.max(u.x,u.z)?1.05:.92))),Br.lookAt(h),Br.updateMatrixWorld();let m=N.r.getRenderTarget(),v=N.r.toneMapping;N.r.toneMapping=ai;let f=N.pieces.sej.ex,g=N.r.shadowMap.needsUpdate;N.r.shadowMap.needsUpdate=!1,ns.background.set("#ECE9E2").multiplyScalar(1/(f*1.15));let _=N.r.clippingPlanes;N.r.clippingPlanes=[],N.r.setRenderTarget(jr),N.r.render(ns,Br),N.r.clippingPlanes=_;let y=z("canvas",{width:236,height:200});jd(y,f*1),N.r.setRenderTarget(m),N.r.toneMapping=v,N.r.shadowMap.needsUpdate=g,a.forEach(x=>x.dispose()),Gr[e]=y}t.getContext("2d").drawImage(Gr[e],0,0)}}Hr.length&&requestAnimationFrame(Kd)}var kl={},Or,zl;function Ix(n,e,t,i){let s=n.id+e+t,r=z("canvas",{width:236,height:200});return(()=>{if(!kl[s]){Or||(Or=new Ni,zl=new Oi(-.59,.59,.5,-.5,.1,5),zl.position.z=1);let o=Object.values(N.surf).find(m=>m.kind==="mur");jr||Xd();let c=new qt({uniforms:{uTy:{value:n.t},uRu:{value:.5},uC1:{value:new De(e||"#EDECE8")},uC2:{value:new De(t||"#fff")},uPa:{value:new Ye(...n.p||[0,0,0,0])},uTex:{value:N.tex[n.t===4?"brique":n.t===5?"bois":n.tex]||N.tex.bois},ech:{value:i}},vertexShader:"varying vec2 vM; uniform float ech; void main(){ vM=(position.xy+vec2(.59,.5))*ech; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:N.motifGLSL+"void main(){ vec3 c=motif(); gl_FragColor=vec4(c,1.); }"}),l=new tt(new Ri(1.18,1),c);Or.clear(),Or.add(l);let h=N.r.getRenderTarget(),u=N.r.toneMapping,d=N.r.shadowMap.needsUpdate;N.r.toneMapping=ai,N.r.shadowMap.needsUpdate=!1,N.r.setRenderTarget(jr),N.r.render(Or,zl);let p=z("canvas",{width:236,height:200});jd(p,1.02),N.r.setRenderTarget(h),N.r.toneMapping=u,N.r.shadowMap.needsUpdate=d,c.dispose(),kl[s]=p}r.getContext("2d").drawImage(kl[s],0,0)})(),r}})();
