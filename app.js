var Oc=0,hl=1,Bc=2;var pr=1,kc=2,Ps=3,Ui=0,gn=1,In=2,gi=0,Is=1,Di=2,ul=3,fl=4,zc=5;var Qi=100,Gc=101,Hc=102,Vc=103,Wc=104,Xc=200,qc=201,Zc=202,Yc=203,dl=204,pl=205,Jc=206,$c=207,Kc=208,Qc=209,jc=210,th=211,eh=212,nh=213,ih=214,ao=0,lo=1,co=2,ys=3,ho=4,uo=5,fo=6,po=7,ml=0,sh=1,rh=2,Ln=0,gl=1,xl=2,_l=3,vl=4,yl=5,Ml=6,bl=7;var Sl=300,xi=301,Ni=302,mr=303,gr=304,Ms=1e3,Kn=1001,mo=1002,Fe=1003,Oo=1004;var wl=1005;var nn=1006,oh=1007;var Gn=1008;var Tn=1009,Tl=1010,El=1011,Ls=1012,Bo=1013,Hn=1014,Un=1015,Ve=1016,ko=1017,zo=1018,ji=1020,Al=35902,Rl=35899,Cl=1021,Pl=1022,Vn=1023,jn=1026,ni=1027,Il=1028,Go=1029,Fi=1030,Ho=1031;var Vo=1033,xr=33776,_r=33777,vr=33778,yr=33779,Wo=35840,Xo=35841,qo=35842,Zo=35843,Yo=36196,Jo=37492,$o=37496,Ko=37488,Qo=37489,Mr=37490,jo=37491,Us=37808,ta=37809,ea=37810,na=37811,ia=37812,sa=37813,ra=37814,oa=37815,aa=37816,la=37817,ca=37818,ha=37819,ua=37820,fa=37821,da=36492,pa=36494,ma=36495,ga=36283,xa=36284,br=36285,_a=36286;var Ys=2300,go=2301,ro=2302,nl=2303,il=2400,sl=2401,rl=2402;var ah=3200;var Ll=0,lh=1,_i="",hn="srgb",Ji="srgb-linear",Js="linear",Me="srgb";var oo=7680;var ch=519,hh=512,uh=513,fh=514,Ul=515,dh=516,ph=517,Dl=518,Nl=519,mh=35044;var Fl="300 es",Pn=2e3,$s=2001;function hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var uu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(uu.Float16Array=Float16Array);function fu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gh(){let i=Ks("canvas");return i.style.display="block",i}var cc={},bs=null;function Ol(...i){let t="THREE."+i.shift();bs?bs("log",t,...i):console.log(t,...i)}function xh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=xh(i);let t="THREE."+i.shift();if(bs)bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=xh(i);let t="THREE."+i.shift();if(bs)bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in cc||(cc[t]=!0,Kt(...i))}function _h(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vh={[ao]:ao,[co]:fo,[ho]:ho,[ys]:uo,[lo]:lo,[fo]:co,[po]:po,[uo]:ys},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ua=Math.PI/180,xo=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function du(i,t){return(i%t+t)%t}function Da(i,t,e){return(1-e)*i+e*t}function va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[o+0],g=r[o+1],x=r[o+2],M=r[o+3];if(m!==M||l!==u||c!==g||h!==x){let d=l*u+c*g+h*x+m*M;d<0&&(u=-u,g=-g,x=-x,M=-M,d=-d);let f=1-a;if(d<.9995){let w=Math.acos(d),A=Math.sin(w);f=Math.sin(f*w)/A,a=Math.sin(a*w)/A,l=l*f+u*a,c=c*f+g*a,h=h*f+x*a,m=m*f+M*a}else{l=l*f+u*a,c=c*f+g*a,h=h*f+x*a,m=m*f+M*a;let w=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=w,c*=w,h*=w,m*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[o],u=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*m+l*g-c*u,t[e+1]=l*x+h*u+c*m-a*g,t[e+2]=c*x+h*g+a*u-l*m,t[e+3]=h*x-a*m-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),m=a(r/2),u=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*m+c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m-u*g*x;break;case"YXZ":this._x=u*h*m+c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m+u*g*x;break;case"ZXY":this._x=u*h*m-c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m-u*g*x;break;case"ZYX":this._x=u*h*m-c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m+u*g*x;break;case"YZX":this._x=u*h*m+c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m-u*g*x;break;case"XZY":this._x=u*h*m-c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m+u*g*x;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=n+a+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>m){let g=2*Math.sqrt(1+n-a-m);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>m){let g=2*Math.sqrt(1+a-n-m);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+m-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*h,this.y=n+l*h+a*c-r*m,this.z=s+l*m+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new V,hc=new ei,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],g=n[5],x=n[8],M=s[0],d=s[3],f=s[6],w=s[1],A=s[4],b=s[7],C=s[2],E=s[5],p=s[8];return r[0]=o*M+a*w+l*C,r[3]=o*d+a*A+l*E,r[6]=o*f+a*b+l*p,r[1]=c*M+h*w+m*C,r[4]=c*d+h*A+m*E,r[7]=c*f+h*b+m*p,r[2]=u*M+g*w+x*C,r[5]=u*d+g*A+x*E,r[8]=u*f+g*b+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=h*o-a*c,u=a*l-h*r,g=c*r-o*l,x=e*m+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=m*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=g*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new jt,uc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gu(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:t,whitePoint:n,transfer:Js,toXYZ:uc,fromXYZ:fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:uc,fromXYZ:fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var fe=gu();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,_o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=Ks("canvas")),os.width=t.width,os.height=t.height;let s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xu=0,Ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oa(s[o].image)):r.push(Oa(s[o]))}else r=Oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var _u=0,Ba=new V,mn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=nn,o=Gn,a=Vn,l=Tn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Sr(),this.name="",this.source=new Ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Sl;mn.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],g=l[5],x=l[9],M=l[2],d=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-M)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+M)<.1&&Math.abs(x+d)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(g+1)/2,C=(f+1)/2,E=(h+u)/4,p=(m+M)/4,T=(x+d)/4;return A>b&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=p/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=p/r,s=T/r),this.set(n,s,r,e),this}let w=Math.sqrt((d-x)*(d-x)+(m-M)*(m-M)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(d-x)/w,this.y=(m-M)/w,this.z=(u-h)/w,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,m,u,g,x,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,m,u,g,x,M,d)}set(t,e,n,s,r,o,a,l,c,h,m,u,g,x,M,d){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=u,f[3]=g,f[7]=x,f[11]=M,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=o*h,g=o*m,x=a*h,M=a*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=g+x*c,e[5]=u-M*c,e[9]=-a*l,e[2]=M-u*c,e[6]=x+g*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,g=l*m,x=c*h,M=c*m;e[0]=u+M*a,e[4]=x*a-g,e[8]=o*c,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=M+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,g=l*m,x=c*h,M=c*m;e[0]=u-M*a,e[4]=-o*m,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,g=o*m,x=a*h,M=a*m;e[0]=l*h,e[4]=x*c-g,e[8]=u*c+M,e[1]=l*m,e[5]=M*c+u,e[9]=g*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,g=o*c,x=a*l,M=a*c;e[0]=l*h,e[4]=M-u*m,e[8]=x*m+g,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*m+x,e[10]=u-M*m}else if(t.order==="XZY"){let u=o*l,g=o*c,x=a*l,M=a*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+M,e[5]=o*h,e[9]=g*m-x,e[2]=x*m-g,e[6]=a*h,e[10]=M*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vu,t,yu)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Mi.crossVectors(n,bn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Mi.crossVectors(n,bn)),Mi.normalize(),Lr.crossVectors(bn,Mi),s[0]=Mi.x,s[4]=Lr.x,s[8]=bn.x,s[1]=Mi.y,s[5]=Lr.y,s[9]=bn.y,s[2]=Mi.z,s[6]=Lr.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],g=n[13],x=n[2],M=n[6],d=n[10],f=n[14],w=n[3],A=n[7],b=n[11],C=n[15],E=s[0],p=s[4],T=s[8],O=s[12],P=s[1],k=s[5],Y=s[9],N=s[13],X=s[2],K=s[6],st=s[10],q=s[14],D=s[3],B=s[7],it=s[11],wt=s[15];return r[0]=o*E+a*P+l*X+c*D,r[4]=o*p+a*k+l*K+c*B,r[8]=o*T+a*Y+l*st+c*it,r[12]=o*O+a*N+l*q+c*wt,r[1]=h*E+m*P+u*X+g*D,r[5]=h*p+m*k+u*K+g*B,r[9]=h*T+m*Y+u*st+g*it,r[13]=h*O+m*N+u*q+g*wt,r[2]=x*E+M*P+d*X+f*D,r[6]=x*p+M*k+d*K+f*B,r[10]=x*T+M*Y+d*st+f*it,r[14]=x*O+M*N+d*q+f*wt,r[3]=w*E+A*P+b*X+C*D,r[7]=w*p+A*k+b*K+C*B,r[11]=w*T+A*Y+b*st+C*it,r[15]=w*O+A*N+b*q+C*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],g=t[14],x=t[3],M=t[7],d=t[11],f=t[15],w=l*g-c*u,A=a*g-c*m,b=a*u-l*m,C=o*g-c*h,E=o*u-l*h,p=o*m-a*h;return e*(M*w-d*A+f*b)-n*(x*w-d*C+f*E)+s*(x*A-M*C+f*p)-r*(x*b-M*E+d*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],g=t[11],x=t[12],M=t[13],d=t[14],f=t[15],w=e*a-n*o,A=e*l-s*o,b=e*c-r*o,C=n*l-s*a,E=n*c-r*a,p=s*c-r*l,T=h*M-m*x,O=h*d-u*x,P=h*f-g*x,k=m*d-u*M,Y=m*f-g*M,N=u*f-g*d,X=w*N-A*Y+b*k+C*P-E*O+p*T;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/X;return t[0]=(a*N-l*Y+c*k)*K,t[1]=(s*Y-n*N-r*k)*K,t[2]=(M*p-d*E+f*C)*K,t[3]=(u*E-m*p-g*C)*K,t[4]=(l*P-o*N-c*O)*K,t[5]=(e*N-s*P+r*O)*K,t[6]=(d*b-x*p-f*A)*K,t[7]=(h*p-u*b+g*A)*K,t[8]=(o*Y-a*P+c*T)*K,t[9]=(n*P-e*Y-r*T)*K,t[10]=(x*E-M*b+f*w)*K,t[11]=(m*b-h*E-g*w)*K,t[12]=(a*O-o*k-l*T)*K,t[13]=(e*k-n*O+s*T)*K,t[14]=(M*A-x*C-d*w)*K,t[15]=(h*C-m*A+u*w)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,m=a+a,u=r*c,g=r*h,x=r*m,M=o*h,d=o*m,f=a*m,w=l*c,A=l*h,b=l*m,C=n.x,E=n.y,p=n.z;return s[0]=(1-(M+f))*C,s[1]=(g+b)*C,s[2]=(x-A)*C,s[3]=0,s[4]=(g-b)*E,s[5]=(1-(u+f))*E,s[6]=(d+w)*E,s[7]=0,s[8]=(x+A)*p,s[9]=(d-w)*p,s[10]=(1-(u+M))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),l=as.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,h=1/a,m=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=m,Nn.elements[9]*=m,Nn.elements[10]*=m,e.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),x,M;if(l)x=r/(o-r),M=o*r/(o-r);else if(a===Pn)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===$s)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),x,M;if(l)x=1/(o-r),M=o/(o-r);else if(a===Pn)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===$s)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},as=new V,Nn=new Re,vu=new V(0,0,0),yu=new V(1,1,1),Mi=new V,Lr=new V,bn=new V,dc=new Re,pc=new ei,Ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mu=0,mc=new V,ls=new ei,li=new Re,Ur=new V,Ws=new V,bu=new V,Su=new ei,gc=new V(1,0,0),xc=new V(0,1,0),_c=new V(0,0,1),vc={type:"added"},wu={type:"removed"},cs={type:"childadded",child:null},ka={type:"childremoved",child:null},za=!0,Ga=!0,zn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Ti,n=new ei,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new jt}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=za,this.matrixWorldAutoUpdate=Ga,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(_c,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(_c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Ws,Ur,this.up):li.lookAt(Ur,Ws,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(li),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),cs.child=t,this.dispatchEvent(cs),cs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wu),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),m=o(t.shapes),u=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),za}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),za=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga=t}};zn.DEFAULT_UP=new V(0,1,0);var di=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tu={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let d=e.getJointPose(M,n),f=this._getHandJoint(c,M);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&u>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Ha(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=du(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ha(o,r,t+1/3),this.g=Ha(o,r,t),this.b=Ha(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return fe.workingToColorSpace(cn.copy(this),t),Math.round(de(cn.r*255,0,255))*65536+Math.round(de(cn.g*255,0,255))*256+Math.round(de(cn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=h<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=hn){fe.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Wi),Fn.s===0&&(Fn.h=Wi.h),Wi.s===0&&(Wi.h=Fn.h);let n=Da(Fn.h,Wi.h,e),s=Da(Fn.s,Wi.s,e),r=Da(Fn.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new ie;ie.NAMES=yh;var js=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new V,ci=new V,Va=new V,hi=new V,hs=new V,us=new V,yc=new V,Wa=new V,Xa=new V,qa=new V,Za=new Le,Ya=new Le,Ja=new Le,tr=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),ci.subVectors(n,e),Va.subVectors(t,e);let o=On.dot(On),a=On.dot(ci),l=On.dot(Va),c=ci.dot(ci),h=ci.dot(Va),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Za.setScalar(0),Ya.setScalar(0),Ja.setScalar(0),Za.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),Ja.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ya,r.y),o.addScaledVector(Ja,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),ci.subVectors(t,e),On.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),On.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),Wa.subVectors(t,n);let l=hs.dot(Wa),c=us.dot(Wa);if(l<=0&&c<=0)return e.copy(n);Xa.subVectors(t,s);let h=hs.dot(Xa),m=us.dot(Xa);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(hs,o);qa.subVectors(t,r);let g=hs.dot(qa),x=us.dot(qa);if(x>=0&&g<=x)return e.copy(r);let M=g*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(us,a);let d=h*x-g*m;if(d<=0&&m-h>=0&&g-x>=0)return yc.subVectors(r,s),a=(m-h)/(m-h+(g-x)),e.copy(s).addScaledVector(yc,a);let f=1/(d+M+u);return o=M*f,a=u*f,e.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xs),Nr.subVectors(this.max,Xs),fs.subVectors(t.a,Xs),ds.subVectors(t.b,Xs),ps.subVectors(t.c,Xs),!$a(Eu,fs,ds,ps,Nr)))return!1;bi.subVectors(ds,fs),Si.subVectors(ps,ds),Xi.subVectors(fs,ps);let e=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Xi.z,Xi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Xi.z,0,-Xi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Xi.y,Xi.x,0];return $a(e,fs,ds,ps,Nr)?(Fr.crossVectors(bi,Si),e=[Fr.x,Fr.y,Fr.z],$a(e,fs,ds,ps,Nr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new V,new V,new V,new V,new V,new V,new V,new V],Bn=new V,Dr=new Ei,fs=new V,ds=new V,ps=new V,bi=new V,Si=new V,Xi=new V,Xs=new V,Nr=new V,Fr=new V,qi=new V,Eu=[1,0,0,0,1,0,0,0,1];function $a(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var We=new V,Or=new Wt,Au=0,xn=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Au++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mu(t,this.array)}};var er=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var nr=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ru=new Ei,qs=new V,Ka=new V,$i=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ru.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Ka)),this.expandByPoint(qs.copy(t.center).sub(Ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cu=0,Cn=new Re,Qa=new zn,ms=new V,Sn=new Ei,Zs=new Ei,Jn=new V,Br=new V,kr=new V,sn=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?nr:er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Br.addVectors(this.boundingBox.min,Sn.min),kr.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Br),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Br.addVectors(Sn.min,Zs.min),kr.addVectors(Sn.max,Zs.max),Sn.expandByPoint(Br),Sn.expandByPoint(kr)):(Sn.expandByPoint(Zs.min),Sn.expandByPoint(Zs.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jn.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(t,c),Jn.add(ms)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new V,l[O]=new V;let h=new V,m=new V,u=new V,g=new Wt,x=new Wt,M=new Wt,d=new V,f=new V;function w(O,P,k){c[O]=c[P]=c[k]=1,h.fromBufferAttribute(n,O),m.fromBufferAttribute(n,P),u.fromBufferAttribute(n,k),g.fromBufferAttribute(r,O),x.fromBufferAttribute(r,P),M.fromBufferAttribute(r,k),m.sub(h),u.sub(h),x.sub(g),M.sub(g);let Y=1/(x.x*M.y-M.x*x.y);isFinite(Y)&&(d.copy(m).multiplyScalar(M.y).addScaledVector(u,-x.y).multiplyScalar(Y),f.copy(u).multiplyScalar(x.x).addScaledVector(m,-M.x).multiplyScalar(Y),a[O].add(d),a[P].add(d),a[k].add(d),l[O].add(f),l[P].add(f),l[k].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,P=A.length;O<P;++O){let k=A[O],Y=k.start,N=k.count;for(let X=Y,K=Math.min(t.count,Y+N);X<K;X+=3)w(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let b=new V,C=new V,E=new V,p=new V;function T(O){E.fromBufferAttribute(s,O),p.copy(E);let P=a[O];b.copy(P),b.sub(E.multiplyScalar(E.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),C.crossVectors(p,P);let Y=C.dot(l[O])<0?-1:1;o.setXYZW(O,b.x,b.y,b.z,Y)}for(let O=0,P=n.count;O<P;++O)c[O]&&T(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,m=new V;if(t)for(let u=0,g=t.count;u<g;u+=3){let x=t.getX(u+0),M=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,d),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,m=a.normalized,u=new c.constructor(l.length*h),g=0,x=0;for(let M=0,d=l.length;M<d;M++){a.isInterleavedBufferAttribute?g=l[M]*a.data.stride+a.offset:g=l[M]*h;for(let f=0;f<h;f++)u[x++]=c[g++]}return new xn(u,h,m)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,m=c.length;h<m;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ja=new V,Pu=new V,Iu=new jt,kn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ja.subVectors(n,e).cross(Pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ja),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Iu.getNormalMatrix(t),s=this.coplanarPoint(ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lu=0,Ai=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=Is,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=pl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fi=new V,tl=new V,zr=new V,Gr=new V,Es=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tl.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),Gr.copy(this.origin).sub(tl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zr),a=Gr.dot(this.direction),l=-Gr.dot(zr),c=Gr.lengthSq(),h=Math.abs(1-o*o),m,u,g,x;if(h>0)if(m=o*l-a,u=o*a-l,x=r*h,m>=0)if(u>=-x)if(u<=x){let M=1/h;m*=M,u*=M,g=m*(m+o*u+2*a)+u*(o*m+u+2*l)+c}else u=r,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*l)+c;else u<=-x?(m=Math.max(0,-(-o*r+a)),u=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c):u<=x?(m=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(m=Math.max(0,-(o*r+a)),u=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c);else u=o>0?-r:r,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(tl).addScaledVector(zr,u),g}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(a=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,m=t.x-o.x,u=t.y-o.y,g=t.z-o.z,x=e.x-o.x,M=e.y-o.y,d=e.z-o.z,f=n.x-o.x,w=n.y-o.y,A=n.z-o.z,b=Math.abs(l),C=Math.abs(c),E=Math.abs(h),p,T,O,P,k,Y,N,X,K,st,q,D;if(b>=C&&b>=E?(O=l,Y=m,K=x,D=f,l>=0?(p=c,T=h,P=u,k=g,N=M,X=d,st=w,q=A):(p=h,T=c,P=g,k=u,N=d,X=M,st=A,q=w)):C>=E?(O=c,Y=u,K=M,D=w,c>=0?(p=h,T=l,P=g,k=m,N=d,X=x,st=A,q=f):(p=l,T=h,P=m,k=g,N=x,X=d,st=f,q=A)):(O=h,Y=g,K=d,D=A,h>=0?(p=l,T=c,P=m,k=u,N=x,X=M,st=f,q=w):(p=c,T=l,P=u,k=m,N=M,X=x,st=w,q=f)),O===0)return null;let B=p/O,it=T/O,wt=1/O,Tt=P-B*Y,qt=k-it*Y,et=N-B*K,Mt=X-it*K,Ut=st-B*D,Gt=q-it*D,bt=Ut*Mt-Gt*et,Ot=Tt*Gt-qt*Ut,Ee=et*qt-Mt*Tt;if(s){if(bt<0||Ot<0||Ee<0)return null}else if((bt<0||Ot<0||Ee<0)&&(bt>0||Ot>0||Ee>0))return null;let Bt=bt+Ot+Ee;if(Bt===0)return null;let me=wt*(bt*Y+Ot*K+Ee*D);return(Bt>0?me<0:me>0)?null:this.at(me/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},As=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mc=new Re,Zi=new Es,Hr=new $i,bc=new V,Vr=new V,Wr=new V,Xr=new V,Sc=new V,wc=new V,Tc=new V,qr=new Wt,Zr=new Wt,Yr=new Wt,el=new Le,Jr=new Le,Ec=new V,$r=new V,rn=class extends zn{constructor(t=new sn,e=new As){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Jr.setScalar(0);for(let c=0,h=o.length;c<h;c++){let m=l[c];m!==0&&(el.fromBufferAttribute(o[c],e),a?Jr.addScaledVector(el,m):Jr.addScaledVector(el.sub(n),m))}n.add(Jr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(Hr.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Hr,bc)===null||Zi.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Mc.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=u.length;x<M;x++){let d=u[x],f=o[d.materialIndex],w=Math.max(d.start,g.start),A=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let b=w,C=A;b<C;b+=3){let E=a.getX(b),p=a.getX(b+1),T=a.getX(b+2);s=Kr(this,f,t,n,c,h,m,E,p,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let d=x,f=M;d<f;d+=3){let w=a.getX(d),A=a.getX(d+1),b=a.getX(d+2);s=Kr(this,o,t,n,c,h,m,w,A,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=u.length;x<M;x++){let d=u[x],f=o[d.materialIndex],w=Math.max(d.start,g.start),A=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let b=w,C=A;b<C;b+=3){let E=b,p=b+1,T=b+2;s=Kr(this,f,t,n,c,h,m,E,p,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let d=x,f=M;d<f;d+=3){let w=d,A=d+1,b=d+2;s=Kr(this,o,t,n,c,h,m,w,A,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Uu(i,t,e,n,s,r,o,a){let l;if(t.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ui,a),l===null)return null;$r.copy(a),$r.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($r);return c<e.near||c>e.far?null:{distance:c,point:$r.clone(),object:i}}function Kr(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Vr),i.getVertexAttribute("position",l,Wr),i.getVertexAttribute("position",c,Xr);let h=Uu(i,t,e,n,Vr,Wr,Xr,Ec);if(h){let m=new V;tr.getBarycoord(Ec,Vr,Wr,Xr,m),s&&(i.getVertexAttribute("uv",a,qr),i.getVertexAttribute("uv",l,Zr),i.getVertexAttribute("uv",c,Yr),h.uv=new Wt().addScaledVector(qr,m.x).addScaledVector(Zr,m.y).addScaledVector(Yr,m.z)),r&&(i.getVertexAttribute("uv1",a,qr),i.getVertexAttribute("uv1",l,Zr),i.getVertexAttribute("uv1",c,Yr),h.uv1=new Wt().addScaledVector(qr,m.x).addScaledVector(Zr,m.y).addScaledVector(Yr,m.z)),o&&(i.getVertexAttribute("normal",a,Sc),i.getVertexAttribute("normal",l,wc),i.getVertexAttribute("normal",c,Tc),h.normal=new V().addScaledVector(Sc,m.x).addScaledVector(wc,m.y).addScaledVector(Tc,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new V,materialIndex:0};tr.getNormal(Vr,Wr,Xr,u.normal),h.face=u,h.barycoord=m}return h}var Ri=class extends mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Fe,h=Fe,m,u){super(null,o,a,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=new $i,Du=new Wt(.5,.5),Qr=new V,Ki=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],g=r[7],x=r[8],M=r[9],d=r[10],f=r[11],w=r[12],A=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-o,g-h,f-x,C-w).normalize(),s[1].setComponents(c+o,g+h,f+x,C+w).normalize(),s[2].setComponents(c+a,g+m,f+M,C+A).normalize(),s[3].setComponents(c-a,g-m,f-M,C-A).normalize(),n)s[4].setComponents(l,u,d,b).normalize(),s[5].setComponents(c-l,g-u,f-d,C-b).normalize();else if(s[4].setComponents(c-l,g-u,f-d,C-b).normalize(),e===Pn)s[5].setComponents(c+l,g+u,f+d,C+b).normalize();else if(e===$s)s[5].setComponents(l,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Du.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ac=new Re,Mo=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(Ac,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var bo=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rc=new Re,ol=new Es,jr=new $i,to=new V,ir=class extends zn{constructor(t=new sn,e=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;Rc.copy(s).invert(),ol.copy(t.ray).applyMatrix4(Rc);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,m=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let x=u,M=g;x<M;x++){let d=c.getX(x);to.fromBufferAttribute(m,d),Cc(to,d,l,s,t,e,this)}}else{let u=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let x=u,M=g;x<M;x++)to.fromBufferAttribute(m,x),Cc(to,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cc(i,t,e,n,s,r,o){let a=ol.distanceSqToPoint(i);if(a<e){let l=new V;ol.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var sr=class extends mn{constructor(t=[],e,n,s,r,o,a,l,c,h,m,u){super(null,o,a,l,c,h,s,r,m,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var rr=class extends mn{constructor(t=[],e=xi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var mi=class extends mn{constructor(t,e,n=Hn,s,r,o,a=Fe,l=Fe,c,h=jn,m=1){if(h!==jn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},or=class extends mi{constructor(t,e=Hn,n=xi,s,r,o=Fe,a=Fe,l,c=jn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ar=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rs=class i extends sn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],m=[],u=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(m,2));function x(M,d,f,w,A,b,C,E,p,T,O){let P=b/p,k=C/T,Y=b/2,N=C/2,X=E/2,K=p+1,st=T+1,q=0,D=0,B=new V;for(let it=0;it<st;it++){let wt=it*k-N;for(let Tt=0;Tt<K;Tt++){let qt=Tt*P-Y;B[M]=qt*w,B[d]=wt*A,B[f]=X,c.push(B.x,B.y,B.z),B[M]=0,B[d]=0,B[f]=E>0?1:-1,h.push(B.x,B.y,B.z),m.push(Tt/p),m.push(1-it/T),q+=1}}for(let it=0;it<T;it++)for(let wt=0;wt<p;wt++){let Tt=u+wt+K*it,qt=u+wt+K*(it+1),et=u+(wt+1)+K*(it+1),Mt=u+(wt+1)+K*it;l.push(Tt,qt,Mt),l.push(qt,et,Mt),D+=6}a.addGroup(g,D,O),g+=D,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var lr=class i extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,m=t/a,u=e/l,g=[],x=[],M=[],d=[];for(let f=0;f<h;f++){let w=f*u-o;for(let A=0;A<c;A++){let b=A*m-r;x.push(b,-w,0),M.push(0,0,1),d.push(A/a),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<a;w++){let A=w+c*f,b=w+c*(f+1),C=w+1+c*(f+1),E=w+1+c*f;g.push(A,b,E),g.push(b,C,E)}this.setIndex(g),this.setAttribute("position",new He(x,3)),this.setAttribute("normal",new He(M,3)),this.setAttribute("uv",new He(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},cr=class i extends sn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],m=t,u=(e-t)/s,g=new V,x=new Wt;for(let M=0;M<=s;M++){for(let d=0;d<=n;d++){let f=r+d/n*o;g.x=m*Math.cos(f),g.y=m*Math.sin(f),l.push(g.x,g.y,g.z),c.push(0,0,1),x.x=(g.x/e+1)/2,x.y=(g.y/e+1)/2,h.push(x.x,x.y)}m+=u}for(let M=0;M<s;M++){let d=M*(n+1);for(let f=0;f<n;f++){let w=f+d,A=w,b=w+n+1,C=w+n+2,E=w+1;a.push(A,b,E),a.push(b,C,E)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pc(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var es={clone:ts,merge:fn},Fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fu,this.fragmentShader=Ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Nu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},So=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wo=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},To=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eo=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:il,endingEnd:il}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sl:r=t,a=2*e-n;break;case rl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sl:o=t,l=2*n-e;break;case rl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),M=x*x,d=M*x,f=-u*d+2*u*M-u*x,w=(1+u)*d+(-1.5-2*u)*M+(-.5+u)*x+1,A=(-1-g)*d+(1.5+g)*M+.5*x,b=g*d-g*M;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+w*o[c+C]+A*o[l+C]+b*o[m+C];return r}},Ao=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*m+o[l+u]*h;return r}},Ro=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Co=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let x=(n-e)/(s-e),M=1-x;for(let d=0;d!==a;++d)r[d]=o[c+d]*M+o[l+d]*x;return r}let u=a*2,g=t-1;for(let x=0;x!==a;++x){let M=o[c+x],d=o[l+x],f=g*u+x*2,w=m[f],A=m[f+1],b=t*u+x*2,C=h[b],E=h[b+1],p=ku(n,e,w,C,s);r[x]=Mh(p,M,A,E,d)}return r}};function Mh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Bu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ku(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Mh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Bu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),eo(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ys:e=this.InterpolantFactoryMethodDiscrete;break;case go:e=this.InterpolantFactoryMethodLinear;break;case ro:e=this.InterpolantFactoryMethodSmooth;break;case nl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;eo(this.settings)&&(Ic(this.settings.inTangents,t),Ic(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;eo(this.settings)&&(Lc(this.settings.inTangents,t),Lc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&fu(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,u=m-n,g=m+n;for(let x=0;x!==n;++x){let M=e[m+x];if(M!==e[u+x]||M!==e[g+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,u=o*n;for(let g=0;g!==n;++g)e[u+g]=e[m+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ic(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=go;var Pi=class extends wn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ys;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="color";var Io=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="number";var Lo=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},hr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends wn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ys;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="vector";var Do=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],x=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bh=new Do,No=class{constructor(t){this.manager=t!==void 0?t:bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=new V,io=new ei,$n=new V,ur=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(no,io,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(no,io,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new V,Uc=new Wt,Dc=new Wt,un=class extends ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Uc,Dc),e.subVectors(Dc,Uc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cs=class extends ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var xs=-90,_s=1,Li=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(xs,_s,t,e);s.layers=this.layers,this.add(s);let r=new un(xs,_s,t,e);r.layers=this.layers,this.add(r);let o=new un(xs,_s,t,e);o.layers=this.layers,this.add(o);let a=new un(xs,_s,t,e);a.layers=this.layers,this.add(a);let l=new un(xs,_s,t,e);l.layers=this.layers,this.add(l);let c=new un(xs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Fo=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},fr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=zu.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function zu(){this._document.hidden===!1&&this.reset()}var zl="\\[\\]\\.:\\/",Gu=new RegExp("["+zl+"]","g"),Gl="[^"+zl+"]",Hu="[^"+zl.replace("\\.","")+"]",Vu=/((?:WC+[\/:])*)/.source.replace("WC",Gl),Wu=/(WCOD+)?/.source.replace("WCOD",Hu),Xu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),qu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),Zu=new RegExp("^"+Vu+Wu+Xu+qu+"$"),Yu=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],al=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gu,"")}static parseTrackName(t){let e=Zu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(n)||so.includes(e.objectIndex)||so.includes(s)||so.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=al;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wm=new Float32Array(1);var Nc=new Re,dr=class{constructor(t,e,n=0,s=1/0){this.ray=new Es(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nc),this}intersectObject(t,e=!0,n=[]){return ll(t,this,n,e),n.sort(Fc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ll(t[s],this,n,e);return n.sort(Fc),n}};function Fc(i,t){return i.distance-t.distance}function ll(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ll(r[o],t,e,!0)}}var cl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Hl(i,t,e,n){let s=Ju(n);switch(e){case Cl:return i*t;case Il:return i*t/s.components*s.byteLength;case Go:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case Ho:return i*t*2/s.components*s.byteLength;case Pl:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Vo:return i*t*4/s.components*s.byteLength;case xr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Zo:return Math.max(i,16)*Math.max(t,8)/4;case Wo:case qo:return Math.max(i,8)*Math.max(t,8)/2;case Yo:case Jo:case Ko:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case Mr:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Us:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case da:case pa:case ma:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ga:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case br:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ju(i){switch(i){case Tn:case Tl:return{byteLength:1,components:1};case Ls:case El:case Ve:return{byteLength:2,components:1};case ko:case zo:return{byteLength:2,components:4};case Hn:case Bo:case Un:return{byteLength:4,components:1};case Al:case Rl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ku(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,m);else{u.sort(s);let g=0;for(let x=1;x<u.length;x++){let M=u[g],d=u[x];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++g,u[g]=d)}u.length=g+1;for(let x=0,M=u.length;x<M;x++){let d=u[x];i.bufferSubData(h,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ju=`#ifdef USE_ALPHAHASH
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
#endif`,tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,df=`#ifdef USE_BUMPMAP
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bf=`#define PI 3.141592653589793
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
} // validated`,Sf=`vec3 transformedNormal = objectNormal;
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
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kf=`#ifdef USE_GRADIENTMAP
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
}`,zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wf=`#ifdef USE_ANISOTROPY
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
#endif`,Xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jf=`PhysicalMaterial material;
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
#endif`,$f=`uniform sampler2D dfgLUT;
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
}`,Kf=`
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,td=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ed=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,id=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,od=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ld=`#if defined( USE_POINTS_UV )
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
#endif`,cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ud=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fd=`#if defined( USE_MORPHCOLORS )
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
#endif`,dd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pd=`#ifdef USE_MORPHTARGETS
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
#endif`,md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Md=`#ifdef USE_NORMALMAP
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
#endif`,bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ed=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ad=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Id=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ud=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Od=`float getShadowMask() {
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
}`,Bd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kd=`#ifdef USE_SKINNING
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
#endif`,zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Hd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qd=`#ifdef USE_TRANSMISSION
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
#endif`,Zd=`#ifdef USE_TRANSMISSION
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jd=`uniform sampler2D t2D;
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform float backgroundBlurriness;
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`#include <common>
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
}`,rp=`#if DEPTH_PACKING == 3200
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
}`,op=`#define DISTANCE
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
}`,ap=`#define DISTANCE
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`uniform float scale;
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
}`,up=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,dp=`uniform vec3 diffuse;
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,_p=`#define NORMAL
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
}`,vp=`#define NORMAL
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
}`,yp=`#define PHONG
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
}`,Mp=`#define PHONG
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
}`,bp=`#define STANDARD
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
}`,Sp=`#define STANDARD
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
}`,wp=`#define TOON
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
}`,Tp=`#define TOON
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
}`,Ep=`uniform float size;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Cp=`uniform vec3 color;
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
}`,Pp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Qu,alphahash_pars_fragment:ju,alphamap_fragment:tf,alphamap_pars_fragment:ef,alphatest_fragment:nf,alphatest_pars_fragment:sf,aomap_fragment:rf,aomap_pars_fragment:of,batching_pars_vertex:af,batching_vertex:lf,begin_vertex:cf,beginnormal_vertex:hf,bsdfs:uf,iridescence_fragment:ff,bumpmap_pars_fragment:df,clipping_planes_fragment:pf,clipping_planes_pars_fragment:mf,clipping_planes_pars_vertex:gf,clipping_planes_vertex:xf,color_fragment:_f,color_pars_fragment:vf,color_pars_vertex:yf,color_vertex:Mf,common:bf,defaultnormal_vertex:Sf,displacementmap_pars_vertex:wf,displacementmap_vertex:Tf,emissivemap_fragment:Ef,emissivemap_pars_fragment:Af,colorspace_fragment:Rf,colorspace_pars_fragment:Cf,envmap_fragment:Pf,envmap_common_pars_fragment:If,envmap_pars_fragment:Lf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:Wf,envmap_vertex:Df,fog_vertex:Nf,fog_pars_vertex:Ff,fog_fragment:Of,fog_pars_fragment:Bf,gradientmap_pars_fragment:kf,lightmap_pars_fragment:zf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Hf,lights_pars_begin:Vf,lights_toon_fragment:Xf,lights_toon_pars_fragment:qf,lights_phong_fragment:Zf,lights_phong_pars_fragment:Yf,lights_physical_fragment:Jf,lights_physical_pars_fragment:$f,lights_fragment_begin:Kf,lights_fragment_maps:Qf,lights_fragment_end:jf,lightprobes_pars_fragment:td,logdepthbuf_fragment:ed,logdepthbuf_pars_fragment:nd,logdepthbuf_pars_vertex:id,logdepthbuf_vertex:sd,map_fragment:rd,map_pars_fragment:od,map_particle_fragment:ad,map_particle_pars_fragment:ld,metalnessmap_fragment:cd,metalnessmap_pars_fragment:hd,morphinstance_vertex:ud,morphcolor_vertex:fd,morphnormal_vertex:dd,morphtarget_pars_vertex:pd,morphtarget_vertex:md,normal_fragment_begin:gd,normal_fragment_maps:xd,normal_pars_fragment:_d,normal_pars_vertex:vd,normal_vertex:yd,normalmap_pars_fragment:Md,clearcoat_normal_fragment_begin:bd,clearcoat_normal_fragment_maps:Sd,clearcoat_pars_fragment:wd,iridescence_pars_fragment:Td,opaque_fragment:Ed,packing:Ad,premultiplied_alpha_fragment:Rd,project_vertex:Cd,dithering_fragment:Pd,dithering_pars_fragment:Id,roughnessmap_fragment:Ld,roughnessmap_pars_fragment:Ud,shadowmap_pars_fragment:Dd,shadowmap_pars_vertex:Nd,shadowmap_vertex:Fd,shadowmask_pars_fragment:Od,skinbase_vertex:Bd,skinning_pars_vertex:kd,skinning_vertex:zd,skinnormal_vertex:Gd,specularmap_fragment:Hd,specularmap_pars_fragment:Vd,tonemapping_fragment:Wd,tonemapping_pars_fragment:Xd,transmission_fragment:qd,transmission_pars_fragment:Zd,uv_pars_fragment:Yd,uv_pars_vertex:Jd,uv_vertex:$d,worldpos_vertex:Kd,background_vert:Qd,background_frag:jd,backgroundCube_vert:tp,backgroundCube_frag:ep,cube_vert:np,cube_frag:ip,depth_vert:sp,depth_frag:rp,distance_vert:op,distance_frag:ap,equirect_vert:lp,equirect_frag:cp,linedashed_vert:hp,linedashed_frag:up,meshbasic_vert:fp,meshbasic_frag:dp,meshlambert_vert:pp,meshlambert_frag:mp,meshmatcap_vert:gp,meshmatcap_frag:xp,meshnormal_vert:_p,meshnormal_frag:vp,meshphong_vert:yp,meshphong_frag:Mp,meshphysical_vert:bp,meshphysical_frag:Sp,meshtoon_vert:wp,meshtoon_frag:Tp,points_vert:Ep,points_frag:Ap,shadow_vert:Rp,shadow_frag:Cp,sprite_vert:Pp,sprite_frag:Ip},ns=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:gi});r.uniforms.tEquirect.value=e;let o=new rn(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=nn),new Li(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ba=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Li(1,10,null),this._boxMesh=new rn(new Rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sa(i,t,e){return new ns(i,{minFilter:Gn,generateMipmaps:t,type:Ve,colorSpace:Ji,depthBuffer:e})}function Ns(i,t,e){return new Oe({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:gn,blending:gi,depthTest:!1,depthWrite:!1})}function Sh(i){return Ns(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wh(i){return Ns(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lp=256,Th=256,Up=512,Xl=class{constructor(t){this._cubeMapGenerator=new ba(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(va(6/r),16),Lp),a=Math.min(2*o,Th),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Sa(o,!1,!1),n.texture.minFilter=nn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dp());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xi||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(va(s),Th),Up);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dp(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},si={basic:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:fn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:fn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:fn([Ct.points,Ct.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:fn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:fn([Ct.common,Ct.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:fn([Ct.sprite,Ct.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:fn([Ct.common,Ct.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:fn([Ct.lights,Ct.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};si.physical={uniforms:fn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var ya={r:0,b:0,g:0},Np=new Re,Xh=new jt;Xh.set(-1,0,0,0,1,0,0,0,1);function Fp(i,t,e,n,s,r){let o=new ie(0),a=s===!0?0:1,l,c,h=null,m=0,u=null,g=new WeakMap,x=null;function M(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let p=E.mapping;(p===xi||p===Ni||p===mr||p===gr)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=d(C):E=t.get(E)}return E}function d(C){let E=C.background,p=g.get(C);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(C,p));let T=C.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==T){let O=E.image;if(!(O&&(E.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;x===null&&(x=new Xl(i)),p.renderTarget=x.fromTexture(E,T,p.renderTarget),p.texture!==E&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),E.addEventListener("dispose",p.onTextureDispose),p.texture=E),p.version=E.pmremVersion,p.blurriness=T}return p.renderTarget.texture}function f(C){let E=!1,p=M(C);p===null?A(o,a):p&&p.isColor&&(A(p,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(C,E){let p=M(E);p&&p.isCubeTexture?(c===void 0&&(c=new rn(new Rs(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:ts(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Np.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xh),c.material.toneMapped=fe.getTransfer(p.colorSpace)!==Me,(h!==p||m!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,m=p.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new rn(new lr(2,2),new Oe({name:"BackgroundMaterial",uniforms:ts(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=fe.getTransfer(p.colorSpace)!==Me,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||m!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,m=p.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,E){C.getRGB(ya,kl(i)),e.buffers.color.setClear(ya.r,ya.g,ya.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(C,E=1){o.set(C),a=E,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,A(o,a)},render:f,addToRenderList:w,dispose:b}}function Op(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(k,Y,N,X,K){let st=!1,q=m(k,X,N,Y);r!==q&&(r=q,c(r.object)),st=g(k,X,N,K),st&&x(k,X,N,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,b(k,Y,N,X),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function m(k,Y,N,X){let K=X.wireframe===!0,st=n[Y.id];st===void 0&&(st={},n[Y.id]=st);let q=k.isInstancedMesh===!0?k.id:0,D=st[q];D===void 0&&(D={},st[q]=D);let B=D[N.id];B===void 0&&(B={},D[N.id]=B);let it=B[K];return it===void 0&&(it=u(l()),B[K]=it),it}function u(k){let Y=[],N=[],X=[];for(let K=0;K<e;K++)Y[K]=0,N[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:N,attributeDivisors:X,object:k,attributes:{},index:null}}function g(k,Y,N,X){let K=r.attributes,st=Y.attributes,q=0,D=N.getAttributes();for(let B in D)if(D[B].location>=0){let wt=K[B],Tt=st[B];if(Tt===void 0&&(B==="instanceMatrix"&&k.instanceMatrix&&(Tt=k.instanceMatrix),B==="instanceColor"&&k.instanceColor&&(Tt=k.instanceColor)),wt===void 0||wt.attribute!==Tt||Tt&&wt.data!==Tt.data)return!0;q++}return r.attributesNum!==q||r.index!==X}function x(k,Y,N,X){let K={},st=Y.attributes,q=0,D=N.getAttributes();for(let B in D)if(D[B].location>=0){let wt=st[B];wt===void 0&&(B==="instanceMatrix"&&k.instanceMatrix&&(wt=k.instanceMatrix),B==="instanceColor"&&k.instanceColor&&(wt=k.instanceColor));let Tt={};Tt.attribute=wt,wt&&wt.data&&(Tt.data=wt.data),K[B]=Tt,q++}r.attributes=K,r.attributesNum=q,r.index=X}function M(){let k=r.newAttributes;for(let Y=0,N=k.length;Y<N;Y++)k[Y]=0}function d(k){f(k,0)}function f(k,Y){let N=r.newAttributes,X=r.enabledAttributes,K=r.attributeDivisors;N[k]=1,X[k]===0&&(i.enableVertexAttribArray(k),X[k]=1),K[k]!==Y&&(i.vertexAttribDivisor(k,Y),K[k]=Y)}function w(){let k=r.newAttributes,Y=r.enabledAttributes;for(let N=0,X=Y.length;N<X;N++)Y[N]!==k[N]&&(i.disableVertexAttribArray(N),Y[N]=0)}function A(k,Y,N,X,K,st,q){q===!0?i.vertexAttribIPointer(k,Y,N,K,st):i.vertexAttribPointer(k,Y,N,X,K,st)}function b(k,Y,N,X){M();let K=X.attributes,st=N.getAttributes(),q=Y.defaultAttributeValues;for(let D in st){let B=st[D];if(B.location>=0){let it=K[D];if(it===void 0&&(D==="instanceMatrix"&&k.instanceMatrix&&(it=k.instanceMatrix),D==="instanceColor"&&k.instanceColor&&(it=k.instanceColor)),it!==void 0){let wt=it.normalized,Tt=it.itemSize,qt=t.get(it);if(qt===void 0)continue;let et=qt.buffer,Mt=qt.type,Ut=qt.bytesPerElement,Gt=Mt===i.INT||Mt===i.UNSIGNED_INT||it.gpuType===Bo;if(it.isInterleavedBufferAttribute){let bt=it.data,Ot=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Ee=it.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Bt=0;Bt<B.locationSize;Bt++)f(B.location+Bt,bt.meshPerAttribute);k.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Bt=0;Bt<B.locationSize;Bt++)d(B.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Bt=0;Bt<B.locationSize;Bt++)A(B.location+Bt,Tt/B.locationSize,Mt,wt,Ot*Ut,(Ee+Tt/B.locationSize*Bt)*Ut,Gt)}else{if(it.isInstancedBufferAttribute){for(let bt=0;bt<B.locationSize;bt++)f(B.location+bt,it.meshPerAttribute);k.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let bt=0;bt<B.locationSize;bt++)d(B.location+bt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let bt=0;bt<B.locationSize;bt++)A(B.location+bt,Tt/B.locationSize,Mt,wt,Tt*Ut,Tt/B.locationSize*bt*Ut,Gt)}}else if(q!==void 0){let wt=q[D];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(B.location,wt);break;case 3:i.vertexAttrib3fv(B.location,wt);break;case 4:i.vertexAttrib4fv(B.location,wt);break;default:i.vertexAttrib1fv(B.location,wt)}}}}w()}function C(){O();for(let k in n){let Y=n[k];for(let N in Y){let X=Y[N];for(let K in X){let st=X[K];for(let q in st)h(st[q].object),delete st[q];delete X[K]}}delete n[k]}}function E(k){if(n[k.id]===void 0)return;let Y=n[k.id];for(let N in Y){let X=Y[N];for(let K in X){let st=X[K];for(let q in st)h(st[q].object),delete st[q];delete X[K]}}delete n[k.id]}function p(k){for(let Y in n){let N=n[Y];for(let X in N){let K=N[X];if(K[k.id]===void 0)continue;let st=K[k.id];for(let q in st)h(st[q].object),delete st[q];delete K[k.id]}}}function T(k){for(let Y in n){let N=n[Y],X=k.isInstancedMesh===!0?k.id:0,K=N[X];if(K!==void 0){for(let st in K){let q=K[st];for(let D in q)h(q[D].object),delete q[D];delete K[st]}delete N[X],Object.keys(N).length===0&&delete n[Y]}}}function O(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:d,disableUnusedAttributes:w}}function Bp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Vn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let T=p===Ve&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Tn&&p!==Un&&!T&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:b,maxSamples:C,samples:E}}function zp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new kn,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,g){let x=m.clippingPlanes,M=m.clipIntersection,d=m.clipShadows,f=i.get(m);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{let w=r?0:n,A=w*4,b=f.clippingState||null;l.value=b,b=h(x,u,A,g);for(let C=0;C!==A;++C)b[C]=e[C];f.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,g,x){let M=m!==null?m.length:0,d=null;if(M!==0){if(d=l.value,x!==!0||d===null){let f=g+M*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(d===null||d.length<f)&&(d=new Float32Array(f));for(let A=0,b=g;A!==M;++A,b+=4)o.copy(m[A]).applyMatrix4(w,a),o.normal.toArray(d,b),d[b+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,d}}var Eh=256,Gp=3,Hp=20,qh=256,Zh=16,Vp=3,Wp=new V,Xp=new ie,wa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ba(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Wp}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Xp));let d=new Li(n,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Eh,va(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Ni?this._setSize(t.image.length===0?Eh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sa(t,!1,!1),n=Math.log2(t)-Gp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qp(),this._integrationMaterial=Zp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Vp)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(qh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qp(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qh}u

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
	`)}function Zp(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zh}},`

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
	`)}function Yp(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hp}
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
	`)}function Jp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?o(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===mr||g===gr)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let M=new ns(x.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===mr||g===gr,M=g===xi||g===Ni;if(x||M){let d=e.get(u),f=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new wa(i)),d=x?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let w=u.image;return x&&w&&w.height>0||M&&w&&l(w)?(n===null&&(n=new wa(i)),d=x?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function a(u,g){return g===mr?u.mapping=xi:g===gr&&(u.mapping=Ni),u}function l(u){let g=0,x=6;for(let M=0;M<x;M++)u[M]!==void 0&&g++;return g===x}function c(u){let g=u.target;g.removeEventListener("dispose",c);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function $p(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Kp(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let d in x.attributes)t.remove(x.attributes[d]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let d in M)t.update(M[d],i.ARRAY_BUFFER)}function m(x){let M=x.index,d=x.attributes.position,f=0;if(d===void 0)return;let w=M!==null?M.count:d.count-1,A=d.count>=65535?nr:er,b=new A(Math.ceil(w/3)*6,1),C=b.array;if(M!==null){let p=M.array;f=M.version;for(let T=0,O=0;T<w;T+=3){let P=p[T+0],k=p[T+1],Y=p[T+2];C[O++]=P,C[O++]=k,C[O++]=k,C[O++]=Y,C[O++]=Y,C[O++]=P}}else{f=d.version;for(let p=0,T=0;p<w;p+=3){let O=p+0,P=p+1,k=p+2;C[T++]=O,C[T++]=P,C[T++]=P,C[T++]=k,C[T++]=k,C[T++]=O}}b.version=f;let E=r.get(x);E&&t.remove(E),r.set(x,b)}function u(x){let M=r.get(x);if(M){let d=x.index;d!==null&&M.version<d.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Qp(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*o),e.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*o,g),e.update(u,n,g))}function h(m,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let M=0;for(let d=0;d<g;d++)M+=u[d];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t0(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==m){let O=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],A=0;g===!0&&(A=1),x===!0&&(A=2),M===!0&&(A=3);let b=a.attributes.position.count*A,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*C*4*m),p=new Qs(E,b,C,m);p.type=Un,p.needsUpdate=!0;let T=A*4;for(let P=0;P<m;P++){let k=d[P],Y=f[P],N=w[P],X=b*C*4*P;for(let K=0;K<k.count;K++){let st=K*T;g===!0&&(s.fromBufferAttribute(k,K),E[X+st+0]=s.x,E[X+st+1]=s.y,E[X+st+2]=s.z,E[X+st+3]=0),x===!0&&(s.fromBufferAttribute(Y,K),E[X+st+4]=s.x,E[X+st+5]=s.y,E[X+st+6]=s.z,E[X+st+7]=0),M===!0&&(s.fromBufferAttribute(N,K),E[X+st+8]=s.x,E[X+st+9]=s.y,E[X+st+10]=s.z,E[X+st+11]=N.itemSize===4?s.w:1)}}u={count:m,texture:p,size:new Wt(b,C)},n.set(a,u),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e0(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var n0={[gl]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[vl]:"ACES_FILMIC_TONE_MAPPING",[Ml]:"AGX_TONE_MAPPING",[bl]:"NEUTRAL_TONE_MAPPING",[yl]:"CUSTOM_TONE_MAPPING"};function i0(i,t,e,n,s,r){let o=new ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new sn;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let m=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new rn(h,m),g=new Cs(-1,1,1,-1,0,1),x=null,M=null,d=!1,f,w=null,A=[],b=!1,C=performance.now();this.setSize=function(E,p){o.setSize(E,p),a!==null&&a.setSize(E,p),l!==null&&l.setSize(E,p);for(let T=0;T<A.length;T++){let O=A[T];O.setSize&&O.setSize(E,p)}},this.setEffects=function(E){A=E,b=A.length>0&&A[0].isRenderPass===!0;let p=o.width,T=o.height;A.length>0&&a===null&&(a=new ze(p,T,{type:Ve,depthBuffer:!1,stencilBuffer:!1}),l=new ze(p,T,{type:Ve,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&A.some(P=>P.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&c===null&&(c=new mi(p,T),r===!0&&(c.format=ni,c.type=ji)),o.dispose(),o.depthTexture=O?c:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let P=0;P<A.length;P++){let k=A[P];k.setSize&&k.setSize(p,T),O&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(E,p){if(d||E.toneMapping===Ln&&A.length===0)return!1;if(w=p,p!==null){let T=p.width,O=p.height;(o.width!==T||o.height!==O)&&this.setSize(T,O)}return b===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=Ln,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=f,d=!0;let p=performance.now(),T=(p-C)/1e3;C=p;let O=o,P=a;for(let k=0;k<A.length;k++){let Y=A[k];Y.enabled!==!1&&(Y.render(E,P,O,T),Y.needsSwap!==!1&&(O=P,P=P===a?l:a))}if(x!==E.outputColorSpace||M!==E.toneMapping){x=E.outputColorSpace,M=E.toneMapping,m.defines={},fe.getTransfer(x)===Me&&(m.defines.SRGB_TRANSFER="");let k=n0[M];k&&(m.defines[k]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=O.texture,E.setRenderTarget(w),E.render(u,g),w=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Yh=new mn,Jh=new mi(1,1),$h=new or(1),Kh=new Qs,Qh=new yo,jh=new rr,Ah=[],Rh=[],Ch=new Float32Array(16),Ph=new Float32Array(9),Ih=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ah[s];if(r===void 0&&(r=new Float32Array(s),Ah[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function l0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ye(e,n))return;Ih.set(n),i.uniformMatrix2fv(this.addr,!1,Ih),Je(e,n)}}function c0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ye(e,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),Je(e,n)}}function h0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ye(e,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),Je(e,n)}}function u0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function m0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Aa(i){return i.version===0&&(i.compareFunction=Nl,i.needsUpdate=!0),i}function v0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Aa(Jh):r=Yh,e.setTexture2D(t||r,s)}function y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qh,s)}function M0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Aa($h):r=jh,e.setTextureCube(t||r,s)}function b0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kh,s)}function S0(i){switch(i){case 5126:return s0;case 35664:return r0;case 35665:return o0;case 35666:return a0;case 35674:return l0;case 35675:return c0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return f0;case 35668:case 35672:return d0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return x0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return b0}}function w0(i,t){i.uniform1fv(this.addr,t)}function T0(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function E0(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function A0(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function R0(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C0(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P0(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I0(i,t){i.uniform1iv(this.addr,t)}function L0(i,t){i.uniform2iv(this.addr,t)}function U0(i,t){i.uniform3iv(this.addr,t)}function D0(i,t){i.uniform4iv(this.addr,t)}function N0(i,t){i.uniform1uiv(this.addr,t)}function F0(i,t){i.uniform2uiv(this.addr,t)}function O0(i,t){i.uniform3uiv(this.addr,t)}function B0(i,t){i.uniform4uiv(this.addr,t)}function k0(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Aa(Jh):o=Yh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function z0(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qh,r[o])}function G0(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Aa($h):o=jh;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function H0(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kh,r[o])}function V0(i){switch(i){case 5126:return w0;case 35664:return T0;case 35665:return E0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return U0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return H0}}var ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S0(e.type)}},Zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V0(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Lh(i,t){i.seq.push(t),i.map[t.id]=t}function W0(i,t,e){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),o=Vl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lh(e,c===void 0?new ql(a,i,t):new Zl(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Yl(a),Lh(e,m)),e=m}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);W0(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Uh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X0=37297,q0=0;function Z0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Dh=new jt;function Y0(i){fe._getMatrix(Dh,fe.workingColorSpace,i);let t=`mat3( ${Dh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Js:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Z0(i.getShaderSource(t),a)}else return r}function J0(i,t){let e=Y0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $0={[gl]:"Linear",[xl]:"Reinhard",[_l]:"Cineon",[vl]:"ACESFilmic",[Ml]:"AgX",[bl]:"Neutral",[yl]:"Custom"};function K0(i,t){let e=$0[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ma=new V;function Q0(){fe.getLuminanceCoefficients(Ma);let i=Ma.x.toFixed(4),t=Ma.y.toFixed(4),e=Ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function tm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function em(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Tr(i){return i!==""}function Fh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(nm,im)}function im(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jl(e)}var sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(sm,rm)}function rm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var om={[pr]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function am(i){return om[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lm={[Ni]:"ENVMAP_MODE_REFRACTION"};function cm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hm={[ml]:"ENVMAP_BLENDING_MULTIPLY",[sh]:"ENVMAP_BLENDING_MIX",[rh]:"ENVMAP_BLENDING_ADD"};function um(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hm[i.combine]||"ENVMAP_BLENDING_NONE"}function fm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=am(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cm(e),m=um(e),u=j0(e),g=tm(r),x=s.createProgram(),M,d,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),d.length>0&&(d+=`
`)):(M=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),d=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?le.tonemapping_pars_fragment:"",e.toneMapping!==Ln?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,J0("linearToOutputTexel",e.outputColorSpace),Q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=Jl(o),o=Fh(o,e),o=Oh(o,e),a=Jl(a),a=Fh(a,e),a=Oh(a,e),o=Bh(o),a=Bh(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=f+M+o,A=f+d+a,b=Uh(s,s.VERTEX_SHADER,w),C=Uh(s,s.FRAGMENT_SHADER,A);s.attachShader(x,b),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(C)||"",X=k.trim(),K=Y.trim(),st=N.trim(),q=!0,D=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,C);else{let B=Nh(s,b,"vertex"),it=Nh(s,C,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+B+`
`+it)}else X!==""?Kt("WebGLProgram: Program Info Log:",X):(K===""||st==="")&&(D=!1);D&&(P.diagnostics={runnable:q,programLog:X,vertexShader:{log:K,prefix:M},fragmentShader:{log:st,prefix:d}})}s.deleteShader(b),s.deleteShader(C),p=new Ds(s,x),T=em(s,x)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,X0)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=C,this}var dm=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kl(t),e.set(t,n)),n}},Kl=class{constructor(t){this.id=dm++,this.code=t,this.usedTimes=0}};function pm(i){return i===Fi||i===Mr||i===br}function mm(i,t,e,n,s,r){let o=new ws,a=new $l,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,T,O,P,k,Y){let N=P.fog,X=k.geometry,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,st=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,q=t.get(p.envMap||K,st),D=u[p.type],B=n.precision;p.precision!==null&&(B=n.getMaxPrecision(p.precision),B!==p.precision&&Kt("WebGLProgram.getParameters:",p.precision,"not supported, using",B,"instead."));let it=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=it!==void 0?it.length:0,Tt=0;X.morphAttributes.position!==void 0&&(Tt=1),X.morphAttributes.normal!==void 0&&(Tt=2),X.morphAttributes.color!==void 0&&(Tt=3);let qt,et,Mt,Ut;if(D){let St=si[D];qt=St.vertexShader,et=St.fragmentShader}else{qt=p.vertexShader,et=p.fragmentShader;let St=a.getVertexShaderStage(p),Qt=a.getFragmentShaderStage(p);a.update(p,St,Qt),Mt=St.id,Ut=Qt.id}let Gt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Ot=k.isInstancedMesh===!0,Ee=k.isBatchedMesh===!0,Bt=!!p.map,me=!!p.matcap,be=!!q,oe=be&&q.isPMREMTexture===!0,Ue=!!p.aoMap,Ae=!!p.lightMap,$e=!!p.bumpMap&&p.wireframe===!1,xe=!!p.normalMap,J=!!p.displacementMap,Xe=!!p.emissiveMap,dn=!!p.metalnessMap,je=!!p.roughnessMap,qe=p.anisotropy>0,U=p.clearcoat>0,pn=p.diffuseRoughness>0,_e=p.dispersion>0,ve=p.retroreflectivity>0,mt=p.iridescence>0,Ce=p.sheen>0,Xt=p.transmission>0,Yt=qe&&!!p.anisotropyMap,S=U&&!!p.clearcoatMap,_=U&&!!p.clearcoatNormalMap,F=U&&!!p.clearcoatRoughnessMap,lt=pn&&!!p.diffuseRoughnessMap,j=mt&&!!p.iridescenceMap,gt=mt&&!!p.iridescenceThicknessMap,_t=Ce&&!!p.sheenColorMap,tt=Ce&&!!p.sheenRoughnessMap,nt=!!p.specularMap,xt=!!p.specularColorMap,Rt=!!p.specularIntensityMap,R=Xt&&!!p.transmissionMap,$=Xt&&!!p.thicknessMap,ct=!!p.gradientMap,ut=!!p.alphaMap,dt=p.alphaTest>0,Et=!!p.alphaHash,Vt=!!p.extensions,rt=Ln;p.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Jt=oe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Nt={shaderID:D,shaderType:p.type,shaderName:p.name,vertexShader:qt,fragmentShader:et,defines:p.defines,customVertexShaderID:Mt,customFragmentShaderID:Ut,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:B,batching:Ee,batchingColor:Ee&&k._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&k.instanceColor!==null,instancingMorph:Ot&&k.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Bt,matcap:me,envMap:be,envMapMode:be&&q.mapping,envMapPMREM:oe,envMapMaxLod:oe?Jt.length-1:null,envMapSize:oe?Jt[0].width:null,aoMap:Ue,lightMap:Ae,bumpMap:$e,normalMap:xe,displacementMap:J,emissiveMap:Xe,normalMapObjectSpace:xe&&p.normalMapType===lh,normalMapTangentSpace:xe&&p.normalMapType===Ll,packedNormalMap:xe&&p.normalMapType===Ll&&pm(p.normalMap.format),metalnessMap:dn,roughnessMap:je,anisotropy:qe,anisotropyMap:Yt,clearcoat:U,clearcoatMap:S,clearcoatNormalMap:_,clearcoatRoughnessMap:F,diffuseRoughness:pn,diffuseRoughnessMap:lt,dispersion:_e,retroreflection:ve,iridescence:mt,iridescenceMap:j,iridescenceThicknessMap:gt,sheen:Ce,sheenColorMap:_t,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:xt,specularIntensityMap:Rt,transmission:Xt,transmissionMap:R,thicknessMap:$,gradientMap:ct,opaque:p.transparent===!1&&p.blending===Is&&p.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:Et,combine:p.combine,mapUv:Bt&&g(p.map.channel),aoMapUv:Ue&&g(p.aoMap.channel),lightMapUv:Ae&&g(p.lightMap.channel),bumpMapUv:$e&&g(p.bumpMap.channel),normalMapUv:xe&&g(p.normalMap.channel),displacementMapUv:J&&g(p.displacementMap.channel),emissiveMapUv:Xe&&g(p.emissiveMap.channel),metalnessMapUv:dn&&g(p.metalnessMap.channel),roughnessMapUv:je&&g(p.roughnessMap.channel),anisotropyMapUv:Yt&&g(p.anisotropyMap.channel),clearcoatMapUv:S&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:tt&&g(p.sheenRoughnessMap.channel),specularMapUv:nt&&g(p.specularMap.channel),specularColorMapUv:xt&&g(p.specularColorMap.channel),specularIntensityMapUv:Rt&&g(p.specularIntensityMap.channel),transmissionMapUv:R&&g(p.transmissionMap.channel),thicknessMapUv:$&&g(p.thicknessMap.channel),alphaMapUv:ut&&g(p.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xe||qe),vertexNormals:!!X.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(Bt||ut),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||X.attributes.normal===void 0&&xe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:bt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Tt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Bt&&p.map.isVideoTexture===!0&&fe.getTransfer(p.map.colorSpace)===Me,decodeVideoTextureEmissive:Xe&&p.emissiveMap.isVideoTexture===!0&&fe.getTransfer(p.emissiveMap.colorSpace)===Me,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===In,flipSided:p.side===gn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Vt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&p.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function M(p){let T=[];if(p.shaderID?T.push(p.shaderID):(T.push(p.customVertexShaderID),T.push(p.customFragmentShaderID)),p.defines!==void 0)for(let O in p.defines)T.push(O),T.push(p.defines[O]);return p.isRawShaderMaterial===!1&&(d(T,p),f(T,p)),T.push(p.customProgramCacheKey),T.join()}function d(p,T){p.push(T.precision),p.push(T.outputColorSpace),p.push(T.envMapMode),p.push(T.envMapPMREM),p.push(T.envMapMaxLod),p.push(T.envMapSize),p.push(T.mapUv),p.push(T.alphaMapUv),p.push(T.lightMapUv),p.push(T.aoMapUv),p.push(T.bumpMapUv),p.push(T.normalMapUv),p.push(T.displacementMapUv),p.push(T.emissiveMapUv),p.push(T.metalnessMapUv),p.push(T.roughnessMapUv),p.push(T.anisotropyMapUv),p.push(T.clearcoatMapUv),p.push(T.clearcoatNormalMapUv),p.push(T.clearcoatRoughnessMapUv),p.push(T.diffuseRoughnessMapUv),p.push(T.iridescenceMapUv),p.push(T.iridescenceThicknessMapUv),p.push(T.sheenColorMapUv),p.push(T.sheenRoughnessMapUv),p.push(T.specularMapUv),p.push(T.specularColorMapUv),p.push(T.specularIntensityMapUv),p.push(T.transmissionMapUv),p.push(T.thicknessMapUv),p.push(T.combine),p.push(T.fogExp2),p.push(T.sizeAttenuation),p.push(T.morphTargetsCount),p.push(T.numSunLights),p.push(T.numDirLights),p.push(T.numPointLights),p.push(T.numSpotLights),p.push(T.numSpotLightMaps),p.push(T.numHemiLights),p.push(T.numRectAreaLights),p.push(T.numSunLightShadows),p.push(T.numDirLightShadows),p.push(T.numPointLightShadows),p.push(T.numSpotLightShadows),p.push(T.numSpotLightShadowsWithMaps),p.push(T.numLightProbeGrids),p.push(T.shadowMapType),p.push(T.toneMapping),p.push(T.numClippingPlanes),p.push(T.numClipIntersection),p.push(T.depthPacking)}function f(p,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function w(p){let T=u[p.type],O;if(T){let P=si[T];O=es.clone(P.uniforms)}else O=p.uniforms;return O}function A(p,T){let O=h.get(T);return O!==void 0?++O.usedTimes:(O=new fm(i,T,p,s),c.push(O),h.set(T,O)),O}function b(p){if(--p.usedTimes===0){let T=c.indexOf(p);c[T]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function C(p){a.remove(p)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:w,acquireProgram:A,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:E}}function gm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function a(u,g,x,M,d,f){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:g,material:x,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:d,group:f},i[t]=w):(w.id=u.id,w.object=u,w.geometry=g,w.material=x,w.materialVariant=o(u),w.groupOrder=M,w.renderOrder=u.renderOrder,w.z=d,w.group=f),t++,w}function l(u,g,x,M,d,f,w){w.reversedDepth===!0&&(d=-d);let A=a(u,g,x,M,d,f);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):e.push(A)}function c(u,g,x,M,d,f){let w=a(u,g,x,M,d,f);x.transmission>0?n.unshift(w):x.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,g){e.length>1&&e.sort(u||xm),n.length>1&&n.sort(g||zh),s.length>1&&s.sort(g||zh)}function m(){for(let u=t,g=i.length;u<g;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function _m(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gh,i.set(n,[o])):s>=r.length?(o=new Gh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new ie};break;case"SpotLight":e={position:new V,direction:new V,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function ym(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mm=0;function bm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sm(i){let t=new vm,e=ym(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Re,o=new Re;function a(c){let h=0,m=0,u=0,g=0,x=0,M=0,d=0,f=0,w=0,A=0,b=0,C=0,E=0,p=0,T=0,O=0;c.sort(bm);for(let k=0,Y=c.length;k<Y;k++){let N=c[k],X=N.color,K=N.intensity,st=N.distance,q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fi?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=X.r*K,m+=X.g*K,u+=X.b*K;else if(N.isSunLight){let D=t.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,it=e.get(N);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[x]=it,n.sunShadowMap[x]=q;let wt=B.getViewportCount();for(let Tt=0;Tt<wt;Tt++)n.sunShadowMatrix[M+Tt]=B.getMatrix(Tt),n.sunShadowCascade[M+Tt]=B._cascadeData[Tt];M+=wt,x++}n.sun[g]=D,g++}else if(N.isDirectionalLight){let D=t.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,it=e.get(N);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize=B.mapSize,n.directionalShadow[d]=it,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=N.shadow.matrix,C++}n.directional[d]=D,d++}else if(N.isSpotLight){let D=t.get(N);D.position.setFromMatrixPosition(N.matrixWorld),D.color.copy(X).multiplyScalar(K),D.distance=st,D.coneCos=Math.cos(N.angle),D.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),D.decay=N.decay,n.spot[w]=D;let B=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,B.updateMatrices(N),N.castShadow&&O++),n.spotLightMatrix[w]=B.matrix,N.castShadow){let it=e.get(N);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize=B.mapSize,n.spotShadow[w]=it,n.spotShadowMap[w]=q,p++}w++}else if(N.isRectAreaLight){let D=t.get(N);D.color.copy(X).multiplyScalar(K),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=D,A++}else if(N.isPointLight){let D=t.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),D.distance=N.distance,D.decay=N.decay,N.castShadow){let B=N.shadow,it=e.get(N);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize=B.mapSize,it.shadowCameraNear=B.camera.near,it.shadowCameraFar=B.camera.far,n.pointShadow[f]=it,n.pointShadowMap[f]=q,n.pointShadowMatrix[f]=N.shadow.matrix,E++}n.point[f]=D,f++}else if(N.isHemisphereLight){let D=t.get(N);D.skyColor.copy(N.color).multiplyScalar(K),D.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[b]=D,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let P=n.hash;(P.sunLength!==g||P.directionalLength!==d||P.pointLength!==f||P.spotLength!==w||P.rectAreaLength!==A||P.hemiLength!==b||P.numSunShadows!==x||P.numDirectionalShadows!==C||P.numPointShadows!==E||P.numSpotShadows!==p||P.numSpotMaps!==T)&&(n.sun.length=g,n.directional.length=d,n.spot.length=w,n.rectArea.length=A,n.point.length=f,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+T-O,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=O,P.sunLength=g,P.directionalLength=d,P.pointLength=f,P.spotLength=w,P.rectAreaLength=A,P.hemiLength=b,P.numSunShadows=x,P.numDirectionalShadows=C,P.numPointShadows=E,P.numSpotShadows=p,P.numSpotMaps=T,n.version=Mm++)}function l(c,h){let m=0,u=0,g=0,x=0,M=0,d=0,f=h.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){let b=c[w];if(b.isSunLight){let C=n.sun[m];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(f),m++}else if(b.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),u++}else if(b.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),x++}else if(b.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(f),o.identity(),r.copy(b.matrixWorld),r.premultiply(f),o.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),M++}else if(b.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(f),g++}else if(b.isHemisphereLight){let C=n.hemi[d];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(f),d++}}}return{setup:a,setupView:l,state:n}}function Hh(i){let t=new Sm(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Hh(i),t.set(s,[a])):r>=o.length?(a=new Hh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Em=`uniform sampler2D shadow_pass;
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
}`,Am=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Rm=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Vh=new Re,wr=new V,Wl=new V;function Cm(i,t,e){let n=new Ki,s=new Wt,r=new Wt,o=new Le,a=new wo,l=new To,c={},h=e.maxTextureSize,m={[Ui]:gn,[gn]:Ui,[In]:In},u=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Tm,fragmentShader:Em}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new sn;x.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new rn(x,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let f=this.type;this.render=function(E,p,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===kc&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let O=i.getRenderTarget(),P=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(gi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let N=f!==this.type;N&&p.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(K=>K.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,K=E.length;X<K;X++){let st=E[X],q=st.shadow;if(q===void 0){Kt("WebGLShadowMap:",st,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let D=q.getFrameExtents();s.multiply(D),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,q.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=B,q.map===null||N===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ps){if(st.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ze(s.x,s.y,{format:Fi,type:Ve,minFilter:nn,magFilter:nn,generateMipmaps:!1}),q.map.texture.name=st.name+".shadowMap",q.map.depthTexture=new mi(s.x,s.y,Un),q.map.depthTexture.name=st.name+".shadowMapDepth",q.map.depthTexture.format=jn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Fe,q.map.depthTexture.magFilter=Fe}else st.isPointLight?(q.map=new ns(s.x),q.map.depthTexture=new or(s.x,Hn)):(q.map=new ze(s.x,s.y),q.map.depthTexture=new mi(s.x,s.y,Hn)),q.map.depthTexture.name=st.name+".shadowMap",q.map.depthTexture.format=jn,this.type===pr?(q.map.depthTexture.compareFunction=B?Dl:Ul,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Fe,q.map.depthTexture.magFilter=Fe);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let it=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();st.isPointLight!==!0&&q.updateMatrices(st,T);let wt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:T.layers;for(let Tt=0;Tt<it;Tt++){let qt=q.getCamera(Tt);if(st.isPointLight){let et=q.camera,Mt=q.matrix,Ut=st.distance||et.far;Ut!==et.far&&(et.far=Ut,et.updateProjectionMatrix()),wr.setFromMatrixPosition(st.matrixWorld),et.position.copy(wr),Wl.copy(et.position),Wl.add(Am[Tt]),et.up.copy(Rm[Tt]),et.lookAt(Wl),et.updateMatrixWorld(),Mt.makeTranslation(-wr.x,-wr.y,-wr.z),Vh.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Vh,et.coordinateSystem,et.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(q.map),i.clear());let et=q.getViewport(Tt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),Y.viewport(o)}n=q.getFrustum(Tt),b(p,T,qt,st,wt,this.type)}q.isPointLightShadow!==!0&&this.type===Ps&&w(q,T),q.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(O,P,k)};function w(E,p){let T=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new ze(s.x,s.y,{format:Fi,type:Ve}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(p,null,T,u,M,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(p,null,T,g,M,null)}function A(E,p,T,O){let P=null,k=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)P=k;else if(P=T.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let Y=P.uuid,N=p.uuid,X=c[Y];X===void 0&&(X={},c[Y]=X);let K=X[N];K===void 0&&(K=P.clone(),X[N]=K,p.addEventListener("dispose",C)),P=K}if(P.visible=p.visible,P.wireframe=p.wireframe,O===Ps?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:m[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Y=i.properties.get(P);Y.light=T}return P}function b(E,p,T,O,P,k){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===Ps)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let X=t.update(E),K=E.material;if(Array.isArray(K)){let st=X.groups;for(let q=0,D=st.length;q<D;q++){let B=st[q],it=K[B.materialIndex];if(it&&it.visible){let wt=A(E,it,O,k);E.onBeforeShadow(i,E,p,T,X,wt,B),i.renderBufferDirect(T,null,X,wt,E,B),E.onAfterShadow(i,E,p,T,X,wt,B)}}}else if(K.visible){let st=A(E,K,O,k);E.onBeforeShadow(i,E,p,T,X,st,null),i.renderBufferDirect(T,null,X,st,E,null),E.onAfterShadow(i,E,p,T,X,st,null)}}let N=E.children;for(let X=0,K=N.length;X<K;X++)b(N[X],p,T,O,P,k)}function C(E){E.target.removeEventListener("dispose",C);for(let T in c){let O=c[T],P=E.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function Pm(i,t){function e(){let R=!1,$=new Le,ct=null,ut=new Le(0,0,0,0);return{setMask:function(dt){ct!==dt&&!R&&(i.colorMask(dt,dt,dt,dt),ct=dt)},setLocked:function(dt){R=dt},setClear:function(dt,Et,Vt,rt,Jt){Jt===!0&&(dt*=rt,Et*=rt,Vt*=rt),$.set(dt,Et,Vt,rt),ut.equals($)===!1&&(i.clearColor(dt,Et,Vt,rt),ut.copy($))},reset:function(){R=!1,ct=null,ut.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,ct=null,ut=null,dt=null;return{setReversed:function(Et){if($!==Et){let Vt=t.get("EXT_clip_control");Et?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),$=Et;let rt=dt;dt=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(Et){Et?bt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(Et){ct!==Et&&!R&&(i.depthMask(Et),ct=Et)},setFunc:function(Et){if($&&(Et=vh[Et]),ut!==Et){switch(Et){case ao:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case ho:i.depthFunc(i.EQUAL);break;case uo:i.depthFunc(i.GEQUAL);break;case fo:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Et}},setLocked:function(Et){R=Et},setClear:function(Et){dt!==Et&&(dt=Et,$&&(Et=1-Et),i.clearDepth(Et))},reset:function(){R=!1,ct=null,ut=null,dt=null,$=!1}}}function s(){let R=!1,$=null,ct=null,ut=null,dt=null,Et=null,Vt=null,rt=null,Jt=null;return{setTest:function(Nt){R||(Nt?bt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Nt){$!==Nt&&!R&&(i.stencilMask(Nt),$=Nt)},setFunc:function(Nt,St,Qt){(ct!==Nt||ut!==St||dt!==Qt)&&(i.stencilFunc(Nt,St,Qt),ct=Nt,ut=St,dt=Qt)},setOp:function(Nt,St,Qt){(Et!==Nt||Vt!==St||rt!==Qt)&&(i.stencilOp(Nt,St,Qt),Et=Nt,Vt=St,rt=Qt)},setLocked:function(Nt){R=Nt},setClear:function(Nt){Jt!==Nt&&(i.clearStencil(Nt),Jt=Nt)},reset:function(){R=!1,$=null,ct=null,ut=null,dt=null,Et=null,Vt=null,rt=null,Jt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},m={},u={},g=new WeakMap,x=[],M=null,d=!1,f=null,w=null,A=null,b=null,C=null,E=null,p=null,T=new ie(0,0,0),O=0,P=!1,k=null,Y=null,N=null,X=null,K=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,D=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(B)[1]),q=D>=1):B.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),q=D>=2);let it=null,wt={},Tt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),et=new Le().fromArray(Tt),Mt=new Le().fromArray(qt);function Ut(R,$,ct,ut){let dt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(R,Et),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ct;Vt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D($+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return Et}let Gt={};Gt[i.TEXTURE_2D]=Ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),bt(i.DEPTH_TEST),o.setFunc(ys),xe(!1),J(hl),bt(i.CULL_FACE),Ae(gi);function bt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Ot(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function Ee(R,$){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[R]===$?!1:(i.bindFramebuffer(R,$),u[R]=$,!0)}function Bt(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function me(R,$){let ct=x,ut=!1;if(R){ct=g.get($),ct===void 0&&(ct=[],g.set($,ct));let dt=R.textures;if(ct.length!==dt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Vt=dt.length;Et<Vt;Et++)ct[Et]=i.COLOR_ATTACHMENT0+Et;ct.length=dt.length,ut=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,ut=!0);ut&&i.drawBuffers(ct)}function be(R){return M!==R?(i.useProgram(R),M=R,!0):!1}let oe={[Qi]:i.FUNC_ADD,[Gc]:i.FUNC_SUBTRACT,[Hc]:i.FUNC_REVERSE_SUBTRACT};oe[Vc]=i.MIN,oe[Wc]=i.MAX;let Ue={[Xc]:i.ZERO,[qc]:i.ONE,[Zc]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[jc]:i.SRC_ALPHA_SATURATE,[Kc]:i.DST_COLOR,[Jc]:i.DST_ALPHA,[Yc]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[Qc]:i.ONE_MINUS_DST_COLOR,[$c]:i.ONE_MINUS_DST_ALPHA,[th]:i.CONSTANT_COLOR,[eh]:i.ONE_MINUS_CONSTANT_COLOR,[nh]:i.CONSTANT_ALPHA,[ih]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(R,$,ct,ut,dt,Et,Vt,rt,Jt,Nt){if(R===gi){d===!0&&(Ot(i.BLEND),d=!1);return}if(d===!1&&(bt(i.BLEND),d=!0),R!==zc){if(R!==f||Nt!==P){if((w!==Qi||C!==Qi)&&(i.blendEquation(i.FUNC_ADD),w=Qi,C=Qi),Nt)switch(R){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFunc(i.ONE,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",R);break}else switch(R){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ul:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",R);break}A=null,b=null,E=null,p=null,T.set(0,0,0),O=0,f=R,P=Nt}return}dt=dt||$,Et=Et||ct,Vt=Vt||ut,($!==w||dt!==C)&&(i.blendEquationSeparate(oe[$],oe[dt]),w=$,C=dt),(ct!==A||ut!==b||Et!==E||Vt!==p)&&(i.blendFuncSeparate(Ue[ct],Ue[ut],Ue[Et],Ue[Vt]),A=ct,b=ut,E=Et,p=Vt),(rt.equals(T)===!1||Jt!==O)&&(i.blendColor(rt.r,rt.g,rt.b,Jt),T.copy(rt),O=Jt),f=R,P=!1}function $e(R,$){R.side===In?Ot(i.CULL_FACE):bt(i.CULL_FACE);let ct=R.side===gn;$&&(ct=!ct),xe(ct),R.blending===Is&&R.transparent===!1?Ae(gi):Ae(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let ut=R.stencilWrite;a.setTest(ut),ut&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),dn(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(R){k!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),k=R)}function J(R){R!==Oc?(bt(i.CULL_FACE),R!==Y&&(R===hl?i.cullFace(i.BACK):R===Bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),Y=R}function Xe(R){R!==N&&(q&&i.lineWidth(R),N=R)}function dn(R,$,ct){R?(bt(i.POLYGON_OFFSET_FILL),(X!==$||K!==ct)&&(X=$,K=ct,o.getReversed()&&($=-$,ct=-ct),i.polygonOffset($,ct))):Ot(i.POLYGON_OFFSET_FILL)}function je(R){R?bt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function qe(R){R===void 0&&(R=i.TEXTURE0+st-1),it!==R&&(i.activeTexture(R),it=R)}function U(R,$,ct){ct===void 0&&(it===null?ct=i.TEXTURE0+st-1:ct=it);let ut=wt[ct];ut===void 0&&(ut={type:void 0,texture:void 0},wt[ct]=ut),(ut.type!==R||ut.texture!==$)&&(it!==ct&&(i.activeTexture(ct),it=ct),i.bindTexture(R,$||Gt[R]),ut.type=R,ut.texture=$)}function pn(){let R=wt[it];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(R){Zt("WebGLState:",R)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(R){Zt("WebGLState:",R)}}function mt(){try{i.texSubImage2D(...arguments)}catch(R){Zt("WebGLState:",R)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(R){Zt("WebGLState:",R)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Zt("WebGLState:",R)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Zt("WebGLState:",R)}}function S(){try{i.texStorage2D(...arguments)}catch(R){Zt("WebGLState:",R)}}function _(){try{i.texStorage3D(...arguments)}catch(R){Zt("WebGLState:",R)}}function F(){try{i.texImage2D(...arguments)}catch(R){Zt("WebGLState:",R)}}function lt(){try{i.texImage3D(...arguments)}catch(R){Zt("WebGLState:",R)}}function j(R){return m[R]!==void 0?m[R]:i.getParameter(R)}function gt(R,$){m[R]!==$&&(i.pixelStorei(R,$),m[R]=$)}function _t(R){et.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),et.copy(R))}function tt(R){Mt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Mt.copy(R))}function nt(R,$){let ct=c.get($);ct===void 0&&(ct=new WeakMap,c.set($,ct));let ut=ct.get(R);ut===void 0&&(ut=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,ut,ut),ct.set(R,ut))}function xt(R,$,ct){let dt=c.get($).get(R);l[dt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,ct),l[dt]=ct)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},it=null,wt={},u={},l={},g=new WeakMap,x=[],M=null,d=!1,f=null,w=null,A=null,b=null,C=null,E=null,p=null,T=new ie(0,0,0),O=0,P=!1,k=null,Y=null,N=null,X=null,K=null,et.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:bt,disable:Ot,bindFramebuffer:Ee,getBoundFramebuffer:Bt,drawBuffers:me,useProgram:be,setBlending:Ae,setMaterial:$e,setFlipSided:xe,setCullFace:J,setLineWidth:Xe,setPolygonOffset:dn,setScissorTest:je,activeTexture:qe,bindTexture:U,unbindTexture:pn,compressedTexImage2D:_e,compressedTexImage3D:ve,texImage2D:F,texImage3D:lt,pixelStorei:gt,getParameter:j,updateUBOMapping:nt,uniformBlockBinding:xt,texStorage2D:S,texStorage3D:_,texSubImage2D:mt,texSubImage3D:Ce,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Yt,scissor:_t,viewport:tt,reset:Rt}}function Im(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,m=new Set,u,g=new WeakMap,x=new Set,M=new FinalizationRegistry(S=>x.delete(S)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,_){return d?new OffscreenCanvas(S,_):Ks("canvas")}function w(S,_,F){let lt=1,j=Yt(S);if((j.width>F||j.height>F)&&(lt=F/Math.max(j.width,j.height)),lt<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let gt=Math.floor(lt*j.width),_t=Math.floor(lt*j.height);u===void 0&&(u=f(gt,_t));let tt=_?f(gt,_t):u;return tt.width=gt,tt.height=_t,tt.getContext("2d").drawImage(S,0,0,gt,_t),Kt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+gt+"x"+_t+")."),tt}else return"data"in S&&Kt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),S;return S}function A(S){return S.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function b(S){i.generateMipmap(S)}function C(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(S,_,F,lt,j,gt=!1){if(S!==null){if(i[S]!==void 0)return i[S];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let _t;lt&&(_t=t.get("EXT_texture_norm16"),_t||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=_;if(_===i.RED&&(F===i.FLOAT&&(tt=i.R32F),F===i.HALF_FLOAT&&(tt=i.R16F),F===i.UNSIGNED_BYTE&&(tt=i.R8),F===i.UNSIGNED_SHORT&&_t&&(tt=_t.R16_EXT),F===i.SHORT&&_t&&(tt=_t.R16_SNORM_EXT)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.R8UI),F===i.UNSIGNED_SHORT&&(tt=i.R16UI),F===i.UNSIGNED_INT&&(tt=i.R32UI),F===i.BYTE&&(tt=i.R8I),F===i.SHORT&&(tt=i.R16I),F===i.INT&&(tt=i.R32I)),_===i.RG&&(F===i.FLOAT&&(tt=i.RG32F),F===i.HALF_FLOAT&&(tt=i.RG16F),F===i.UNSIGNED_BYTE&&(tt=i.RG8),F===i.UNSIGNED_SHORT&&_t&&(tt=_t.RG16_EXT),F===i.SHORT&&_t&&(tt=_t.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.RG8UI),F===i.UNSIGNED_SHORT&&(tt=i.RG16UI),F===i.UNSIGNED_INT&&(tt=i.RG32UI),F===i.BYTE&&(tt=i.RG8I),F===i.SHORT&&(tt=i.RG16I),F===i.INT&&(tt=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),F===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),F===i.UNSIGNED_INT&&(tt=i.RGB32UI),F===i.BYTE&&(tt=i.RGB8I),F===i.SHORT&&(tt=i.RGB16I),F===i.INT&&(tt=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),F===i.UNSIGNED_INT&&(tt=i.RGBA32UI),F===i.BYTE&&(tt=i.RGBA8I),F===i.SHORT&&(tt=i.RGBA16I),F===i.INT&&(tt=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGB16_EXT),F===i.SHORT&&_t&&(tt=_t.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),_===i.RGBA){let nt=gt?Js:fe.getTransfer(j);F===i.FLOAT&&(tt=i.RGBA32F),F===i.HALF_FLOAT&&(tt=i.RGBA16F),F===i.UNSIGNED_BYTE&&(tt=nt===Me?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGBA16_EXT),F===i.SHORT&&_t&&(tt=_t.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function p(S,_){let F;return S?_===null||_===Hn||_===ji?F=i.DEPTH24_STENCIL8:_===Un?F=i.DEPTH32F_STENCIL8:_===Ls&&(F=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hn||_===ji?F=i.DEPTH_COMPONENT24:_===Un?F=i.DEPTH_COMPONENT32F:_===Ls&&(F=i.DEPTH_COMPONENT16),F}function T(S,_){return A(S)===!0||S.isFramebufferTexture&&S.minFilter!==Fe&&S.minFilter!==nn?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function O(S){let _=new WeakRef(S);n.get(S).__ref=_,x.add(_),M.register(S,_,_)}function P(S){let _=n.get(S).__ref;_!==void 0&&(x.delete(_),M.unregister(_))}function k(S){N(S.target)}function Y(S){X(S.target)}function N(S){S.removeEventListener("dispose",k),P(S),st(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&m.delete(S)}function X(S){S.removeEventListener("dispose",Y),P(S),D(S)}function K(){for(let S of x){let _=S.deref();_!==void 0&&(_.isRenderTarget===!0?X(_):N(_))}x.clear(),m.clear()}function st(S){let _=n.get(S);if(_.__webglInit===void 0)return;let F=S.source,lt=g.get(F);if(lt){let j=lt[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&q(S),Object.keys(lt).length===0&&g.delete(F)}n.remove(S)}function q(S){let _=n.get(S);i.deleteTexture(_.__webglTexture);let F=S.source,lt=g.get(F);delete lt[_.__cacheKey],o.memory.textures--}function D(S){let _=n.get(S);_.__depthDisposeCallback&&_.__depthDisposeCallback();let F=S.depthTexture;if(F&&F.renderTarget===S&&N(F),S.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let gt=0;gt<_.__webglFramebuffer[j].length;gt++)i.deleteFramebuffer(_.__webglFramebuffer[j][gt]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let lt=S.textures;for(let j=0,gt=lt.length;j<gt;j++){let _t=n.get(lt[j]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(lt[j])}n.remove(S)}let B=0;function it(){B=0}function wt(){return B}function Tt(S){B=S}function qt(){let S=B;return S>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,S}function et(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.mipmapsAutoUpdate),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function Mt(S,_){let F=n.get(S);if(S.isVideoTexture&&Ce(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&F.__version!==S.version){let lt=S.image;if(lt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(F,S,_);return}}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function Ut(S,_){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){Ae(F,S,_);return}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function Gt(S,_){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){Ae(F,S,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function bt(S,_){let F=n.get(S);if(S.version>0&&F.__version!==S.version){$e(F,S,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let Ot={[Ms]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},Ee={[Fe]:i.NEAREST,[Oo]:i.NEAREST_MIPMAP_NEAREST,[wl]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[oh]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Bt={[hh]:i.NEVER,[Nl]:i.ALWAYS,[uh]:i.LESS,[Ul]:i.LEQUAL,[fh]:i.EQUAL,[Dl]:i.GEQUAL,[dh]:i.GREATER,[ph]:i.NOTEQUAL};function me(S,_){let F=_.magFilter,lt=_.minFilter;if(_.type===Un&&_.format!==jn&&_.format!==ni&&t.has("OES_texture_float_linear")===!1&&((F!==Fe||lt!==Fe&&lt!==Oo)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Fe,lt=lt!==Fe&&lt!==nn&&_.mipmaps.length>0?Oo:Fe),i.texParameteri(S,i.TEXTURE_WRAP_S,Ot[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Ot[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Ot[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Ee[F]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Ee[lt]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Bt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Fe||_.minFilter!==wl&&_.minFilter!==Gn||_.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function be(S,_){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",k),O(_));let lt=_.source,j=g.get(lt);j===void 0&&(j={},g.set(lt,j));let gt=et(_);if(gt!==S.__cacheKey){j[gt]===void 0&&(j[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),j[gt].usedTimes++;let _t=j[S.__cacheKey];_t!==void 0&&(j[S.__cacheKey].usedTimes--,_t.usedTimes===0&&q(_)),S.__cacheKey=gt,S.__webglTexture=j[gt].texture}return F}function oe(S,_,F){return Math.floor(Math.floor(S/F)/_)}function Ue(S,_,F,lt){let gt=S.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,lt,_.data);else{gt.sort((Rt,R)=>Rt.start-R.start);let _t=0;for(let Rt=1;Rt<gt.length;Rt++){let R=gt[_t],$=gt[Rt],ct=R.start+R.count,ut=oe($.start,_.width,4),dt=oe(R.start,_.width,4);$.start<=ct+1&&ut===dt&&oe($.start+$.count-1,_.width,4)===ut?R.count=Math.max(R.count,$.start+$.count-R.start):(++_t,gt[_t]=$)}gt.length=_t+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Rt=0,R=gt.length;Rt<R;Rt++){let $=gt[Rt],ct=Math.floor($.start/4),ut=Math.ceil($.count/4),dt=ct%_.width,Et=Math.floor(ct/_.width),Vt=ut,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,dt,Et,Vt,rt,F,lt,_.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Ae(S,_,F){let lt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(lt=i.TEXTURE_3D);let j=be(S,_),gt=_.source;e.bindTexture(lt,S.__webglTexture,i.TEXTURE0+F);let _t=n.get(gt);if(gt.version!==_t.__version||j===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let rt=fe.getPrimaries(fe.workingColorSpace),Jt=_.colorSpace===_i?null:fe.getPrimaries(_.colorSpace),Nt=_.colorSpace===_i||rt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let nt=w(_.image,!1,s.maxTextureSize);nt=Xt(_,nt);let xt=r.convert(_.format,_.colorSpace),Rt=r.convert(_.type),R=E(_.internalFormat,xt,Rt,_.normalized,_.colorSpace,_.isVideoTexture);me(lt,_);let $,ct=_.mipmaps,ut=_.isVideoTexture!==!0,dt=_t.__version===void 0||j===!0,Et=gt.dataReady,Vt=T(_,nt);if(_.isDepthTexture)R=p(_.format===ni,_.type),dt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,R,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,R,nt.width,nt.height,0,xt,Rt,null));else if(_.isDataTexture)if(ct.length>0){ut&&dt&&e.texStorage2D(i.TEXTURE_2D,Vt,R,ct[0].width,ct[0].height);for(let rt=0,Jt=ct.length;rt<Jt;rt++)$=ct[rt],ut?Et&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,xt,Rt,$.data):e.texImage2D(i.TEXTURE_2D,rt,R,$.width,$.height,0,xt,Rt,$.data);_.generateMipmaps=!1}else ut?(dt&&e.texStorage2D(i.TEXTURE_2D,Vt,R,nt.width,nt.height),Et&&Ue(_,nt,xt,Rt)):e.texImage2D(i.TEXTURE_2D,0,R,nt.width,nt.height,0,xt,Rt,nt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ut&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,R,ct[0].width,ct[0].height,nt.depth);for(let rt=0,Jt=ct.length;rt<Jt;rt++)if($=ct[rt],_.format!==Vn)if(xt!==null)if(ut){if(Et)if(_.layerUpdates.size>0){let Nt=Hl($.width,$.height,_.format,_.type);for(let St of _.layerUpdates){let Qt=$.data.subarray(St*Nt/$.data.BYTES_PER_ELEMENT,(St+1)*Nt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,St,$.width,$.height,1,xt,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,nt.depth,xt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,R,$.width,$.height,nt.depth,0,$.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,nt.depth,xt,Rt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,R,$.width,$.height,nt.depth,0,xt,Rt,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ut&&dt&&e.texStorage2D(i.TEXTURE_2D,Vt,R,ct[0].width,ct[0].height);for(let rt=0,Jt=ct.length;rt<Jt;rt++)$=ct[rt],_.format!==Vn?xt!==null?ut?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,R,$.width,$.height,0,$.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Et&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,xt,Rt,$.data):e.texImage2D(i.TEXTURE_2D,rt,R,$.width,$.height,0,xt,Rt,$.data)}else if(_.isDataArrayTexture)if(ut){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,R,nt.width,nt.height,nt.depth),Et)if(_.layerUpdates.size>0){let rt=Hl(nt.width,nt.height,_.format,_.type);for(let Jt of _.layerUpdates){let Nt=nt.data.subarray(Jt*rt/nt.data.BYTES_PER_ELEMENT,(Jt+1)*rt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,nt.width,nt.height,1,xt,Rt,Nt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Rt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,nt.width,nt.height,nt.depth,0,xt,Rt,nt.data);else if(_.isData3DTexture)ut?(dt&&e.texStorage3D(i.TEXTURE_3D,Vt,R,nt.width,nt.height,nt.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Rt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,R,nt.width,nt.height,nt.depth,0,xt,Rt,nt.data);else if(_.isFramebufferTexture){if(dt)if(ut)e.texStorage2D(i.TEXTURE_2D,Vt,R,nt.width,nt.height);else{let rt=nt.width,Jt=nt.height;for(let Nt=0;Nt<Vt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,R,rt,Jt,0,xt,Rt,null),rt>>=1,Jt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==rt){rt.appendChild(nt),m.add(_),rt.onpaint=Qt=>{let Be=Qt.changedElements;for(let _n of m)Be.includes(_n.image)&&(_n.needsUpdate=!0)},rt.requestPaint();return}let Jt;try{Jt=rt.getElementImageDefaultSize(nt)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;rt.requestPaint();return}let Nt=Math.ceil(Jt.width),St=Math.ceil(Jt.height);if(Nt===0||St===0)return;(dt||S.__width!==Nt||S.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Nt,S.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Nt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ut&&dt){let rt=Yt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Vt,R,rt.width,rt.height)}for(let rt=0,Jt=ct.length;rt<Jt;rt++)$=ct[rt],ut?Et&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,xt,Rt,$):e.texImage2D(i.TEXTURE_2D,rt,R,xt,Rt,$);_.generateMipmaps=!1}else if(ut){if(dt){let rt=Yt(nt);e.texStorage2D(i.TEXTURE_2D,Vt,R,rt.width,rt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Rt,nt)}else e.texImage2D(i.TEXTURE_2D,0,R,xt,Rt,nt);A(_)&&_.mipmapsAutoUpdate===!0&&b(lt),_t.__version=gt.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function $e(S,_,F){if(_.image.length!==6)return;let lt=be(S,_),j=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+F);let gt=n.get(j);if(j.version!==gt.__version||lt===!0){e.activeTexture(i.TEXTURE0+F);let _t=fe.getPrimaries(fe.workingColorSpace),tt=_.colorSpace===_i?null:fe.getPrimaries(_.colorSpace),nt=_.colorSpace===_i||_t===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=_.isCompressedTexture||_.image[0].isCompressedTexture,Rt=_.image[0]&&_.image[0].isDataTexture,R=[];for(let St=0;St<6;St++)!xt&&!Rt?R[St]=w(_.image[St],!0,s.maxCubemapSize):R[St]=Rt?_.image[St].image:_.image[St],R[St]=Xt(_,R[St]);let $=R[0],ct=r.convert(_.format,_.colorSpace),ut=r.convert(_.type),dt=E(_.internalFormat,ct,ut,_.normalized,_.colorSpace),Et=_.isVideoTexture!==!0,Vt=gt.__version===void 0||lt===!0,rt=j.dataReady,Jt=T(_,$);me(i.TEXTURE_CUBE_MAP,_);let Nt;if(_.isDepthTexture){if(dt=p(_.format===ni,_.type),Vt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,$.width,$.height,0,ct,ut,null)}else if(xt){Et&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,dt,$.width,$.height);for(let St=0;St<6;St++){Nt=R[St].mipmaps;for(let Qt=0;Qt<Nt.length;Qt++){let Be=Nt[Qt];_.format!==Vn?ct!==null?Et?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,0,0,Be.width,Be.height,ct,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,dt,Be.width,Be.height,0,Be.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,0,0,Be.width,Be.height,ct,ut,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,dt,Be.width,Be.height,0,ct,ut,Be.data)}}}else{if(Nt=_.mipmaps,Et&&Vt){Nt.length>0&&Jt++;let St=Yt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,dt,St.width,St.height)}for(let St=0;St<6;St++)if(Rt){Et?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,R[St].width,R[St].height,ct,ut,R[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,R[St].width,R[St].height,0,ct,ut,R[St].data);for(let Qt=0;Qt<Nt.length;Qt++){let _n=Nt[Qt].image[St].image;Et?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,0,0,_n.width,_n.height,ct,ut,_n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,dt,_n.width,_n.height,0,ct,ut,_n.data)}}else{Et?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ct,ut,R[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,ct,ut,R[St]);for(let Qt=0;Qt<Nt.length;Qt++){let Be=Nt[Qt];Et?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,0,0,ct,ut,Be.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,dt,ct,ut,Be.image[St])}}}A(_)&&_.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),gt.__version=j.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function xe(S,_,F,lt,j,gt){let _t=r.convert(F.format,F.colorSpace),tt=r.convert(F.type),nt=E(F.internalFormat,_t,tt,F.normalized,F.colorSpace),xt=n.get(_),Rt=n.get(F);if(Rt.__renderTarget=_,!xt.__hasExternalTextures){let R=Math.max(1,_.width>>gt),$=Math.max(1,_.height>>gt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,gt,nt,R,$,_.depth,0,_t,tt,null):e.texImage2D(j,gt,nt,R,$,0,_t,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),mt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,j,Rt.__webglTexture,0,ve(_)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,j,Rt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(S,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){let lt=_.depthTexture,j=lt&&lt.isDepthTexture?lt.type:null,gt=p(_.stencilBuffer,j),_t=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(_),gt,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(_),gt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,gt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,S)}else{let lt=_.textures;for(let j=0;j<lt.length;j++){let gt=lt[j],_t=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),nt=E(gt.internalFormat,_t,tt,gt.normalized,gt.colorSpace);mt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(_),nt,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(_),nt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,nt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(S,_,F){let lt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(_.depthTexture);j.__renderTarget=_;let gt=lt?_.depthTexture.image[0]:_.depthTexture.image;(!j.__webglTexture||gt.width!==_.width||gt.height!==_.height)&&(gt.width=_.width,gt.height=_.height,_.depthTexture.needsUpdate=!0),lt?bt(_.depthTexture,0):Mt(_.depthTexture,0);let _t=j.__webglTexture,tt=ve(_),nt=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,xt=_.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===jn)mt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,_t,0);else if(_.depthTexture.format===ni)mt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(S){let _=n.get(S),F=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let lt=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),lt){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,lt.removeEventListener("dispose",j)};lt.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=lt}if(S.depthTexture&&!_.__autoAllocateDepthBuffer)if(F)for(let lt=0;lt<6;lt++)Xe(_.__webglFramebuffer[lt],S,lt);else S.texture.mipmaps.length>0?Xe(_.__webglFramebuffer[0],S,0):Xe(_.__webglFramebuffer,S,0);else if(F){_.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[lt]),_.__webglDepthbuffer[lt]===void 0)_.__webglDepthbuffer[lt]=i.createRenderbuffer(),J(_.__webglDepthbuffer[lt],S,!1);else{let j=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=_.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,gt)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),J(_.__webglDepthbuffer,S,!1);else{let j=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(S,_,F){let lt=n.get(S);_!==void 0&&xe(lt.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&dn(S)}function qe(S){let _=S.texture,F=n.get(S),lt=n.get(_);S.addEventListener("dispose",Y),O(S);let j=S.textures,gt=S.isWebGLCubeRenderTarget===!0,_t=j.length>1;if(_t||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=_.version,o.memory.textures++),gt){F.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(_.mipmaps.length>0){F.__webglFramebuffer[tt]=[];for(let nt=0;nt<_.mipmaps.length;nt++)F.__webglFramebuffer[tt][nt]=i.createFramebuffer()}else F.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(_.mipmaps.length>0){F.__webglFramebuffer=[];for(let tt=0;tt<_.mipmaps.length;tt++)F.__webglFramebuffer[tt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(_t)for(let tt=0,nt=j.length;tt<nt;tt++){let xt=n.get(j[tt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&mt(S)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let tt=0;tt<j.length;tt++){let nt=j[tt];F.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[tt]);let xt=r.convert(nt.format,nt.colorSpace),Rt=r.convert(nt.type),R=E(nt.internalFormat,xt,Rt,nt.normalized,nt.colorSpace,S.isXRRenderTarget===!0),$=ve(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,R,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,F.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),J(F.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),me(i.TEXTURE_CUBE_MAP,_);for(let tt=0;tt<6;tt++)if(_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)xe(F.__webglFramebuffer[tt][nt],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,nt);else xe(F.__webglFramebuffer[tt],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);A(_)?b(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let tt=0,nt=j.length;tt<nt;tt++){let xt=j[tt],Rt=n.get(xt),R=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(R=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,Rt.__webglTexture),me(R,xt),xe(F.__webglFramebuffer,S,xt,i.COLOR_ATTACHMENT0+tt,R,0),A(xt)&&b(R)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(tt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,lt.__webglTexture),me(tt,_),_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)xe(F.__webglFramebuffer[nt],S,_,i.COLOR_ATTACHMENT0,tt,nt);else xe(F.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,tt,0);A(_)?b(tt):_.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&dn(S)}function U(S){let _=S.textures;for(let F=0,lt=_.length;F<lt;F++){let j=_[F];if(A(j)&&j.mipmapsAutoUpdate===!0){let gt=C(S),_t=n.get(j).__webglTexture;e.bindTexture(gt,_t),b(gt),e.unbindTexture()}}}let pn=[];function _e(S){if(S.samples>0){if(mt(S)===!1){let _=S.textures,F=S.width,lt=S.height,j=i.COLOR_BUFFER_BIT,gt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(S),tt=_.length>1;if(tt)for(let xt=0;xt<_.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<_.length;xt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Rt=n.get(_[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,F,lt,0,0,F,lt,j,i.NEAREST),l===!0&&(pn.length=0,pn.push(i.COLOR_ATTACHMENT0+xt),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&pn.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let xt=0;xt<_.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Rt=n.get(_[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ve(S){return Math.min(s.maxSamples,S.samples)}function mt(S){let _=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ce(S){let _=o.render.frame;h.get(S)!==_&&(h.set(S,_),S.update())}function Xt(S,_){let F=S.colorSpace,lt=S.format,j=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||F!==Ji&&F!==_i&&(fe.getTransfer(F)===Me?(lt!==Vn||j!==Tn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",F)),_}function Yt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=it,this.getTextureUnits=wt,this.setTextureUnits=Tt,this.setTexture2D=Mt,this.setTexture2DArray=Ut,this.setTexture3D=Gt,this.setTextureCube=bt,this.rebindTextures=je,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=mt,this.dispose=K}function Lm(i,t){function e(n,s=_i){let r,o=fe.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===El)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Ve)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Pl)return i.RGB;if(n===Vn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===xr||n===_r||n===vr||n===yr)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Jo||n===$o||n===Ko||n===Qo||n===Mr||n===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Jo)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ko)return r.COMPRESSED_R11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mr)return r.COMPRESSED_RG11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Us||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Us)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ea)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ra)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===aa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===la)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ca)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ua)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===da||n===pa||n===ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===da)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ga||n===xa||n===br||n===_a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Um=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dm=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:Um,fragmentShader:Dm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rn(new lr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,m=null,u=null,g=null,x=null,M=typeof XRWebGLBinding<"u",d=new Ql,f={},w=e.getContextAttributes(),A=null,b=null,C=[],E=[],p=new Wt,T=null,O=null,P=new un;P.viewport=new Le;let k=new un;k.viewport=new Le;let Y=[P,k],N=new Fo,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Mt=C[et];return Mt===void 0&&(Mt=new Ts,C[et]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(et){let Mt=C[et];return Mt===void 0&&(Mt=new Ts,C[et]=Mt),Mt.getGripSpace()},this.getHand=function(et){let Mt=C[et];return Mt===void 0&&(Mt=new Ts,C[et]=Mt),Mt.getHandSpace()};function st(et){let Mt=E.indexOf(et.inputSource);if(Mt===-1)return;let Ut=C[Mt];Ut!==void 0&&(Ut.update(et.inputSource,et.frame,c||o),Ut.dispatchEvent({type:et.type,data:et.inputSource}))}function q(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",D);for(let et=0;et<C.length;et++){let Mt=E[et];Mt!==null&&(E[et]=null,C[et].disconnect(Mt))}X=null,K=null,d.reset();for(let et in f)delete f[et];if(t.setRenderTarget(A),g=null,u=null,m=null,s=null,b=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(p.width,p.height,!1),O!==null){let et=O.camera;et.fov=O.fov,et.zoom=O.zoom,et.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",q),s.addEventListener("inputsourceschange",D),w.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,Gt=null,bt=null;w.depth&&(bt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=w.stencil?ni:jn,Gt=w.stencil?ji:Hn);let Ot={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new ze(u.textureWidth,u.textureHeight,{format:Vn,type:Tn,depthTexture:new mi(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ut={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new ze(g.framebufferWidth,g.framebufferHeight,{format:Vn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function D(et){for(let Mt=0;Mt<et.removed.length;Mt++){let Ut=et.removed[Mt],Gt=E.indexOf(Ut);Gt>=0&&(E[Gt]=null,C[Gt].disconnect(Ut))}for(let Mt=0;Mt<et.added.length;Mt++){let Ut=et.added[Mt],Gt=E.indexOf(Ut);if(Gt===-1){for(let Ot=0;Ot<C.length;Ot++)if(Ot>=E.length){E.push(Ut),Gt=Ot;break}else if(E[Ot]===null){E[Ot]=Ut,Gt=Ot;break}if(Gt===-1)break}let bt=C[Gt];bt&&bt.connect(Ut)}}function B(et,Mt){Mt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Mt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let Mt=et.near,Ut=et.far;d.texture!==null&&(d.depthNear>0&&(Mt=d.depthNear),d.depthFar>0&&(Ut=d.depthFar)),N.near=k.near=P.near=Mt,N.far=k.far=P.far=Ut,(X!==N.near||K!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),X=N.near,K=N.far),N.layers.mask=et.layers.mask|6,P.layers.mask=N.layers.mask&-5,k.layers.mask=N.layers.mask&-3;let Gt=et.parent,bt=N.cameras;B(N,Gt);for(let Ot=0;Ot<bt.length;Ot++)B(bt[Ot],Gt);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&et.isPerspectiveCamera&&(O={camera:et,fov:et.fov,zoom:et.zoom}),it(et,N,Gt)};function it(et,Mt,Ut){Ut===null?et.matrix.copy(Mt.matrixWorld):(et.matrix.copy(Ut.matrixWorld),et.matrix.invert(),et.matrix.multiply(Mt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Mt.projectionMatrix),et.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=xo*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=et)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function(et){return f[et]};let wt=null;function Tt(et,Mt){if(h=Mt.getViewerPose(c||o),x=Mt,h!==null){let Ut=h.views;g!==null&&(t.setRenderTargetFramebuffer(b,g.framebuffer),t.setRenderTarget(b));let Gt=!1;Ut.length!==N.cameras.length&&(N.cameras.length=0,Gt=!0);for(let Bt=0;Bt<Ut.length;Bt++){let me=Ut[Bt],be=null;if(g!==null)be=g.getViewport(me);else{let Ue=m.getViewSubImage(u,me);be=Ue.viewport,Bt===0&&(t.setRenderTargetTextures(b,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(b))}let oe=Y[Bt];oe===void 0&&(oe=new un,oe.layers.enable(Bt),oe.viewport=new Le,Y[Bt]=oe),oe.matrix.fromArray(me.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(me.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(be.x,be.y,be.width,be.height),Bt===0&&(N.matrix.copy(oe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Gt===!0&&N.cameras.push(oe)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let Bt=m.getDepthInformation(Ut[0]);Bt&&Bt.isValid&&Bt.texture&&d.init(Bt,s.renderState)}if(bt&&bt.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let Bt=0;Bt<Ut.length;Bt++){let me=Ut[Bt].camera;if(me){let be=f[me];be||(be=new ar,f[me]=be);let oe=m.getCameraImage(me);be.sourceTexture=oe}}}}for(let Ut=0;Ut<C.length;Ut++){let Gt=E[Ut],bt=C[Ut];Gt!==null&&bt!==void 0&&bt.update(Gt,Mt,c||o)}wt&&wt(et,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),x=null}let qt=new Wh;qt.setAnimationLoop(Tt),this.setAnimationLoop=function(et){wt=et},this.dispose=function(){}}},Nm=new Re,tu=new jt;tu.set(-1,0,0,0,1,0,0,0,1);function Fm(i,t){function e(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,kl(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,w,A,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),m(d,f)):f.isMeshPhongMaterial?(r(d,f),h(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),u(d,f),f.isMeshPhysicalMaterial&&g(d,f,b)):f.isMeshMatcapMaterial?(r(d,f),x(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),M(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&a(d,f)):f.isPointsMaterial?l(d,f,w,A):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,e(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===gn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,e(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===gn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,e(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,e(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let w=t.get(f),A=w.envMap,b=w.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(tu),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform))}function a(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,w,A){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*w,d.scale.value=A*.5,f.map&&(d.map.value=f.map,e(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function m(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function u(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function g(d,f,w){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===gn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,f){f.matcap&&(d.matcap.value=f.matcap)}function M(d,f){let w=t.get(f).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Om(i,t,e,n){let s={},r={};function o(w,A){let b=A.program;n.uniformBlockBinding(w,b,s[w.id])}function a(w,A){let b=s[w.id];b===void 0&&(x(w),b=l(w),s[w.id]=b,w.addEventListener("dispose",d));let C=A.program;n.updateUBOMapping(w,C);let E=t.render.frame;r[w.id]!==E&&(c(w),r[w.id]=E)}function l(w){let A=i.createBuffer(),b=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(w){let A=s[w.id],b=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,p=b.length;E<p;E++){let T=b[E];if(Array.isArray(T))for(let O=0,P=T.length;O<P;O++)h(T[O],E,O,C);else h(T,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,A,b,C){if(u(w,A,b,C)===!0){let E=w.__offset,p=w.value;if(Array.isArray(p)){let T=0;for(let O=0;O<p.length;O++){let P=p[O],k=M(P,!0);m(P,w.__data,T),T+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,w.__data)}}function m(w,A,b){typeof w=="number"||typeof w=="boolean"?A[b]=w:w.isMatrix3?(A[b]=w.elements[0],A[b+1]=w.elements[1],A[b+2]=w.elements[2],A[b+3]=0,A[b+4]=w.elements[3],A[b+5]=w.elements[4],A[b+6]=w.elements[5],A[b+7]=0,A[b+8]=w.elements[6],A[b+9]=w.elements[7],A[b+10]=w.elements[8],A[b+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-b),b):w.toArray(A,b)}function u(w,A,b,C){let E=w.value,p=A+"_"+b;if(Array.isArray(E)){C[p]===void 0&&(C[p]=[]);let T=C[p],O=!1;for(let P=0;P<E.length;P++)g(E[P],T,P)===!0&&(O=!0);return O}return g(E,C,p)}function g(w,A,b){if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:ArrayBuffer.isView(w)?A[b]=w.slice():A[b]=w.clone(),!0;{let C=A[b];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(C.equals(w)===!1)return C.copy(w),!0}}return!1}function x(w){let A=w.uniforms,b=0,C=16;for(let p=0,T=A.length;p<T;p++){let O=Array.isArray(A[p])?A[p]:[A[p]];for(let P=0,k=O.length;P<k;P++){let Y=O[P],N=Array.isArray(Y.value)?Y.value:[Y.value],X=Array.isArray(A[p])||Array.isArray(Y.value),K=b;for(let q=0,D=N.length;q<D;q++){let B=N[q],it=M(B,X),wt=b%C,Tt=wt%it.boundary,qt=wt+Tt;b+=Tt,qt!==0&&C-qt<it.storage&&(b+=C-qt),q===0&&(K=b),b+=it.storage}let st=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new st((b-K)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=K}}let E=b%C;return E>0&&(b+=C-E),w.__size=b,w.__cache={},this}function M(w,A){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(w){let A=w.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:f}}var Bm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function km(){return ii===null&&(ii=new Ri(Bm,16,16,Fi,Ve),ii.name="DFG_LUT",ii.minFilter=nn,ii.magFilter=nn,ii.wrapS=Kn,ii.wrapT=Kn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Ta=class{constructor(t={}){let{canvas:e=gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Tn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let M=g,d=new Set([Vo,Ho,Go]),f=new Set([Tn,Hn,Ls,ji,ko,zo]),w=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,p=[],T=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,k=!1,Y=null,N=null,X=null,K=null;this._outputColorSpace=hn;let st=0,q=0,D=null,B=-1,it=null,wt=new Le,Tt=new Le,qt=null,et=new ie(0),Mt=0,Ut=e.width,Gt=e.height,bt=1,Ot=null,Ee=null,Bt=new Le(0,0,Ut,Gt),me=new Le(0,0,Ut,Gt),be=!1,oe=new Ki,Ue=new Mo,Ae=!1,$e=!1,xe=new Re,J=new V,Xe=new Le,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function qe(){return D===null?bt:1}let U=n;function pn(v,I){return e.getContext(v,I)}let _e,ve,mt,Ce,Xt,Yt,S,_,F,lt,j,gt,_t,tt,nt,xt,Rt,R,$,ct,ut,dt,Et;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let I="webgl2";if(U=pn(I,v),U===null)throw pn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(v){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt("WebGLRenderer: "+v.message),v}function Vt(){_e=new $p(U),_e.init(),ut=new Lm(U,_e),ve=new kp(U,_e,t,ut),mt=new Pm(U,_e),ve.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),N=U.createFramebuffer(),X=U.createFramebuffer(),K=U.createFramebuffer(),Ce=new jp(U),Xt=new gm,Yt=new Im(U,_e,mt,Xt,ve,ut,Ce),S=new Jp(P),_=new Ku(U),dt=new Op(U,_),F=new Kp(U,_,Ce,dt),lt=new e0(U,F,_,dt,Ce),R=new t0(U,ve,Yt),nt=new zp(Xt),j=new mm(P,S,_e,ve,dt,nt),gt=new Fm(P,Xt),_t=new _m,tt=new wm(_e),Rt=new Fp(P,S,mt,lt,x,l),xt=new Cm(P,lt,ve),Et=new Om(U,Ce,ve,mt),$=new Bp(U,_e,Ce),ct=new Qp(U,_e,Ce),Ce.programs=j.programs,P.capabilities=ve,P.extensions=_e,P.properties=Xt,P.renderLists=_t,P.shadowMap=xt,P.state=mt,P.info=Ce}M!==Tn&&(O=new i0(M,e.width,e.height,a,s,r));let rt=new jl(P,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=_e.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=_e.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(v){v===void 0||v===bt||(bt=v,this.setSize(Ut,Gt,!1))},this.getSize=function(v){return v.set(Ut,Gt)},this.setSize=function(v,I,Z=!0){if(rt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=v,Gt=I,e.width=Math.floor(v*bt),e.height=Math.floor(I*bt),Z===!0&&(e.style.width=v+"px",e.style.height=I+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(Ut*bt,Gt*bt).floor()},this.setDrawingBufferSize=function(v,I,Z){Ut=v,Gt=I,bt=Z,e.width=Math.floor(v*Z),e.height=Math.floor(I*Z),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(M===Tn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(wt)},this.getViewport=function(v){return v.copy(Bt)},this.setViewport=function(v,I,Z,z){v.isVector4?Bt.set(v.x,v.y,v.z,v.w):Bt.set(v,I,Z,z),mt.viewport(wt.copy(Bt).multiplyScalar(qe()).round())},this.getScissor=function(v){return v.copy(me)},this.setScissor=function(v,I,Z,z){v.isVector4?me.set(v.x,v.y,v.z,v.w):me.set(v,I,Z,z),mt.scissor(Tt.copy(me).multiplyScalar(qe()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(v){mt.setScissorTest(be=v)},this.setOpaqueSort=function(v){Ot=v},this.setTransparentSort=function(v){Ee=v},this.getClearColor=function(v){return v.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,Z=!0){let z=0;if(v){let H=!1;if(D!==null){let yt=D.texture.format;H=d.has(yt)}if(H){let yt=D.texture.type,Lt=f.has(yt),vt=Rt.getClearColor(),At=Rt.getClearAlpha(),kt=vt.r,Pt=vt.g,ae=vt.b;Lt?(w[0]=kt,w[1]=Pt,w[2]=ae,w[3]=At,U.clearBufferuiv(U.COLOR,0,w)):(A[0]=kt,A[1]=Pt,A[2]=ae,A[3]=At,U.clearBufferiv(U.COLOR,0,A))}else z|=U.COLOR_BUFFER_BIT}I&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),Y=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),O!==null&&O.dispose(),Rt.dispose(),_t.dispose(),tt.dispose(),Yt.dispose(),Xt.dispose(),S.dispose(),lt.dispose(),F.dispose(),dt.dispose(),Et.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",ki),rt.removeEventListener("sessionend",An),Dn.stop()};function Jt(v){v.preventDefault(),Ol("WebGLRenderer: Context Lost."),k=!0}function Nt(){Ol("WebGLRenderer: Context Restored."),k=!1;let v=Ce.autoReset,I=xt.enabled,Z=xt.autoUpdate,z=xt.needsUpdate,H=xt.type;Vt(),Ce.autoReset=v,xt.enabled=I,xt.autoUpdate=Z,xt.needsUpdate=z,xt.type=H}function St(v){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Qt(v){let I=v.target;I.removeEventListener("dispose",Qt),Be(I)}function Be(v){_n(v),Xt.remove(v)}function _n(v){let I=Xt.get(v).programs;I!==void 0&&(I.forEach(function(Z){j.releaseProgram(Z)}),(v.isShaderMaterial||v.isNodeMaterial)&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,Z,z,H,yt){I===null&&(I=dn);let Lt=H.isMesh&&H.matrixWorld.determinantAffine()<0,vt=Cr(v,I,Z,z,H);mt.setMaterial(z,Lt);let At=Z.index,kt=1;if(z.wireframe===!0){if(At=F.getWireframeAttribute(Z),At===void 0)return;kt=2}let Pt=Z.drawRange,ae=Z.attributes.position,Ft=Pt.start*kt,se=(Pt.start+Pt.count)*kt;yt!==null&&(Ft=Math.max(Ft,yt.start*kt),se=Math.min(se,(yt.start+yt.count)*kt)),At!==null?(Ft=Math.max(Ft,0),se=Math.min(se,At.count)):ae!=null&&(Ft=Math.max(Ft,0),se=Math.min(se,ae.count));let Pe=se-Ft;if(Pe<0||Pe===1/0)return;dt.setup(H,z,vt,Z,At);let ye,te=$;if(At!==null&&(ye=_.get(At),te=ct,te.setIndex(ye)),H.isMesh)z.wireframe===!0?(mt.setLineWidth(z.wireframeLinewidth*qe()),te.setMode(U.LINES)):te.setMode(U.TRIANGLES);else if(H.isLine){let Ze=z.linewidth;Ze===void 0&&(Ze=1),mt.setLineWidth(Ze*qe()),H.isLineSegments?te.setMode(U.LINES):H.isLineLoop?te.setMode(U.LINE_LOOP):te.setMode(U.LINE_STRIP)}else H.isPoints?te.setMode(U.POINTS):H.isSprite&&te.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ze=H._multiDrawStarts,Dt=H._multiDrawCounts,Ne=H._multiDrawCount,ce=At?_.get(At).bytesPerElement:1,Rn=Xt.get(z).currentProgram.getUniforms();for(let Ke=0;Ke<Ne;Ke++)Rn.setValue(U,"_gl_DrawID",Ke),te.render(Ze[Ke]/ce,Dt[Ke])}else if(H.isInstancedMesh)te.renderInstances(Ft,Pe,H.count);else if(Z.isInstancedBufferGeometry){let Ze=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Dt=Math.min(Z.instanceCount,Ze);te.renderInstances(Ft,Pe,Dt)}else te.render(Ft,Pe)};function re(v,I,Z,z){Y!==null&&v.isNodeMaterial&&Y.setObject(z,v),Ae===!0&&nt.setState(v,Z,!1),v.transparent===!0&&v.side===In&&v.forceSinglePass===!1?(v.side=gn,v.needsUpdate=!0,vi(v,I,z),v.side=Ui,v.needsUpdate=!0,vi(v,I,z),v.side=In):vi(v,I,z)}this.compile=function(v,I,Z=null){Z===null&&(Z=v),Y!==null&&Y.renderStart(v,I,Z),E=tt.get(Z),E.init(I),T.push(E),Z.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),v!==Z&&v.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),Y!==null&&Y.updateLights(E.state.lightsArray),$e=this.localClippingEnabled,Ae=nt.init(this.clippingPlanes,$e),Ae===!0&&nt.setGlobalState(this.clippingPlanes,I),Y!==null&&xt.render(E.state.shadowsArray,Z,I);let z=new Set;return v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let yt=H.material;if(yt)if(Array.isArray(yt))for(let Lt=0;Lt<yt.length;Lt++){let vt=yt[Lt];re(vt,Z,I,H),z.add(vt)}else re(yt,Z,I,H),z.add(yt)}),E=T.pop(),Y!==null&&Y.renderEnd(),z},this.compileAsync=function(v,I,Z=null){let z=this.compile(v,I,Z);return new Promise(H=>{function yt(){if(z.forEach(function(Lt){let At=Xt.get(Lt).currentProgram;(At===void 0||At.isReady())&&z.delete(Lt)}),z.size===0){H(v);return}setTimeout(yt,10)}_e.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let on=null;function Xn(v){on&&on(v)}function ki(){Dn.stop()}function An(){Dn.start()}let Dn=new Wh;Dn.setAnimationLoop(Xn),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(v){on=v,rt.setAnimationLoop(v),v===null?Dn.stop():Dn.start()},rt.addEventListener("sessionstart",ki),rt.addEventListener("sessionend",An),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Y!==null&&Y.renderStart(v,I);let Z=rt.enabled===!0&&rt.isPresenting===!0,z=O!==null&&(D===null||Z)&&O.begin(P,D);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(I),I=rt.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,I,D),E=tt.get(v,T.length),E.init(I),E.state.textureUnits=Yt.getTextureUnits(),T.push(E),xe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ue.setFromArrayCamera(I):oe.setFromProjectionMatrix(xe,Pn,I.reversedDepth),$e=this.localClippingEnabled,Ae=nt.init(this.clippingPlanes,$e),C=_t.get(v,p.length),C.init(),p.push(C),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Lt=P.xr.getDepthSensingMesh();Lt!==null&&qn(Lt,I,-1/0,P.sortObjects)}qn(v,I,0,P.sortObjects),C.finish(),Y!==null&&Y.updateLights(E.state.lightsArray),P.sortObjects===!0&&C.sort(Ot,Ee),je=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,je&&Rt.addToRenderList(C,v),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&nt.beginShadows();let H=E.state.shadowsArray;if(xt.render(H,v,I),Ae===!0&&nt.endShadows(),(z&&O.hasRenderPass())===!1){let Lt=C.opaque,vt=C.transmissive;if(E.setupLights(),I.isArrayCamera){let At=I.cameras;if(vt.length>0)for(let kt=0,Pt=At.length;kt<Pt;kt++){let ae=At[kt];Hs(Lt,vt,v,ae)}je&&Rt.render(v);for(let kt=0,Pt=At.length;kt<Pt;kt++){let ae=At[kt];Gs(C,v,ae,ae.viewport)}}else vt.length>0&&Hs(Lt,vt,v,I),je&&Rt.render(v),Gs(C,v,I)}D!==null&&q===0&&(Yt.updateMultisampleRenderTarget(D),Yt.updateRenderTargetMipmap(D)),z&&O.end(P),v.isScene===!0&&v.onAfterRender(P,v,I),dt.resetDefaultState(),B=-1,it=null,T.pop(),T.length>0?(E=T[T.length-1],Yt.setTextureUnits(E.state.textureUnits),Ae===!0&&nt.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,Y!==null&&Y.renderEnd()};function qn(v,I,Z,z){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)Z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Lt=I.isArrayCamera?Ue:oe;if(!v.frustumCulled||v.intersectsFrustum(Lt)){z&&Xe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(xe);let vt=lt.update(v),At=v.material;At.visible&&C.push(v,vt,At,Z,Xe.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Lt=I.isArrayCamera?Ue:oe;if(!v.frustumCulled||v.intersectsFrustum(Lt)){let vt=lt.update(v),At=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Xe.copy(v.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Xe.copy(vt.boundingSphere.center)),Xe.applyMatrix4(v.matrixWorld).applyMatrix4(xe)),Array.isArray(At)){let kt=vt.groups;for(let Pt=0,ae=kt.length;Pt<ae;Pt++){let Ft=kt[Pt],se=At[Ft.materialIndex];se&&se.visible&&C.push(v,vt,se,Z,Xe.z,Ft,I)}}else At.visible&&C.push(v,vt,At,Z,Xe.z,null,I)}}}let yt=v.children;for(let Lt=0,vt=yt.length;Lt<vt;Lt++)qn(yt[Lt],I,Z,z)}function Gs(v,I,Z,z){let{opaque:H,transmissive:yt,transparent:Lt}=v;E.setupLightsView(Z),Ae===!0&&nt.setGlobalState(P.clippingPlanes,Z),z&&mt.viewport(wt.copy(z)),H.length>0&&zi(H,I,Z),yt.length>0&&zi(yt,I,Z),Lt.length>0&&zi(Lt,I,Z),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Hs(v,I,Z,z){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Ft=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new ze(1,1,{generateMipmaps:!0,type:Ft?Ve:Tn,minFilter:Gn,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let yt=E.state.transmissionRenderTarget[z.id],Lt=z.viewport||wt;yt.setSize(Lt.z*P.transmissionResolutionScale,Lt.w*P.transmissionResolutionScale);let vt=P.getRenderTarget(),At=P.getActiveCubeFace(),kt=P.getActiveMipmapLevel();P.setRenderTarget(yt),P.getClearColor(et),Mt=P.getClearAlpha(),Mt<1&&P.setClearColor(16777215,.5),P.clear(),je&&Rt.render(Z);let Pt=P.toneMapping;P.toneMapping=Ln;let ae=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),Ae===!0&&nt.setGlobalState(P.clippingPlanes,z),zi(v,Z,z),Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let se=0,Pe=I.length;se<Pe;se++){let ye=I[se],{object:te,geometry:Ze,material:Dt,group:Ne}=ye;if(Dt.side===In&&te.layers.test(z.layers)){let ce=Dt.side;Dt.side=gn,Dt.needsUpdate=!0,Rr(te,Z,z,Ze,Dt,Ne),Dt.side=ce,Dt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt))}P.setRenderTarget(vt,At,kt),P.setClearColor(et,Mt),ae!==void 0&&(z.viewport=ae),P.toneMapping=Pt}function zi(v,I,Z){let z=I.isScene===!0?I.overrideMaterial:null;for(let H=0,yt=v.length;H<yt;H++){let Lt=v[H],{object:vt,geometry:At,group:kt}=Lt,Pt=Lt.material;Pt.allowOverride===!0&&z!==null&&(Pt=z),vt.layers.test(Z.layers)&&Rr(vt,I,Z,At,Pt,kt)}}function Rr(v,I,Z,z,H,yt){Y!==null&&H.isNodeMaterial&&Y.setObject(v,H),v.onBeforeRender(P,I,Z,z,H,yt),v.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(P,I,Z,z,v,yt),H.transparent===!0&&H.side===In&&H.forceSinglePass===!1?(H.side=gn,H.needsUpdate=!0,P.renderBufferDirect(Z,I,z,H,v,yt),H.side=Ui,H.needsUpdate=!0,P.renderBufferDirect(Z,I,z,H,v,yt),H.side=In):P.renderBufferDirect(Z,I,z,H,v,yt),v.onAfterRender(P,I,Z,z,H,yt)}function Gi(v){let I=0;for(let Z of v)Z.texture!==null&&I++;return I}function vi(v,I,Z){I.isScene!==!0&&(I=dn);let z=Xt.get(v),H=E.state.lights,yt=E.state.shadowsArray,Lt=H.state.version,vt=j.getParameters(v,H.state,yt,I,Z,E.state.lightProbeGridArray),At=j.getProgramCacheKey(vt),kt=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,z.fog=I.fog;let Pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=S.get(v.envMap||z.environment,Pt),z.envMapRotation=z.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,kt===void 0&&(v.addEventListener("dispose",Qt),kt=new Map,z.programs=kt,z.programVariants=new Map);let ae=kt.get(At);if(ae!==void 0){if(z.currentProgram===ae&&z.lightsStateVersion===Lt)return ss(v,vt),ae}else vt.uniforms=j.getUniforms(v),Y!==null&&v.isNodeMaterial&&Y.build(v,Z,vt),v.onBeforeCompile(vt,P),ae=j.acquireProgram(vt,At),kt.set(At,ae),z.uniforms=vt.uniforms;let Ft=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ft.clippingPlanes=nt.uniform),ss(v,vt),z.needsLights=oi(v),z.lightsStateVersion=Lt,z.needsLights&&(Ft.ambientLightColor.value=H.state.ambient,Ft.sunLights.value=H.state.sun,Ft.sunLightShadows.value=H.state.sunShadow,Ft.directionalLights.value=H.state.directional,Ft.directionalLightShadows.value=H.state.directionalShadow,Ft.spotLights.value=H.state.spot,Ft.spotLightShadows.value=H.state.spotShadow,Ft.rectAreaLights.value=H.state.rectArea,Ft.ltc_1.value=H.state.rectAreaLTC1,Ft.ltc_2.value=H.state.rectAreaLTC2,Ft.pointLights.value=H.state.point,Ft.pointLightShadows.value=H.state.pointShadow,Ft.hemisphereLights.value=H.state.hemi,Ft.sunShadowMatrix.value=H.state.sunShadowMatrix,Ft.sunShadowCascade.value=H.state.sunShadowCascade,Ft.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ft.spotLightMatrix.value=H.state.spotLightMatrix,Ft.spotLightMap.value=H.state.spotLightMap,Ft.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Gi(E.state.lightProbeGridArray),z.currentProgram=ae,z.uniformsList=null,ae}function is(v,I,Z,z,H){let yt=Xt.get(v),Lt=yt.currentProgram.id+","+z+","+H,vt=yt.programVariants.get(Lt);return vt===void 0?(vt=vi(v,I,Z),yt.programVariants.set(Lt,vt)):(yt.currentProgram=vt,yt.uniformsList=null,yt.outputColorSpace=z,yt.toneMapping=H),vt}function Hi(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Ds.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function ss(v,I){let Z=Xt.get(v);Z.outputColorSpace=I.outputColorSpace,Z.batching=I.batching,Z.batchingColor=I.batchingColor,Z.instancing=I.instancing,Z.instancingColor=I.instancingColor,Z.instancingMorph=I.instancingMorph,Z.skinning=I.skinning,Z.morphTargets=I.morphTargets,Z.morphNormals=I.morphNormals,Z.morphColors=I.morphColors,Z.morphTargetsCount=I.morphTargetsCount,Z.numClippingPlanes=I.numClippingPlanes,Z.numIntersection=I.numClipIntersection,Z.vertexAlphas=I.vertexAlphas,Z.vertexTangents=I.vertexTangents,Z.toneMapping=I.toneMapping}function Cr(v,I,Z,z,H){I.isScene!==!0&&(I=dn),Yt.resetTextureUnits();let yt=I.fog,Lt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?I.environment:null,vt=D===null?P.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fe.workingColorSpace,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,kt=S.get(z.envMap||Lt,At),Pt=z.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ae=!!Z.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ft=!!Z.morphAttributes.position,se=!!Z.morphAttributes.normal,Pe=!!Z.morphAttributes.color,ye=Ln;z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ye=P.toneMapping);let te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ze=te!==void 0?te.length:0,Dt=Xt.get(z),Ne=E.state.lights;if(Ae===!0&&($e===!0||v!==it)){let ue=v===it&&z.id===B;nt.setState(z,v,ue)}let ce=!1,Rn=!1;z.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Ne.state.version||H.isBatchedMesh&&Dt.batching===!1||!H.isBatchedMesh&&Dt.batching===!0||H.isBatchedMesh&&Dt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Dt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Dt.instancing===!1||!H.isInstancedMesh&&Dt.instancing===!0||H.isSkinnedMesh&&Dt.skinning===!1||!H.isSkinnedMesh&&Dt.skinning===!0||H.isInstancedMesh&&Dt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Dt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Dt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Dt.instancingMorph===!1&&H.morphTexture!==null||Dt.envMap!==kt||z.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==nt.numPlanes||Dt.numIntersection!==nt.numIntersection)||Dt.vertexAlphas!==Pt||Dt.vertexTangents!==ae||Dt.morphTargets!==Ft||Dt.morphNormals!==se||Dt.morphColors!==Pe||Dt.morphTargetsCount!==Ze||Dt.numLightProbeGrids!==Gi(E.state.lightProbeGridArray)?ce=!0:(Dt.outputColorSpace!==vt||Dt.toneMapping!==ye)&&(Rn=!0):(ce=!0,Dt.__version=z.version);let Ke=Dt.currentProgram;(ce===!0||Rn===!0)&&(Ke=Rn===!0?is(z,I,H,vt,ye):vi(z,I,H),Y&&z.isNodeMaterial&&Y.onUpdateProgram(z,Ke,Dt));let yi=!1,Zn=!1,Yn=!1,he=Ke.getUniforms(),De=Dt.uniforms;if(mt.useProgram(Ke.program)&&(yi=!0,Zn=!0,Yn=!0),z.id!==B&&(B=z.id,Zn=!0),yi||it!==v){mt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),he.setValue(U,"projectionMatrix",v.projectionMatrix),he.setValue(U,"viewMatrix",v.matrixWorldInverse);let ke=he.map.cameraPosition;ke!==void 0&&ke.setValue(U,J.setFromMatrixPosition(v.matrixWorld)),ve.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),it!==v&&(it=v,Zn=!0,Yn=!0)}if(Dt.needsLights&&(Ne.state.sunShadowMap.length>0&&he.setValue(U,"sunShadowMap",Ne.state.sunShadowMap,Yt),Ne.state.directionalShadowMap.length>0&&he.setValue(U,"directionalShadowMap",Ne.state.directionalShadowMap,Yt),Ne.state.spotShadowMap.length>0&&he.setValue(U,"spotShadowMap",Ne.state.spotShadowMap,Yt),Ne.state.pointShadowMap.length>0&&he.setValue(U,"pointShadowMap",Ne.state.pointShadowMap,Yt)),H.isSkinnedMesh){he.setOptional(U,H,"bindMatrix"),he.setOptional(U,H,"bindMatrixInverse");let ue=H.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),he.setValue(U,"boneTexture",ue.boneTexture,Yt))}H.isBatchedMesh&&(he.setOptional(U,H,"batchingTexture"),he.setValue(U,"batchingTexture",H._matricesTexture,Yt),he.setOptional(U,H,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",H._indirectTexture,Yt),he.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",H._colorsTexture,Yt));let tn=Z.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&R.update(H,Z,Ke),(Zn||Dt.receiveShadow!==H.receiveShadow)&&(Dt.receiveShadow=H.receiveShadow,he.setValue(U,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&I.environment!==null&&(De.envMapIntensity.value=I.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=km()),Zn){if(he.setValue(U,"toneMappingExposure",P.toneMappingExposure),Dt.needsLights&&pe(De,Yn),yt&&z.fog===!0&&gt.refreshFogUniforms(De,yt),gt.refreshMaterialUniforms(De,z,bt,Gt,E.state.transmissionRenderTarget[v.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let ue=b,ke=0;for(let an of E.state.lightProbeGridArray)an.texture!==null&&(ue.textures[ke]=an.texture,ue.min[ke]=an.boundingBox.min,ue.max[ke]=an.boundingBox.max,ue.resolution[ke]=an.resolution,ue.intensity[ke]=an.intensity,ke++);for(let an in ue)ue[an].length=ke;De.probesSH.value=ue.textures,De.probesMin.value=ue.min,De.probesMax.value=ue.max,De.probesResolution.value=ue.resolution,De.probesIntensity.value=ue.intensity}Ds.upload(U,Hi(Dt),De,Yt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ds.upload(U,Hi(Dt),De,Yt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(U,"center",H.center),he.setValue(U,"modelViewMatrix",H.modelViewMatrix),he.setValue(U,"normalMatrix",H.normalMatrix),he.setValue(U,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let ue=z.uniformsGroups;for(let ke=0,an=ue.length;ke<an;ke++){let Pr=ue[ke];Et.update(Pr,Ke),Et.bind(Pr,Ke)}}return Ke}function pe(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function oi(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,I,Z){let z=Xt.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Xt.get(v.texture).__webglTexture=I,Xt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Z,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let Z=Xt.get(v);Z.__webglFramebuffer=I,Z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,Z=0){D=v,st=I,q=Z;let z=null,H=!1,yt=!1;if(v){let vt=Xt.get(v);if(vt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(U.FRAMEBUFFER,vt.__webglFramebuffer),wt.copy(v.viewport),Tt.copy(v.scissor),qt=v.scissorTest,mt.viewport(wt),mt.scissor(Tt),mt.setScissorTest(qt),B=-1;return}else if(vt.__webglFramebuffer===void 0)Yt.setupRenderTarget(v);else if(vt.__hasExternalTextures)Yt.rebindTextures(v,Xt.get(v.texture).__webglTexture,Xt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(vt.__boundDepthTexture!==Pt){if(Pt!==null&&Xt.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(v)}}let At=v.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(yt=!0);let kt=Xt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(kt[I])?z=kt[I][Z]:z=kt[I],H=!0):v.samples>0&&Yt.useMultisampledRTT(v)===!1?z=Xt.get(v).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[Z]:z=kt,wt.copy(v.viewport),Tt.copy(v.scissor),qt=v.scissorTest}else wt.copy(Bt).multiplyScalar(bt).round(),Tt.copy(me).multiplyScalar(bt).round(),qt=be;if(Z!==0&&(z=N),mt.bindFramebuffer(U.FRAMEBUFFER,z)&&mt.drawBuffers(v,z),mt.viewport(wt),mt.scissor(Tt),mt.setScissorTest(qt),H){let vt=Xt.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,vt.__webglTexture,Z)}else if(yt){let vt=I;for(let At=0;At<v.textures.length;At++){let kt=Xt.get(v.textures[At]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+At,kt.__webglTexture,Z,vt)}}else if(v!==null&&Z!==0){let vt=Xt.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,Z)}B=-1};function Vi(v){let I=Xt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=ve.textureFormatReadable(v.format),I.__typeReadable=ve.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,Z,z,H,yt,Lt,vt=0){if(!(v&&v.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Xt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At){let kt=mt.getBoundFramebuffer(U.READ_FRAMEBUFFER);mt.bindFramebuffer(U.READ_FRAMEBUFFER,At);try{let Pt=v.textures[vt],ae=Pt.format,Ft=Pt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let se=Vi(Pt);if(se.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-z&&Z>=0&&Z<=v.height-H&&U.readPixels(I,Z,z,H,ut.convert(ae),ut.convert(Ft),yt)}finally{mt.bindFramebuffer(U.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(v,I,Z,z,H,yt,Lt,vt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Xt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At)if(I>=0&&I<=v.width-z&&Z>=0&&Z<=v.height-H){let kt=mt.getBoundFramebuffer(U.READ_FRAMEBUFFER);mt.bindFramebuffer(U.READ_FRAMEBUFFER,At);let Pt=v.textures[vt],ae=Pt.format,Ft=Pt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let se=Vi(Pt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.bufferData(U.PIXEL_PACK_BUFFER,yt.byteLength,U.STREAM_READ),U.readPixels(I,Z,z,H,ut.convert(ae),ut.convert(Ft),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(U.READ_FRAMEBUFFER,kt);let ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await _h(U,ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,yt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Pe),U.deleteSync(ye),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,Z=0){let z=Math.pow(2,-Z),H=Math.floor(v.image.width*z),yt=Math.floor(v.image.height*z),Lt=I!==null?I.x:0,vt=I!==null?I.y:0;Yt.setTexture2D(v,0),mt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Lt,vt,H,yt),mt.unbindTexture()},this.copyTextureToTexture=function(v,I,Z=null,z=null,H=0,yt=0){let Lt,vt,At,kt,Pt,ae,Ft,se,Pe,ye=v.isCompressedTexture?v.mipmaps[yt]:v.image;if(Z!==null)Lt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,kt=Z.min.x,Pt=Z.min.y,ae=Z.isBox3?Z.min.z:0;else{let he=Math.pow(2,-H);Lt=Math.floor(v.width*he),vt=Math.floor(v.height*he),v.isDataArrayTexture?At=ye.depth:v.isData3DTexture?At=Math.floor(ye.depth*he):At=1,kt=0,Pt=0,ae=0}z!==null?(Ft=z.x,se=z.y,Pe=z.z):(Ft=0,se=0,Pe=0);let te=ut.convert(I.format),Ze=ut.convert(I.type),Dt;I.isData3DTexture?(Yt.setTexture3D(I,0),Dt=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Yt.setTexture2DArray(I,0),Dt=U.TEXTURE_2D_ARRAY):(Yt.setTexture2D(I,0),Dt=U.TEXTURE_2D),mt.activeTexture(U.TEXTURE0),mt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),mt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),mt.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);let Ne=mt.getParameter(U.UNPACK_ROW_LENGTH),ce=mt.getParameter(U.UNPACK_IMAGE_HEIGHT),Rn=mt.getParameter(U.UNPACK_SKIP_PIXELS),Ke=mt.getParameter(U.UNPACK_SKIP_ROWS),yi=mt.getParameter(U.UNPACK_SKIP_IMAGES);mt.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,kt),mt.pixelStorei(U.UNPACK_SKIP_ROWS,Pt),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,ae);let Zn=v.isDataArrayTexture||v.isData3DTexture,Yn=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let he=Xt.get(v),De=Xt.get(I),tn=Xt.get(he.__renderTarget),ue=Xt.get(De.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,tn.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ke=0;ke<At;ke++)Zn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.get(v).__webglTexture,H,ae+ke),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.get(I).__webglTexture,yt,Pe+ke)),U.blitFramebuffer(kt,Pt,kt+Lt,Pt+vt,Ft,se,Ft+Lt,se+vt,U.DEPTH_BUFFER_BIT,U.NEAREST);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||Xt.has(v)){let he=Xt.get(v),De=Xt.get(I);mt.bindFramebuffer(U.READ_FRAMEBUFFER,X),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,K);for(let tn=0;tn<At;tn++)Zn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.__webglTexture,H,ae+tn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,H),Yn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,yt,Pe+tn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,yt),H!==0?U.blitFramebuffer(kt,Pt,kt+Lt,Pt+vt,Ft,se,Ft+Lt,se+vt,U.COLOR_BUFFER_BIT,U.NEAREST):Yn?U.copyTexSubImage3D(Dt,yt,Ft,se,Pe+tn,kt,Pt,Lt,vt):U.copyTexSubImage2D(Dt,yt,Ft,se,kt,Pt,Lt,vt);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Yn?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(Dt,yt,Ft,se,Pe,Lt,vt,At,te,Ze,ye.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,yt,Ft,se,Pe,ye.width,ye.height,At,te,ye.data):U.texSubImage3D(Dt,yt,Ft,se,Pe,Lt,vt,At,te,Ze,ye):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,yt,Ft,se,Lt,vt,te,Ze,ye.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,yt,Ft,se,ye.width,ye.height,te,ye.data):U.texSubImage2D(U.TEXTURE_2D,yt,Ft,se,Lt,vt,te,Ze,ye);mt.pixelStorei(U.UNPACK_ROW_LENGTH,Ne),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,Rn),mt.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,yi),yt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Dt),mt.unbindTexture()},this.initRenderTarget=function(v){Xt.get(v).__webglFramebuffer===void 0&&Yt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Yt.setTextureCube(v,0):v.isData3DTexture?Yt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Yt.setTexture2DArray(v,0):Yt.setTexture2D(v,0),mt.unbindTexture()},this.resetState=function(){st=0,q=0,D=null,mt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Os={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gm=new Cs(-1,1,1,-1,0,1),tc=class extends sn{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}},Hm=new tc,Bs=class{constructor(t){this._mesh=new rn(Hm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ks=class extends Wn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=es.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Bs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Er=class extends Wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ra=class extends Wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ca=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Wt);this._width=n.width,this._height=n.height,e=new ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ve}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ks(Os),this.copyPass.material.blending=gi,this.timer=new fr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Er!==void 0&&(o instanceof Er?n=!0:o instanceof Ra&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pa=class extends Wn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ie}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var eu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var zs=class i extends Wn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Wt(t.x,t.y):new Wt(256,256),this.clearColor=new ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ze(r,o,{type:Ve,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let m=new ze(r,o,{type:Ve,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let u=new ze(r,o,{type:Ve,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=eu;this.highPassUniforms=es.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=es.clone(Os.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:Os.vertexShader,fragmentShader:Os.fragmentShader,premultipliedAlpha:!0,blending:Di,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ie,this._oldClearAlpha=1,this._basic=new As,this._fsQuad=new Bs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Oe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Wt(.5,.5)},direction:{value:new Wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};zs.BlurDirectionX=new Wt(1,0);zs.BlurDirectionY=new Wt(0,1);var nu={gridRW:{s:.5,b:.2},atrW:{s:.5},atrB:{s:[.36,1],b:.2},roseG:{s:1,e:1.25,b:0},doorN:{s:1,r:.5,b:.4},woodB:{s:.9,r:.5,b:.3},lunW:{s:1,b:.4},friN:{s:[.42,1],b:.2},bndO:{s:1,b:.2},blueN:{s:1,b:.3},soffE:{s:1},lidO:{s:1,b:.4},lidL:{s:1,b:.4},lidR:{s:1,b:.4},lidA:{s:1,b:.4},lidM:{s:1,b:.4},jcStone:{s:1,b:.4},jcPlate:{s:1,r:.95,b:.02},plL:{s:1,r:.95,b:.02},plR:{s:1,r:.95,b:.02},plA:{s:1,r:.95,b:.02},plM:{s:1,r:.95,b:.02},copp:{s:1,r:.35,b:.2},urnF:{s:1,r:.35,b:.3},frS:{s:1,b:.3},nmA:{s:1,b:.3},nmB:{s:1,b:.3},nmC:{s:1,b:.3},nmD:{s:1,b:.3},borM:{s:1,b:.2},borR:{s:1,b:.2},pewW:{s:.9,r:.45,b:.25},floorO:{s:.42,r:.26,f:.4,b:.2},dadoNi:{s:.9,b:.2},dadoJo:{s:.98,b:.35},habit:{s:1.4,b:.6},parch:{s:1,b:.2},lampA:{s:1,e:.55},vase:{s:1,r:.25,b:.2},rustR:{s:.46,b:2.6},vaultC:{s:.46,b:2.1},corR:{s:.8,r:.6,b:.5},cove:{s:1,e:3.2},rockB:{s:1,b:2},salm:{s:.55,r:.26,f:.36,b:.15},carp:{s:1,b:.8},clothG:{s:1,b:.4},floorT:{s:.4,r:.3,f:.34,b:.4},drapeU:{s:1,b:.5},podU:{s:1},entU:{s:1,b:.5},colT:{s:1},ribS:{s:[.6,1]},soffU:{s:1},bandV:{s:[.55,1]},sawU:{s:[1.1,1]},ringU:{s:[1.1,1]},friezeU:{s:[.3,1]},lostU:{s:.3,b:.6},floorN:{s:.5,r:.24,f:.3,b:.2},floorP:{s:1,r:.24,f:.26,b:.2},twist:{s:[.8,.8],b:.8},redU:{s:.6},vest:{s:1,r:.12,b:.1},rope:{s:2},ribF1:{s:[.42,1]},ribF2:{s:[.42,1]},ribF3:{s:[.42,1]},archF:{s:[.45,1]},stoneN:{s:.42,b:1.2},plasterN:{s:.4,b:.7},cantP:{s:[.6,.62],r:.45,b:.4},starD:{s:.45,r:.42,b:.4},bandM:{s:[1.6,2],r:.6},bandB:{s:.7},floorK:{s:.4,r:.28,f:.4,b:.25},dadoK:{s:[.42,.57],r:.4,b:.4},scal:{s:[.9,1]},checkB:{s:[.8,1.66]},checkS:{s:.6,r:.42,b:.4},porph:{s:1.2,r:.5,b:.3},frameM:{s:[1,.6]},terra:{s:.8,b:.4},cantF:{s:1,r:.45,b:.5},altA:{s:1,r:.4,b:.5},choirD:{s:1,r:.5},vstripe:{s:[.75,1],b:1.1},lace:{s:1},honey:{s:.8,r:.5},floorM:{s:.4,r:.3,f:.4,b:.3},lampB:{s:1,e:1.7},lampG:{s:2,e:.7},lampR:{s:1,e:1.2},grate:{s:2,r:.5},rock:{s:1.4,b:2.4},bouq:{s:1},stoneR:{s:.42,b:1.5},brickV:{s:.46,b:1.5},pinkM:{s:.7,r:.4,b:.3},greyM:{s:.7,r:.45,b:.3},ochre:{s:.6},stall:{s:1,r:.5,b:.6},shell:{s:1,r:.5},altF:{s:1,r:.4,b:.4},altB:{s:1,r:.4,b:.4},riser:{s:[1.55,5.9],r:.4},tond:{s:1},blueF:{s:1},floorG:{s:.32,r:.24,f:.42,b:.2},starU:{s:.42},starL:{s:.42},goldU:{s:.5},ribU:{s:[.5,1]},ribL:{s:[.42,1]},plaster:{s:.62},plasterL:{s:.62},drape:{s:.95},cornice:{s:[.55,1.4]},vouss:{s:.5,b:1.4},floorU:{s:.3,r:.22,f:.5,b:.25},floorL:{s:.34,r:.4,f:.3,b:.4},floorC:{s:.36,r:.28,f:.42,b:.4},stoneC:{s:.42,b:1.2},stoneP:{s:.55,b:.8},stoneW:{s:.6,b:.3,r:.6},tomb:{s:.7,b:2},wood:{s:.9,r:.5,b:.3},woodD:{s:.9,r:.55,b:.3},iron:{s:2,r:.45},brass:{s:2,r:.25,m:1},marble:{s:.6,r:.25},cosmati:{s:1.3,r:.4},cloth:{s:1},red:{s:1},leaf:{s:1},lily:{s:1},candle:{s:1,e:.5},flame:{s:1,e:16},lamp:{s:1,e:4},door:{s:1,r:.7,b:.5},sky:{s:1,e:6},glass:{s:1,e:3.4},img:{s:1,b:.35}};var we=(i,t,e,n)=>["leg"+i,{t:`${i}. ${t}`,d:n,s:`\u300C\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\u300D 28\uC7A5\uBA74 \xB7 \uBCF4\uB098\uBCA4\uD22C\uB77C \u300C\uB300\uC804\uAE30\u300D ${e}`,img:"leg"+String(i).padStart(2,"0")}],Oi=Object.fromEntries([we(1,"\uB2E8\uC21C\uD55C \uC0AC\uB78C\uC758 \uC874\uACBD","1,1","\uC544\uC2DC\uC2DC\uC758 \uD55C \uC18C\uBC15\uD55C \uC0AC\uB78C\uC740 \uAE38\uC5D0\uC11C \uC80A\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uB9CC\uB0A0 \uB54C\uB9C8\uB2E4 \uAC89\uC637\uC744 \uBC97\uC5B4 \uBC1C\uC544\uB798 \uAE54\uC558\uC2B5\uB2C8\uB2E4. \uBA38\uC9C0\uC54A\uC544 \uD070\uC77C\uC744 \uD558\uC5EC \uC628 \uC138\uC0C1 \uC2E0\uC790\uB4E4\uC758 \uC874\uACBD\uC744 \uBC1B\uC744 \uC0AC\uB78C\uC774\uB77C\uB294 \uAC83\uC785\uB2C8\uB2E4. \uB4A4\uC758 \uC2E0\uC804\uC740 \uC9C0\uAE08\uB3C4 \uC544\uC2DC\uC2DC \uAD11\uC7A5\uC5D0 \uC11C \uC788\uB294 \uBBF8\uB124\uB974\uBC14 \uC2E0\uC804\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uAE30\uB465\uC740 \uC5EC\uC12F\uC778\uB370 \uADF8\uB9BC\uC5D0\uB294 \uB2E4\uC12F\uB9CC \uC788\uC2B5\uB2C8\uB2E4."),we(2,"\uAC00\uB09C\uD55C \uAE30\uC0AC\uC5D0\uAC8C \uB9DD\uD1A0\uB97C \uC8FC\uB2E4","1,2","\uC624\uB798 \uC553\uACE0 \uC77C\uC5B4\uB09C \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC88B\uC740 \uC637\uC744 \uCC28\uB824\uC785\uACE0 \uB098\uC130\uB2E4\uAC00, \uADC0\uC871\uC774\uC9C0\uB9CC \uBAB9\uC2DC \uAC00\uB09C\uD574\uC9C4 \uAE30\uC0AC\uB97C \uB9CC\uB098 \uC785\uB358 \uC637\uC744 \uBC97\uC5B4 \uC90D\uB2C8\uB2E4. \uBCF4\uB098\uBCA4\uD22C\uB77C\uB294 \uC774 \uD55C \uBC88\uC758 \uD589\uB3D9\uC774 \uAC00\uB09C\uD55C \uC774\uB97C \uB3D5\uACE0 \uADC0\uC871\uC758 \uBD80\uB044\uB7EC\uC6C0\uB3C4 \uB35C\uC5B4 \uC8FC\uC5C8\uB2E4\uACE0 \uD480\uC774\uD569\uB2C8\uB2E4. \uB450 \uC0B0\uBE44\uD0C8\uC774 \uB9CC\uB098\uB294 \uACF3\uC5D0 \uC131\uC778\uC758 \uBA38\uB9AC\uAC00 \uB193\uC5EC \uB208\uAE38\uC774 \uADF8\uB9AC\uB85C \uBAA8\uC785\uB2C8\uB2E4."),we(3,"\uAD81\uC804\uC758 \uAFC8","1,3",'\uC637\uC744 \uC900 \uADF8\uB0A0 \uBC24, \uC2ED\uC790\uAC00\uB97C \uC0C8\uAE34 \uBB34\uAE30\uAC00 \uAC00\uB4DD\uD55C \uAD81\uC804\uC744 \uAFC8\uC5D0\uC11C \uBD05\uB2C8\uB2E4. \uBAA8\uB450 \uB108\uC640 \uB124 \uAE30\uC0AC\uB4E4\uC758 \uAC83\uC774\uB77C\uB294 \uB9D0\uC744 \uB4E3\uACE0, \uADF8\uB294 \uAE30\uC0AC\uB85C \uC131\uACF5\uD55C\uB2E4\uB294 \uB73B\uC73C\uB85C \uC5EC\uACA8 \uB0A8\uCABD \uC544\uD480\uB9AC\uC544\uB85C \uB5A0\uB0A9\uB2C8\uB2E4. \uADF8\uB7EC\uB098 \uC2A4\uD3F4\uB808\uD1A0\uC5D0\uC11C "\uC8FC\uC778\uACFC \uC885 \uAC00\uC6B4\uB370 \uB204\uAC00 \uB354 \uD070 \uAC83\uC744 \uC904 \uC218 \uC788\uB290\uB0D0"\uB294 \uBB3C\uC74C\uC744 \uB4E3\uACE0 \uC544\uC2DC\uC2DC\uB85C \uB3CC\uC544\uC635\uB2C8\uB2E4.'),we(4,"\uC0B0 \uB2E4\uBBF8\uC544\uB178 \uC2ED\uC790\uAC00\uC758 \uB9D0\uC500","2,1","\uD5C8\uBB3C\uC5B4\uC838 \uAC00\uB358 \uC0B0 \uB2E4\uBBF8\uC544\uB178 \uC131\uB2F9\uC5D0 \uB4E4\uC5B4\uAC00 \uC2ED\uC790\uAC00 \uC55E\uC5D0\uC11C \uAE30\uB3C4\uD558\uB2E4\uAC00, \uAC00\uC11C \uB2F9\uC2E0\uC758 \uC9D1\uC744 \uACE0\uCE58\uB77C\uB294 \uB9D0\uC500\uC744 \uC138 \uBC88 \uB4E3\uC2B5\uB2C8\uB2E4. \uD654\uAC00\uB294 \uC9C0\uBD95\uACFC \uBCBD\uC774 \uBB34\uB108\uC9C4 \uC131\uB2F9\uC744 \uC798\uB77C \uBCF4\uC774\uB4EF \uADF8\uB824 \uC548\uC758 \uC2ED\uC790\uAC00\uC640 \uAE30\uB3C4\uD558\uB294 \uC131\uC778\uC774 \uD568\uAED8 \uBCF4\uC785\uB2C8\uB2E4. \uADF8 \uC2ED\uC790\uAC00\uB294 \uC9C0\uAE08 \uC544\uC2DC\uC2DC\uC758 \uC131\uB140 \uD074\uB77C\uB77C \uB300\uC131\uB2F9\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."),we(5,"\uC7AC\uC0B0\uC744 \uD3EC\uAE30\uD558\uB2E4","2,4",'\uC544\uBC84\uC9C0\uB294 \uB3C8\uC744 \uB418\uCC3E\uC740 \uB4A4 \uC544\uB4E4\uC744 \uC8FC\uAD50 \uC55E\uC73C\uB85C \uB370\uB824\uAC00 \uC0C1\uC18D\uB3C4 \uD3EC\uAE30\uD558\uAC8C \uD569\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC785\uC740 \uC637\uAE4C\uC9C0 \uBAA8\uB450 \uBC97\uC5B4 \uB3CC\uB824\uC8FC\uACE0, \uC774\uC81C\uBD80\uD130\uB294 "\uD558\uB298\uC5D0 \uACC4\uC2E0 \uC6B0\uB9AC \uC544\uBC84\uC9C0"\uB77C\uACE0 \uB9C8\uC74C \uB193\uACE0 \uBD80\uB97C \uC218 \uC788\uB2E4\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC8FC\uAD50\uB294 \uC790\uAE30 \uB9DD\uD1A0\uB85C \uADF8\uB97C \uAC10\uC309\uB2C8\uB2E4. \uD654\uB09C \uC544\uBC84\uC9C0\uC758 \uBB34\uB9AC\uC640 \uC8FC\uAD50\uC758 \uBB34\uB9AC \uC0AC\uC774\uAC00 \uBE44\uC5B4 \uC788\uACE0, \uC704\uC5D0\uB294 \uD558\uB290\uB2D8\uC758 \uC190\uC774 \uBCF4\uC785\uB2C8\uB2E4.'),we(6,"\uC778\uB178\uCCB8\uC2DC\uC624 3\uC138\uC758 \uAFC8","3,10","\uC0DD\uD65C\uC591\uC2DD\uC744 \uC778\uC900\uD574 \uB2EC\uB77C\uB294 \uCCAD\uC744 \uBC1B\uC740 \uAD50\uD669\uC740 \uB9DD\uC124\uC600\uC2B5\uB2C8\uB2E4. \uB108\uBB34 \uC0C8\uB86D\uACE0 \uC0AC\uB78C\uC774 \uC9C0\uD0A4\uAE30 \uC5B4\uB835\uB2E4\uACE0 \uBCF4\uB294 \uCD94\uAE30\uACBD\uB4E4\uC774 \uC788\uC5C8\uAE30 \uB54C\uBB38\uC785\uB2C8\uB2E4. \uAD50\uD669\uC740 \uC4F0\uB7EC\uC9C0\uB824\uB294 \uB77C\uD14C\uB77C\uB178 \uB300\uC131\uC804\uC744 \uD55C \uAC00\uB09C\uD55C \uC0AC\uB78C\uC774 \uB5A0\uBC1B\uCE58\uB294 \uAFC8\uC744 \uB5A0\uC62C\uB9AC\uACE0, \uADF8\uAC00 \uBC14\uB85C \uC774 \uC0AC\uB78C\uC774\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC67C\uCABD\uC758 \uC131\uC778\uC740 \uD55C \uC190\uC744 \uD5C8\uB9AC\uC5D0 \uC5B9\uACE0 \uC5B4\uAE68\uB85C \uC131\uB2F9\uC744 \uBC1B\uCE69\uB2C8\uB2E4."),we(7,"\uC0DD\uD65C\uC591\uC2DD\uC758 \uC778\uC900","3,10","\uAFC8\uC758 \uB73B\uC744 \uAE68\uB2EC\uC740 \uAD50\uD669\uC774 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uD615\uC81C\uB4E4\uC758 \uC0DD\uD65C\uC591\uC2DD\uC744 \uC778\uC900\uD558\uACE0, \uD68C\uAC1C\uB97C \uC124\uAD50\uD560 \uC0AC\uBA85\uC744 \uC90D\uB2C8\uB2E4. 1209\uB144 \uBB34\uB835\uC758 \uC77C\uC785\uB2C8\uB2E4. \uBB34\uB98E \uAFC7\uC740 \uD615\uC81C\uB4E4\uACFC \uAD50\uD669 \uCABD \uC0AC\uB78C\uB4E4\uC774 \uB9C8\uC8FC \uBCF4\uACE0, \uAD50\uD669\uC774 \uAC74\uB124\uB294 \uBB38\uC11C\uAC00 \uADF8 \uD55C\uAC00\uC6B4\uB370\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. 1223\uB144\uC5D0 \uD638\uB178\uB9AC\uC624 3\uC138\uAC00 \uC778\uC900\uD55C \uD68C\uCE59\uACFC\uB294 \uB2E4\uB978 \uB54C\uC758 \uC77C\uC785\uB2C8\uB2E4."),we(8,"\uBD88\uC218\uB808\uC758 \uD658\uC2DC","4,4","\uD615\uC81C\uB4E4\uC774 \uB9AC\uBCF4\uD1A0\uB974\uD1A0\uC758 \uC6C0\uB9C9\uC5D0 \uC0B4 \uB54C, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC8FC\uC77C \uC124\uAD50\uB97C \uD558\uB7EC \uC544\uC2DC\uC2DC\uC5D0 \uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uD55C\uBC24\uC911\uC5D0 \uBE5B\uB098\uB294 \uBD88\uC218\uB808\uAC00 \uC6C0\uB9C9\uC5D0 \uB4E4\uC5B4\uC640 \uC138 \uBC88 \uB3CC\uC558\uACE0, \uD615\uC81C\uB4E4\uC740 \uB5A8\uC5B4\uC838 \uC788\uB294 \uC0AC\uBD80\uAC00 \uB9C8\uC74C\uC73C\uB85C \uD568\uAED8 \uC788\uC74C\uC744 \uAE68\uB2EC\uC558\uC2B5\uB2C8\uB2E4. \uC790\uB294 \uD615\uC81C\uC640 \uB180\uB77C \uAC00\uB9AC\uD0A4\uB294 \uD615\uC81C\uAC00 \uD568\uAED8 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4."),we(9,"\uD558\uB298 \uC625\uC88C\uC758 \uD658\uC2DC","6,6","\uBC84\uB824\uC9C4 \uC131\uB2F9\uC5D0\uC11C \uD568\uAED8 \uAE30\uB3C4\uD558\uB358 \uD615\uC81C\uAC00 \uD558\uB298\uC5D0 \uB193\uC778 \uC5EC\uB7EC \uC625\uC88C\uB97C \uBD05\uB2C8\uB2E4. \uAC00\uC7A5 \uBE5B\uB098\uB294 \uC790\uB9AC\uB294 \uD0C0\uB77D\uD55C \uCC9C\uC0AC\uC758 \uAC83\uC774\uC5C8\uB294\uB370, \uC774\uC81C \uACB8\uC190\uD55C \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC704\uD574 \uBE44\uC6CC \uB450\uC5C8\uB2E4\uB294 \uB9D0\uC744 \uB4E3\uC2B5\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uC774 \uD615\uC81C\uB97C \uD30C\uCE58\uD53C\uCF54\uB77C\uACE0 \uC801\uC2B5\uB2C8\uB2E4. \uB098\uC911\uC5D0 \uC790\uC2E0\uC744 \uC5B4\uB5BB\uAC8C \uC0DD\uAC01\uD558\uB290\uB0D0\uACE0 \uBB3B\uC790, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC8C4\uC778 \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uD070 \uC8C4\uC778\uC774\uB77C\uACE0 \uB2F5\uD569\uB2C8\uB2E4."),we(10,"\uC544\uB808\uCD08\uC5D0\uC11C \uB9C8\uADC0\uB4E4\uC744 \uCAD3\uC544\uB0B4\uB2E4","6,9","\uC544\uB808\uCD08\uAC00 \uD3B8\uC744 \uAC08\uB77C \uC2F8\uC6CC \uBB34\uB108\uC9C8 \uC9C0\uACBD\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC21C\uBC15\uD55C \uC2E4\uBCA0\uC2A4\uD2B8\uB85C \uD615\uC81C\uB97C \uC131\uBB38\uC73C\uB85C \uBCF4\uB0B4 \uD558\uB290\uB2D8\uC758 \uC774\uB984\uC73C\uB85C \uB9C8\uADC0\uB4E4\uC5D0\uAC8C \uB5A0\uB098\uB77C\uACE0 \uC678\uCE58\uAC8C \uD558\uACE0, \uB3C4\uC2DC\uB294 \uD3C9\uD654\uB97C \uB418\uCC3E\uC2B5\uB2C8\uB2E4. \uC2E4\uBCA0\uC2A4\uD2B8\uB85C\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uBA85\uB839\uD558\uACE0, \uB4A4\uC5D0\uC11C \uC131\uC778\uC774 \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD569\uB2C8\uB2E4. \uB9C8\uADC0\uB4E4\uC740 \uBC15\uC950 \uB0A0\uAC1C\uB97C \uB2EC\uACE0 \uC9C0\uBD95 \uC704\uB85C \uB2EC\uC544\uB0A9\uB2C8\uB2E4."),we(11,"\uC220\uD0C4 \uC55E\uC5D0\uC11C","9,8","\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC77C\uB8E8\uBBF8\uB098\uD1A0 \uD615\uC81C\uC640 \uD568\uAED8 \uC774\uC9D1\uD2B8\uC758 \uC220\uD0C4\uC744 \uCC3E\uC544\uAC00 \uC2E0\uC559\uC744 \uC804\uD569\uB2C8\uB2E4. \uC5B4\uB290 \uC2E0\uC559\uC774 \uCC38\uB41C\uC9C0 \uBCF4\uC774\uB3C4\uB85D \uBD88 \uC18D\uC5D0 \uB4E4\uC5B4\uAC00\uACA0\uB2E4\uACE0 \uD558\uC9C0\uB9CC, \uC220\uD0C4\uC740 \uBC31\uC131\uC758 \uBC18\uBC1C\uC744 \uAC71\uC815\uD574 \uBC1B\uC544\uB4E4\uC774\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC220\uD0C4\uC740 \uADF8\uC758 \uB9D0\uC744 \uADC0 \uAE30\uC6B8\uC5EC \uB4E3\uACE0 \uC120\uBB3C\uB3C4 \uC8FC\uC5C8\uC73C\uB098, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uBC1B\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC67C\uCABD\uC5D0\uC11C\uB294 \uC220\uD0C4\uC758 \uC885\uAD50 \uC9C0\uB3C4\uC790\uB4E4\uC774 \uC790\uB9AC\uB97C \uD53C\uD569\uB2C8\uB2E4."),we(12,"\uD0C8\uD63C","10,4","\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC0AC\uB78C \uC5C6\uB294 \uACF3\uC5D0\uC11C \uBC24\uB2A6\uB3C4\uB85D \uAE30\uB3C4\uD588\uC2B5\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC740 \uADF8\uAC00 \uD314\uC744 \uC2ED\uC790\uAC00\uCC98\uB7FC \uBC8C\uB9B0 \uCC44 \uB545\uC5D0\uC11C \uB4E4\uB824 \uC62C\uB77C\uAC00 \uBE5B\uB098\uB294 \uAD6C\uB984\uC5D0 \uC2F8\uC778 \uBAA8\uC2B5\uC744 \uBCF4\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC624\uB978\uCABD \uC704\uC5D0\uC11C \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uBAB8\uC744 \uAD7D\uD600 \uADF8\uB97C \uCD95\uBCF5\uD558\uC2ED\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC5D0\uAC8C \uB3CC\uC544\uC62C \uB54C\uBA74 \uADF8\uB294 \uAE30\uB3C4 \uC911\uC5D0 \uBC1B\uC740 \uC740\uCD1D\uC774 \uB4DC\uB7EC\uB098\uC9C0 \uC54A\uB3C4\uB85D \uC870\uC2EC\uD588\uC2B5\uB2C8\uB2E4."),we(13,"\uADF8\uB808\uCD08\uC758 \uC131\uD0C4","10,7","\uC138\uC0C1\uC744 \uB5A0\uB098\uAE30 \uC138 \uD574 \uC804\uC778 1223\uB144, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uB808\uCD08\uC5D0\uC11C \uC9DA\uC744 \uAE50 \uAD6C\uC720\uC5D0 \uC18C\uC640 \uB098\uADC0\uB97C \uB370\uB824\uC640 \uC131\uD0C4 \uBC24\uC744 \uC9C0\uB0C5\uB2C8\uB2E4. \uBD80\uC81C\uC600\uB358 \uADF8\uB294 \uBCF5\uC74C\uC744 \uB178\uB798\uD558\uACE0 \uC124\uAD50\uD588\uC2B5\uB2C8\uB2E4. \uC694\uD55C\uC774\uB77C\uB294 \uAE30\uC0AC\uB294 \uC131\uC778\uC774 \uC7A0\uB4E0 \uC544\uAE30\uB97C \uC548\uC544 \uAE68\uC6B0\uB294 \uAC83\uC744 \uBCF4\uC558\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uD654\uAC00\uB294 \uC7A5\uBA74\uC744 \uC131\uB2F9 \uC548\uC73C\uB85C \uC62E\uACA8, \uB4A4\uC5D0\uC11C \uBCF8 \uC2ED\uC790\uAC00\uC640 \uB3C5\uC11C\uB300, \uBB38\uAC04\uC5D0 \uBAA8\uC778 \uC5EC\uC778\uB4E4\uAE4C\uC9C0 \uADF8\uB838\uC2B5\uB2C8\uB2E4."),we(14,"\uC0D8\uC758 \uAE30\uC801","7,12","\uBAB8\uC774 \uC57D\uD574\uC9C4 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD55C \uB18D\uBD80\uC758 \uB098\uADC0\uB97C \uD0C0\uACE0 \uB77C \uBCA0\uB974\uB098\uB85C \uC624\uB974\uB358 \uC5EC\uB984\uB0A0, \uB18D\uBD80\uAC00 \uBAA9\uB9D0\uB77C \uC8FD\uACA0\uB2E4\uACE0 \uC678\uCE69\uB2C8\uB2E4. \uC131\uC778\uC774 \uB098\uADC0\uC5D0\uC11C \uB0B4\uB824 \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD558\uC790 \uBC14\uC704\uC5D0\uC11C \uBB3C\uC774 \uD758\uB7EC\uB098\uC635\uB2C8\uB2E4. \uB545\uC5D0 \uC5CE\uB4DC\uB824 \uBB3C\uC744 \uB9C8\uC2DC\uB294 \uB18D\uBD80\uC758 \uBAA8\uC2B5\uC774 \uC0DD\uC0DD\uD569\uB2C8\uB2E4. \uC774 \uADF8\uB9BC\uC740 \uBB38 \uC606, \uC0C8\uB4E4\uC5D0\uAC8C \uC124\uAD50\uD558\uB294 \uC7A5\uBA74\uACFC \uC9DD\uC744 \uC774\uB8F9\uB2C8\uB2E4."),we(15,"\uC0C8\uB4E4\uC5D0\uAC8C \uC124\uAD50\uD558\uB2E4","12,3","\uBCA0\uBC14\uB0D0 \uADFC\uCC98\uC5D0\uC11C \uC0C8 \uB5BC\uB97C \uB9CC\uB09C \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uD558\uB4EF \uC778\uC0AC\uD558\uACE0, \uAE43\uD138\uACFC \uB0A0\uAC1C\uC640 \uB9D1\uC740 \uACF5\uAE30\uB97C \uC8FC\uC2E0 \uCC3D\uC870\uC8FC\uB97C \uCC2C\uBBF8\uD558\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC0C8\uB4E4\uC740 \uADF8\uAC00 \uC2ED\uC790\uAC00\uB97C \uAE0B\uACE0 \uBCF4\uB0B4 \uC904 \uB54C\uAE4C\uC9C0 \uB5A0\uB098\uC9C0 \uC54A\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uBAB8\uC744 \uC219\uC778 \uC131\uC778\uACFC \uB180\uB780 \uB3D9\uB8CC, \uD070 \uB098\uBB34\uB9CC\uC73C\uB85C \uC774\uB8E8\uC5B4\uC9C4 \uACE0\uC694\uD55C \uADF8\uB9BC\uC785\uB2C8\uB2E4. \uC131\uB2F9\uC744 \uB098\uAC08 \uB54C \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uB9CC\uB098\uB294 \uC790\uB9AC\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."),we(16,"\uCCBC\uB77C\uB178 \uAE30\uC0AC\uC758 \uC8FD\uC74C","11,4","\uCCBC\uB77C\uB178\uC758 \uD55C \uAE30\uC0AC\uAC00 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC2DD\uC0AC\uC5D0 \uCD08\uB300\uD569\uB2C8\uB2E4. \uC131\uC778\uC740 \uC870\uC6A9\uD788 \uADF8\uB97C \uBD88\uB7EC, \uC624\uB298 \uB2E4\uB978 \uC138\uC0C1\uC5D0\uC11C \uC2DD\uC0AC\uD558\uAC8C \uB420 \uD14C\uB2C8 \uBAA8\uB4E0 \uC8C4\uB97C \uACE0\uBC31\uD558\uB77C\uACE0 \uAD8C\uD569\uB2C8\uB2E4. \uAE30\uC0AC\uB294 \uACE0\uD574\uD558\uACE0 \uC9D1\uC548\uC77C\uC744 \uC815\uB9AC\uD55C \uB4A4, \uC2DD\uC0AC\uAC00 \uC2DC\uC791\uB420 \uB54C \uC228\uC744 \uAC70\uB461\uB2C8\uB2E4. \uC2DD\uD0C1\uC5D0\uC11C \uC77C\uC5B4\uC120 \uC131\uC778\uACFC \uC4F0\uB7EC\uC9C4 \uAE30\uC0AC\uC5D0\uAC8C \uBAB0\uB824\uB4DC\uB294 \uAC00\uC871\uC758 \uC2AC\uD514\uC774 \uB300\uBE44\uB429\uB2C8\uB2E4."),we(17,"\uD638\uB178\uB9AC\uC624 3\uC138 \uC55E\uC5D0\uC11C\uC758 \uC124\uAD50","12,7","\uAD50\uD669\uACFC \uCD94\uAE30\uACBD\uB4E4 \uC55E\uC5D0 \uC120 \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC678\uC6CC \uB454 \uC124\uAD50\uB97C \uD55C\uB9C8\uB514\uB3C4 \uB5A0\uC62C\uB9AC\uC9C0 \uBABB\uD569\uB2C8\uB2E4. \uADF8 \uC77C\uC744 \uC194\uC9C1\uD788 \uB9D0\uD558\uACE0 \uC131\uB839\uAED8 \uB3C4\uC6C0\uC744 \uCCAD\uD558\uC790 \uB9D0\uC774 \uD130\uC838 \uB098\uC640 \uB4E3\uB294 \uC774\uB4E4\uC758 \uB9C8\uC74C\uC744 \uC6C0\uC9C1\uC600\uC2B5\uB2C8\uB2E4. \uD131\uC744 \uAD38 \uAD50\uD669\uACFC \uC800\uB9C8\uB2E4 \uB2E4\uB978 \uC790\uC138\uB85C \uB4E3\uB294 \uCD94\uAE30\uACBD\uB4E4\uC758 \uD45C\uC815\uC744 \uC0B4\uD3B4\uBCF4\uC138\uC694. \uB465\uADFC \uCC9C\uC7A5\uC774 \uC788\uB294 \uBC29\uC758 \uAE4A\uC774\uB3C4 \uC798 \uB098\uD0C0\uB098 \uC788\uC2B5\uB2C8\uB2E4."),we(18,"\uC544\uB97C \uD68C\uC758\uC5D0 \uB098\uD0C0\uB098\uB2E4","4,10",'\uC544\uB97C\uC5D0\uC11C \uC5F4\uB9B0 \uD615\uC81C\uB4E4\uC758 \uD68C\uC758\uC5D0\uC11C \uC548\uD1A0\uB2C8\uC624\uAC00 \uC2ED\uC790\uAC00 \uC704\uC5D0 \uC801\uD78C "\uC720\uB2E4\uC778\uC758 \uC655 \uB098\uC790\uB81B \uC608\uC218"\uB97C \uC8FC\uC81C\uB85C \uC124\uAD50\uD569\uB2C8\uB2E4. \uADF8\uB54C \uBAA8\uB0A0\uB3C4 \uD615\uC81C\uAC00 \uBB38 \uCABD\uC5D0\uC11C, \uBA40\uB9AC \uC788\uC5B4\uC57C \uD560 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD314\uC744 \uC2ED\uC790\uAC00\uCC98\uB7FC \uBC8C\uB9AC\uACE0 \uD615\uC81C\uB4E4\uC744 \uCD95\uBCF5\uD558\uB294 \uBAA8\uC2B5\uC744 \uBD05\uB2C8\uB2E4. \uC67C\uCABD\uC5D0 \uC120 \uC774\uAC00 \uC548\uD1A0\uB2C8\uC624\uC774\uACE0, \uAC00\uC6B4\uB370 \uBB38\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC788\uC2B5\uB2C8\uB2E4.'),we(19,"\uC624\uC0C1\uC744 \uBC1B\uB2E4","13,3","1224\uB144 \uC131 \uC2ED\uC790\uAC00 \uD604\uC591 \uCD95\uC77C \uBB34\uB835, \uB77C \uBCA0\uB974\uB098\uC0B0\uC5D0\uC11C \uAE30\uB3C4\uD558\uB358 \uD504\uB780\uCE58\uC2A4\uCF54\uC5D0\uAC8C \uC5EC\uC12F \uB0A0\uAC1C\uC758 \uC138\uB77C\uD54C\uC774 \uB0B4\uB824\uC635\uB2C8\uB2E4. \uADF8 \uB0A0\uAC1C \uC0AC\uC774\uC5D0 \uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2E0 \uBD84\uC774 \uACC4\uC168\uC2B5\uB2C8\uB2E4. \uAE30\uC068\uACFC \uC2AC\uD514\uC774 \uD568\uAED8 \uCC28\uC624\uB978 \uD658\uC2DC\uAC00 \uC0AC\uB77C\uC9C4 \uB4A4, \uADF8\uC758 \uC190\uACFC \uBC1C\uACFC \uC606\uAD6C\uB9AC\uC5D0 \uC0C1\uCC98\uAC00 \uB0A8\uC558\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uC544\uB798\uC758 \uD615\uC81C\uB294 \uCC45\uC744 \uC77D\uB290\uB77C \uC774 \uC77C\uC744 \uC54C\uC544\uCC28\uB9AC\uC9C0 \uBABB\uD569\uB2C8\uB2E4."),we(20,"\uC8FD\uC74C\uACFC \uC2B9\uCC9C","14,6","1226\uB144 10\uC6D4 3\uC77C \uC800\uB141, \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD615\uC81C\uB4E4 \uACC1\uC5D0\uC11C \uC138\uC0C1\uC744 \uB5A0\uB0A9\uB2C8\uB2E4. \uD55C \uD615\uC81C\uB294 \uADF8\uC758 \uC601\uD63C\uC774 \uBE5B\uB098\uB294 \uBCC4\uCC98\uB7FC \uD770 \uAD6C\uB984\uC5D0 \uC2E4\uB824 \uD558\uB298\uB85C \uC624\uB974\uB294 \uAC83\uC744 \uBCF4\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uADF8\uB9BC\uC740 \uC138 \uCE35\uC785\uB2C8\uB2E4. \uC544\uB798\uC5D0 \uBAB8\uC744 \uB458\uB7EC\uC2FC \uD615\uC81C\uB4E4, \uAC00\uC6B4\uB370\uC5D0 \uC7A5\uB840\uB97C \uC9C0\uB0B4\uB294 \uC774\uB4E4, \uC704\uC5D0 \uC131\uC778\uC744 \uBAA8\uC2DC\uACE0 \uC624\uB974\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4."),we(21,"\uC544\uC6B0\uAD6C\uC2A4\uD2F0\uB178 \uD615\uC81C\uC640 \uC8FC\uAD50\uC5D0\uAC8C \uB098\uD0C0\uB098\uB2E4","14,6",'\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB5A0\uB098\uB358 \uB54C, \uBA3C \uB0A8\uCABD\uC5D0\uC11C \uC784\uC885\uC744 \uC55E\uB450\uACE0 \uB9D0\uB3C4 \uBABB \uD558\uB358 \uC544\uC6B0\uAD6C\uC2A4\uD2F0\uB178 \uD615\uC81C\uAC00 \uAC11\uC790\uAE30 "\uC0AC\uBD80\uB2D8, \uAE30\uB2E4\uB824 \uC8FC\uC2ED\uC2DC\uC624. \uC800\uB3C4 \uD568\uAED8 \uAC00\uACA0\uC2B5\uB2C8\uB2E4" \uD558\uACE0 \uC678\uCE5C \uB4A4 \uC228\uC744 \uAC70\uB461\uB2C8\uB2E4. \uC21C\uB840 \uC911\uC774\uB358 \uC544\uC2DC\uC2DC\uC758 \uC8FC\uAD50\uB3C4 \uAC19\uC740 \uBC24 \uC131\uC778\uC744 \uBCF4\uC558\uACE0, \uB3CC\uC544\uC640 \uB54C\uB97C \uB9DE\uCD94\uC5B4 \uBCF4\uB2C8 \uC77C\uCE58\uD588\uC2B5\uB2C8\uB2E4. \uADF8\uB9BC\uC5D0\uB294 \uB450 \uC0AC\uB78C\uC774 \uD55C \uD654\uBA74\uC5D0 \uB098\uB780\uD788 \uC788\uC2B5\uB2C8\uB2E4.'),we(22,"\uC624\uC0C1\uC744 \uD655\uC778\uD558\uB2E4","15,4","\uC131\uC778\uC758 \uBAB8\uC744 \uBCF4\uB7EC \uC628 \uC0AC\uB78C\uB4E4 \uAC00\uC6B4\uB370 \uC608\uB85C\uB2C8\uBAA8\uB77C\uB294 \uD559\uC2DD \uC788\uB294 \uAE30\uC0AC\uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uD1A0\uB9C8\uC2A4 \uC0AC\uB3C4\uCC98\uB7FC \uC758\uC2EC\uD558\uB358 \uADF8\uB294 \uD615\uC81C\uB4E4 \uC55E\uC5D0\uC11C \uC190\uACFC \uC606\uAD6C\uB9AC\uC758 \uC0C1\uCC98\uB97C \uC9C1\uC811 \uB9CC\uC838 \uBCF4\uACE0 \uBBFF\uAC8C \uB418\uC5C8\uACE0, \uB4A4\uC5D0 \uBCF5\uC74C\uC11C\uC5D0 \uC190\uC744 \uC5B9\uACE0 \uC99D\uC5B8\uD588\uC2B5\uB2C8\uB2E4. \uC704\uCABD \uB4E4\uBCF4\uC5D0\uB294 \uC131\uBAA8\uC790\uC640 \uC2ED\uC790\uAC00\uC640 \uB300\uCC9C\uC0AC\uC758 \uADF8\uB9BC\uC774 \uAC78\uB824 \uC788\uC5B4, \uB2F9\uC2DC \uC131\uB2F9 \uC548\uC774 \uC5B4\uB5A0\uD588\uB294\uC9C0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4."),we(23,"\uD074\uB77C\uB77C\uC640 \uC790\uB9E4\uB4E4\uC758 \uC560\uB3C4","15,5","\uC131\uC778\uC758 \uBAB8\uC744 \uC544\uC2DC\uC2DC\uB85C \uC62E\uAE30\uB358 \uD589\uB82C\uC774 \uC0B0 \uB2E4\uBBF8\uC544\uB178\uC5D0 \uBA48\uCDA5\uB2C8\uB2E4. \uD074\uB77C\uB77C\uC640 \uC790\uB9E4\uB4E4\uC740 \uC624\uC0C1\uC774 \uC0C8\uACA8\uC9C4 \uBAB8\uC744 \uBCF4\uACE0 \uC785\uC744 \uB9DE\uCD94\uBA70 \uC791\uBCC4\uD569\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC740 \uB098\uBB47\uAC00\uC9C0\uC640 \uCD1B\uBD88\uC744 \uB4E4\uACE0 \uB178\uB798\uD588\uC2B5\uB2C8\uB2E4. \uC18C\uBC15\uD588\uB358 \uC0B0 \uB2E4\uBBF8\uC544\uB178\uAC00 \uADF8\uB9BC\uC5D0\uC11C\uB294 \uD654\uB824\uD55C \uB300\uB9AC\uC11D \uC131\uB2F9\uC73C\uB85C \uBC14\uB00C\uC5B4 \uC788\uACE0, \uB4A4\uC5D0\uC11C\uB294 \uD55C \uC544\uC774\uAC00 \uAC00\uC9C0\uB97C \uAEBE\uC73C\uB7EC \uB098\uBB34\uC5D0 \uC624\uB985\uB2C8\uB2E4."),we(24,"\uC2DC\uC131","15,7","\uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC798 \uC54C\uB358 \uADF8\uB808\uACE0\uB9AC\uC624 9\uC138 \uAD50\uD669\uC740 \uADF8\uC758 \uAE30\uC801\uB4E4\uC744 \uAE00\uB85C \uC801\uACE0 \uC99D\uC778\uC744 \uD1B5\uD574 \uC0B4\uD53C\uAC8C \uD569\uB2C8\uB2E4. \uCD94\uAE30\uACBD\uB4E4\uC774 \uBAA8\uB450 \uB3D9\uC758\uD558\uC790 1228\uB144 7\uC6D4 16\uC77C, \uC131\uC778\uC774 \uCC98\uC74C \uBB3B\uD614\uB358 \uC544\uC2DC\uC2DC\uC758 \uC131 \uC870\uB974\uC870 \uC131\uB2F9\uC5D0\uC11C \uADF8\uB97C \uC131\uC778\uC73C\uB85C \uC120\uD3EC\uD569\uB2C8\uB2E4. \uBCBD\uD654\uAC00 \uB9CE\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC14\uC9C0\uB9CC, \uBAA8\uC5EC\uB4E0 \uC0AC\uB78C\uB4E4\uACFC \uC8FC\uAD50\uB4E4\uC758 \uBAA8\uC2B5\uC740 \uC544\uC9C1 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4."),we(25,"\uADF8\uB808\uACE0\uB9AC\uC624 9\uC138\uC758 \uAFC8","\uAE30\uC801 \uBAA8\uC74C 1,2","\uC2DC\uC131\uD558\uAE30 \uC804, \uAD50\uD669\uC758 \uB9C8\uC74C\uC5D0\uB294 \uC606\uAD6C\uB9AC \uC0C1\uCC98\uC5D0 \uB300\uD55C \uC758\uC2EC\uC774 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC5B4\uB290 \uB0A0 \uBC24 \uAFC8\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB098\uD0C0\uB098 \uC624\uB978\uD314\uC744 \uB4E4\uC5B4 \uC0C1\uCC98\uB97C \uBCF4\uC774\uACE0, \uD750\uB974\uB294 \uD53C\uB97C \uC720\uB9AC\uADF8\uB987\uC5D0 \uBC1B\uAC8C \uD569\uB2C8\uB2E4. \uADF8 \uB4A4 \uAD50\uD669\uC740 \uC624\uC0C1\uC744 \uAD73\uAC8C \uBBFF\uACE0, \uC758\uC2EC\uD558\uB294 \uC774\uB4E4\uC744 \uB098\uBB34\uB790\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uCE68\uB300 \uACC1\uC5D0\uB294 \uC9C0\uD0A4\uB358 \uC774\uB4E4\uC774 \uC549\uC544 \uC788\uC2B5\uB2C8\uB2E4."),we(26,"\uB808\uB9AC\uB2E4 \uC0AC\uB78C\uC744 \uACE0\uCE58\uB2E4","\uAE30\uC801 \uBAA8\uC74C 1,5","\uCE74\uD0C8\uB8E8\uB0D0\uC758 \uB808\uB9AC\uB2E4 \uADFC\uCC98\uC5D0 \uC0B4\uB358 \uC694\uD55C\uC740 \uB2E4\uB978 \uC0AC\uB78C\uC73C\uB85C \uC798\uBABB \uBCF4\uC5EC \uCE7C\uC5D0 \uCC14\uB9BD\uB2C8\uB2E4. \uC758\uC0AC\uB4E4\uB3C4 \uD3EC\uAE30\uD588\uC9C0\uB9CC \uADF8\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC774\uB984\uC744 \uACC4\uC18D \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC774 \uB098\uD0C0\uB098 \uBD95\uB300\uB97C \uD480\uACE0 \uC0C1\uCC98\uC5D0 \uC190\uC744 \uB300\uC790 \uC544\uD514\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4. \uC774 \uC7A5\uBA74\uBD80\uD130 \uB05D\uAE4C\uC9C0\uB294 \uD754\uD788 \u300C\uC131\uB140 \uCCB4\uCE60\uB9AC\uC544\uC758 \uD654\uAC00\u300D \uC791\uD488\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uB9C8\uC9C0\uB9C9 \uB2E4\uC12F \uC7A5\uBA74\uC744 \uADF8\uC758 \uAC83\uC73C\uB85C \uC801\uC2B5\uB2C8\uB2E4."),we(27,"\uB418\uC0B4\uC544\uB098 \uACE0\uD574\uD55C \uC5EC\uC778","\uAE30\uC801 \uBAA8\uC74C 2,1","\uBCA0\uB124\uBCA4\uD1A0 \uADFC\uCC98\uC5D0\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uACF5\uACBD\uD558\uB358 \uD55C \uC5EC\uC778\uC774 \uC8FD\uC2B5\uB2C8\uB2E4. \uC7A5\uB840 \uAE30\uB3C4\uB97C \uB4DC\uB9AC\uB294 \uB3D9\uC548 \uADF8\uAC00 \uC77C\uC5B4\uB098 \uC549\uC544 \uC0AC\uC81C\uC778 \uC0BC\uCD0C\uC744 \uBD80\uB974\uACE0, \uC228\uACA8 \uB454 \uC8C4\uB97C \uACE0\uBC31\uD55C \uB4A4 \uD3C9\uD654\uB86D\uAC8C \uB2E4\uC2DC \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC758 \uAE30\uB3C4\uB85C \uB3CC\uC544\uC62C \uC218 \uC788\uC5C8\uB2E4\uB294 \uC774\uC57C\uAE30\uC785\uB2C8\uB2E4. \uC67C\uCABD \uC704\uC5D0\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uCCAD\uD558\uACE0, \uB9C8\uADC0\uB294 \uBE48\uC190\uC73C\uB85C \uCAD3\uACA8\uB0A9\uB2C8\uB2E4."),we(28,"\uAC07\uD78C \uC774\uB97C \uD480\uC5B4 \uC8FC\uB2E4","\uAE30\uC801 \uBAA8\uC74C 5,4","\uC774\uB2E8\uC73C\uB85C \uACE0\uBC1C\uB418\uC5B4 \uD2F0\uBCFC\uB9AC \uC8FC\uAD50\uC758 \uC9C0\uD558 \uAC10\uC625\uC5D0 \uC1E0\uC0AC\uC2AC\uB85C \uBB36\uC778 \uC54C\uB9AC\uD398\uC758 \uBCA0\uB4DC\uB85C\uAC00, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54 \uCD95\uC77C \uC804\uB0A0 \uADF8\uB987\uB41C \uBBFF\uC74C\uC744 \uBC84\uB9AC\uACE0 \uB3C4\uC6C0\uC744 \uCCAD\uD569\uB2C8\uB2E4. \uCD95\uC77C \uC800\uB141 \uC131\uC778\uC774 \uB4E4\uC5B4\uC640 \uC774\uB984\uC744 \uBD80\uB974\uC790 \uC0AC\uC2AC\uC774 \uBD80\uC11C\uC9D1\uB2C8\uB2E4. \uC8FC\uAD50\uB294 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uD558\uB290\uB2D8\uC744 \uCC2C\uBBF8\uD569\uB2C8\uB2E4. \uC131\uC778\uC740 \uC704\uB85C \uB0A0\uC544\uC624\uB974\uACE0, \uB4A4\uC5D0\uB294 \uB85C\uB9C8\uC758 \uAE30\uB150 \uAE30\uB465\uC744 \uB2EE\uC740 \uD0D1\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4."),["ot0",{t:"\uAD6C\uC57D\uC131\uACBD: \uCC3D\uC870",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 1\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC138\uC0C1 \uCC3D\uC870\u300D\uC640 \u300C\uC544\uB2F4\uC758 \uCC3D\uC870\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uBC29\uC8FC\uB97C \uC9D3\uB294 \uB178\uC544\u300D\uC640 \u300C\uBC29\uC8FC\uC5D0 \uB4DC\uB294 \uB3D9\uBB3C\uB4E4\u300D\uC785\uB2C8\uB2E4. \uC57C\uCF54\uD3EC \uD1A0\uB9AC\uD2F0\uC640 \uADF8 \uC791\uC5C5\uC7A5\uC774 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \u300C\uC544\uB2F4\uC758 \uCC3D\uC870\u300D\uC640 \u300C\uBC29\uC8FC\uC5D0 \uB4DC\uB294 \uB3D9\uBB3C\uB4E4\u300D\uC740 \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC774 \uC5C6\uC5B4 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"creation"}],["ot1",{t:"\uAD6C\uC57D\uC131\uACBD: \uD558\uC640\uC640 \uC544\uBE0C\uB77C\uD568",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 2\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uD558\uC640\uC758 \uCC3D\uC870\u300D\uC640 \u300C\uC6D0\uC8C4\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC774\uC0AC\uC545\uC758 \uC81C\uC0AC\u300D\uC640 \u300C\uC544\uBE0C\uB77C\uD568\uC744 \uCC3E\uC740 \uCC9C\uC0AC\uB4E4\u300D\uC785\uB2C8\uB2E4. \u300C\uC6D0\uC8C4\u300D\uC640 \u300C\uC774\uC0AC\uC545\uC758 \uC81C\uC0AC\u300D\uB294 \uC61B \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC870\uB97C \uC785\uD78C \uAC83\uC774\uB77C \uC0C9\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4. \u300C\uCC9C\uC0AC\uB4E4\u300D \uC790\uB9AC\uB294 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"eve"}],["ot2",{t:"\uAD6C\uC57D\uC131\uACBD: \uB099\uC6D0 \uCD94\uBC29\uACFC \uC774\uC0AC\uC545",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 3\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uB099\uC6D0 \uCD94\uBC29\u300D\uACFC \u300C\uC544\uB2F4\uACFC \uD558\uC640\uC758 \uB178\uB3D9\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC57C\uACF1\uC744 \uCD95\uBCF5\uD558\uB294 \uC774\uC0AC\uC545\u300D\uACFC \u300C\uC774\uC0AC\uC545 \uC55E\uC758 \uC5D0\uC0AC\uC6B0\u300D\uC785\uB2C8\uB2E4. \uC544\uB7AB\uB2E8\uC758 \uB450 \uC7A5\uBA74\uC740 \u300C\uC774\uC0AC\uC545\uC758 \uD654\uAC00\u300D\uAC00 \uADF8\uB838\uACE0, \uC785\uCCB4\uAC10\uACFC \uC0AC\uC2E4\uAC10\uC73C\uB85C \uC0C8\uB85C\uC6B4 \uC774\uD0C8\uB9AC\uC544 \uD68C\uD654\uC758 \uC2DC\uC791\uC744 \uC54C\uB9B0 \uC791\uD488\uC73C\uB85C \uAF3D\uD799\uB2C8\uB2E4.",img:"isaac2"}],["ot3",{t:"\uAD6C\uC57D\uC131\uACBD: \uCE74\uC778\uACFC \uC694\uC149",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 4\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uCE74\uC778\uACFC \uC544\uBCA8\uC758 \uC81C\uBB3C\u300D\uACFC \u300C\uC544\uBCA8\uC758 \uC8FD\uC74C\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uAD6C\uB369\uC774\uC5D0 \uB358\uC838\uC9C4 \uC694\uC149\u300D\uACFC \u300C\uC774\uC9D1\uD2B8\uC5D0\uC11C \uD615\uC81C\uB4E4\uC744 \uB9CC\uB09C \uC694\uC149\u300D\uC785\uB2C8\uB2E4. \uB5A8\uC5B4\uC838 \uB098\uAC04 \uACF3\uC774 \uB9CE\uC2B5\uB2C8\uB2E4. \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC870\uB97C \uC785\uD78C \uAC83\uC774\uB77C \uC0C9\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4.",img:"upJos"}],["nt0",{t:"\uC2E0\uC57D\uC131\uACBD: \uCE74\uB098\uC758 \uD63C\uC778",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 1\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC8FC\uB2D8 \uD0C4\uC0DD \uC608\uACE0\u300D\uC640 \u300C\uB9C8\uB9AC\uC544\uC758 \uC5D8\uB9AC\uC0AC\uBCB3 \uBC29\uBB38\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uCE74\uB098\uC758 \uD63C\uC778 \uC794\uCE58\u300D\uC640 \u300C\uB77C\uC790\uB85C\uC758 \uBD80\uD65C\u300D\uC785\uB2C8\uB2E4. \u300C\uCE74\uB098\uC758 \uD63C\uC778 \uC794\uCE58\u300D \uB9D0\uACE0\uB294 \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC774 \uC5C6\uC5B4 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"cana"}],["nt1",{t:"\uC2E0\uC57D\uC131\uACBD: \uD0C4\uC0DD\uACFC \uC7A1\uD788\uC2EC",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 2\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC608\uC218\uB2D8\uC758 \uD0C4\uC0DD\u300D\uACFC \u300C\uB3D9\uBC29 \uBC15\uC0AC\uB4E4\uC758 \uACBD\uBC30\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC7A1\uD788\uC2DC\uB294 \uC608\uC218\uB2D8\u300D\uACFC \u300C\uBE4C\uB77C\uB3C4 \uC55E\uC758 \uC608\uC218\uB2D8\u300D\uC785\uB2C8\uB2E4. \u300C\uC7A1\uD788\uC2DC\uB294 \uC608\uC218\uB2D8\u300D\uC744 \uADF8\uB9B0, \uC774\uB984\uC774 \uC804\uD574\uC9C0\uC9C0 \uC54A\uB294 \uD654\uAC00\uB97C \uC774 \uADF8\uB9BC\uC5D0\uC11C \uB530 \u300C\uC7A1\uD788\uC2EC\uC758 \uD654\uAC00\u300D\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4.",img:"upNat"}],["nt2",{t:"\uC2E0\uC57D\uC131\uACBD: \uC218\uB09C",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 3\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC131\uC804 \uBD09\uD5CC\u300D\uACFC \u300C\uC774\uC9D1\uD2B8 \uD53C\uC2E0\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uAC08\uBC14\uB9AC\uC544\uB85C \uAC00\uB294 \uAE38\u300D\uACFC \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC785\uB2C8\uB2E4. \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC740 \uC61B \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC870\uB97C \uC785\uD78C \uAC83\uC774\uACE0, \uB098\uBA38\uC9C0\uB294 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"upCru"}],["nt3",{t:"\uC2E0\uC57D\uC131\uACBD: \uC560\uB3C4\uC640 \uBD80\uD65C",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 4\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC131\uC804\uC5D0\uC11C \uD559\uC790\uB4E4\uACFC \uD1A0\uB860\uD558\uC2DC\uB294 \uC608\uC218\uB2D8\u300D\uACFC \u300C\uC138\uB840\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC560\uB3C4\u300D\uC640 \u300C\uBB34\uB364\uC744 \uCC3E\uC740 \uC5EC\uC778\uB4E4\u300D\uC785\uB2C8\uB2E4. \u300C\uC560\uB3C4\u300D\uB294 \uC80A\uC740 \uC870\uD1A0\uC758 \uC19C\uC528\uB85C \uBCF4\uB294 \uC774\uAC00 \uB9CE\uC2B5\uB2C8\uB2E4. \uD751\uBC31 \uC0AC\uC9C4\uC5D0\uC11C \uC628 \uC7A5\uBA74\uC758 \uC0C9\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4.",img:"lament"}],["rose",{t:"\uC7A5\uBBF8\uCC3D\uACFC \uC815\uBA74 \uC548\uCABD \uBCBD",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC785\uAD6C \uC704",d:"\uC7A5\uBBF8\uCC3D \uC67C\uCABD\uC5D0 \u300C\uC131\uB839 \uAC15\uB9BC\u300D\uACFC \uBC14\uC624\uB85C \uC0AC\uB3C4, \uC624\uB978\uCABD\uC5D0 \u300C\uC8FC\uB2D8 \uC2B9\uCC9C\u300D\uACFC \uBCA0\uB4DC\uB85C \uC0AC\uB3C4\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uBB38 \uC704\uC5D0\uB294 \uC544\uAE30\uB97C \uC548\uACE0 \uC6C3\uC73C\uC2DC\uB294 \uC131\uBAA8 \uB9C8\uB9AC\uC544\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC131\uBAA8 \uC591\uC606\uC758 \uC791\uC740 \uC6D0 \uC548\uC5D0\uB294 \uCC9C\uC0AC\uAC00 \uD55C \uBD84\uC529 \uC788\uC2B5\uB2C8\uB2E4. \uC7A5\uBBF8\uCC3D\uC740 \uAC00\uC6B4\uB370 \uC5F4\uB450 \uC78E, \uBCC4 \uBAA8\uC591 \uC5F4\uB124 \uAC1C, \uBC14\uAE65\uC758 \uAE34 \uC0B4\uB85C \uC774\uB8E8\uC5B4\uC838 \uC788\uACE0, \uC5EC\uAE30\uC11C\uB294 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4.",img:"tMad"}],["evang",{t:"\uB124 \uBCF5\uC74C\uC0AC\uAC00\uC758 \uCC9C\uC7A5",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC911\uC559 \uC81C\uB300 \uC704",d:"\uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uB124 \uBCF5\uC74C\uC0AC\uAC00\uC785\uB2C8\uB2E4. 1997\uB144 9\uC6D4 26\uC77C \uC9C0\uC9C4 \uB54C \uB9C8\uD0DC\uC624 \uBD80\uBD84\uC774 \uBB34\uB108\uC838 \uB0B4\uB838\uACE0, \uC218\uB9CE\uC740 \uC870\uAC01\uC744 \uB9DE\uCD94\uB294 \uBCF5\uC6D0 \uC791\uC5C5\uC774 \uC774\uC5B4\uC84C\uC2B5\uB2C8\uB2E4.",img:"vEvang"}],["cimcru",{t:"\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC548\uB8CC\uC758 \uD770\uC0C9 \uB0A9\uC774 \uC0B0\uD654\uD574 \uBC1D\uC740 \uACF3\uC774 \uAC80\uAC8C \uBC14\uB00C\uC5B4, \uC9C0\uAE08\uC740 \uC0AC\uC9C4\uC758 \uC74C\uD654\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uC544\uB798\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC5CE\uB4DC\uB824 \uC788\uC2B5\uB2C8\uB2E4.",img:"cimcru"}],["patmos",{t:"\uD30C\uD2B8\uBAA8\uC2A4\uC758 \uC694\uD55C",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC694\uD55C \uBB35\uC2DC\uB85D \uC5F0\uC791\uC758 \uD55C \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC12C\uC5D0 \uC549\uC740 \uC694\uD55C\uC5D0\uAC8C \uCC9C\uC0AC\uAC00 \uD658\uC2DC\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4.",img:"patmos"}],["altU",{t:"\uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300",s:"1253\uB144 \uCD95\uC131",d:"\uC778\uB178\uCCB8\uC2DC\uC624 4\uC138\uAC00 \uCD95\uC131\uD558\uC5EC \uC131\uBAA8 \uB9C8\uB9AC\uC544\uAED8 \uBD09\uD5CC\uD55C \uC81C\uB300\uC785\uB2C8\uB2E4. \uC2E0\uC790\uC11D \uCABD\uACFC \uC81C\uB300 \uB4A4\uCABD \uBAA8\uB450\uC5D0\uC11C \uBBF8\uC0AC\uB97C \uB4DC\uB9B4 \uC218 \uC788\uB294 \uAD50\uD669 \uC81C\uB300\uC774\uBA70, 1898\uB144\uC5D0 \uC9C0\uAE08 \uC790\uB9AC\uB85C \uC55E\uB2F9\uACA8\uC84C\uC2B5\uB2C8\uB2E4. \uC55E\uB4A4\uAC00 \uC0C9 \uB3CC\uC744 \uC9DC \uB9DE\uCD98 \uCF54\uC2A4\uB9C8\uD2F0 \uC7A5\uC2DD\uC73C\uB85C \uB36E\uC5EC \uC788\uC2B5\uB2C8\uB2E4."}],["cathedra",{t:"\uAD50\uD669\uC88C",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC81C\uB300 \uB4A4\uCABD \uD55C\uAC00\uC6B4\uB370",d:"\uBD89\uC740 \uB300\uB9AC\uC11D \uAE30\uB465 \uB450 \uAC1C\uAC00 \uC0BC\uAC01 \uC9C0\uBD95\uC744 \uBC1B\uCE69\uB2C8\uB2E4. \uD314\uAC78\uC774\uC5D0\uB294 \uC0AC\uC790\uAC00, \uBC1B\uCE68\uC5D0\uB294 \uC2DC\uD3B8 91\uD3B8\uC758 \uB3C5\uC0AC\uC640 \uC0AC\uC790\uC640 \uC6A9\uC774 \uC0C8\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC591\uC606 \uC704\uC758 \uB450 \uC6D0\uC5D0\uB294 \uAC70\uB8E9\uD55C \uAD50\uD669\uB4E4\uC774 \uADF8\uB824\uC838 \uC788\uB294\uB370, \uC5EC\uAE30\uC11C\uB294 \uC5BC\uAD74\uC744 \uBE44\uC6CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4."}],["coro",{t:"\uB098\uBB34 \uC131\uAC00\uB300\uC11D",s:"\uB3C4\uBA54\uB2C8\uCF54 \uC778\uB514\uBE44\uB2C8 \xB7 1501\uB144 \uC644\uC131",d:"\uC81C\uB300 \uB4A4\uCABD\uACFC \uC591\uCABD \uB0A0\uAC1C\uB97C \uB450\uB974\uB294 \uBC31\uC5EC \uC11D\uC758 \uD638\uB450\uB098\uBB34 \uC131\uAC00\uB300\uC11D\uC785\uB2C8\uB2E4. \uC0C9\uC774 \uB2E4\uB978 \uB098\uBB34\uB97C \uC9DC \uB9DE\uCD98 \uC0C1\uAC10\uC73C\uB85C \uD504\uB780\uCE58\uC2A4\uCE78 \uC778\uBB3C\uB4E4\uACFC \uBB38\uC774 \uC5F4\uB9B0 \uCC45\uC7A5 \uB4F1\uC744 \uC0C8\uACBC\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uBAA8\uC591\uC744 \uB2E8\uC21C\uD558\uAC8C \uC62E\uACBC\uC2B5\uB2C8\uB2E4."}],["apTransito",{t:"\uC131\uBAA8\uC640 \uC0AC\uB3C4\uB4E4\uC758 \uC791\uBCC4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD",d:"\uCE68\uC0C1\uC5D0 \uB204\uC6B0\uC2E0 \uC131\uBAA8 \uB9C8\uB9AC\uC544 \uACC1\uC5D0 \uC0AC\uB3C4\uB4E4\uC774 \uBAA8\uC5EC \uC791\uBCC4\uD569\uB2C8\uB2E4. \uBB3C\uAC10\uC774 \uBC14\uB798\uACE0 \uB5A8\uC5B4\uC838 \uC724\uACFD\uB9CC \uB0A8\uC740 \uACF3\uC774 \uB9CE\uC2B5\uB2C8\uB2E4.",img:"apTransito"}],["apDormitio",{t:"\uC131\uBAA8\uC758 \uC784\uC885",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD, \uAD50\uD669\uC88C \uC67C\uCABD",d:"\uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uC131\uBAA8\uC758 \uC601\uD63C\uC744 \uBC1B\uC73C\uB7EC \uC624\uC2ED\uB2C8\uB2E4. \uB458\uB808\uC5D0 \uCC9C\uC0AC\uC640 \uC131\uC778\uB4E4\uC774 \uB298\uC5B4\uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"apDormitio"}],["apAssunta",{t:"\uC131\uBAA8 \uC2B9\uCC9C",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD, \uAD50\uD669\uC88C \uC624\uB978\uCABD",d:"\uCC9C\uC0AC\uB4E4\uC774 \uBC1B\uB4DC\uB294 \uBE5B \uBB34\uB9AC \uC548\uC5D0\uC11C \uC131\uBAA8\uAED8\uC11C \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC5B4\uAE68\uC5D0 \uBA38\uB9AC\uB97C \uAE30\uB300\uC2ED\uB2C8\uB2E4.",img:"apAssunta"}],["apGloria",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC640 \uC131\uBAA8\uC758 \uC601\uAD11",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD",d:"\uADF8\uB9AC\uC2A4\uB3C4\uC640 \uB098\uB780\uD788 \uC625\uC88C\uC5D0 \uC549\uC73C\uC2E0 \uC131\uBAA8\uAED8\uC11C \uC67C\uCABD\uC758 \uC791\uC740 \uD615\uC81C\uB4E4\uC744 \uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uB9E1\uAE30\uC2ED\uB2C8\uB2E4.",img:"apGloria"}],["trTro",{t:"\uC625\uC88C\uC758 \uD658\uC2DC",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC694\uD55C \uBB35\uC2DC\uB85D\uC758 \uCCAB \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC77C\uACF1 \uBD09\uC778\uC758 \uCC45\uC774 \uB193\uC778 \uC625\uC88C\uB97C \uD0C0\uC6D0 \uBE5B\uC774 \uAC10\uC2F8\uACE0, \uCC9C\uC0AC\uC640 \uC131\uC778\uB4E4\uC774 \uADF8 \uB458\uB808\uB97C \uAC00\uB4DD \uBA54\uC6C1\uB2C8\uB2E4.",img:"trTro"}],["trAng",{t:"\uB124 \uBAA8\uD241\uC774\uC758 \uCC9C\uC0AC\uB4E4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC694\uD55C \uBB35\uC2DC\uB85D 7\uC7A5\uC758 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uB124 \uCC9C\uC0AC\uAC00 \uB545\uC758 \uB124 \uBAA8\uD241\uC774\uC5D0 \uC11C\uC11C \uBC14\uB78C\uC744 \uBD99\uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uBCBD \uC138 \uC7A5\uBA74 \uAC00\uC6B4\uB370 \uD55C\uAC00\uC6B4\uB370\uC5D0 \uC788\uC2B5\uB2C8\uB2E4.",img:"trAngeli"}],["trCri",{t:"\uBB35\uC2DC\uB85D\uC758 \uADF8\uB9AC\uC2A4\uB3C4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC704\uCABD \uD0C0\uC6D0 \uBE5B \uC548\uC5D0 \uADF8\uB9AC\uC2A4\uB3C4\uAC00 \uC549\uC544 \uC788\uACE0, \uC67C\uCABD\uC758 \uCC9C\uC0AC\uB4E4\uC774 \uB098\uD314\uC744 \uBD91\uB2C8\uB2E4. \uADF8 \uC544\uB798 \uC81C\uB300 \uC55E\uC5D0 \uCC9C\uC0AC\uAC00 \uC788\uACE0, \uC0AC\uB78C\uB4E4\uC774 \uBB34\uB9AC \uC9C0\uC5B4 \uC6B0\uB7EC\uB7EC\uBD05\uB2C8\uB2E4.",img:"trCri"}],["trBab",{t:"\uBC14\uBE4C\uB860\uC758 \uBA78\uB9DD",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uAD50\uB9CC\uD55C \uB3C4\uC2DC\uAC00 \uBB34\uB108\uC838 \uB0B4\uB9BD\uB2C8\uB2E4. \uAE30\uC6B8\uC5B4\uC9C4 \uC9D1\uB4E4\uACFC \uC5F4\uB9B0 \uC131\uBB38, \uADF8 \uC55E\uC5D0 \uB098\uC628 \uC9D0\uC2B9\uB4E4\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uC758 \uD770 \uBD80\uBD84\uC740 \uADF8\uB9BC\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC00 \uBCBD\uB3CC\uC774 \uB4DC\uB7EC\uB09C \uC790\uB9AC\uC785\uB2C8\uB2E4.",img:"trBab"}],["trPie",{t:"\uBCA0\uB4DC\uB85C\uAC00 \uB2E4\uB9AC \uC800\uB294 \uC774\uB97C \uACE0\uCE58\uB2E4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC131\uC804 \uBB38 \uC55E\uC5D0\uC11C \uAD6C\uAC78\uD558\uB358 \uC774\uB97C \uBCA0\uB4DC\uB85C\uAC00 \uC190\uC7A1\uC544 \uC77C\uC73C\uD0B5\uB2C8\uB2E4. \uC0AC\uB3C4\uD589\uC804 3\uC7A5\uC758 \uC774\uC57C\uAE30\uC785\uB2C8\uB2E4. \uB4A4\uC5D0\uB294 \uB465\uADFC \uC9C0\uBD95\uC758 \uC131\uC804\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"trPsto"}],["trMir",{t:"\uBCA0\uB4DC\uB85C\uAC00 \uBCD1\uB4E0 \uC774\uB4E4\uC744 \uACE0\uCE58\uB2E4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uBCA0\uB4DC\uB85C\uAC00 \uBCD1\uC790\uC640 \uB9C8\uADC0 \uB4E4\uB9B0 \uC774\uB4E4\uC5D0\uAC8C \uC190\uC744 \uBED7\uC2B5\uB2C8\uB2E4. \uAE30\uB465\uC774 \uBE44\uD2C0\uB9B0 \uB2EB\uC9D1 \uC606\uC73C\uB85C \uCAD3\uACA8\uB09C \uB9C8\uADC0\uB4E4\uC774 \uB0A0\uC544\uAC11\uB2C8\uB2E4.",img:"trPmir"}],["trSim",{t:"\uC2DC\uBAAC \uB9C8\uAD6C\uC2A4\uC758 \uCD94\uB77D",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uD558\uB298\uC744 \uB0A0\uC544 \uBCF4\uC774\uB824\uACE0 \uB098\uBB34 \uD0D1\uC5D0\uC11C \uB6F0\uC5B4\uC624\uB978 \uB9C8\uC220\uC0AC \uC2DC\uBAAC\uC744 \uB9C8\uADC0\uB4E4\uC774 \uB5A0\uBC1B\uCE69\uB2C8\uB2E4. \uC544\uB798\uC5D0\uC11C \uBCA0\uB4DC\uB85C\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uAE30\uB3C4\uD558\uACE0, \uACC1\uC5D0 \uBC14\uC624\uB85C\uAC00 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uC131\uACBD\uC5D0 \uC5C6\uB294 \uC61B \uC804\uC2B9\uC785\uB2C8\uB2E4.",img:"trSim"}],["trPau",{t:"\uBC14\uC624\uB85C\uC758 \uC21C\uAD50",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC0B0\uACFC \uC0B0 \uC0AC\uC774\uC5D0\uC11C \uBCD1\uC0AC\uB4E4\uC774 \uBC14\uC624\uB85C\uB97C \uCC98\uD615\uD558\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC544\uB798\uCABD\uC740 \uBB3C\uAC10\uC774 \uB9CE\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC14\uC2B5\uB2C8\uB2E4.",img:"trPau"}],["cruR",{t:"\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uB9DE\uC740\uD3B8 \uC67C\uCABD \uB0A0\uAC1C\uC758 \uC2ED\uC790\uAC00\uD615\uACFC \uC9DD\uC744 \uC774\uB8F9\uB2C8\uB2E4. \uB450 \uADF8\uB9BC\uC740 \uC800\uB9C8\uB2E4 \uC791\uC740 \uC81C\uB300 \uB4A4 \uBCBD\uC744 \uAC00\uB4DD \uCC44\uC6C1\uB2C8\uB2E4. \uC2AC\uD37C\uD558\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uD558\uB298\uC744 \uB0A0\uACE0, \uC2ED\uC790\uAC00 \uC544\uB798\uC5D0\uB294 \uCC3D\uACFC \uAC08\uB300\uB97C \uB4E0 \uC774\uB4E4\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"crcR"}],["logN",{t:"\uC0AC\uB3C4\uB4E4\uC758 \uD68C\uB791",s:"\uC54C\uD504\uC2A4 \uBD81\uCABD\uC5D0\uC11C \uC628 \uD654\uAC00 \xB7 1260\uB144\uB300 \uD6C4\uBC18 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uBCBD \uB450\uAED8 \uC548\uC5D0 \uB0B8 \uC881\uC740 \uD1B5\uB85C\uC5D0 \uC138 \uC78E \uC544\uCE58 \uC5EC\uC12F \uCE78\uC774 \uC788\uACE0, \uC548\uCABD \uBCBD\uC5D0 \uC0AC\uB3C4\uB4E4\uC774 \uC591\uCABD\uC5D0 \uC5EC\uC12F\uC529 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC704\uCABD\uC758 \uBFB0\uC871\uD55C \uBC15\uACF5\uACFC \uC6D0 \uC548\uC758 \uCC9C\uC0AC\uAE4C\uC9C0 \uD504\uB791\uC2A4 \uACE0\uB515 \uAC74\uCD95\uC744 \uBD93\uC73C\uB85C \uD749\uB0B4 \uB0C8\uC2B5\uB2C8\uB2E4. \uC0C1\uBD80\uC131\uB2F9\uC758 \uBCBD\uD654\uB294 \uC5EC\uAE30\uC11C \uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uADF8 \uC704\uB85C \uBB3C\uB7EC\uB09C \uBCBD\uC5D0\uB294 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBCC0\uBAA8\uC640 \uC625\uC88C\uC758 \uADF8\uB9AC\uC2A4\uB3C4\uAC00 \uC870\uAC01\uC870\uAC01 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."}],["logS",{t:"\uCC9C\uC0AC\uB4E4\uC758 \uD68C\uB791",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uC67C\uCABD \uD314\uC778 \uC774\uACF3\uC740 \uCC9C\uC0AC\uB4E4\uC5D0\uAC8C \uBC14\uCE5C \uACF5\uAC04\uC785\uB2C8\uB2E4. \uD68C\uB791 \uC548\uC5D0\uB294 \uB0A0\uAC1C\uB97C \uC811\uC740 \uCC9C\uC0AC\uB4E4\uC774 \uC11C \uC788\uACE0, \uC81C\uB300 \uCABD \uBCBD\uC5D0\uB294 \uADF8\uB824\uC9C4 \uC544\uCE58\uB9C8\uB2E4 \uBC18\uC2E0\uC758 \uCC9C\uC0AC\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uADF8 \uC704 \uBCBD\uC5D0\uB294 \uBBF8\uCE74\uC5D8 \uB300\uCC9C\uC0AC\uAC00 \uC6A9\uACFC \uC2F8\uC6B0\uB294 \uC7A5\uBA74\uC774 \uD76C\uBBF8\uD558\uAC8C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."}],["coroF",{t:"\uC131\uAC00\uB300\uC11D\uC758 \uC778\uBB3C \uC0C1\uAC10",s:"\uB3C4\uBA54\uB2C8\uCF54 \uC778\uB514\uBE44\uB2C8 \xB7 1501\uB144 \uC644\uC131",d:"\uC81C\uB300 \uCABD \uC790\uB9AC\uC758 \uB4F1\uD310\uC5D0\uB294 \uC0C9\uC774 \uB2E4\uB978 \uB098\uBB34\uB97C \uC9DC \uB9DE\uCD94\uC5B4 \uD504\uB780\uCE58\uC2A4\uCE78 \uC778\uBB3C\uB4E4\uC744 \uC0C8\uACBC\uC2B5\uB2C8\uB2E4. \uB05D\uBCBD \uC790\uB9AC\uC758 \uB4F1\uD310\uC740 \uBB34\uB2AC\uC640 \uBB38\uC0B4\uC785\uB2C8\uB2E4. \uC5EC\uAE30 \uBCF4\uC774\uB294 \uC5EC\uC12F \uC778\uBB3C\uC740 \uBD84\uC704\uAE30\uB9CC \uC62E\uAE34 \uAC83\uC73C\uB85C, \uC2E4\uC81C \uC5B4\uB290 \uBD84\uC758 \uCD08\uC0C1\uC740 \uC544\uB2D9\uB2C8\uB2E4."}],["trCro",{t:"\uBCA0\uB4DC\uB85C \uC0AC\uB3C4\uC758 \uC21C\uAD50",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uBCA0\uB4DC\uB85C\uAC00 \uAC70\uAFB8\uB85C \uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD799\uB2C8\uB2E4. \uC591\uC606\uC758 \uBFB0\uC871\uD55C \uAC74\uBB3C\uC740 \uB85C\uB9C8\uB97C \uB098\uD0C0\uB0C5\uB2C8\uB2E4.",img:"trPcro"}],["altL",{t:"\uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \uBC14\uB85C \uC704 \xB7 1253\uB144 \uCD95\uC131",d:"\uC791\uC740 \uAE30\uB465\uC774 \uBC1B\uCE58\uB294 \uC138\uC78E \uC544\uCE58\uAC00 \uC18D\uC758 \uB124\uBAA8\uB09C \uB3CC\uC744 \uB450\uB985\uB2C8\uB2E4. \uC544\uCE58 \uC704\uB294 \uCF54\uC2A4\uB9C8\uD2F0 \uBAA8\uC790\uC774\uD06C\uB85C \uAFB8\uBA84\uACE0, \uC544\uCE58\uB9C8\uB2E4 \uD478\uB978 \uC720\uB9AC \uB4F1\uC774 \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uB2E8 \uC55E\uC758 \uC791\uC740 \uCC3D\uC0B4\uC740 \uC608\uBD80\uD130 \uBB34\uB364\uC5D0 \uB4F1\uBD88\uC744 \uBC1D\uD788\uB358 \uAD6C\uBA4D\uC785\uB2C8\uB2E4."}],["sermei",{t:"\uCD5C\uD6C4\uC758 \uC2EC\uD310",s:"\uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774 \xB7 1623\uB144",d:"\uD558\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD\uC758 \uB465\uADFC \uCC9C\uC7A5\uC744 \uB36E\uC740 \uBCBD\uD654\uC785\uB2C8\uB2E4. \uBBF8\uC644\uC131\uC73C\uB85C \uB0A8\uC544 \uC788\uB358 14\uC138\uAE30 \uCD08\uC758 \uBCBD\uD654 \uC790\uB9AC\uC5D0 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uBD80\uD65C\uD558\uC2E0 \uADF8\uB9AC\uC2A4\uB3C4 \uC544\uB798\uB85C \uB098\uD314 \uBD80\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uC788\uACE0, \uC67C\uCABD\uC5D0\uB294 \uAD6C\uC6D0\uBC1B\uC740 \uC774\uB4E4\uC774, \uC624\uB978\uCABD\uC5D0\uB294 \uBC8C\uBC1B\uB294 \uC774\uB4E4\uC774 \uBCF4\uC785\uB2C8\uB2E4.",img:"sermei"}],["coroL",{t:"\uD558\uBD80\uC131\uB2F9 \uC131\uAC00\uB300\uC11D",s:"1471\uB144",d:"\uC81C\uB300 \uB4A4\uB97C \uBC18\uC6D0\uC73C\uB85C \uB450\uB978 \uB098\uBB34 \uC131\uAC00\uB300\uC11D\uC785\uB2C8\uB2E4. \uC790\uB9AC\uB9C8\uB2E4 \uC78E \uBB34\uB2AC\uB97C \uC0C8\uAE34 \uB124\uBAA8 \uD310\uC774 \uBD99\uC5B4 \uC788\uACE0, \uC591 \uB05D \uD310\uC5D0\uB294 \uAF43\uBCD1\uACFC \uC7A5\uBBF8\uCC3D \uBB34\uB2AC\uAC00 \uC788\uC2B5\uB2C8\uB2E4."}],["crossL",{t:"\uCC44\uC0C9 \uC2ED\uC790\uAC00",s:"\uD558\uBD80\uC131\uB2F9 \uC81C\uB300 \uC704",d:"\uC81C\uB300 \uB4A4 \uC544\uCE58\uC5D0 \uB9E4\uB2EC\uB9B0 \uCC44\uC0C9 \uB098\uBB34 \uC2ED\uC790\uAC00\uC785\uB2C8\uB2E4. \uB9CC\uB4E0 \uC774\uC640 \uC2DC\uAE30\uB294 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."}],["vele",{t:"\uB124 \uD3ED\uC758 \uCC9C\uC7A5\uD654",s:"\uC21C\uB840\uC790\uC758 \uC774\uC57C\uAE30 \xB7 \uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300 \uC704",d:`\uCCAD\uBE48, \uC815\uACB0, \uC21C\uBA85\uC758 \uC6B0\uC758\uD654\uC640 \u300C\uC601\uAD11\uC758 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\u300D\uC785\uB2C8\uB2E4. \uC870\uD1A0 \uACF5\uBC29\uACFC \uADF8 \uC8FC\uBCC0 \uD654\uAC00\uC758 \uC791\uD488\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uC138 \uD3ED\uC740 \uC800\uB9C8\uB2E4 \uAC00\uC6B4\uB370\uC5D0 \uB355\uC744 \uB450\uACE0, \uD55C\uCABD\uC5D0\uB294 \uADF8 \uB355\uC744 \uB530\uB974\uB294 \uC774\uB4E4\uC744, \uB2E4\uB978 \uCABD\uC5D0\uB294 \uBB3C\uB7EC\uB098\uB294 \uC545\uC2B5\uC744 \uADF8\uB838\uC2B5\uB2C8\uB2E4.
\xB7 \uCCAD\uBE48(\uC2E0\uC790\uC11D \uCABD): \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \u300C\uAC00\uB09C \uBD80\uC778\u300D\uC758 \uD63C\uC778\uC744 \uB9FA\uC5B4 \uC8FC\uC2ED\uB2C8\uB2E4. \uD55C\uCABD\uC5D0\uC11C\uB294 \uC80A\uC740\uC774\uAC00 \uAC70\uC9C0\uC5D0\uAC8C \uAC89\uC637\uC744 \uC8FC\uACE0, \uB2E4\uB978 \uCABD \uC0AC\uB78C\uB4E4\uC740 \uAC00\uB09C\uC744 \uBE44\uC6C3\uC2B5\uB2C8\uB2E4.
\xB7 \uC815\uACB0(\uC624\uB978\uCABD): \uC0C1\uC544\uD0D1 \uC548\uC5D0 \uC80A\uC740 \uC5EC\uC778\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC55E\uC5D0\uC11C\uB294 \uD55C \uC0AC\uB78C\uC774 \uC138\uB840\uB97C \uBC1B\uACE0, \u300C\uCC38\uD68C\u300D\uAC00 \uC545\uC2B5\uC744 \uCAD3\uC544\uB0C5\uB2C8\uB2E4.
\xB7 \uC21C\uBA85(\uC67C\uCABD): \uB0A0\uAC1C \uB2EC\uB9B0 \uC218\uC0AC\uAC00 \uBB34\uB98E \uAFC7\uC740 \uD615\uC81C\uC5D0\uAC8C \uBA4D\uC5D0\uB97C \uBA54\uC5B4 \uC90D\uB2C8\uB2E4. \uAD50\uB9CC\uC744 \uB73B\uD558\uB294 \uBC18\uC778\uBC18\uB9C8\uB294 \uB2EC\uC544\uB0A9\uB2C8\uB2E4.
\xB7 \uC601\uAD11(\uC81C\uB300 \uB4A4\uCABD): \uAE08\uBE5B \uC637\uC744 \uC785\uACE0 \uC625\uC88C\uC5D0 \uC549\uC740 \uD504\uB780\uCE58\uC2A4\uCF54 \uB458\uB808\uC5D0\uC11C \uCC9C\uC0AC\uB4E4\uC774 \uCDA4\uCD94\uACE0 \uB178\uB798\uD569\uB2C8\uB2E4. \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 \uC774\uB54C\uB3C4 \uC131\uC778\uC774 \uB9E8\uBC1C\uC778 \uAC83\uC744 \uB208\uC5EC\uACA8\uBCF4\uB77C\uACE0 \uD569\uB2C8\uB2E4.`,img:"poverty"}],["nicola",{t:"\uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C \uB05D \xB7 1300\uB144 \uBB34\uB835",d:`4\uC138\uAE30 \uBBF8\uB77C\uC758 \uC8FC\uAD50 \uC131 \uB2C8\uCF5C\uB77C\uC624\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uB0A8\uBAB0\uB798 \uAC00\uB09C\uD55C \uC774\uB97C \uB3C4\uC6B4 \uBD84\uC73C\uB85C, \uC0B0\uD0C0\uD074\uB85C\uC2A4 \uC774\uC57C\uAE30\uC758 \uBFCC\uB9AC\uAC00 \uB418\uC5C8\uC2B5\uB2C8\uB2E4.

\uB098\uD3F4\uB808\uC624\uB124 \uC624\uB974\uC2DC\uB2C8 \uCD94\uAE30\uACBD\uC774 \uB9D0\uC744 \uD0C0\uB2E4 \uC0AC\uACE0\uB85C \uC77C\uCC0D \uC138\uC0C1\uC744 \uB5A0\uB09C \uB3D9\uC0DD \uC794 \uAC00\uC5D0\uD0C0\uB178\uB97C \uC704\uD574 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uC815\uBA74 \uBCBD\uAC10\uC5D0\uB294 \uB450 \uCC9C\uC0AC\uAC00 \uC7A5\uB9C9\uC744 \uAC77\uACE0, \uADF8 \uC548\uC5D0 \uC794 \uAC00\uC5D0\uD0C0\uB178\uAC00 \uB204\uC6CC \uC788\uC2B5\uB2C8\uB2E4. \uBB34\uB364 \uC704 \uADF8\uB9BC\uC740 \uC131 \uB2C8\uCF5C\uB77C\uC624\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54 \uC0AC\uC774\uC758 \uC131\uBAA8\uC790\uC785\uB2C8\uB2E4.

\uBCBD\uC5D0\uB294 \uB2C8\uCF5C\uB77C\uC624\uC758 \uC0DD\uC560\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC870\uD1A0\uC640 \uD568\uAED8 \uC77C\uD558\uB358 \uD654\uAC00\uB4E4\uC758 \uC19C\uC528\uB85C \uBD05\uB2C8\uB2E4. \uAC00\uC6B4\uB370 \uC904\uC740 \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC774\uACE0, \uC138 \uD3ED\uC740 \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC744 \uC785\uD614\uC2B5\uB2C8\uB2E4. \uB098\uBA38\uC9C0\uB294 \uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC\uC785\uB2C8\uB2E4.`}],["reliq",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC720\uBB3C",s:"\uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uC548 \uC9C4\uC5F4\uC7A5",d:"\uAC00\uC6B4\uB370\uC5D0\uB294 \uC131\uC778\uC774 \uC785\uB358 \uAE30\uC6B4 \uC218\uB3C4\uBCF5\uC774 \uD3BC\uCCD0\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uB458\uB808\uC5D0\uB294 1223\uB144 \uD638\uB178\uB9AC\uC624 3\uC138 \uAD50\uD669\uC774 \uC778\uC900\uD55C \uD68C\uCE59, \uB77C \uBCA0\uB974\uB098\uC5D0\uC11C \uB808\uC624 \uD615\uC81C\uC5D0\uAC8C \uC368 \uC900 \uAC15\uBCF5 \uCABD\uC9C0, \uD074\uB77C\uB77C\uAC00 \uB9CC\uB4E4\uC5C8\uB2E4\uB294 \uC2E0\uBC1C, \uC606\uAD6C\uB9AC \uC0C1\uCC98\uC5D0 \uB300\uC5C8\uB358 \uAC00\uC8FD, \uC57C\uACE0\uBC14 \uBD80\uC778\uC758 \uC218\uAC74, \uC774\uC9D1\uD2B8 \uC220\uD0C4\uC5D0\uAC8C \uBC1B\uC558\uB2E4\uB294 \uC0C1\uC544 \uBFD4\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBD80\uC778\uC774 \uB9CC\uB4E0 \uC218\uAC74 \uB450 \uC7A5 \uAC00\uC6B4\uB370 \uD558\uB098\uB294 \uC784\uC885 \uB54C \uC131\uC778\uC758 \uB540\uC744 \uB2E6\uC544 \uB4DC\uB9B0 \uAC83\uC774\uB77C\uACE0 \uC804\uD569\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uC774 \uC720\uBB3C\uB4E4\uC774 \uC218\uB3C4\uC6D0 \uD68C\uC758\uC2E4\uC5D0 \uC788\uB2E4\uACE0 \uC801\uC5C8\uACE0, 2022\uB144 \uC0AC\uC9C4\uC5D0\uB294 \uC774 \uACBD\uB2F9\uC5D0 \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uBA87 \uAC00\uC9C0\uB9CC \uB2E8\uC21C\uD558\uAC8C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4."}],["sgiov",{t:"\uC138\uB840\uC790 \uC131 \uC694\uD55C \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C \uB05D \xB7 14\uC138\uAE30 \uCD08",d:`\uC608\uC218\uB2D8\uAED8 \uC138\uB840\uB97C \uBCA0\uD47C \uC131 \uC694\uD55C\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uB098\uD3F4\uB808\uC624\uB124 \uC624\uB974\uC2DC\uB2C8 \uCD94\uAE30\uACBD\uC774 \uC790\uAE30 \uBB34\uB364\uC73C\uB85C \uB9C8\uB828\uD588\uC9C0\uB9CC, \uB4A4\uC5D0 \uB85C\uB9C8\uC5D0 \uBB3B\uD600 \uBB34\uB364\uC740 \uBE48 \uCC44\uB85C \uB0A8\uC558\uC2B5\uB2C8\uB2E4.

\uC81C\uB300 \uC704\uC758 \uC138 \uD3ED \uADF8\uB9BC\uC740 \uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0\uAC00 \uADF8\uB9B0 \uC131\uBAA8\uC790\uC640 \uC138\uB840\uC790 \uC694\uD55C, \uD504\uB780\uCE58\uC2A4\uCF54\uC785\uB2C8\uB2E4. \uADF8 \uC544\uB798 \uCCAD\uB3D9 \uBB38 \uC548\uC5D0\uB294 \uC131\uBAA8\uB2D8\uC758 \uBA38\uB9BF\uC218\uAC74\uC73C\uB85C \uC804\uD574 \uC624\uB294 \uC720\uBB3C\uC774 \uC788\uACE0, 8\uC6D4 15\uC77C\uC5D0 \uACF5\uAC1C\uD569\uB2C8\uB2E4.

\uC2E4\uC81C\uB85C\uB294 \uB098\uBB34 \uAC00\uB85C\uB9C9\uC774\uAC00 \uC785\uAD6C\uB97C \uB9C9\uC9C0\uB9CC, \uC5EC\uAE30\uC11C\uB294 \uB4E4\uC5B4\uAC00 \uBCFC \uC218 \uC788\uAC8C \uAC00\uC6B4\uB370\uB97C \uC5F4\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4.`,img:"lmtrip"}],["maesta",{t:"\uC131\uBAA8\uC790\uC640 \uB124 \uCC9C\uC0AC, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC624\uB978\uCABD\uC5D0 \uC120 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBAA8\uC2B5\uC740 \uC131\uC778\uC744 \uADF8\uB9B0 \uAC00\uC7A5 \uC720\uBA85\uD55C \uCD08\uC0C1 \uAC00\uC6B4\uB370 \uD558\uB098\uC785\uB2C8\uB2E4. \uC774 \uADF8\uB9BC \uC544\uB798\uC5D0\uB294 \uCD08\uAE30 \uB3D9\uB8CC \uB2E4\uC12F \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uC774 \uADF8\uB824\uC838 \uC788\uACE0, \uADF8 \uBC11\uC5D0 \uC720\uD574\uAC00 \uBAA8\uC154\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uD038\uD0C0\uBC1C\uB808\uC758 \uBCA0\uB974\uB098\uB974\uB3C4, \uC2E4\uBCA0\uC2A4\uD2B8\uB85C, \uC601\uAD6D \uC0AC\uB78C \uAD74\uB9AC\uC5D8\uBAA8, \uC5D8\uB808\uD1A0, \uBC1C\uB80C\uD2F0\uB178\uB77C\uACE0 \uC801\uC2B5\uB2C8\uB2E4. \uBC1C\uB80C\uD2F0\uB178\uAC00 \uB204\uAD6C\uC778\uC9C0\uB294 \uBD84\uBA85\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC1E0\uCC3D\uC0B4 \uC548\uCABD\uC774 \uADF8 \uC790\uB9AC\uC785\uB2C8\uB2E4.",img:"maesta"}],["msaints",{t:"\uB2E4\uC12F \uC131\uC778",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC2DC\uC5D0\uB098 \uD654\uAC00 \uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8\uAC00 \uC12C\uC138\uD55C \uAE08\uBE5B \uD6C4\uAD11\uACFC \uD568\uAED8 \uC131\uC778\uB4E4\uC744 \uB098\uB780\uD788 \uADF8\uB838\uC2B5\uB2C8\uB2E4.",img:"msaints"}],["youth",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC5B4\uB9B0 \uC2DC\uC808",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C \uCC9C\uC7A5",d:"\uC2E0\uC790\uC11D \uCABD \uB9E8 \uC704\uC5D0 \uBC29\uBB38\uACFC \uD0C4\uC0DD, \uADF8 \uC544\uB798\uC5D0 \uB3D9\uBC29 \uBC15\uC0AC\uC758 \uACBD\uBC30\uC640 \uC131\uC804 \uBD09\uD5CC\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uCABD\uC73C\uB85C \uB118\uC5B4\uAC00\uBA74 \uB9E8 \uC704\uC5D0 \uC774\uC9D1\uD2B8 \uD53C\uB09C\uACFC \uBB34\uC8C4\uD55C \uC544\uAE30\uB4E4\uC758 \uC8FD\uC74C, \uADF8 \uC544\uB798\uC5D0 \uC131\uC804\uC5D0\uC11C\uC758 \uD1A0\uB860\uACFC \uC9D1\uC73C\uB85C \uB3CC\uC544\uC634\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",img:"nativity"}],["fchild",{t:"\uD0D1\uC5D0\uC11C \uB5A8\uC5B4\uC9C4 \uC544\uC774",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uB85C\uB9C8\uC758 \uC2A4\uD53C\uB2C8 \uC9D1\uC548 \uD0D1\uC5D0\uC11C \uD55C \uC544\uC774\uAC00 \uB5A8\uC5B4\uC84C\uC9C0\uB9CC, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uB3C4\uC6C0\uC73C\uB85C \uB2E4\uCE58\uC9C0 \uC54A\uACE0 \uC0B4\uC544\uB0AC\uB2E4\uB294 \uAE30\uC801\uC785\uB2C8\uB2E4. \uD558\uB298\uC5D0\uC11C \uCC9C\uC0AC\uAC00 \uB0B4\uB824\uC640 \uC544\uC774\uB97C \uBC1B\uCE58\uACE0, \uC544\uB798\uC5D0\uC11C\uB294 \uC0AC\uB78C\uB4E4\uC774 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uAC10\uC0AC\uD569\uB2C8\uB2E4. \uC0AC\uC9C4\uC5D0\uC11C \uB3C5\uC11C\uB300\uC5D0 \uAC00\uB824\uC9C4 \uC67C\uCABD \uC544\uB798 \uAD6C\uC11D\uC740 \uD750\uB9AC\uAC8C \uBA54\uC6E0\uC2B5\uB2C8\uB2E4.",img:"fchild"}],["sessa",{t:"\uC218\uC5D0\uC0AC \uC18C\uB144\uC758 \uC8FD\uC74C\uACFC \uB418\uC0B4\uC544\uB0A8",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C \uB05D\uBCBD",d:"\uC218\uC5D0\uC0AC\uC5D0\uC11C \uC9D1\uC774 \uBB34\uB108\uC838 \uD55C \uC18C\uB144\uC774 \uC8FD\uC790, \uC5B4\uBA38\uB2C8\uAC00 \uD504\uB780\uCE58\uC2A4\uCF54\uC5D0\uAC8C \uB9E4\uB2EC\uB824 \uAE30\uB3C4\uD569\uB2C8\uB2E4. \uC81C\uB300 \uCABD \uADF8\uB9BC\uC740 \uBB34\uB108\uC9C4 \uC9D1\uC5D0\uC11C \uC544\uC774\uB97C \uAEBC\uB0B4 \uC2AC\uD37C\uD558\uB294 \uC7A5\uBA74\uC774\uACE0, \uC2E0\uC790\uC11D \uCABD \uADF8\uB9BC\uC740 \uC131\uC778\uC774 \uB098\uD0C0\uB098 \uC544\uC774\uAC00 \uB418\uC0B4\uC544\uB09C \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC131\uC778\uC774 \uC138\uC0C1\uC744 \uB5A0\uB09C \uB4A4\uC5D0 \uC77C\uC5B4\uB0AC\uB2E4\uACE0 \uC804\uD558\uB294 \uAE30\uC801\uC785\uB2C8\uB2E4.",img:"sesD"}],["annun",{t:"\uC218\uD0DC\uACE0\uC9C0 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uC785\uAD6C \uC704 \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC774 \uC790\uB9AC\uC5D0\uB294 \uC870\uD1A0 \uACF5\uBC29\uC774 \uADF8\uB9B0 \uC218\uD0DC\uACE0\uC9C0\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uCE58 \uC67C\uCABD\uC5D0\uC11C \uAC00\uBE0C\uB9AC\uC5D8 \uCC9C\uC0AC\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uC778\uC0AC\uD558\uACE0, \uC624\uB978\uCABD\uC5D0\uC11C \uB9C8\uB9AC\uC544\uAC00 \uC608\uC218\uB2D8\uC744 \uB0B3\uC73C\uB9AC\uB77C\uB294 \uC18C\uC2DD\uC744 \uB4E3\uC2B5\uB2C8\uB2E4.",img:"annun"}],["smad",{t:"\uC131\uBAA8\uC790\uC640 \uB450 \uC131\uC778 \uC655\uC871",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uAC00\uC6B4\uB370 \uC131\uBAA8\uC790\uB97C \uB450\uACE0 \uC655\uAD00\uC744 \uC4F4 \uB450 \uC131\uC778\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uB450 \uC0AC\uB78C\uC740 \uD5DD\uAC00\uB9AC\uC758 \uC2A4\uD14C\uD30C\uB178\uC640 \uB77C\uB514\uC2AC\uB77C\uC624\uB85C \uBD05\uB2C8\uB2E4. \uC606 \uB05D\uBCBD\uC758 \uC131\uC778\uB4E4\uACFC \uD55C \uBB36\uC74C\uC73C\uB85C \uADF8\uB9B0 \uC791\uD488\uC785\uB2C8\uB2E4.",img:"smad"}],["cben",{t:"\uCD95\uBCF5\uD558\uB294 \uADF8\uB9AC\uC2A4\uB3C4 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uC624\uB978\uCABD \uB0A0\uAC1C \uACC4\uB2E8 \uBB38 \uC704 \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC2E4\uC81C\uB85C\uB294 \uBB38 \uC704\uC758 \uBCBD\uAC10\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uBD89\uC740 \uC637\uC5D0 \uD478\uB978 \uAC89\uC637\uC744 \uB450\uB978 \uADF8\uB9AC\uC2A4\uB3C4\uAC00 \uCC45\uC744 \uB4E4\uACE0 \uCD95\uBCF5\uD569\uB2C8\uB2E4.",img:"cben"}],["fben",{t:"\uCD95\uBCF5\uD558\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uC67C\uCABD \uB0A0\uAC1C \uACC4\uB2E8 \uBB38 \uC704 \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC2E4\uC81C\uB85C\uB294 \uBB38 \uC704\uC758 \uBCBD\uAC10\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uAE08\uBE5B \uBC14\uD0D5\uC758 \uB465\uADFC \uD2C0 \uC548\uC5D0\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uCD95\uBCF5\uD569\uB2C8\uB2E4.",img:"fben"}],["fdeath",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uC8FD\uC74C (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uC624\uB978\uCABD \uB0A0\uAC1C \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC655\uAD00\uC744 \uC4F4 \uD574\uACE8\uC774 \uAD00 \uC55E\uC5D0 \uC11C \uC788\uACE0, \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD55C \uC190\uC73C\uB85C \uADF8 \uC8FD\uC74C\uC744 \uAC00\uB9AC\uD0B5\uB2C8\uB2E4. \uC655\uAD00\uC744 \uC4F4 \uC0AC\uB78C\uB3C4 \uC8FD\uC74C\uC744 \uD53C\uD558\uC9C0 \uBABB\uD55C\uB2E4\uB294 \uB73B\uC785\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \u300C\uD53C\uC870\uBB3C\uC758 \uB178\uB798\u300D\uC5D0\uC11C \uC8FD\uC74C\uC744 \uC790\uB9E4\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4.",img:"fdeath"}],["nicNew",{t:"\uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9\uC758 \uB2E4\uB978 \uC7A5\uBA74\uB4E4 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uC704\uC544\uB798 \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC5D0\uB294 \uC21C\uB840\uC790\uB4E4\uC774 \uBC14\uB2E4\uC5D0 \uB358\uC9C4 \uC545\uB9C8\uC758 \uAE30\uB984\uC774 \uBD88\uD0C0\uC624\uB974\uB294 \uC7A5\uBA74\uC774, \uC624\uB978\uCABD \uBCBD\uC5D0\uB294 \uB2C8\uCF5C\uB77C\uC624\uAC00 \uD558\uB298\uC5D0\uC11C \uB0A0\uC544\uC640 \uD3ED\uD48D\uC744 \uB9CC\uB09C \uC120\uC6D0\uB4E4\uC744 \uAD6C\uD558\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB354 \uC548\uCABD\uC5D0\uB294 \uB3C4\uB451\uB9DE\uC740 \uC720\uB2E4\uC778\uC774 \uB2C8\uCF5C\uB77C\uC624\uC758 \uADF8\uB9BC\uC744 \uB54C\uB9AC\uB294 \uC7A5\uBA74\uACFC, \uC545\uB9C8\uC5D0\uAC8C \uBAA9 \uC878\uB9B0 \uC80A\uC740\uC774\uB97C \uC0B4\uB9AC\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uC904\uC740 \uC0AC\uB3C4\uB4E4\uC774\uACE0, \uC785\uAD6C \uC544\uCE58 \uC591\uC606\uC740 \uB9C9\uB2EC\uB808\uB098\uC640 \uC138\uB840\uC790 \uC694\uD55C, \uC544\uCE58 \uC548\uCABD\uC740 \uB458\uC529 \uC9DD\uC9C0\uC740 \uC131\uC778\uB4E4\uC785\uB2C8\uB2E4.",img:"ncDia"}],["mgCom",{t:"\uB9C9\uB2EC\uB808\uB098\uC758 \uB9C8\uC9C0\uB9C9 \uC601\uC131\uCCB4 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9 \uC67C\uCABD \uBC18\uB2EC \uBCBD \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uAE34 \uC740\uC218 \uC0DD\uD65C \uB05D\uC5D0 \uB9C9\uB2EC\uB808\uB098\uAC00 \uB9C9\uC2DC\uBBF8\uB178 \uC8FC\uAD50\uC5D0\uAC8C \uB9C8\uC9C0\uB9C9 \uC601\uC131\uCCB4\uB97C \uD558\uACE0, \uCC9C\uC0AC\uB4E4\uC774 \uB9C9\uB2EC\uB808\uB098\uB97C \uD558\uB298\uB85C \uB4E4\uC5B4 \uC62C\uB9BD\uB2C8\uB2E4. \uC778\uBB3C\uC758 \uC790\uB9AC\uB294 \uC2E4\uC81C\uC640 \uB2E4\uB97C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",img:"mgCom"}],["cathL",{t:"\uC131\uB140 \uCE74\uD0C0\uB9AC\uB098\uC758 \uC0DD\uC560 (\uC67C\uCABD) (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9 \uC67C\uCABD \uBCBD \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uC131\uC778 \uC138 \uBD84\uACFC \uADF8 \uC55E\uC5D0 \uBB34\uB98E \uAFC7\uC740 \uCD94\uAE30\uACBD, \uADF8\uB9AC\uACE0 \uC2DC\uB098\uC774 \uC0B0\uC5D0 \uCE74\uD0C0\uB9AC\uB098\uB97C \uBB3B\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC704\uC5D0\uB294 \uCC9C\uC0AC\uAC00 \uACE0\uBB38 \uBC14\uD034\uB97C \uBD80\uC218\uB294 \uC7A5\uBA74, \uCCA0\uD559\uC790\uB4E4\uACFC \uD1A0\uB860\uD558\uB294 \uC7A5\uBA74, \uCC38\uC218\uB2F9\uD55C \uCE74\uD0C0\uB9AC\uB098\uB97C \uCC9C\uC0AC\uB4E4\uC774 \uC62E\uAE30\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4.",img:"kaWheel"}],["cathR",{t:"\uC131\uB140 \uCE74\uD0C0\uB9AC\uB098\uC758 \uC0DD\uC560 (\uC624\uB978\uCABD) (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uC8FC\uAD50 \uC131\uC778 \uC138 \uBD84\uACFC, \uC740\uC218\uC790\uB97C \uB9CC\uB09C \uCE74\uD0C0\uB9AC\uB098\uAC00 \uC544\uAE30 \uC608\uC218\uC640 \uC2E0\uBE44\uB85C\uC6B4 \uD63C\uC778\uC744 \uB9FA\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC704\uC5D0\uB294 \uD669\uC81C \uC55E\uC5D0 \uC120 \uCE74\uD0C0\uB9AC\uB098, \uAC10\uC625\uC73C\uB85C \uCE74\uD0C0\uB9AC\uB098\uB97C \uCC3E\uC544\uC628 \uD669\uD6C4, \uADF8 \uBBFF\uC74C \uB54C\uBB38\uC5D0 \uCC38\uC218\uB2F9\uD558\uB294 \uD669\uD6C4\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",img:"kaMar"}],["antoL",{t:"\uAD50\uD669 \uC55E\uC5D0\uC11C \uC124\uAD50\uD558\uB294 \uC548\uD1A0\uB2C8\uC624 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9 \uC67C\uCABD \uBCBD \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uBC18\uB2EC \uBCBD\uC5D0\uC11C \uC548\uD1A0\uB2C8\uC624\uAC00 \uAD50\uD669\uACFC \uCD94\uAE30\uACBD\uB4E4 \uC55E\uC5D0\uC11C \uC124\uAD50\uD569\uB2C8\uB2E4. \uADF8 \uC544\uB798 \uC67C\uCABD\uC740 \uC5EC\uC778\uACFC \uC544\uAE30 \uC55E\uC5D0 \uC120 \uC548\uD1A0\uB2C8\uC624, \uC624\uB978\uCABD\uC740 \uCC45\uC0C1 \uC55E\uC758 \uC548\uD1A0\uB2C8\uC624\uC640 \uADF8 \uBAA8\uC2B5\uC744 \uC9C0\uCF1C\uBCF4\uB294 \uADC0\uC871\uC785\uB2C8\uB2E4.",img:"anPope"}],["antoR",{t:"\uB178\uC0C8\uC758 \uAE30\uC801 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC131\uCCB4\uB97C \uBBFF\uC9C0 \uC54A\uB358 \uC0AC\uB78C\uC758 \uAD76\uC8FC\uB9B0 \uB178\uC0C8\uAC00, \uBA39\uC774\uB97C \uB450\uACE0\uB3C4 \uC548\uD1A0\uB2C8\uC624\uAC00 \uB4E0 \uC131\uCCB4 \uC55E\uC5D0 \uBB34\uB98E\uC744 \uAFC7\uC2B5\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uBCD1\uC790\uB97C \uB9CC\uB098\uB294 \uC218\uC0AC\uB4E4\uACFC \uAD50\uD669\uC744 \uBD59\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4.",img:"anMule"}],["antoO",{t:"\uBB3C\uACE0\uAE30\uC5D0\uAC8C \uC124\uAD50\uD558\uB294 \uC548\uD1A0\uB2C8\uC624 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9 \uC785\uAD6C \uC704 \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC774 \uB9D0\uC500\uC744 \uB4E4\uC73C\uB824 \uD558\uC9C0 \uC54A\uC790 \uC548\uD1A0\uB2C8\uC624\uAC00 \uBB3C\uAC00\uC5D0\uC11C \uC124\uAD50\uD558\uACE0, \uBB3C\uACE0\uAE30\uB4E4\uC774 \uBA38\uB9AC\uB97C \uB0B4\uBC00\uACE0 \uB4E3\uC2B5\uB2C8\uB2E4. \uC544\uCE58 \uC548\uCABD\uC5D0\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uD68C \uC131\uC778\uB4E4\uC774, \uCC9C\uC7A5\uC5D0\uB294 \uAD6C\uB984 \uC704\uC758 \uCC9C\uC0AC\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4.",img:"anFish"}],["stefL",{t:"\uC131 \uC2A4\uD14C\uD30C\uB178\uC758 \uC21C\uAD50 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uB8E8\uB3C4\uBE44\uCF54 \uACBD\uB2F9 \uC67C\uCABD \uBCBD \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uAD50\uD68C\uC758 \uCCAB \uC21C\uAD50\uC790 \uC2A4\uD14C\uD30C\uB178\uAC00 \uBB34\uB98E\uC744 \uAFC7\uACE0, \uC0AC\uB78C\uB4E4\uC774 \uC591\uC606\uC5D0\uC11C \uB3CC\uC744 \uB358\uC9D1\uB2C8\uB2E4. \uC2A4\uD14C\uD30C\uB178\uB294 \uC228\uC744 \uAC70\uB450\uBA70 \uC774\uB4E4\uC744 \uC6A9\uC11C\uD574 \uB2EC\uB77C\uACE0 \uAE30\uB3C4\uD588\uC2B5\uB2C8\uB2E4. \uC544\uB798\uC758 \uBD84\uD64D\uBE5B \uCE78\uC740 \uC2E4\uC81C\uB85C\uB3C4 \uADF8\uB9BC\uC774 \uC5C6\uB294 \uC790\uB9AC\uC785\uB2C8\uB2E4.",img:"stMar"}],["stefR",{t:"\uC131 \uC2A4\uD14C\uD30C\uB178\uC758 \uC124\uAD50 (\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC)",s:"\uB8E8\uB3C4\uBE44\uCF54 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",d:"\uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4, \uC7A5\uBA74\uC758 \uB0B4\uC6A9\uACFC \uAD6C\uB3C4\uB97C \uCC38\uACE0\uD574 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4. \uC2A4\uD14C\uD30C\uB178\uAC00 \uB458\uB7EC\uC549\uC740 \uC0AC\uB78C\uB4E4\uC5D0\uAC8C \uB9D0\uC500\uC744 \uC804\uD569\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 \uCC45\uC744 \uB4E0 \uC131\uC778\uACFC \uCC9C\uC0AC\uB4E4\uC774, \uC785\uAD6C \uC704\uC5D0\uB294 \uB9CE\uC740 \uC0AC\uB78C\uC774 \uBAA8\uC778 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uCE58 \uC548\uCABD\uC5D0\uB294 \uC131\uB839\uC744 \uB73B\uD558\uB294 \uBE44\uB458\uAE30\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",img:"stSer"}],["nicL",{t:"\uC131 \uB2C8\uCF5C\uB77C\uC624\uC758 \uC0DD\uC560",s:"\uC870\uD1A0 \uACF5\uBC29 \xB7 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uC606\uBCBD",d:"\uAC00\uC6B4\uB370 \uC904\uC758 \uB124 \uC7A5\uBA74\uC740 \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC785\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC740 \uAC00\uB09C\uD55C \uC138 \uC790\uB9E4\uC758 \uBC29\uC5D0 \uAE08\uB369\uC774\uB97C \uB358\uC838 \uC8FC\uB294 \uC7A5\uBA74\uACFC \uCC38\uC218\uB2F9\uD560 \uC138 \uC0AC\uB78C\uC744 \uAD6C\uD558\uB294 \uC7A5\uBA74\uC774\uACE0, \uC624\uB978\uCABD \uBCBD\uC740 \uB204\uBA85\uC744 \uBC97\uC740 \uC138 \uC81C\uD6C4\uAC00 \uB2C8\uCF5C\uB77C\uC624\uC5D0\uAC8C \uAC10\uC0AC\uD558\uB294 \uC7A5\uBA74\uACFC \uBD99\uC7A1\uD600 \uAC04 \uC544\uC774 \uC544\uB370\uC624\uB2E4\uD1A0\uB97C \uAD6C\uD558\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC138 \uC0AC\uB78C\uC744 \uAD6C\uD558\uB294 \uC7A5\uBA74\uC758 \uC790\uB9AC\uB294 \uC2E4\uC81C\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC544\uB798\uC758 \uC0AC\uB3C4\uB4E4\uACFC \uC704\uCABD\uC758 \uBC14\uB2E4 \uC774\uC57C\uAE30\uB294 \uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC\uC785\uB2C8\uB2E4.",img:"nicGold"}],["orsD",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uB4DC\uB9AC\uB294 \uBD09\uD5CC",s:"\uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9 \uC785\uAD6C \uC704 \uC548\uCABD",d:"\uADF8\uB9AC\uC2A4\uB3C4 \uC591\uC606\uC5D0\uC11C \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uC131 \uB2C8\uCF5C\uB77C\uC624\uAC00 \uC624\uB974\uC2DC\uB2C8 \uC9D1\uC548\uC758 \uD615\uC81C \uB098\uD3F4\uB808\uC624\uB124\uC640 \uC794 \uAC00\uC5D0\uD0C0\uB178\uB97C \uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uC18C\uAC1C\uD569\uB2C8\uB2E4. \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC744 \uC785\uD614\uC2B5\uB2C8\uB2E4.",img:"nicRed"}],["passion",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C \uCC9C\uC7A5",d:"\uC81C\uB300 \uCABD \uB9E8 \uC704\uC5D0 \uC608\uB8E8\uC0B4\uB818 \uC785\uC131\uACFC \uCD5C\uD6C4\uC758 \uB9CC\uCC2C, \uADF8 \uC544\uB798\uC5D0 \uBC1C\uC744 \uC53B\uC5B4 \uC8FC\uC2EC\uACFC \uBD99\uC7A1\uD788\uC2EC\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2E0\uC790\uC11D \uCABD \uB9E8 \uC704\uB294 \uCC44\uCC0D\uC9C8\uACFC \uAC08\uBC14\uB9AC\uC544\uB85C \uAC00\uB294 \uAE38\uC785\uB2C8\uB2E4. \uCD5C\uD6C4\uC758 \uB9CC\uCC2C \uC67C\uCABD\uC758 \uC791\uC740 \uBD80\uC5CC\uC5D0\uC11C\uB294 \uC2DC\uC885\uB4E4\uC774 \uC811\uC2DC\uB97C \uB2E6\uACE0 \uAC1C\uC640 \uACE0\uC591\uC774\uAC00 \uBD88\uAC00\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uCABD \uB9E8 \uC544\uB798 \uAD6C\uC11D\uC5D0\uB294 \uBAA9\uC744 \uB9E8 \uC720\uB2E4\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",img:"lsupper"}],["ldepo",{t:"\uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB9BC\uACFC \uBB34\uB364\uC5D0 \uBAA8\uC2EC",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C \uB05D\uBCBD",d:"\uC2E0\uC790\uC11D \uCABD\uC5D0\uB294 \uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB9AC\uB294 \uC7A5\uBA74\uACFC \uADF8 \uC704\uC5D0 \uC800\uC2B9\uC5D0 \uB0B4\uB824\uAC00\uC2E0 \uADF8\uB9AC\uC2A4\uB3C4\uAC00, \uC81C\uB300 \uCABD\uC5D0\uB294 \uBB34\uB364\uC5D0 \uBAA8\uC2DC\uB294 \uC7A5\uBA74\uACFC \uADF8 \uC704\uC5D0 \uBD80\uD65C\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC704\uC758 \uB450 \uADF8\uB9BC\uC740 \uC544\uCE58\uC640 \uCC9C\uC7A5 \uC0AC\uC774\uC758 \uC138\uBAA8\uAF34 \uC790\uB9AC\uC5D0 \uB9DE\uCD94\uC5B4 \uADF8\uB838\uC2B5\uB2C8\uB2E4.",img:"ldepo"}],["lbench",{t:"\uADF8\uB824\uC9C4 \uC758\uC790\uC640 \uB124 \uC131\uC778",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C \uB05D\uBCBD",d:"\uC9C4\uC9DC\uCC98\uB7FC \uBCF4\uC774\uB3C4\uB85D \uADF8\uB9B0 \uBE48 \uC758\uC790\uC785\uB2C8\uB2E4. \uCC9C\uC744 \uB36E\uC740 \uC758\uC790 \uC704\uB85C \uC131\uC778 \uB124 \uBD84\uC758 \uBC18\uC2E0\uC0C1\uC774 \uC791\uC740 \uC561\uC790\uCC98\uB7FC \uB298\uC5B4\uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"parch"}],["lcru",{t:"\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uB9CE\uC740 \uC778\uBB3C\uACFC \uB9D0\uB4E4\uC774 \uC2ED\uC790\uAC00 \uC544\uB798\uB97C \uBA54\uC6B4 \uD070 \uC7A5\uBA74\uC73C\uB85C, \uCC9C\uC7A5 \uD55C\uCABD\uC758 \uB450 \uC904 \uB192\uC774\uB97C \uB2E4 \uCC28\uC9C0\uD569\uB2C8\uB2E4. \uC544\uB798\uCABD \uAC00\uC6B4\uB370\uB294 \uD68C\uBCBD\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC00 \uADF8\uB9BC\uC774 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4.",img:"lcru"}],["lmad",{t:"\uC131\uBAA8\uC790\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54, \uC131 \uC694\uD55C",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uAE08\uBE5B \uBC14\uD0D5 \uC704\uC5D0\uC11C \uC131\uBAA8\uC640 \uC544\uAE30\uAC00 \uC11C\uB85C\uB97C \uBC14\uB77C\uBD05\uB2C8\uB2E4. \uD574 \uC9C8 \uB158 \uBE5B\uC744 \uBC1B\uC73C\uBA74 \uD2B9\uD788 \uC544\uB984\uB2E4\uC6CC \u300C\uC11D\uC591\uC758 \uC131\uBAA8\u300D\uB77C\uACE0\uB3C4 \uBD80\uB985\uB2C8\uB2E4. \uC131\uBAA8\uB294 \uC5C4\uC9C0\uB85C \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uAC00\uB9AC\uD0A4\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",img:"lmadonna"}],["lstig",{t:"\uC624\uC0C1\uC744 \uBC1B\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uB77C \uBCA0\uB974\uB098\uC0B0\uC758 \uBC14\uC704\uC640 \uACE8\uC9DC\uAE30 \uC0AC\uC774\uC5D0\uC11C \uC624\uC0C1\uC744 \uBC1B\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4.",img:"lstig"}],["martin",{t:"\uC131 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 1310\uB144\uB300 \xB7 \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD",d:`4\uC138\uAE30 \uD22C\uB974\uC758 \uC8FC\uAD50 \uC131 \uB9C8\uB974\uD2F0\uB178\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uAD70\uC778\uC774\uB358 \uB9C8\uB974\uD2F0\uB178\uAC00 \uCD94\uC704\uC5D0 \uB5A0\uB294 \uAC70\uC9C0\uC5D0\uAC8C \uB9DD\uD1A0\uB97C \uBC18\uC73C\uB85C \uC798\uB77C \uC900 \uC774\uC57C\uAE30\uB85C \uC798 \uC54C\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4.

\uD504\uB780\uCE58\uC2A4\uCF54\uD68C \uCD9C\uC2E0\uC758 \uC820\uD2F8\uB808 \uB2E4 \uBAAC\uD14C\uD53C\uC624\uB808 \uCD94\uAE30\uACBD\uC774 1312\uB144\uC5D0 \uAE08\uD654 600\uD53C\uC624\uB9AC\uB178\uB97C \uB0B4\uC5B4 \uB9C8\uB828\uD588\uC2B5\uB2C8\uB2E4. \uCD94\uAE30\uACBD\uC740 \uC644\uC131\uC744 \uBCF4\uC9C0 \uBABB\uD558\uACE0 \uADF8\uD574\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uC704 \uC548\uCABD\uC5D0 \uC131\uC778 \uC55E\uC5D0 \uBB34\uB98E \uAFC7\uC740 \uCD94\uAE30\uACBD\uC774 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4.

\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8\uAC00 \uB9C8\uB974\uD2F0\uB178\uC758 \uC0DD\uC560 \uC5F4 \uC7A5\uBA74\uC744 \uC591\uCABD \uBCBD\uC5D0\uC11C \uCC9C\uC7A5\uAE4C\uC9C0 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uC544\uCE58 \uC548\uCABD\uC5D0\uB294 \uC131\uC778 \uC5EC\uB35F \uBD84\uC774 \uB458\uC529 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uC548\uD1A0\uB2C8\uC624\uC640 \uD504\uB780\uCE58\uC2A4\uCF54, \uB9C9\uB2EC\uB808\uB098\uC640 \uCE74\uD0C0\uB9AC\uB098, \uB450 \uBD84\uC758 \uB8E8\uB3C4\uBE44\uCF54, \uD074\uB77C\uB77C\uC640 \uC5D8\uB9AC\uC0AC\uBCB3\uC785\uB2C8\uB2E4.`,img:"smCon"}],["smL",{t:"\uB9DD\uD1A0\uB97C \uB098\uB208 \uB9C8\uB974\uD2F0\uB178",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9 \uC67C\uCABD \uBCBD",d:"\uC544\uB798 \uC67C\uCABD\uC5D0\uC11C \uB9C8\uB974\uD2F0\uB178\uAC00 \uCD94\uC704\uC5D0 \uB5A0\uB294 \uC774\uC5D0\uAC8C \uB9DD\uD1A0\uB97C \uC798\uB77C \uC90D\uB2C8\uB2E4. \uADF8 \uC624\uB978\uCABD\uC740 \uADF8\uB0A0 \uBC24 \uAFC8\uC5D0 \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uADF8 \uB9DD\uD1A0\uB97C \uC785\uACE0 \uB098\uD0C0\uB098\uC2E0 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC704\uB85C\uB294 \uC544\uC774\uB97C \uC0B4\uB9B0 \uAE30\uC801\uACFC \uBB35\uC0C1, \uCC9C\uC7A5\uC5D0\uB294 \uC131\uC778\uC758 \uC8FD\uC74C\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",img:"sm1"}],["smR",{t:"\uBB34\uAE30\uB97C \uB0B4\uB824\uB193\uC740 \uB9C8\uB974\uD2F0\uB178",s:"\uC2DC\uBAA8\uB124 \uB9C8\uB974\uD2F0\uB2C8 \xB7 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD",d:"\uAE30\uC0AC\uB85C \uC11C\uC784\uB418\uB294 \uC7A5\uBA74\uACFC, \uD669\uC81C \uC55E\uC5D0\uC11C \uC2ED\uC790\uAC00\uB9CC \uB4E4\uACE0 \uB098\uC11C\uACA0\uB2E4\uBA70 \uBB34\uAE30\uB97C \uBC84\uB9AC\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC704\uB85C\uB294 \uBBF8\uC0AC \uC911\uC758 \uAE30\uC801\uACFC \uBD88\uC758 \uAE30\uC801, \uCC9C\uC7A5\uC5D0\uB294 \uC131\uC778\uC758 \uC7A5\uB840\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",img:"sm4"}],["ch_madd",{t:"\uB9C8\uB9AC\uC544 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9",s:"\uC870\uD1A0\uC640 \uACF5\uBC29 \xB7 14\uC138\uAE30 \uCD08 \xB7 \uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD",d:`\uBD80\uD65C\uD558\uC2E0 \uC608\uC218\uB2D8\uC744 \uCC98\uC74C \uB9CC\uB09C \uC131\uB140 \uB9C8\uB9AC\uC544 \uB9C9\uB2EC\uB808\uB098\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4.

\uC544\uC2DC\uC2DC\uC758 \uC8FC\uAD50\uC774\uC790 \uC791\uC740 \uD615\uC81C\uC600\uB358 \uD14C\uC624\uBC1C\uB3C4 \uD3F0\uD0C0\uB178\uAC00 \uAE08\uD654 600\uD53C\uC624\uB9AC\uB178\uB97C \uB4E4\uC5EC \uB9C8\uB828\uD588\uACE0, \uC774\uACF3 \uBC14\uB2E5 \uC544\uB798\uC5D0 \uBB3B\uD614\uC2B5\uB2C8\uB2E4. \uC8FC\uAD50\uB294 \uBCBD\uD654\uC5D0 \uB450 \uBC88 \uB098\uC635\uB2C8\uB2E4. \uD55C \uBC88\uC740 \uC8FC\uAD50\uBCF5\uC744 \uC785\uACE0 \uC131 \uB8E8\uD53C\uB178 \uC55E\uC5D0, \uB610 \uD55C \uBC88\uC740 \uC218\uB3C4\uBCF5\uC744 \uC785\uACE0 \uB9C9\uB2EC\uB808\uB098 \uC55E\uC5D0 \uBB34\uB98E\uC744 \uAFC7\uC5C8\uC2B5\uB2C8\uB2E4.

\uC591\uCABD \uBCBD\uC758 \uB9C9\uB2EC\uB808\uB098 \uC0DD\uC560\uB294 \uC870\uD1A0\uC640 \uACF5\uBC29\uC774 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uBCBD \uC544\uB798\uCABD\uC758 \uC0C9\uB3CC \uD310\uC740 \uC2E0\uC790\uC11D\uC5D0 \uC788\uB358 \uC61B \uCE78\uB9C9\uC774\uC5D0\uC11C \uAC00\uC838\uC628 \uAC83\uC785\uB2C8\uB2E4.`,img:"mgZos"}],["mgL",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBC1C\uC5D0 \uAE30\uB984\uC744 \uBC14\uB984, \uB77C\uC790\uB85C\uB97C \uC0B4\uB9AC\uC2EC",s:"\uC870\uD1A0\uC640 \uACF5\uBC29 \xB7 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9 \uC67C\uCABD \uBCBD",d:"\uBC14\uB9AC\uC0AC\uC774\uC758 \uC9D1\uC5D0\uC11C \uB9C9\uB2EC\uB808\uB098\uAC00 \uB208\uBB3C\uB85C \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBC1C\uC744 \uC53B\uACE0, \uC774\uC5B4 \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uB77C\uC790\uB85C\uB97C \uBB34\uB364\uC5D0\uC11C \uBD88\uB7EC\uB0B4\uC2ED\uB2C8\uB2E4. \uB9E8 \uC704 \uBC18\uB2EC \uBCBD\uC740 \uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC\uC785\uB2C8\uB2E4.",img:"mgLaz"}],["mgR",{t:"\uB098\uB97C \uBD99\uB4E4\uC9C0 \uB9C8\uB77C, \uB9C8\uB974\uC138\uC720\uB85C \uAC00\uB294 \uBC30",s:"\uC870\uD1A0\uC640 \uACF5\uBC29 \xB7 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9 \uC624\uB978\uCABD \uBCBD",d:"\uBD80\uD65C\uD558\uC2E0 \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uB9C9\uB2EC\uB808\uB098\uC5D0\uAC8C \uB098\uD0C0\uB098\uC2DC\uB294 \uC7A5\uBA74\uACFC, \uB9C9\uB2EC\uB808\uB098 \uC77C\uD589\uC758 \uBC30\uAC00 \uB9C8\uB974\uC138\uC720\uC5D0 \uB2FF\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uB9E8 \uC704 \uBC18\uB2EC \uBCBD\uC5D0\uC11C\uB294 \uB9C9\uB2EC\uB808\uB098\uAC00 \uCC9C\uC0AC\uB4E4\uC5D0\uAC8C \uB4E4\uB824 \uC62C\uB77C\uAC11\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uC8FC\uAD50 \uD3F0\uD0C0\uB178\uAC00 \uC131\uB140\uC758 \uC190\uC744 \uC7A1\uACE0 \uBB34\uB98E \uAFC7\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",img:"mgNoli"}],["ch_anto",{t:"\uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uAC00\uC6B4\uB370",d:`\uD504\uB780\uCE58\uC2A4\uCF54\uD68C\uC758 \uC774\uB984\uB09C \uC124\uAD50\uC790, \uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uC548\uD1A0\uB2C8\uC624\uB294 1231\uB144\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uACE0 \uC774\uB4EC\uD574 \uC131\uC778\uC774 \uB418\uC5C8\uC2B5\uB2C8\uB2E4.

\uC0C9\uC720\uB9AC \uCC3D\uC740 14\uC138\uAE30\uC5D0 \uC870\uBC18\uB2C8 \uB514 \uBCF4\uB2C8\uB178\uAC00 \uB9CC\uB4E4\uC5C8\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uC61B \uBCBD\uD654\uB294 1610\uB144\uC5D0 \uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774\uAC00 \uADF8\uB9B0 \uC548\uD1A0\uB2C8\uC624\uC758 \uC0DD\uC560\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC740 \uAD50\uD669 \uC55E\uC758 \uC124\uAD50, \uC624\uB978\uCABD \uBCBD\uC740 \uB178\uC0C8\uC758 \uAE30\uC801, \uC785\uAD6C \uC704\uB294 \uBB3C\uACE0\uAE30\uC5D0\uAC8C \uD55C \uC124\uAD50\uC785\uB2C8\uB2E4.

\uC81C\uB300 \uC704\uC5D0\uB294 \uC544\uAE30 \uC608\uC218\uB97C \uC548\uC740 \uC548\uD1A0\uB2C8\uC624\uC758 \uC0C1\uC774 \uC788\uACE0, \uC591\uC606\uC5D0 \uACE0\uD574\uC18C\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uBCBD\uACFC \uCC9C\uC7A5\uC758 \uADF8\uB9BC\uC740 \uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC0C8\uB85C \uADF8\uB9B0 \uAC83\uC774\uBA70, \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4.`}],["ch_ludo",{t:"\uC131 \uB8E8\uB3C4\uBE44\uCF54 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \xB7 \uC785\uAD6C \uCABD",d:`\uD504\uB791\uC2A4\uC758 \uC655 \uC131 \uB8E8\uB3C4\uBE44\uCF54\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uBCBD\uD654 \uB54C\uBB38\uC5D0 \uC131 \uC2A4\uD14C\uD30C\uB178 \uACBD\uB2F9\uC774\uB77C\uACE0\uB3C4 \uBD80\uB985\uB2C8\uB2E4.

\uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9\uACFC \uD568\uAED8 \uC820\uD2F8\uB808 \uB2E4 \uBAAC\uD14C\uD53C\uC624\uB808 \uCD94\uAE30\uACBD\uC758 \uBB38\uC7A5\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uCD94\uAE30\uACBD\uC740 1312\uB144\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uC744 \uB54C \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9\uC774 \uC544\uC9C1 \uACF5\uC0AC \uC911\uC774\uC5B4\uC11C \uC774\uACF3\uC5D0 \uBB3B\uD614\uC2B5\uB2C8\uB2E4. \uC0C9\uC720\uB9AC \uCC3D\uC5D0\uB294 \uC131\uBAA8\uB2D8 \uACC1\uC758 \uB8E8\uB3C4\uBE44\uCF54 \uC655\uACFC, \uC548\uD1A0\uB2C8\uC624 \uC55E\uC5D0 \uBB34\uB98E \uAFC7\uC740 \uCD94\uAE30\uACBD\uC774 \uC788\uC2B5\uB2C8\uB2E4.

\uBCBD\uC5D0\uB294 \uB3C4\uB178 \uB3C4\uB2C8\uAC00 1574\uB144 \uBB34\uB835\uC5D0 \uCCAB \uC21C\uAD50\uC790 \uC2A4\uD14C\uD30C\uB178\uC758 \uC0DD\uC560\uB97C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uBCBD\uACFC \uCC9C\uC7A5\uC758 \uADF8\uB9BC\uC740 \uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC0C8\uB85C \uADF8\uB9B0 \uAC83\uC774\uBA70, \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4.`}],["valent",{t:"\uACBD\uB2F9\uC744 \uC787\uB294 \uD1B5\uB85C",s:"\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD",d:"\uC624\uB978\uCABD \uC138 \uACBD\uB2F9\uC740 \uC2E0\uC790\uC11D\uC73C\uB85C \uB098\uAC00\uC9C0 \uC54A\uACE0\uB3C4 \uC774 \uD1B5\uB85C\uB85C \uC624\uAC08 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBC14\uB2E5\uC5D0\uB294 \uC624\uB798\uB41C \uBB34\uB364 \uB3CC\uD310\uC774 \uC788\uC2B5\uB2C8\uB2E4."}],["ch_x",{t:"\uC131 \uBCA0\uB4DC\uB85C \uB370 \uC54C\uCE78\uD0C0\uB77C \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uAC00\uC6B4\uB370",d:`16\uC138\uAE30 \uC5D0\uC2A4\uD30C\uB0D0\uC758 \uD504\uB780\uCE58\uC2A4\uCF54\uD68C \uC218\uB3C4\uC790 \uC131 \uBCA0\uB4DC\uB85C \uB370 \uC54C\uCE78\uD0C0\uB77C\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uC5C4\uACA9\uD55C \uAC00\uB09C\uACFC \uAE30\uB3C4\uB85C \uC0B4\uC558\uACE0, \uC544\uBE4C\uB77C\uC758 \uC131\uB140 \uB370\uB808\uC0AC\uB97C \uB3C4\uC6B4 \uBD84\uC785\uB2C8\uB2E4. \uC131 \uC548\uB4DC\uB808\uC544 \uACBD\uB2F9\uC774\uB77C\uACE0\uB3C4 \uBD80\uB985\uB2C8\uB2E4.

\uBC14\uAE65\uC5D0 \uC885\uD0D1\uC774 \uBD99\uC5B4 \uC788\uC5B4 \uB2E4\uB978 \uACBD\uB2F9\uBCF4\uB2E4 \uC791\uACE0, \uC548\uB0B4\uC11C\uB294 \uAFB8\uBC08\uC774 \uC5C6\uB294 \uACF3\uC774\uB77C\uACE0 \uC801\uC2B5\uB2C8\uB2E4. \uC548\uCABD \uC606\uBB38\uC73C\uB85C \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9\uACFC \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uB0B4\uBD80 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD574 \uBAA8\uC2B5\uC740 \uB2E8\uC21C\uD558\uAC8C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.`}],["nvPas",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 13\uC138\uAE30 \uC911\uC5FD \xB7 \uC2E0\uC790\uC11D \uC624\uB978\uCABD \uBCBD",d:"\uD558\uBD80\uC131\uB2F9\uC5D0\uC11C \uAC00\uC7A5 \uC624\uB798\uB41C \uBCBD\uD654\uC785\uB2C8\uB2E4. \uB098\uC911\uC5D0 \uACBD\uB2F9 \uC544\uCE58\uB97C \uB6AB\uC73C\uBA74\uC11C \uC7A5\uBA74\uB9C8\uB2E4 \uAC00\uC6B4\uB370\uAC00 \uC798\uB824 \uB098\uAC14\uC2B5\uB2C8\uB2E4. \uB9DE\uC740\uD3B8 \uBCBD\uC5D0\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\uAC00 \uC788\uC5B4, \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uAE38\uACFC \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAE38\uC774 \uB9C8\uC8FC \uBD05\uB2C8\uB2E4. \uC5EC\uAE30\uC5D0\uB294 \uC0AC\uC9C4\uC744 \uAD6C\uD55C \uC7A5\uBA74\uB9CC \uB123\uC5C8\uC2B5\uB2C8\uB2E4.",img:"nvDep"}],["nvBird",{t:"\uC0C8\uB4E4\uC5D0\uAC8C \uC124\uAD50\uD558\uB294 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uD654\uAC00 \xB7 13\uC138\uAE30 \uC911\uC5FD \xB7 \uC2E0\uC790\uC11D \uC67C\uCABD \uBCBD",d:"\uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\uB97C \uADF8\uB9B0 \uAC00\uC7A5 \uC774\uB978 \uBCBD\uD654 \uC5F0\uC791 \uAC00\uC6B4\uB370 \uD55C \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC774 \uBCBD\uC5D0\uB294 \uC720\uC0B0 \uD3EC\uAE30, \uC778\uB178\uCCB8\uC2DC\uC624 3\uC138\uC758 \uAFC8, \uC624\uC0C1\uACFC \uC8FD\uC74C \uC7A5\uBA74\uB3C4 \uC798\uB9B0 \uCC44 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4.",img:"nvBird"}],["pulpit",{t:"\uC131 \uC2A4\uD0C0\uB2C8\uC2AC\uB77C\uC624\uC758 \uC131\uAC00\uB300 \uBC1C\uCF54\uB2C8",s:"\uD478\uCD08 \uCE74\uD310\uB098\uC758 \uBCBD\uD654 \xB7 14\uC138\uAE30 \uC804\uBC18 \xB7 \uC2E0\uC790\uC11D \uC67C\uCABD",d:"\uBCBD \uB450\uAED8\uB97C \uD30C\uC11C \uB9CC\uB4E0 \uBC1C\uCF54\uB2C8\uC785\uB2C8\uB2E4. \uB09C\uAC04\uACFC \uC55E\uD310\uC740 \uC61B \uCE78\uB9C9\uC774\uC758 \uC0C9\uB3CC \uD310\uC744 \uB2E4\uC2DC \uC4F4 \uAC83\uC785\uB2C8\uB2E4. \uC544\uCE58 \uC548\uC5D0\uB294 \uD3F4\uB780\uB4DC\uC758 \uC8FC\uAD50 \uC131 \uC2A4\uD0C0\uB2C8\uC2AC\uB77C\uC624\uC758 \uC21C\uAD50\uC640 \uC2ED\uC790\uAC00\uD615\uC774 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uB4A4\uCABD\uC758 \u300C\uC131\uBAA8 \uB300\uAD00\u300D\uC740 \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",img:"stMart"}],["cath",{t:"\uC131\uB140 \uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uB9DE\uC740\uD3B8 \uB05D",d:`4\uC138\uAE30 \uCD08 \uC54C\uB809\uC0B0\uB4DC\uB9AC\uC544\uC5D0\uC11C \uC21C\uAD50\uD55C \uC131\uB140 \uCE74\uD0C0\uB9AC\uB098\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uD669\uC81C\uAC00 \uBD80\uB978 \uCCA0\uD559\uC790\uB4E4\uACFC \uD1A0\uB860\uD574 \uC774\uACBC\uACE0, \uACE0\uBB38 \uBC14\uD034\uAC00 \uBD80\uC11C\uC9C0\uC790 \uCC38\uC218\uB418\uC5C8\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4.

1367\uB144\uC5D0 \uAD6C\uBE44\uC624\uC758 \uAC74\uCD95\uAC00 \uAC00\uD0C0\uD3EC\uB124\uAC00 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uC5D0\uC2A4\uD30C\uB0D0\uC758 \uC54C\uBCF4\uB974\uB178\uC2A4 \uCD94\uAE30\uACBD\uC774 \uC774\uACF3\uC5D0 \uBB3B\uD614\uB2E4\uAC00, \uB4A4\uC5D0 \uC720\uD574\uAC00 \uD1A8\uB808\uB3C4\uB85C \uC62E\uACA8\uC84C\uC2B5\uB2C8\uB2E4. \uBCFC\uB85C\uB0D0\uC758 \uC548\uB4DC\uB808\uC544\uAC00 1368\uB144 \uBB34\uB835 \uCE74\uD0C0\uB9AC\uB098\uC758 \uC0DD\uC560\uB97C \uADF8\uB838\uC2B5\uB2C8\uB2E4.

\uC591\uC606\uC5D0\uB294 \uB098\uBB34 \uC131\uAC00\uB300\uC11D\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBCBD\uC758 \uADF8\uB9BC\uC740 \uC800\uC791\uAD8C \uBB38\uC81C\uB85C \uC0C8\uB85C \uADF8\uB9B0 \uAC83\uC774\uBA70, \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4.`}],["abate",{t:"\uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uCABD \uC624\uB978\uD3B8",d:`3~4\uC138\uAE30 \uC774\uC9D1\uD2B8 \uC0AC\uB9C9\uC5D0\uC11C \uAE30\uB3C4\uD558\uBA70 \uC0B0 \uC218\uB3C4\uC790\uB4E4\uC758 \uC544\uBC84\uC9C0, \uC131 \uC548\uD1A0\uB2C8\uC624\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uD30C\uB3C4\uBC14\uC758 \uC548\uD1A0\uB2C8\uC624\uC640\uB294 \uB2E4\uB978 \uBD84\uC785\uB2C8\uB2E4.

1360\uB144\uC5D0 \uBD09\uD5CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC591\uC606\uC758 \uB450 \uBB34\uB364\uC5D0\uB294 14\uC138\uAE30 \uD6C4\uBC18\uC5D0 \uC0B4\uD574\uB41C \uC2A4\uD3F4\uB808\uD1A0 \uACF5\uC791 \uBE14\uB77C\uC2A4\uCF54 \uD398\uB974\uB09C\uB370\uC2A4\uC640 \uC544\uB4E4 \uAC00\uB974\uC2DC\uC544\uAC00 \uBB3B\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C\uB85C\uB294 \uC774\uACF3\uC5D0 \uC61B \uBB18\uC9C0\uC758 \uACE0\uC694\uD55C \uC548\uB730\uB85C \uB098\uAC00\uB294 \uBB38\uC774 \uC788\uC2B5\uB2C8\uB2E4.

\uBB34\uB364\uC758 \uC0DD\uAE40\uC0C8\uB294 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD574 \uB2E8\uC21C\uD558\uAC8C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.`}],["emper",{t:"\uC774\uB978\uBC14 \uCF58\uC2A4\uD0C4\uD2F0\uB178\uD3F4\uB9AC\uC2A4 \uD669\uC81C\uC758 \uBB34\uB364",s:"\uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uCABD \uBCBD",d:"\uBFB0\uC871\uD55C \uB3CC \uB2EB\uC9D1 \uC544\uB798 \uB204\uC6B4 \uBAA8\uC2B5\uC774 \uC0C8\uACA8\uC9C4 \uAE30\uB150 \uBB34\uB364\uC785\uB2C8\uB2E4. \uB77C\uD2F4 \uC81C\uAD6D\uC758 \uD669\uC81C\uC600\uB358 \uBE0C\uB9AC\uC5D4\uC758 \uC694\uD55C\uACFC \uAD00\uB828\uB41C \uAC83\uC73C\uB85C \uBCF4\uAE30\uB3C4 \uD569\uB2C8\uB2E4. \uC694\uD55C\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBC97\uC73C\uB85C 1228\uB144 \uC2DC\uC131\uC2DD\uC5D0 \uCC38\uC11D\uD588\uACE0, \uB9D0\uB144\uC5D0 \uC791\uC740 \uD615\uC81C\uD68C\uC5D0 \uB4E4\uC5B4\uC654\uC2B5\uB2C8\uB2E4. \uC61B \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uC870\uAC01\uC740 \uB2E8\uC21C\uD558\uAC8C \uB098\uD0C0\uB0C8\uC2B5\uB2C8\uB2E4."}],["nepis",{t:"\uB124\uD53C\uC2A4 \uBC1C\uCF54\uB2C8",s:"1458\uB144 \xB7 \uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uCABD \uBCBD",d:"\uBCBD\uC744 \uD30C\uC11C \uB9CC\uB4E0 \uC131\uAC00\uB300 \uBC1C\uCF54\uB2C8\uB85C, \uC55E\uBA74\uC5D0 \uC0C9\uB3CC \uD310\uC744 \uBC14\uB451\uD310\uCC98\uB7FC \uBD99\uC600\uC2B5\uB2C8\uB2E4."}],["sebast",{t:"\uC131 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178 \uACBD\uB2F9",s:"\uD558\uBD80\uC131\uB2F9 \uC785\uAD6C \uC548\uCABD",d:`3\uC138\uAE30 \uB85C\uB9C8\uC758 \uC21C\uAD50\uC790 \uC131 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178\uC5D0\uAC8C \uBC14\uCE5C \uC791\uC740 \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uAD70\uC778\uC774\uB358 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178\uB294 \uC2E0\uC559\uC744 \uB4DC\uB7EC\uB0C8\uB2E4\uAC00 \uD654\uC0B4\uC744 \uB9DE\uC558\uACE0, \uC0B4\uC544\uB09C \uB4A4 \uB2E4\uC2DC \uC21C\uAD50\uD588\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC740 \uC804\uC5FC\uBCD1\uC774 \uB3CC \uB54C \uC774 \uC131\uC778\uC5D0\uAC8C \uAE30\uB3C4\uD588\uC2B5\uB2C8\uB2E4.

\uC815\uBB38\uC73C\uB85C \uB4E4\uC5B4\uC640 \uCC98\uC74C \uB9CC\uB098\uB294, \uBCBD\uC5D0 \uC595\uAC8C \uD310 \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uC790\uC138\uD55C \uBAA8\uC2B5\uC740 \uD655\uC778\uD558\uC9C0 \uBABB\uD574 \uC790\uB9AC\uB9CC \uB098\uD0C0\uB0C8\uC2B5\uB2C8\uB2E4.`}],["door",{t:"\uD558\uBD80\uC131\uB2F9 \uC815\uBB38",s:"\uC544\uB798 \uAD11\uC7A5 \uCABD \uC785\uAD6C",d:"\uC21C\uB840\uC790\uB4E4\uC774 \uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uB4E4\uC5B4\uC624\uB294 \uC30D\uBB38\uC785\uB2C8\uB2E4. \uC5B4\uB461\uACE0 \uB0AE\uC740 \uC544\uB798\uCE35\uC740 \uD68C\uAC1C\uD558\uB294 \uC0B6\uC744, \uBC1D\uACE0 \uB192\uC740 \uC704\uCE35\uC740 \uC601\uAD11\uC744 \uB098\uD0C0\uB0B8\uB2E4\uACE0 \uD480\uC774\uD569\uB2C8\uB2E4. \uC774 \uD504\uB85C\uADF8\uB7A8\uC5D0\uC11C\uB294 \uC131\uB2F9 \uC548\uB9CC \uB458\uB7EC\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4."}],["down",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364\uC73C\uB85C \uB0B4\uB824\uAC00\uB294 \uACC4\uB2E8",s:"\uD558\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D \uC911\uAC04",d:"\uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00\uBA74 \uC9C0\uD558 \uBB34\uB364\uC73C\uB85C \uB0B4\uB824\uAC11\uB2C8\uB2E4."}],["up",{t:"\uC0C1\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uB294 \uACC4\uB2E8",s:"\uD558\uBD80\uC131\uB2F9 \uC591\uCABD \uB0A0\uAC1C",d:"\uC81C\uB300 \uC606\uC5D0\uC11C \uBC14\uAE65\uCABD\uC73C\uB85C \uC624\uB974\uB294 \uB3CC\uACC4\uB2E8\uC785\uB2C8\uB2E4. \uB09C\uAC04\uC758 \uB3CC\uD310\uC5D0\uB294 \uBA38\uB9AC\uAC00 \uB465\uADFC \uAD6C\uBA4D\uC774 \uC904\uC9C0\uC5B4 \uB6AB\uB824 \uC788\uC2B5\uB2C8\uB2E4. \uCE35\uACC4\uCC38\uC758 \uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00 \uACC4\uC18D \uC62C\uB77C\uAC00\uBA74 \uC0C1\uBD80\uC131\uB2F9\uC758 \uB0A0\uAC1C\uC5D0 \uB2FF\uC2B5\uB2C8\uB2E4."}],["downU",{t:"\uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uB0B4\uB824\uAC00\uB294 \uACC4\uB2E8",s:"\uC0C1\uBD80\uC131\uB2F9 \uC591\uCABD \uB0A0\uAC1C",d:"\uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00 \uB0B4\uB824\uAC00\uB2E4 \uCE35\uACC4\uCC38\uC5D0\uC11C \uBC14\uAE65\uCABD\uC73C\uB85C \uB3CC\uC544 \uB05D\uAE4C\uC9C0 \uB0B4\uB824\uAC00\uBA74, \uD558\uBD80\uC131\uB2F9 \uB0A0\uAC1C\uC758 \uB3CC\uACC4\uB2E8 \uC704\uB85C \uB098\uC635\uB2C8\uB2E4."}],["tomb",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364",s:"\uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300 \uBC14\uB85C \uC544\uB798",d:"1230\uB144 5\uC6D4 \uC131\uC778\uC758 \uC720\uD574\uB97C \uC131 \uC870\uB974\uC870 \uC131\uB2F9\uC5D0\uC11C \uC774\uACF3\uC73C\uB85C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uB3C4\uB09C\uC744 \uC5FC\uB824\uD55C \uC5D8\uB9AC\uC544 \uD615\uC81C\uAC00 \uAE4A\uC774 \uAC10\uCD94\uC5B4 \uBB3B\uC740 \uB4A4\uB85C \uC790\uB9AC\uAC00 \uCC28\uCE30 \uC78A\uD614\uACE0, 1818\uB144 12\uC6D4\uC5D0 52\uC77C \uB3D9\uC548 \uB545\uC744 \uD310 \uB05D\uC5D0 \uC1E0\uCC3D\uC0B4\uC5D0 \uC2F8\uC778 \uB3CC\uAD00\uC744 \uCC3E\uC558\uC2B5\uB2C8\uB2E4. 1820\uB144 \uBE44\uC624 7\uC138 \uAD50\uD669\uC774 \uC131\uC778\uC758 \uC720\uD574\uC784\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uAC00\uC6B4\uB370 \uB3CC\uAE30\uB465\uC740 \uBC14\uC704\uB97C \uB2E4\uB4EC\uC740 \uAC83\uC73C\uB85C, 13\uC138\uAE30\uC758 \uC1E0\uB9C9\uB300\uAC00 \uAC10\uC2FC \uB3CC\uAD00\uC744 \uADF8\uB300\uB85C \uBC1B\uCE58\uACE0 \uC788\uC2B5\uB2C8\uB2E4. 1978\uB144\uC5D0 \uC720\uD574\uB97C \uB2E4\uC2DC \uC0B4\uD53C\uACE0 \uBCF4\uC874 \uCC98\uB9AC\uB97C \uD55C \uB4A4 \uB3CC\uAD00\uC5D0 \uB3C4\uB85C \uBAA8\uC168\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uBA38\uBB3C\uB7EC \uAE30\uB3C4\uD574 \uBCF4\uC138\uC694."}],["cript",{t:"\uBB34\uB364 \uACBD\uB2F9",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \xB7 \uC6B0\uACE0 \uD0C0\uB974\uD0A4 \xB7 1925~1932\uB144",d:"\uCC98\uC74C\uC5D0\uB294 \uC21C\uB840\uC790\uAC00 \uB0B4\uB824\uC62C \uC218 \uC788\uB294 \uACBD\uB2F9\uC774 \uC5C6\uC5C8\uC2B5\uB2C8\uB2E4. \uBB34\uB364\uC744 \uCC3E\uC740 \uB4A4 \uD30C\uC2A4\uCFE0\uC54C\uB808 \uBCA8\uB9AC\uAC00 \uC2E0\uACE0\uC804 \uC591\uC2DD\uC73C\uB85C \uC9C0\uD558 \uACBD\uB2F9\uC744 \uC9C0\uC5B4 1824\uB144\uC5D0 \uB9C8\uCCE4\uC9C0\uB9CC, \uC131\uB2F9\uACFC \uC5B4\uC6B8\uB9AC\uC9C0 \uC54A\uB294\uB2E4\uB294 \uB9D0\uC774 \uC774\uC5B4\uC84C\uC2B5\uB2C8\uB2E4. \uADF8\uB798\uC11C \uD0C0\uB974\uD0A4\uAC00 \uAFB8\uBC08\uC744 \uAC77\uC5B4 \uB0B4\uACE0 \uAC70\uCE5C \uB3CC\uB9CC \uB0A8\uAE34 \uC9C0\uAE08\uC758 \uBAA8\uC2B5\uC73C\uB85C \uACE0\uCCE4\uC2B5\uB2C8\uB2E4. \uAC00\uC6B4\uB370 \uC131\uC778\uC758 \uBB34\uB364\uC774 \uC788\uACE0, \uB124 \uBAA8\uD241\uC774\uC5D0\uB294 \uCCAB \uB3D9\uB8CC \uB124 \uC0AC\uB78C\uC774, \uACC4\uB2E8\uC774 \uB9CC\uB098\uB294 \uB9DE\uC740\uD3B8\uC5D0\uB294 \uC57C\uACE0\uBC14 \uBD80\uC778\uC774 \uC7A0\uB4E4\uC5B4 \uC788\uC2B5\uB2C8\uB2E4."}],["criptB",{t:"\uBB34\uB364 \uB4A4\uCABD",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \xB7 \uC81C\uB300 \uB4A4",d:"\uC21C\uB840\uC790\uB4E4\uC740 \uC81C\uB300 \uC55E\uC5D0\uC11C \uAE30\uB3C4\uD55C \uB4A4 \uB3CC\uAE30\uB465\uC744 \uD55C \uBC14\uD034 \uB3CC\uBA70, \uB4A4\uCABD\uC758 \uB0AE\uC740 \uB2E8\uC5D0 \uBB34\uB98E\uC744 \uAFC7\uAE30\uB3C4 \uD569\uB2C8\uB2E4. \uC591\uCABD \uBAA8\uD241\uC774\uC758 \uCC3D\uC0B4 \uC548\uC5D0 \uB9DB\uC138\uC624 \uD615\uC81C\uC640 \uC548\uC824\uB85C \uD615\uC81C\uAC00 \uC7A0\uB4E4\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uBB38 \uB108\uBA38\uC758 \uC791\uC740 \uBC29\uC740 \uD3C9\uBA74\uB3C4\uC5D0\uC11C\uB9CC \uD655\uC778\uD574 \uB2EB\uC544 \uB450\uC5C8\uC2B5\uB2C8\uB2E4."}],["votive",{t:"\uC774\uD0C8\uB9AC\uC544 \uAD6D\uBBFC\uC758 \uB4F1",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364",d:"\uD574\uB9C8\uB2E4 10\uC6D4 4\uC77C \uCD95\uC77C\uC774\uBA74 \uC774\uD0C8\uB9AC\uC544\uC758 \uD55C \uC9C0\uBC29\uC774 \uCC28\uB840\uB85C \uB3CC\uC544\uAC00\uBA70 \uC774 \uB4F1\uC5D0 \uAE30\uB984\uC744 \uBC14\uCE69\uB2C8\uB2E4. \uB4F1\uC5D0\uB294 \uB2E8\uD14C\uC758 \u300C\uC2E0\uACE1\u300D \uCC9C\uAD6D\uD3B8 26\uACE1\uC5D0\uC11C \uB530\uC628 \uAE00\uC774 \uC788\uB294\uB370, \uC790\uC2E0\uC758 \uBE5B\uC740 \uADF8\uBD84 \uBE5B\uC758 \uD55C \uC904\uAE30\uC77C \uBFD0\uC774\uB77C\uB294 \uB73B\uC785\uB2C8\uB2E4."}],["leone",{t:"\uB808\uC624 \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1271\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uC55E \uC67C\uCABD",d:"\uC131\uC778\uC758 \uACE0\uD574 \uC0AC\uC81C\uC774\uC790 \uBE44\uC11C\uC600\uB358 \uD615\uC81C\uC785\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uC758 \uB9D1\uC740 \uB9C8\uC74C\uC744 \uC544\uAEF4 \u300C\uD558\uB290\uB2D8\uC758 \uC5B4\uB9B0\uC591\u300D\uC774\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. 1224\uB144 \uB77C \uBCA0\uB974\uB098\uC0B0\uC5D0\uC11C \uD568\uAED8 \uC9C0\uB0C8\uACE0, \uB9C8\uC74C\uC774 \uD798\uB4E4\uB358 \uB54C\uC5D0 \uC131\uC778\uC774 \uC190\uC218 \uC368 \uC900 \uAC15\uBCF5 \uCABD\uC9C0\uB97C \uD3C9\uC0DD \uD488\uACE0 \uB2E4\uB154\uC2B5\uB2C8\uB2E4. \uADF8 \uCABD\uC9C0\uAC00 \uC9C0\uAE08\uB3C4 \uC774 \uB300\uC131\uB2F9\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."}],["rufino",{t:"\uB8E8\uD53C\uB178 \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1270\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uC55E \uC624\uB978\uCABD",d:"\uC544\uC2DC\uC2DC\uC758 \uADC0\uC871\uC73C\uB85C \uC131\uB140 \uD074\uB77C\uB77C\uC758 \uC0AC\uCD0C\uC785\uB2C8\uB2E4. \uB9D0\uC218\uAC00 \uC801\uACE0 \uB298 \uAE30\uB3C4\uC5D0 \uC7A0\uACA8 \uC788\uB358 \uD615\uC81C\uB85C, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uB97C \uB450\uACE0 \uC0B4\uC544 \uC788\uC744 \uB54C \uC774\uBBF8 \uD558\uB298\uC5D0\uC11C \uC131\uC778\uC774 \uB41C \uC0AC\uB78C\uC774\uB77C\uACE0 \uD588\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uB808\uC624, \uC548\uC824\uB85C \uD615\uC81C\uC640 \uD568\uAED8 \uC2A4\uC2B9\uC5D0 \uB300\uD55C \uAE30\uC5B5\uC744 \uBAA8\uC544 \uC804\uD588\uC2B5\uB2C8\uB2E4. \uCC3D\uC0B4\uC758 \uBA85\uD328\uC5D0\uB294 \uC120\uC885\uD55C \uD574\uAC00 1249\uB144\uC73C\uB85C \uBCF4\uC774\uB294\uB370, \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 1270\uB144\uC73C\uB85C \uC801\uACE0 \uC788\uC2B5\uB2C8\uB2E4."}],["angelo",{t:"\uC548\uC824\uB85C \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1258\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uB4A4 \uC624\uB978\uCABD",d:"\uC548\uC824\uB85C \uD0C4\uD06C\uB808\uB514\uB294 \uAE30\uC0AC \uCD9C\uC2E0\uC73C\uB85C \uCCAB \uB3D9\uB8CC\uAC00 \uB41C \uC0AC\uB78C\uC785\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC740 \uADF8\uC758 \uC608\uC758 \uBC14\uB984\uACFC \uB2E4\uC815\uD568\uC744 \uBCF8\uBC1B\uC744 \uC810\uC73C\uB85C \uAF3D\uC558\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC774 \uC228\uC744 \uAC70\uB450\uAE30 \uC804 \uB808\uC624 \uD615\uC81C\uC640 \uD568\uAED8 \u300C\uD0DC\uC591\uC758 \uCC2C\uAC00\u300D\uB97C \uBD88\uB7EC \uB4DC\uB838\uB2E4\uACE0 \uD569\uB2C8\uB2E4."}],["masseo",{t:"\uB9DB\uC138\uC624 \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1280\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uB4A4 \uC67C\uCABD",d:"\uD0A4\uAC00 \uD06C\uACE0 \uB9D0\uC19C\uC528\uAC00 \uC88B\uC558\uB358 \uB9C8\uB9AC\uB0D0\uB178\uC758 \uB9DB\uC138\uC624\uC785\uB2C8\uB2E4. \u300C\uC65C \uC628 \uC138\uC0C1\uC774 \uB2F9\uC2E0\uC744 \uB530\uB985\uB2C8\uAE4C\u300D \uD558\uACE0 \uBB3B\uC790, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uD558\uB290\uB2D8\uAED8\uC11C \uC790\uAE30\uBCF4\uB2E4 \uB354 \uBABB\uB09C \uC0AC\uB78C\uC744 \uCC3E\uC9C0 \uBABB\uD558\uC168\uAE30 \uB54C\uBB38\uC774\uB77C\uACE0 \uB2F5\uD588\uB2E4\uACE0 \u300C\uC794\uAF43\uC1A1\uC774\u300D\uB294 \uC804\uD569\uB2C8\uB2E4. \uB124 \uC0AC\uB78C \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uC624\uB798 \uC0B4\uC558\uC2B5\uB2C8\uB2E4."}],["jacopa",{t:"\uC57C\uACE0\uBC14 \uBD80\uC778\uC758 \uBB34\uB364",s:"\uC57C\uCF54\uD30C \uB370\uC774 \uC138\uD14C\uC194\uB9AC \xB7 1239\uB144 \uC120\uC885 \xB7 \uACC4\uB2E8\uC774 \uB9CC\uB098\uB294 \uACF3",d:"\uB85C\uB9C8\uC758 \uADC0\uBD80\uC778\uC785\uB2C8\uB2E4. \uD68C\uADDC \uC778\uC900\uC744 \uCCAD\uD558\uB7EC \uB85C\uB9C8\uC5D0 \uC628 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uB3C4\uC6B4 \uB4A4\uB85C \uBC97\uC774 \uB418\uC5C8\uACE0, \uC131\uC778\uC740 \uBD80\uC778\uC744 \u300C\uC57C\uACE0\uBC14 \uD615\uC81C\u300D\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uC784\uC885 \uB54C \uC218\uC758\uB85C \uC4F8 \uCC9C\uACFC \uCD08\uB97C \uAC00\uC9C0\uACE0 \uC640 \uACC1\uC744 \uC9C0\uCF30\uC2B5\uB2C8\uB2E4. \uCC3D\uC0B4\uC758 \uBA85\uD328\uC5D0\uB294 \u300C\uB85C\uB9C8\uC758 \uADC0\uBD80\uC778, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC9C0\uADF9\uD788 \uACF5\uACBD\uD55C \uC774\u300D\uB77C\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uCC3D\uC0B4 \uB108\uBA38 \uB3CC\uC5D0\uB294 \u300C\uAC70\uB8E9\uD558\uACE0 \uACE0\uADC0\uD55C \uB85C\uB9C8 \uC5EC\uC778 \uC57C\uACE0\uBC14\uAC00 \uC5EC\uAE30 \uC7A0\uB4E4\uB2E4\u300D\uB77C\uB294 \uB77C\uD2F4\uC5B4 \uAE00\uC774 \uC788\uACE0, \uADF8 \uC704 \uAD6C\uB9AC \uD568\uC5D0 \uC720\uACE8\uC774 \uBAA8\uC154\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD\uC5D0 \uC788\uB358 \uBB34\uB364\uC744 1932\uB144\uC5D0 \uC774\uACF3\uC73C\uB85C \uC62E\uACBC\uC2B5\uB2C8\uB2E4."}]]);function iu({cam:i,canvas:t,poi:e,me:n,INFO:s,cur:r,pick:o,gw:a=1}){let l=document.querySelector("#marks"),c=document.querySelector("#hud"),h=6,m=[],u=document.querySelector("#card"),g=!0,x=[0,0,1,1],M=null,d=0;for(let A=0;A<h;A++){let b=document.createElement("button");b.className="mk",b.tabIndex=-1,b.innerHTML="<i></i><span></span>",b.hidden=!0,b.onclick=C=>{C.stopPropagation(),b._q&&o(b._q),b.blur()},l.append(b),m.push({b,k:null})}let f=()=>{let A=t.getBoundingClientRect(),b=c.getBoundingClientRect();x=[A.left-b.left,A.top-b.top,A.width,A.height,b.width,b.height];let C=u.getBoundingClientRect();M=C.width?[C.left-b.left,C.top-b.top,C.right-b.left,C.bottom-b.top]:null};addEventListener("resize",()=>{d=0});function w(){if(!g||c.hidden)return;d++%12===0&&f();let A=i.matrixWorldInverse.elements,b=i.projectionMatrix.elements,[C,E,p,T,O,P]=x,k=Math.min(O,P)<520,Y=[],N=i.position.x,X=i.position.y,K=i.position.z;for(let D of e){let B=D.p[0]-N,it=D.p[1]-X,wt=D.p[2]-K,Tt=Math.hypot(B,wt),qt=(D.r||12)*1.2;if(Tt>qt||Math.abs(it)>(D.up?16:4.5)||D.n[1]===0&&B*D.n[0]+wt*D.n[2]>0)continue;let[et,Mt,Ut]=D.p,Gt=A[0]*et+A[4]*Mt+A[8]*Ut+A[12],bt=A[1]*et+A[5]*Mt+A[9]*Ut+A[13],Ot=A[2]*et+A[6]*Mt+A[10]*Ut+A[14];if(Ot>-.4)continue;let Ee=b[0]*Gt/-Ot,Bt=b[5]*bt/-Ot;if(Math.abs(Ee)>.97||Math.abs(Bt)>.95)continue;let me=D.k===r();Y.push({q:D,x:C+(Ee+1)/2*p,y:E+(1-Bt)/2*T,h:Tt,near:Tt<qt/1.2,a:me,s:(me?-9:0)-(D.gate?.7:0)+Math.hypot(Ee,Bt)+Tt/qt*.7})}Y.sort((D,B)=>D.s-B.s);let st=[];for(let D of Y){if(st.length>=(k?4:h))break;if(M&&D.x>M[0]-14&&D.x<M[2]+14&&D.y>M[1]-14&&D.y<M[3]+14||D.x<12||D.y<12||D.x>O-12||D.y>P-12||st.some(it=>it.q.k===D.q.k||Math.hypot(it.x-D.x,it.y-D.y)<(D.q.gate||it.q.gate?30:44)))continue;let B=s[D.q.k]?D.q.gate?D.q.name.length*18*a+38:Math.max(D.q.story?120*a:0,s[D.q.k].t.length*15*a+34):0;B&&(D.lx=B+12>O?O/2:Math.max(B/2+6,Math.min(O-B/2-6,D.x)),D.l=(D.near||D.a||D.q.gate)&&!(M&&D.lx+B/2>M[0]&&D.lx-B/2<M[2]&&D.y+54>M[1]&&D.y+18<M[3])&&!st.some(it=>it.l&&Math.abs(it.y-D.y)<(it.q.story||D.q.story?52:34)&&Math.abs(it.lx-D.lx)<(it.w+B)/2+6),D.w=B,st.push(D))}let q=[];for(let D of m){let B=st.find(it=>it.q.k===D.k&&!it.e);B?B.e=D:q.push(D)}for(let D of st)D.e||(D.e=q.pop());for(let D of q)D.k=null,D.b.hidden=!0;for(let D of st){let{b:B}=D.e;(D.e.k!==D.q.k||B._g!==!!D.q.gate)&&(D.e.k=D.q.k,B._g=!!D.q.gate,B.classList.toggle("gate",B._g),B.classList.toggle("story",!!D.q.story),B.querySelector("span").dataset.c=D.q.story||"",B.querySelector("span").textContent=D.q.name||s[D.q.k].t,B.setAttribute("aria-label",s[D.q.k].t+" \uD574\uC124 \uBCF4\uAE30")),B._q=D.q,B.hidden=!1,B.classList.toggle("on",D.a),B.classList.toggle("name",D.l),B.lastChild.style.marginLeft=(D.lx-D.x).toFixed(0)+"px",B.style.transform=`translate(${D.x.toFixed(1)}px,${D.y.toFixed(1)}px)`}}return{draw:w,toggle(){return g=!g,l.hidden=!g,g}}}function su(i,t,e,n=3){let s=(d,f,w,A)=>{let b=i.createBiquadFilter();return b.type=d,b.frequency.value=f,w&&(b.gain.value=w),A&&(b.Q.value=A),b},r=d=>{let f=i.createGain();return f.gain.value=d,f},o=[s("highpass",130,0,.6),s("peaking",320,-2,.9),s("peaking",2700,-7,.8),s("highshelf",4200,-9),s("lowpass",5200,0,.5)],a=t;for(let d of o)a.connect(d),a=d;let l=i.sampleRate,c=4.6,h=Math.round(l*c),m=i.createBuffer(2,h,l);for(let d=0;d<2;d++){let f=m.getChannelData(d),w=0;for(let A=0;A<h;A++){let b=A/l,C=Math.min(1,.42*Math.exp(-b*.9)+.05);w+=(Math.random()*2-1-w)*C,f[A]=w*Math.exp(-6.9*b/c)*Math.min(1,b/.05)*(1+.9*b)}}let u=i.createDelay(.2),g=i.createConvolver(),x=r(.5),M=r(.62);u.delayTime.value=.045,g.buffer=m,n&1&&a.connect(x),x.connect(e),n&2&&a.connect(u),u.connect(g),g.connect(M),M.connect(e)}function ru({btn:i,load:t,label:e}){let n=!0,s=null,r,o,a=null,l=null,c=null,h=0,m=!1;try{n=localStorage.getItem("music")!=="off"}catch{}let u=()=>{i.setAttribute("aria-pressed",n),e(i,n)};function g(){if(clearTimeout(h),!n||!a||l)return;if(c){try{c.stop()}catch{}c=null}let f=l=s.createBufferSource();f.buffer=a,f.connect(o),f.onended=()=>{l===f&&(l=null,h=setTimeout(g,12*1e3))},f.start()}let x=(f,w)=>{let A=r.gain,b=s.currentTime;A.cancelScheduledValues(b),A.setValueAtTime(A.value,b),A.linearRampToValueAtTime(f,b+w)};async function M(f){if(s=s||f,!(!s||!n||m)){if(r||(r=s.createGain(),r.gain.value=0,r.connect(s.destination),o=s.createGain(),su(s,o,r)),!a){m=!0;try{a=await s.decodeAudioData(await t())}catch{}m=!1}a&&n&&(g(),x(.105,4))}}function d(f){n=!n;try{localStorage.setItem("music",n?"on":"off")}catch{}if(u(),n)M(f);else if(r){clearTimeout(h),x(0,1.2);let w=l;l=null,w&&(c=w,w.stop(s.currentTime+1.3))}}return u(),{start:M,toggle:d,chapel:su,VOL:.105,get buf(){return a},get state(){return{on:n,playing:!!l,gain:r?r.gain.value:0,len:a?a.duration:0,ctx:s?s.state:null}}}}var ri=(i,t,e,n,s,r,o)=>({k:i,name:t,lv:"L",box:e,chapel:1,gate:{k:i,name:t,p:n,n:s,r,gate:1,to:o}}),Ia=(i,t,e,n)=>[t>0?7.35:-n,t>0?n:-7.35,e-3.5,e+3.5],nc=[ri("nicola","\uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9",[14.9,22,-3.3,3.3],[15,3.35,0],[-1,0,0],11,[16.7,0,21,2.4,0]),ri("sgiov","\uC138\uB840\uC790 \uC131 \uC694\uD55C \uACBD\uB2F9",[-22,-14.9,-3.3,3.3],[-15,3.35,0],[1,0,0],11,[-16.9,0,-21,2.4,0]),ri("ch_madd","\uB9C8\uB9AC\uC544 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9",Ia("",1,12,14.8),[7,3.3,12],[-1,0,0],21,[9.2,12,14.6,2.6,12]),ri("ch_anto","\uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9",Ia("",1,23,14.8),[7,3.3,23],[-1,0,0],21,[9.2,23,14.6,2.6,23]),ri("ch_ludo","\uC131 \uB8E8\uB3C4\uBE44\uCF54 \uACBD\uB2F9",Ia("",1,34,14.8),[7,3.3,34],[-1,0,0],21,[9.2,34,14.6,2.6,34]),ri("martin","\uC131 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9",Ia("",-1,34,15.5),[-7,3.3,34],[1,0,0],21,[-9.6,34,-14.6,2.8,34]),ri("ch_x","\uC131 \uBCA0\uB4DC\uB85C \uB370 \uC54C\uCE78\uD0C0\uB77C \uACBD\uB2F9",[-12.5,-7.35,20.5,25.4],[-7,3.3,23],[1,0,0],21,[-9,23,-12,2.4,23]),ri("cath","\uC131\uB140 \uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9",[18.95,27,41.7,48.3],[19,3.4,45],[-1,0,0],17,[20.4,45,26,2.4,45]),ri("abate","\uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9",[9.8,16.2,50.45,58],[13,3.4,50.5],[0,0,-1],12,[13,52,13,2.4,57]),ri("sebast","\uC131 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178 \uACBD\uB2F9",[-12.2,-9.2,39.4,41.6],[-10.7,3.2,39.5],[0,0,1],8,[-10.7,41.2,-10.7,2,39.4]),{k:"p_link",name:"\uACBD\uB2F9\uC744 \uC787\uB294 \uD1B5\uB85C",lv:"L",box:[7.5,15,6.9,31]},{k:"p_tR",name:"\uC624\uB978\uCABD \uB0A0\uAC1C",lv:"L",box:[7,15,-6.6,6.9]},{k:"p_tL",name:"\uC67C\uCABD \uB0A0\uAC1C",lv:"L",box:[-15,-7,-6.6,6.9]},{k:"p_cross",name:"\uC911\uC559 \uC81C\uB300",lv:"L",box:[-7,7,-6.2,6.5]},{k:"p_apse",name:"\uC131\uAC00\uB300\uC11D",lv:"L",box:[-7,7,-16,-6.2]},{k:"p_nave",name:"\uC2E0\uC790\uC11D",lv:"L",box:[-7,7,6.5,39.5]},{k:"p_nar",name:"\uC785\uAD6C \uCABD \uB113\uC740 \uBC29",lv:"L",box:[-19,19,39.5,50.6]},{k:"p_uapse",name:"\uC81C\uB300 \uB4A4\uCABD",lv:"U",box:[-7,7,-16,-6.2]},{k:"p_ucross",name:"\uC911\uC559 \uC81C\uB300",lv:"U",box:[-7,7,-6.2,6.5]},{k:"p_utR",name:"\uC624\uB978\uCABD \uB0A0\uAC1C",lv:"U",box:[7,16,-6.6,6.6]},{k:"p_utL",name:"\uC67C\uCABD \uB0A0\uAC1C",lv:"U",box:[-16,-7,-6.6,6.6]},{k:"p_unave",name:"\uC2E0\uC790\uC11D",lv:"U",box:[-7,7,6.5,51]}],ec={p_nar:["\uC785\uAD6C \uCABD \uB113\uC740 \uBC29","\uC544\uB798 \uAD11\uC7A5\uC758 \uC815\uBB38\uC73C\uB85C \uB4E4\uC5B4\uC624\uBA74 \uCC98\uC74C \uB9CC\uB098\uB294 \uACF3\uC785\uB2C8\uB2E4. \uC2E0\uC790\uC11D\uC774 \uC788\uB294 \uAE34 \uACF5\uAC04\uACFC \uC9C1\uAC01\uC73C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uC815\uBB38 \uB9DE\uC740\uD3B8 \uB05D\uC5D0\uB294 \uC131\uB140 \uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9\uC774, \uADF8 \uC624\uB978\uD3B8\uC5D0\uB294 \uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBCBD\uC744 \uB530\uB77C \uCCB4\uB974\uD0A4 \uAC00\uBB38\uC758 \uBB34\uB364, \uB124\uD53C\uC2A4 \uBC1C\uCF54\uB2C8, \uBE0C\uB9AC\uC5D4\uC758 \uC694\uD55C\uC73C\uB85C \uC804\uD558\uB294 \uBB34\uB364\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4."],p_nave:["\uD558\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D","\uC81C\uB300\uB85C \uC774\uC5B4\uC9C0\uB294 \uAE34 \uBC29\uC785\uB2C8\uB2E4. \uB0AE\uACE0 \uAD75\uC740 \uC544\uCE58\uAC00 \uC774\uC5B4\uC838 \uC5B4\uB461\uACE0 \uACE0\uC694\uD569\uB2C8\uB2E4. \uC591\uC606 \uBCBD\uC5D0\uB294 \uC774 \uB300\uC131\uB2F9\uC5D0\uC11C \uAC00\uC7A5 \uC624\uB798\uB41C \uBCBD\uD654\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uD55C\uCABD\uC740 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C, \uB9DE\uC740\uCABD\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\uC785\uB2C8\uB2E4. \uB098\uC911\uC5D0 \uBCBD\uC744 \uB6AB\uC5B4 \uACBD\uB2F9\uC744 \uB0B4\uBA74\uC11C \uADF8\uB9BC\uC774 \uC798\uB824 \uB098\uAC00 \uC77C\uBD80\uB9CC \uB0A8\uC558\uC2B5\uB2C8\uB2E4. \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uC624\uB978\uCABD\uC5D0 \uACBD\uB2F9\uC774 \uC14B, \uC67C\uCABD\uC5D0 \uB458 \uC788\uC2B5\uB2C8\uB2E4. \uC2E0\uC790\uB4E4\uC774 \uC549\uB294 \uC774 \uAE34 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC2E0\uB791(\u8EAB\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_link:["\uACBD\uB2F9\uC744 \uC787\uB294 \uD1B5\uB85C","\uC624\uB978\uCABD \uC138 \uACBD\uB2F9\uC740 \uBCBD\uC5D0 \uB6AB\uB9B0 \uB0AE\uC740 \uD1B5\uB85C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC2E0\uC790\uC11D\uC73C\uB85C \uB098\uAC00\uC9C0 \uC54A\uACE0\uB3C4 \uACBD\uB2F9\uC5D0\uC11C \uACBD\uB2F9\uC73C\uB85C, \uB2E4\uC2DC \uC624\uB978\uCABD \uB0A0\uAC1C\uB85C \uAC08 \uC218 \uC788\uC2B5\uB2C8\uB2E4."],p_cross:["\uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300","\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \uBC14\uB85C \uC704\uC5D0 \uB193\uC778 \uC81C\uB300\uB85C, 1253\uB144\uC5D0 \uCD95\uC131\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uACE0\uAC1C\uB97C \uB4E4\uBA74 \uCC9C\uC7A5\uC5D0 \uB124 \uD3ED\uC758 \uADF8\uB9BC\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uCCAD\uBE48\uACFC \uC815\uACB0\uACFC \uC21C\uBA85, \uADF8\uB9AC\uACE0 \uC601\uAD11 \uC18D\uC758 \uD504\uB780\uCE58\uC2A4\uCF54\uC785\uB2C8\uB2E4. \uC591\uC606\uC740 \uB450 \uB0A0\uAC1C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4."],p_apse:["\uD558\uBD80\uC131\uB2F9 \uC131\uAC00\uB300\uC11D","1471\uB144\uC5D0 \uB9CC\uB4E0 \uB098\uBB34 \uC131\uAC00\uB300\uC11D\uC774 \uB465\uADFC \uBCBD\uC744 \uB530\uB77C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uADF8 \uC704\uC758 \u300C\uCD5C\uD6C4\uC758 \uC2EC\uD310\u300D\uC740 1623\uB144 \uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774\uAC00 \uADF8\uB838\uC2B5\uB2C8\uB2E4."],p_tR:["\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C","\uC870\uD1A0\uC640 \uC81C\uC790\uB4E4\uC774 \uC608\uC218\uB2D8\uC758 \uC5B4\uB9B0 \uC2DC\uC808\uACFC \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAE30\uC801\uC744 \uADF8\uB9B0 \uACF3\uC785\uB2C8\uB2E4. \uBCBD \uC544\uB798\uCABD\uC5D0\uB294 \uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uC131\uBAA8\uC790\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC788\uACE0, \uADF8 \uC544\uB798\uC5D0 \uCD08\uAE30 \uB3D9\uB8CC \uB2E4\uC12F \uBD84\uC774 \uBB3B\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uC5D0\uB294 \uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB3CC\uACC4\uB2E8\uC740 \uC0C1\uBD80\uC131\uB2F9\uC73C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_tL:["\uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C","\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0\uAC00 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C\uC744 \uADF8\uB9B0 \uACF3\uC785\uB2C8\uB2E4. \uAC00\uC7A5 \uD070 \uADF8\uB9BC\uC740 \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC774\uACE0, \uADF8 \uC544\uB798\uCABD\uC5D0\uB294 \uC131\uBAA8\uC790\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54, \uC131 \uC694\uD55C\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uC5D0\uB294 \uC138\uB840\uC790 \uC131 \uC694\uD55C \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_unave:["\uC0C1\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D","\uB192\uC740 \uCC3D\uC73C\uB85C \uBE5B\uC774 \uC3DF\uC544\uC9C0\uB294 \uBC1D\uC740 \uBC29\uC785\uB2C8\uB2E4. \uBCBD \uC544\uB798\uCABD\uC5D0\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560 \uC2A4\uBB3C\uC5EC\uB35F \uC7A5\uBA74\uC774 \uC785\uAD6C \uCABD\uC73C\uB85C \uAC14\uB2E4\uAC00 \uB418\uB3CC\uC544\uC624\uBA70 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uADF8 \uC704 \uCC3D \uC591\uC606\uC5D0\uB294 \uAD6C\uC57D\uACFC \uC2E0\uC57D \uC774\uC57C\uAE30\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC2E0\uC790\uB4E4\uC774 \uC549\uB294 \uC774 \uAE34 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC2E0\uB791(\u8EAB\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_ucross:["\uC0C1\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300","\uC2E0\uC790\uC11D\uACFC \uB450 \uB0A0\uAC1C\uAC00 \uB9CC\uB098\uB294 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 \uB124 \uBCF5\uC74C\uC0AC\uAC00\uAC00 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. 1997\uB144 \uC9C0\uC9C4 \uB54C \uCC9C\uC7A5 \uC77C\uBD80\uAC00 \uBB34\uB108\uC84C\uB2E4\uAC00 \uBCF5\uC6D0\uB418\uC5C8\uC2B5\uB2C8\uB2E4."],p_uapse:["\uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD","\uAC00\uC6B4\uB370\uC5D0 \uAD50\uD669\uC88C\uAC00 \uC788\uACE0, \uC591\uC606\uC73C\uB85C \uB098\uBB34 \uC131\uAC00\uB300\uC11D\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uBCBD\uC5D0\uB294 \uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uC131\uBAA8\uB2D8\uC758 \uB9C8\uC9C0\uB9C9 \uB0A0\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBB3C\uAC10 \uC18D\uC758 \uB0A9\uC774 \uAC80\uAC8C \uBCC0\uD574 \uBC1D\uACE0 \uC5B4\uB450\uC6B4 \uACF3\uC774 \uB4A4\uBC14\uB010 \uB4EF \uBCF4\uC785\uB2C8\uB2E4. \uC81C\uB300 \uB4A4\uC758 \uC774 \uB465\uADFC \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC571\uC2A4\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_utR:["\uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C","\uBCA0\uB4DC\uB85C\uC640 \uBC14\uC624\uB85C \uC0AC\uB3C4\uC758 \uC774\uC57C\uAE30\uAC00 \uADF8\uB824\uC9C4 \uACF3\uC785\uB2C8\uB2E4. \uADF8\uB9BC\uC774 \uB9CE\uC774 \uBC14\uB798\uACE0 \uB5A8\uC5B4\uC838 \uB098\uAC14\uB294\uB370, \uC774\uAC83\uC774 \uC9C0\uAE08\uC758 \uC2E4\uC81C \uBAA8\uC2B5\uC785\uB2C8\uB2E4. \uC704\uCABD\uC5D0\uB294 \uC0AC\uB3C4\uB4E4\uC774 \uC11C \uC788\uB294 \uD68C\uB791\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_utL:["\uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C","\uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uBB35\uC2DC\uB85D \uC7A5\uBA74\uB4E4\uACFC \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBB3C\uAC10\uC774 \uBCC0\uD574 \uD751\uBC31 \uC0AC\uC9C4\uC758 \uC6D0\uD310\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4. \uC704\uCABD\uC5D0\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uC11C \uC788\uB294 \uD68C\uB791\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."]};for(let i of nc)ec[i.k]&&(Oi[i.k]={t:ec[i.k][0],s:i.lv==="U"?"\uC0C1\uBD80\uC131\uB2F9":"\uD558\uBD80\uC131\uB2F9",d:ec[i.k][1]});var ou=nc.filter(i=>i.gate).map(i=>i.gate),Vm=(i,t,e)=>{let n=Math.abs(t-11)<.8?"U":t>-.4&&t<3.2?"L":null;return n&&nc.find(s=>s.lv===n&&i>=s.box[0]&&i<=s.box[1]&&e>=s.box[2]&&e<=s.box[3])||null};function au({me:i,NAME:t,zone:e,show:n,hold:s,busy:r,compact:o,pinned:a}){let l=document.querySelector("#where"),c=l.querySelector("b"),h=l.querySelector("i"),m=new Set,u,g=null,x=0,M=0;return l.onclick=()=>{g&&(n(g.k,!0),s(15e3),M=a())},()=>{let d=e(),f=d==="U"||d==="L"||d==="S"?Vm(i.x,i.y,i.z):null,w=d+(f?f.k:""),A=performance.now();w!==u&&(u=w,g=f,x=A,M&&a()===M&&s(0),M=0,c.textContent=f&&f.chapel?f.name:t[d][0],h.textContent=f?(f.chapel?t[f.lv][0]:f.name)+" \xB7 \uC124\uBA85 \uBCF4\uAE30":t[d][1],l.classList.toggle("has",!!f)),g&&!m.has(g.k)&&A-x>700&&!r()&&(m.add(g.k),n(g.k,!!g.chapel&&!o),s(g.chapel?o?8e3:15e3:5e3),M=a())}}var Bi="\uC21C\uB840\uC790\uC758 \uC774\uC57C\uAE30",ic="\uBA38\uBB3C\uB7EC \uC0DD\uAC01\uD558\uAE30",lu=[["st_hill",Bi,"\uC9C0\uC625\uC758 \uC5B8\uB355, \uB099\uC6D0\uC758 \uC5B8\uB355","\uD558\uBD80\uC131\uB2F9 \uC815\uBB38",[-18.85,3.1,46.2],[1,0,0],7,"\uC774 \uC131\uB2F9\uC774 \uC120 \uC790\uB9AC\uB294 \uBCF8\uB798 \uC131 \uBC16\uC758 \uCC98\uD615\uC7A5\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC740 \u300C\uC9C0\uC625\uC758 \uC5B8\uB355\u300D\uC774\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC131\uC778\uC774 \uB41C \uB2E4\uC74C \uB0A0\uC778 1228\uB144 7\uC6D4 17\uC77C, \uADF8\uB808\uACE0\uB9AC\uC624 9\uC138 \uAD50\uD669\uC774 \uC774\uACF3\uC5D0 \uCCAB \uB3CC\uC744 \uB193\uACE0 \u300C\uB099\uC6D0\uC758 \uC5B8\uB355\u300D\uC774\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC774\uACF3\uC774 \uC5B8\uC820\uAC00 \uCC9C\uAD6D\uC758 \uBB38\uC774\uB77C \uBD88\uB9B4 \uAC83\uC774\uB77C\uACE0 \uBBF8\uB9AC \uB9D0\uD588\uB2E4\uB294 \uC774\uC57C\uAE30\uB3C4 14\uC138\uAE30 \uCC45\uC5D0 \uC804\uD569\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC774 \uAC00\uC7A5 \uAEBC\uB9AC\uB358 \uB545\uC774 \uC21C\uB840\uC790\uAC00 \uAC00\uC7A5 \uADF8\uB9AC\uC6CC\uD558\uB294 \uACF3\uC774 \uB418\uC5C8\uC2B5\uB2C8\uB2E4."],["st_doors",Bi,"\uB098\uBB34 \uBB38\uC5D0 \uC0C8\uAE34 \uB124 \uC131\uC778","\uD558\uBD80\uC131\uB2F9 \uC815\uBB38",[-18.85,.7,43.8],[1,0,0],7,"\uC815\uBB38\uC758 \uB098\uBB34 \uBB38\uC9DD\uC5D0\uB294 \uB124 \uC131\uC778\uC758 \uC0B6\uC774 \uC0C8\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uD55C\uCABD \uBB38\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uD074\uB77C\uB77C\uB85C, 1564\uB144\uC5D0 \uAD6C\uBE44\uC624\uC758 \uC6B0\uACE8\uB9AC\uB178\uAC00 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uB978 \uCABD \uBB38\uC740 \uD30C\uB3C4\uBC14\uC758 \uC548\uD1A0\uB2C8\uC624\uC640 \uD234\uB8E8\uC988\uC758 \uB8E8\uB3C4\uBE44\uCF54\uB85C, 1573\uB144\uC5D0 \uD3FC\uD398\uC624\uAC00 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uBC14\uAE65 \uAD11\uC7A5\uC758 \uD68C\uB791 \uBCBD\uC5D0\uB294 \uC21C\uB840\uC790\uB4E4\uC774 \uB9D0\uC744 \uB9E4\uC5B4 \uB450\uB358 \uACE0\uB9AC\uAC00 \uC544\uC9C1 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uBB38\uC5D0 \uC0C8\uAE34 \uBAA8\uC2B5\uC744 \uC62E\uAE30\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."],["st_head",Bi,"\uC628 \uD615\uC81C\uD68C\uC758 \uBA38\uB9AC\uC694 \uC5B4\uBA38\uB2C8","\uBB34\uB364 \uACBD\uB2F9",[4.3,-3.7,14.6],[-1,0,0],5.4,"1230\uB144 4\uC6D4, \uADF8\uB808\uACE0\uB9AC\uC624 9\uC138 \uAD50\uD669\uC740 \uC774 \uC131\uB2F9\uC744 \uC791\uC740 \uD615\uC81C\uD68C \uC804\uCCB4\uC758 \u300C\uBA38\uB9AC\uC694 \uC5B4\uBA38\uB2C8\u300D\uB85C \uC120\uC5B8\uD588\uC2B5\uB2C8\uB2E4. \uD55C \uB2EC \uB4A4 \uC131\uC778\uC758 \uC720\uD574\uB97C \uC62E\uAE30\uB294 \uB0A0\uC5D0\uB294 \uC5EC\uB7EC \uB098\uB77C\uC5D0\uC11C \uC628 \uD615\uC81C \uC774\uCC9C\uC5EC \uBA85\uC774 \uD589\uB82C\uC5D0 \uD568\uAED8\uD588\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC138\uACC4 \uC5B4\uB514\uC5D0 \uC788\uB4E0, \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAE38\uC744 \uAC77\uB294 \uC774\uB4E4\uC5D0\uAC8C \uC774\uACF3\uC740 \uC5B4\uBA38\uB2C8\uC758 \uC9D1\uC785\uB2C8\uB2E4."],["st_test",Bi,"\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB0A8\uAE34 \uB9D0","\uBB34\uB364 \uB4A4\uCABD",[0,-3.5,-1.95],[0,0,-1],5,`\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC720\uC5B8\uC758 \uCCAB\uBA38\uB9AC\uC5D0\uC11C \uB098\uBCD1 \uD658\uC790\uB4E4\uC744 \uB5A0\uC62C\uB9BD\uB2C8\uB2E4. \uBCF4\uAE30\uC870\uCC28 \uC5ED\uACB9\uB358 \uADF8\uB4E4\uC5D0\uAC8C \uC8FC\uB2D8\uAED8\uC11C \uC790\uC2E0\uC744 \uB370\uB824\uAC00\uC168\uACE0, \uADF8\uB4E4\uACFC \uD568\uAED8 \uC9C0\uB0B4\uACE0 \uB098\uB2C8 \uC5ED\uACB9\uB358 \uAC83\uC774 \uBAB8\uACFC \uB9C8\uC74C\uC758 \uB2E8\uB9DB\uC73C\uB85C \uBC14\uB00C\uC5C8\uB2E4\uACE0 \uD588\uC2B5\uB2C8\uB2E4. \uADF8\uC758 \uD68C\uAC1C\uB294 \uAC70\uAE30\uC11C \uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4.
\uC2DC\uC5D0\uB098\uC5D0\uC11C \uBCD1\uC774 \uAE4A\uC5B4 \uB9D0\uD560 \uD798\uC870\uCC28 \uC5C6\uC744 \uB54C\uC5D0\uB294 \uD615\uC81C\uB4E4\uC5D0\uAC8C \uC138 \uAC00\uC9C0\uB9CC \uBD80\uD0C1\uD588\uC2B5\uB2C8\uB2E4. \uC11C\uB85C \uC0AC\uB791\uD560 \uAC83, \uAC70\uB8E9\uD55C \uAC00\uB09C\uC744 \uC0AC\uB791\uD558\uACE0 \uC9C0\uD0AC \uAC83, \uC5B4\uBA38\uB2C8\uC778 \uAD50\uD68C\uC5D0 \uCDA9\uC2E4\uD560 \uAC83\uC785\uB2C8\uB2E4.`],["st_elia",Bi,"\uC5D8\uB9AC\uC544 \uD615\uC81C\uC758 \uD3B8\uC9C0","\uC0C1\uBD80\uC131\uB2F9 \xB7 \u300C\uC8FD\uC74C\uACFC \uC2B9\uCC9C\u300D \uC544\uB798",[-6.45,12.95,37],[1,0,0],7,"\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC138\uC0C1\uC744 \uB5A0\uB098\uC790 \uC5D8\uB9AC\uC544 \uD615\uC81C\uAC00 \uC628 \uD615\uC81C\uD68C\uC5D0 \uC54C\uB838\uB2E4\uACE0 \uC804\uD558\uB294 \uD3B8\uC9C0\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uADF8\uB294 \uC774\uC81C \uC6B0\uB9AC\uAC00 \u300C\uC6B0\uB9AC \uB208\uC758 \uBE5B\u300D\uC744 \uC783\uACE0 \uACE0\uC544\uAC00 \uB418\uC5C8\uB2E4\uBA70, \uD568\uAED8 \uC6B8\uC5B4 \uB2EC\uB77C\uACE0 \uC501\uB2C8\uB2E4. \uADF8\uB7EC\uBA74\uC11C\uB3C4 \uD070 \uAE30\uC068\uC744 \uD558\uB098 \uC804\uD569\uB2C8\uB2E4. \uC131\uC778\uC758 \uBAB8\uC5D0 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uB2E4\uC12F \uC0C1\uCC98\uAC00 \uC788\uC5C8\uB2E4\uB294 \uC18C\uC2DD\uC785\uB2C8\uB2E4. \uBCD1\uC73C\uB85C \uAD73\uC5B4 \uC788\uB358 \uBAB8\uC740 \uC138\uC0C1\uC744 \uB5A0\uB09C \uB4A4 \uC5B4\uB9B0\uC544\uC774\uCC98\uB7FC \uBD80\uB4DC\uB7EC\uC6CC\uC84C\uACE0, \uC5BC\uAD74\uC740 \uBE5B\uB0AC\uB2E4\uACE0 \uC801\uC5C8\uC2B5\uB2C8\uB2E4."],["st_cross",Bi,"\uC0AC\uB77C\uC9C4 \uC2ED\uC790\uAC00","\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC2E0\uC790\uC11D\uACFC \uC81C\uB300 \uC0AC\uC774\uC758 \uB192\uC740 \uACF3",[0,18,7.2],[0,0,1],24,"\uC608\uC804\uC5D0\uB294 \uC774 \uB192\uC740 \uACF3\uC5D0 \uB4E4\uBCF4\uAC00 \uAC00\uB85C\uB193\uC774\uACE0, \uADF8 \uC704\uC5D0 \uD070 \uCC44\uC0C9 \uC2ED\uC790\uAC00\uAC00 \uC11C \uC788\uC5C8\uC2B5\uB2C8\uB2E4. 1236\uB144\uC5D0 \uC5D8\uB9AC\uC544 \uD615\uC81C\uC758 \uBD80\uD0C1\uC73C\uB85C \uC900\uD0C0 \uD53C\uC0AC\uB178\uAC00 \uADF8\uB838\uACE0, \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBC1C\uCE58\uC5D0\uB294 \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD558\uB294 \uC5D8\uB9AC\uC544\uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00\uB294 17\uC138\uAE30 \uBB34\uB835\uAE4C\uC9C0 \uC774\uACF3\uC5D0 \uC788\uB2E4\uAC00 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4. \uBCBD\uD654 \u300C\uC624\uC0C1\uC744 \uD655\uC778\uD558\uB2E4\u300D\uC5D0 \uB4E4\uBCF4 \uC704\uC758 \uC2ED\uC790\uAC00\uAC00 \uADF8\uB824\uC838 \uC788\uC5B4, \uC61B \uBAA8\uC2B5\uC744 \uC9D0\uC791\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",1],["st_glass",Bi,"\uBE5B\uC73C\uB85C \uC77D\uB294 \uC131\uACBD","\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC81C\uB300 \uB4A4\uCABD \uC0C9\uC720\uB9AC \uCC3D",[0,21.6,-11.4],[0,0,1],19,"\uC81C\uB300 \uB4A4\uCABD\uC758 \uC138 \uCC3D\uC5D0\uB294 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC5B4\uB9B0 \uC2DC\uC808\uACFC \uD65C\uB3D9, \uC218\uB09C\uC774 \uADF8\uC640 \uC9DD\uC744 \uC774\uB8E8\uB294 \uAD6C\uC57D \uC774\uC57C\uAE30\uC640 \uB098\uB780\uD788 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uD0C8\uB9AC\uC544\uC5D0\uC11C \uAC00\uC7A5 \uBA3C\uC800 \uB9CC\uB4E0 \uADF8\uB9BC \uC0C9\uC720\uB9AC \uCC3D\uC73C\uB85C, 13\uC138\uAE30 \uC911\uC5FD \uC54C\uD504\uC2A4 \uBD81\uCABD\uC5D0\uC11C \uC628 \uC7A5\uC778\uB4E4\uC758 \uC19C\uC528\uC785\uB2C8\uB2E4. \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 \uD504\uB791\uC2A4 \uD654\uD30C\uB85C \uC801\uC5C8\uC9C0\uB9CC, \uBBF8\uC220\uC0AC \uCC45\uC740 \uC774 \uCC3D\uC744 \uB3C5\uC77C \uCABD \uC7A5\uC778\uC758 \uAC83\uC73C\uB85C, \uC2E0\uC790\uC11D\uC758 \uC77C\uBD80 \uCC3D\uC744 \uD504\uB791\uC2A4 \uC7A5\uC778\uC758 \uAC83\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uAE00\uC744 \uC77D\uC9C0 \uBABB\uD558\uB358 \uC774\uB4E4\uB3C4 \uBE5B \uC18D\uC5D0\uC11C \uC131\uACBD\uC744 \uC77D\uC5C8\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uCC3D\uC758 \uADF8\uB9BC\uC744 \uB2E8\uC21C\uD558\uAC8C \uB098\uD0C0\uB0C8\uC2B5\uB2C8\uB2E4.",1],["st_pass",Bi,"\uB9C9\uD600 \uBC84\uB9B0 \uBE44\uBC00 \uD1B5\uB85C","\uD558\uBD80\uC131\uB2F9 \xB7 \uC81C\uB300 \uB4A4 \uC131\uAC00\uB300\uC11D",[2.7,1.1,-7.6],[0,0,-1],5.5,"\uD55C\uB54C \uC774 \uC131\uAC00\uB300\uC11D\uC5D0\uC11C \uC81C\uB300 \uC544\uB798\uC758 \uBB34\uB364\uAE4C\uC9C0 \uC774\uC5B4\uC9C0\uB294 \uBE44\uBC00 \uD1B5\uB85C\uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. 1442\uB144\uC5D0 \uC774\uC6C3 \uB3C4\uC2DC \uD398\uB8E8\uC790\uAC00 \uC131\uC778\uC758 \uC720\uD574\uB97C \uB2EC\uB77C\uACE0 \uD588\uC9C0\uB9CC \uAD50\uD669\uC740 \uAC70\uC808\uD588\uACE0, 1476\uB144\uC5D0\uB294 \uC2DD\uC2A4\uD1A0 4\uC138 \uAD50\uD669\uC758 \uBA85\uC73C\uB85C \uD1B5\uB85C\uAC00 \uB9C9\uD614\uC2B5\uB2C8\uB2E4. \uADF8 \uB4A4\uB85C \uBB34\uB364\uC758 \uC815\uD655\uD55C \uC790\uB9AC\uB294 \uC78A\uD614\uACE0, \uC5EC\uB7EC \uBC88 \uCC3E\uC740 \uB05D\uC5D0 1818\uB144\uC5D0\uC57C \uB2E4\uC2DC \uB4DC\uB7EC\uB0AC\uC2B5\uB2C8\uB2E4."],["md_tomb",ic,"\uBB34\uB364 \uC55E\uC5D0\uC11C","\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364",[0,-3.6,2],[0,0,1],7,`\uADF8\uB294 \uAC00\uC9C4 \uAC83\uC744 \uBAA8\uB450 \uB0B4\uB824\uB193\uACE0 \uC774 \uB3CC \uC18D\uC5D0 \uB204\uC6E0\uC2B5\uB2C8\uB2E4.
\uB098\uB294 \uC9C0\uAE08 \uBB34\uC5C7\uC744 \uC950\uACE0 \uC774 \uC55E\uC5D0 \uC11C \uC788\uC2B5\uB2C8\uAE4C? \uC774 \uC0AC\uB78C\uC744 \uC6B0\uB9AC\uC5D0\uAC8C \uBCF4\uB0B4 \uC8FC\uC2E0 \uBD84\uAED8 \uACE0\uB9D9\uB2E4\uB294 \uB9D0 \uD55C\uB9C8\uB514\uB97C \uB4DC\uB824 \uBCF4\uC138\uC694.`],["md_low",ic,"\uB0AE\uACE0 \uC5B4\uB450\uC6B4 \uACF3\uC5D0\uC11C","\uD558\uBD80\uC131\uB2F9 \xB7 \uC2E0\uC790\uC11D",[-3.4,1.25,15.5],[1,0,0],6,`\uC774 \uC544\uB798\uCE35\uC758 \uC5B4\uB460\uC740 \uD68C\uAC1C\uD558\uB294 \uC0B6\uC744 \uB2EE\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC5B4\uB460\uC5D0 \uB208\uC774 \uC775\uC73C\uBA74 \uAE08\uBE5B\uC774 \uC870\uAE08\uC529 \uBCF4\uC774\uAE30 \uC2DC\uC791\uD569\uB2C8\uB2E4.
\uB0B4 \uC548\uC5D0\uC11C \uC544\uC9C1 \uBE5B\uC744 \uAE30\uB2E4\uB9AC\uB294 \uACF3\uC740 \uC5B4\uB514\uC785\uB2C8\uAE4C?`],["md_up",ic,"\uB192\uACE0 \uBC1D\uC740 \uACF3\uC5D0\uC11C","\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC2E0\uC790\uC11D",[-3.4,12.2,15.5],[1,0,0],6,`\uC704\uCE35\uC758 \uBE5B\uC740 \uD558\uB290\uB2D8 \uC548\uC5D0\uC11C \uB204\uB9AC\uB294 \uC601\uAD11\uC744 \uB5A0\uC62C\uB9AC\uAC8C \uD569\uB2C8\uB2E4. \uADF8\uB7F0\uB370 \uC774 \uC131\uB2F9\uC740 \uC5B4\uB450\uC6B4 \uC544\uB798\uCE35\uC744 \uB51B\uACE0 \uC11C \uC788\uC2B5\uB2C8\uB2E4.
\uBCBD\uC744 \uB530\uB77C \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0B6\uC744 \uAC78\uC73C\uBA70, \uB0B4 \uB9C8\uC74C\uC5D0 \uAC00\uC7A5 \uC624\uB798 \uB0A8\uB294 \uC7A5\uBA74\uC740 \uBB34\uC5C7\uC785\uB2C8\uAE4C?`]];for(let[i,t,e,n,,,,s]of lu)Oi[i]={t:e,s:t+" \xB7 "+n,d:s};var cu=lu.map(([i,t,,,e,n,s,,r])=>({k:i,p:e,n,r:s,story:t,...r?{up:1}:{}}));var ht=i=>document.querySelector(i);var La=i=>{ht("#status").textContent=i};addEventListener("error",i=>{i.error&&La("\uBB38\uC81C\uAC00 \uC0DD\uACBC\uC2B5\uB2C8\uB2E4: "+i.message)});ht("#view").addEventListener("webglcontextlost",i=>{i.preventDefault(),ht("#load").hidden=!1,ht("#load span").textContent="\uD654\uBA74\uC744 \uB2E4\uC2DC \uC5EC\uB294 \uC911\uC785\uB2C8\uB2E4",setTimeout(()=>location.reload(),800)});(async()=>{La("\uC131\uB2F9 \uBB38\uC744 \uC5EC\uB294 \uC911");let i=await(await fetch("data/meta.json",{cache:"no-cache"})).json(),t=y=>y+"?"+i.files[y],e=y=>t("img/"+y+".jpg"),n=ht("#view"),s=new Ta({canvas:n,antialias:!1,powerPreference:"high-performance",stencil:!1});s.toneMapping=Ln,s.outputColorSpace=Ji;let r=Math.min(devicePixelRatio,2),o=new js;o.background=new ie(131586);let a=new un(64,1,.06,160);a.rotation.order="YXZ";let l={uEye:{value:new V},uRefl:{value:null},uReflM:{value:new Re},uReflY:{value:-99},uReflOn:{value:0},uClip:{value:-99},uTime:{value:0},uHaze:{value:new ie},uHz:{value:0}},c=`attribute vec3 aL; attribute vec3 aD; varying vec3 vE,vDr,vN,vW; varying vec2 vUv; uniform vec2 uS; uniform mat4 uReflM; varying vec4 vR;
void main(){ vE=max(exp2(aL*20.-13.3)-1e-4,0.); vDr=aD; vN=normal; vUv=uv*uS; vW=position; vR=uReflM*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);} `,h=`precision highp float; uniform sampler2D map; uniform sampler2D uRefl; uniform samplerCube uEnv; uniform float uEnvOn,uR,uF,uB,uEm,uM,uReflY,uReflOn,uClip,uTime,uHz,uFl; uniform vec3 uEye,uHaze; varying vec3 vE,vDr,vN,vW; varying vec2 vUv; varying vec4 vR;
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){ if(vW.y<uClip) discard; vec3 alb=texture2D(map,vUv).rgb; vec3 n=normalize(vN), V=normalize(uEye-vW); float dist=length(uEye-vW);
 vec3 dp1=dFdx(vW),dp2=dFdy(vW); vec2 d1=dFdx(vUv),d2=dFdy(vUv); float fade=exp(-dist*.09);
 if(uB>0.){ float h=lum(texture2D(map,vUv,1.).rgb),hx=lum(texture2D(map,vUv+d1,1.).rgb)-h,hy=lum(texture2D(map,vUv+d2,1.).rgb)-h; vec3 r1=cross(dp2,n),r2=cross(n,dp1); float det=dot(dp1,r1); vec3 g=sign(det)*(hx*r1+hy*r2)*.02*uB; n=normalize(max(abs(det),1e-9)*n-g*fade); }
 vec3 D=normalize(vDr+1e-4); float rel=clamp(1.+(dot(n,D)-dot(normalize(vN),D))*1.35,.35,1.8);
 vec3 E=vE*rel; float fr=.04+.96*pow(1.-max(dot(n,V),0.),5.); vec3 H=normalize(D+V); float sp=pow(max(dot(n,H),0.),mix(220.,8.,uR))*mix(1.6,.12,uR);
 vec3 col=alb*E*(1.-uM*.8); vec3 sc=mix(vec3(1.),alb*1.6,uM); col+=E*sp*sc*(uM>0.?1.:.35);
 if(uEnvOn>.5){ vec3 R=reflect(-V,n); vec3 env=textureLod(uEnv,vec3(-R.x,R.yz),uR*6.).rgb; float k=uM>0.?.75:fr*(1.-uR)*.9; 
  if(uF>0.&&uReflOn>.5&&abs(vW.y-uReflY)<.03){ vec2 q=vR.xy/vR.w+n.xz*.035; float lod=uR*7.+.6; vec3 a=textureLod(uRefl,q,lod).rgb+textureLod(uRefl,q+vec2(.004,.002),lod).rgb+textureLod(uRefl,q-vec2(.004,.002),lod).rgb; env=a/3.; k=uF*(.10+.75*pow(1.-max(dot(normalize(vN),V),0.),3.))*(.6+.8*lum(alb)); }
  col+=env*k*sc; }
 col+=alb*uEm*(uFl>0.?1.+.12*sin(uTime*9.+vW.x*31.+vW.z*17.)+.08*sin(uTime*23.+vW.x*11.):1.);
 float hz=1.-exp(-dist*uHz); col=mix(col,uHaze,hz); gl_FragColor=vec4(col,1.);} `,m={},u=[],g=Math.min(screen.width,screen.height)<700,x=s.extensions.has("WEBGL_compressed_texture_astc"),M={},d=[],f=navigator.hardwareConcurrency>4?3:2,w=()=>{let y=new Worker(t("enc.js"));y.busy=null,y.onmessage=L=>O(y,L.data),d.push(y)},A=[],b=[],C=0,E=0,p=y=>y.startsWith("img:")?"img/"+y.slice(4)+".jpg":"tex/"+y.replace(":","_")+".webp";function T(y){if(M[y])return M[y];let L=i.avg[y]||[150,128,100],G=new Ri(new Uint8Array([...L,255]),1,1);return G.colorSpace=hn,G.needsUpdate=!0,M[y]={k:y,ph:G,map:null,st:0,use:[],lv:new Set,bytes:0}}function O(y,L){let G=y.busy;y.busy=null,L.err?(G.st=0,G.fail=(G.fail||0)+1,G.err=L.err,G.fail<3?setTimeout(()=>k([G]),500*G.fail):(G.st=3,G.ft=performance.now(),E++)):b.push([G,L]),P()}function P(){if(!(b.length>4)){for(;A.length&&d.length<f;)w();for(let y of d)if(!y.busy&&A.length){let L=W=>Math.min(...W.use.map(Q=>Q.geometry.boundingSphere.center.distanceTo(a.position)-Q.geometry.boundingSphere.radius*.8));A.length>1&&!A.sorted&&(A.sort((W,Q)=>L(W)-L(Q)),A.sorted=!0);let G=A.shift();y.busy=G,y.postMessage({id:G.k,url:new URL(t(p(G.k)),location.href).href,astc:x})}}}function k(y){for(let L of y)L.st===0&&(L.st=1,A.push(L),A.sorted=!1);P()}function Y(y=1){for(;y-- >0&&b.length;){let[L,G]=b.shift();if(L.st!==1)continue;let W=G.lv,Q=G.astc?new sr(W,W[0].width,W[0].height,Us):new Ri(W[0].data,W[0].width,W[0].height);G.astc||(Q.mipmaps=W),Q.colorSpace=hn,Q.wrapS=Q.wrapT=Ms,Q.minFilter=Gn,Q.magFilter=nn,Q.generateMipmaps=!1,Q.anisotropy=16,Q.needsUpdate=!0,L.bytes=W.reduce((ot,ft)=>ot+ft.data.byteLength,0),s.initTexture(Q);for(let ot of W)ot.data=null;G.astc||(Q.image={width:W[0].width,height:W[0].height,data:null}),L.map=Q,L.st=2,E++;for(let ot of L.use)ot.material.uniforms.map.value=Q}P()}let N={};async function X(y){return N[y]||=(async()=>{let L=await fetch(t("data/"+y+".bin")),G=await new Response(L.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),W=0,Q=(ft,pt)=>{let at=new ft(G,W,pt).slice();return W+=at.byteLength,at},ot=function(){this.array=null};for(let[ft,pt,at]of i.lv[y]){let zt=ft.split(":")[0],It=nu[zt]||{},ee=[].concat(It.s||1),ge=new sn,Te=($t,Se,Ht,Ge)=>ge.setAttribute($t,new xn(Se,Ht,Ge));Te("position",Q(Float32Array,pt*3),3),Te("uv",Q(Float32Array,pt*2),2);let Qe=Q(Uint32Array,at);Te("normal",Q(Int16Array,pt*4),4,!0),Te("aL",Q(Uint16Array,pt*4),4,!0),Te("aD",Q(Int8Array,pt*4),4,!0),ge.setIndex(new xn(Qe,1)),ge.computeBoundingSphere();for(let $t of["uv","normal","aL","aD"])ge.attributes[$t].onUpload(ot);let vn=new sn;vn.setAttribute("position",ge.attributes.position),vn.setIndex(ge.index),vn.boundingSphere=ge.boundingSphere;let en=T(ft),Vs=new Oe({vertexShader:c,fragmentShader:h,uniforms:{...l,map:{value:en.map||en.ph},uS:{value:new Wt(ee[0],ee[1]??ee[0])},uEnv:{value:m[y]||null},uEnvOn:{value:m[y]?1:0},uR:{value:It.r??.8},uF:{value:It.f||0},uB:{value:It.b??.6},uEm:{value:It.e||0},uM:{value:It.m||0},uFl:{value:zt==="flame"?1:0}}}),ne=new rn(ge,Vs);ne.matrixAutoUpdate=!1,ne.userData.level=y,ne.userData.key=ft,ne.visible=!1,ne.raycast=function($t,Se){this.geometry=vn,rn.prototype.raycast.call(this,$t,Se),this.geometry=ge},en.use.push(ne),en.lv.add(y),o.add(ne),u.push(ne)}return!0})()}let K=y=>Object.values(M).filter(L=>L.lv.has(y)),st=y=>N[y]&&K(y).length>0&&K(y).every(L=>L.st>=2),q={};async function D(y){for(let L of Object.values(M))L.st===3&&performance.now()-L.ft>1e4&&(L.st=L.fail=0);await Promise.all(y.map(X));for(let L of y)k(K(L))}let B=y=>{let L=y.flatMap(K);return L.length?L.filter(G=>G.st>=2).length/L.length:0},it={};function wt(y,L){if(A.length||b.length||d.some(G=>G.busy))wt.t=L;else if(L-(wt.t||0)>3e3)for(;d.length;)d.pop().terminate();for(let G of["U","L","C","S"])(y.includes(G)||!it[G])&&(it[G]=L);for(let G of Object.values(M))if(G.st===2&&[...G.lv].every(W=>L-it[W]>(g?6e3:2e4))){for(let W of G.use)W.material.uniforms.map.value=G.ph;G.map.dispose(),G.map=null,G.st=0,G.bytes=0}A=A.filter(G=>{let W=[...G.lv].some(Q=>y.includes(Q));return W||(G.st=0),W})}let Tt=new di;{let y=new Oe({transparent:!0,depthWrite:!1,blending:Di,side:In,uniforms:{uTime:l.uTime},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying vec3 w;uniform float uTime;void main(){float a=smoothstep(0.,.25,v.x)*smoothstep(1.,.75,v.x)*pow(max(1.-v.y,0.),1.5)*smoothstep(0.,.04,v.y);a*=.7+.3*sin(w.y*1.3+w.z*2.+uTime*.12);gl_FragColor=vec4(vec3(1.,.88,.68)*a*.075,1.);}"}),L=[],G=[],W=[];for(let ft of[12,23,34,45])for(let pt=0;pt<4;pt++){let at=L.length/3,zt=6.4,It=-1.1+pt*.7;L.push(-zt,11+8.3+pt*.2,ft+It,-zt,11+13.6,ft+It+.6,4.6,11+.1,ft+It+3.2,4.6,11+4.4,ft+It+3.8),G.push(0,0,1,0,0,1,1,1),W.push(at,at+1,at+2,at+1,at+3,at+2)}let Q=new sn;Q.setAttribute("position",new He(L,3)),Q.setAttribute("uv",new He(G,2)),Q.setIndex(W);let ot=new rn(Q,y);ot.renderOrder=9,Tt.add(ot),o.add(Tt)}let qt=new ir(new sn,new Oe({transparent:!0,depthWrite:!1,blending:Di,uniforms:{uTime:l.uTime,uEye:l.uEye},vertexShader:"uniform float uTime;uniform vec3 uEye;varying float a;void main(){vec3 p=position*10.;p+=vec3(sin(uTime*.1+p.y),uTime*.05,cos(uTime*.08+p.x))*.7;p=mod(p-uEye,10.)-5.+uEye;vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;a=smoothstep(5.,2.,d)*smoothstep(.4,1.2,d)*.35;gl_PointSize=clamp(5./d,1.,4.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.85,.6)*a*smoothstep(.5,.1,d)*.4,1.);}"}));{let y=new Float32Array(2700).map(()=>Math.random());qt.geometry.setAttribute("position",new xn(y,3)),qt.frustumCulled=!1,o.add(qt)}let et=y=>{for(let L of u)L.visible=y.includes(L.userData.level)},Mt={U:[0,16,16],L:[0,3,8],C:[0,-5.5+2,8],S:[12,10.6,-11.5]};function Ut(y){if(q[y])return;q[y]=!0;let L=Tt.visible,G=qt.visible,W=l.uEye.value.clone(),Q=l.uReflOn.value;Tt.visible=qt.visible=!1,l.uReflOn.value=0;let ot=new ns(128,{type:Ve,generateMipmaps:!0,minFilter:Gn}),ft=new Li(.1,120,ot);ft.position.set(...Mt[y]),l.uEye.value.set(...Mt[y]),et([y]),ft.update(s,o),m[y]=ot.texture;for(let pt of u)pt.userData.level===y&&(pt.material.uniforms.uEnv.value=ot.texture,pt.material.uniforms.uEnvOn.value=1);l.uEye.value.copy(W),l.uReflOn.value=Q,Tt.visible=L,qt.visible=G}let Gt=new ze(512,512,{type:Ve,generateMipmaps:!0,minFilter:Gn}),bt=new Ri(new Uint8Array([0,0,0,255]),1,1);bt.needsUpdate=!0,l.uRefl.value=bt;let Ot=new un;function Ee(y){let L=new V,G=new V,W=new V(0,1,0).applyQuaternion(a.quaternion);a.getWorldPosition(L),a.getWorldDirection(G),Ot.position.set(L.x,2*y-L.y,L.z),G.y*=-1,W.y*=-1,Ot.up.copy(W),Ot.lookAt(Ot.position.clone().add(G)),Ot.fov=a.fov,Ot.aspect=a.aspect,Ot.near=.06,Ot.far=70,Ot.updateProjectionMatrix(),Ot.updateMatrixWorld(),Ot.matrixWorldInverse.copy(Ot.matrixWorld).invert(),l.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Ot.projectionMatrix).multiply(Ot.matrixWorldInverse),l.uReflY.value=y,l.uClip.value=y+.004,l.uReflOn.value=0;let Q=Tt.visible;Tt.visible=qt.visible=!1,l.uRefl.value=bt,s.setRenderTarget(Gt),s.clear(),s.render(o,Ot),s.setRenderTarget(null),Tt.visible=Q,qt.visible=!0,l.uClip.value=-99,l.uRefl.value=Gt.texture,l.uReflOn.value=1}let Bt=new Ca(s,new ze(4,4,{type:Ve,samples:4}));Bt.addPass(new Pa(o,a));let me=new zs(new Wt(256,256),.32,.75,1.1);Bt.addPass(me);let be=new ks({uniforms:{tDiffuse:{value:null},uEx:{value:1},uT:{value:0},uFade:{value:1},uPx:{value:new Wt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uEx,uT,uFade;uniform vec2 uPx;varying vec2 v;
 vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
 void main(){vec3 c=texture2D(tDiffuse,v).rgb*uEx;vec2 q=v-.5;c*=1.-dot(q,q)*.75;c=aces(c);c=mix(12.92*c,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));float g=fract(sin(dot(v*vec2(913.,711.)+uT,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4((c+g*.014)*uFade,1.);}`});Bt.addPass(be);let oe=62,Ue=1,Ae=g;function $e(){let y=n.clientWidth||innerWidth,L=n.clientHeight||innerHeight;s.setPixelRatio(r),s.setSize(y,L,!1),Bt.setPixelRatio(r),Bt.setSize(y,L),a.aspect=y/L,oe=y<L?74:62,a.fov=oe/Ue,a.updateProjectionMatrix();let G=Math.min(1.3,(Ae?700:1100)/Math.max(y,L));Gt.setSize(Math.round(y*G),Math.round(L*G))}new ResizeObserver(()=>$e()).observe(n),$e();let xe=.27,J={x:0,z:46.5,y:11,eye:11+1.62,yaw:0,pitch:.06,v:0,sv:0,w:0,bob:0},Xe=(y,L,G)=>L>=y.x0&&L<=y.x1&&G>=y.z0&&G<=y.z1&&(!y.circle||Math.hypot(L-y.circle[0],G-y.circle[1])<=y.circle[2]),dn=(y,L,G)=>{if(y.ax&&(L=G),!y.ramp)return y.y;let[W,Q,ot,ft]=y.ramp;return Q+(ft-Q)*Math.max(0,Math.min(1,(L-W)/(ot-W)))};function je(y,L,G){let W=null,Q=.75;for(let ot of i.walk)if(Xe(ot,y,L)){let ft=dn(ot,L,y),pt=Math.abs(ft-G)-(ot.ramp?.6:0);Math.abs(ft-G)<.85&&pt<Q&&(Q=pt,W=ft)}return W}function qe(y,L,G){let W=je(y,L,G);if(W===null)return null;for(let Q=0;Q<8;Q++){let ot=Q*Math.PI/4;if(je(y+Math.cos(ot)*xe,L+Math.sin(ot)*xe,W)===null)return null}for(let Q of i.solid)if(Math.abs(Q.y-W)<.3&&y>Q.x0-xe&&y<Q.x1+xe&&L>Q.z0-xe&&L<Q.z1+xe)return null;return W}function U(y,L){let G=Math.max(1,Math.ceil(Math.hypot(y,L)/.08)),W=0;for(let Q=0;Q<G;Q++){let ot=J.x+y/G,ft=J.z+L/G,pt=qe(ot,ft,J.y);if(pt!==null){J.x=ot,J.z=ft,J.y=pt,W++;continue}if(pt=qe(ot,J.z,J.y),pt!==null&&Math.abs(y)>1e-5){J.x=ot,J.y=pt,W+=.6;continue}pt=qe(J.x,ft,J.y),pt!==null&&Math.abs(L)>1e-5&&(J.z=ft,J.y=pt,W+=.6)}return W/G}let pn={U:{x:0,z:47.5,y:11,yaw:0,pitch:.1},L:{x:0,z:45.5,y:0,yaw:0,pitch:.05},C:{x:0,z:14.9,y:-5.5,yaw:0,pitch:.05}},_e=0,ve=null;function mt(y,L){ve=typeof y=="string"?pn[y]:y,L&&(Object.assign(J,ve),J.eye=J.y+1.62,J.v=J.w=J.sv=0,ve=null,_e=0)}let Ce=()=>J.y>9?"U":J.y>-1.2&&J.y<4&&J.z>-6.7&&Math.abs(J.x)<15.2?"L":J.y<-1.2?"C":J.z<-6.7&&Math.abs(J.x)>8.5||J.y>.5?"S":"L",Xt={U:["\uC0C1\uBD80\uC131\uB2F9","Basilica superiore"],L:["\uD558\uBD80\uC131\uB2F9","Basilica inferiore"],C:["\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364","Tomba di San Francesco"],S:["\uB450 \uC131\uB2F9\uC744 \uC787\uB294 \uACC4\uB2E8","Scala"]},Yt={U:1.5,L:1.7,C:.88,S:1.1},S={U:[.0035,[.3,.24,.18]],L:[.003,[.05,.04,.03]],C:[.003,[.1,.06,.03]],S:[.001,[.2,.2,.2]]},_=1.15,F={},lt={ArrowUp:"f",KeyW:"f",ArrowDown:"b",KeyS:"b",ArrowLeft:"sl",ArrowRight:"sr",KeyA:"sl",KeyD:"sr",KeyQ:"l",KeyE:"r",PageUp:"pu",KeyR:"pu",PageDown:"pd",KeyF:"pd",ShiftLeft:"run",ShiftRight:"run"},j=!1;addEventListener("keydown",y=>{if(y.metaKey||y.ctrlKey||y.altKey)return;let L=document.querySelector(".sheet:not([hidden])");if(L){["Escape","Enter","Space"].includes(y.code)&&(L.hidden=!0,y.preventDefault());return}if(!ht("#zoom").hidden){["Escape","Enter","Space"].includes(y.code)&&(Pe(),y.preventDefault());return}if(!j){y.code==="Escape"&&Hi&&ss();return}if(lt[y.code]){F[lt[y.code]]=1,y.preventDefault();return}y.code==="Digit1"&&mt("U"),y.code==="Digit2"&&mt("L"),y.code==="Digit3"&&mt("C"),y.code==="KeyM"&&(ht("#map").hidden=!ht("#map").hidden),y.code==="KeyN"&&z(),y.code==="KeyB"&&ht("#bgm").click(),y.code==="Enter"&&(y.preventDefault(),ht("#card").classList.contains("open")?se():Lt&&ht("#card").classList.add("open")),y.code==="KeyT"&&ht("#mkBtn").click(),(y.code==="Escape"||y.code==="KeyH")&&Cr()}),addEventListener("keyup",y=>{lt[y.code]&&(F[lt[y.code]]=0)}),addEventListener("blur",()=>{for(let y in F)F[y]=0});let gt=0,_t=!1,tt=0;function nt(){let y=ht("#guide");y.hidden||y.classList.contains("out")||(clearTimeout(tt),y.classList.add("out"),tt=setTimeout(()=>{y.hidden=!0},700))}function xt(){let y=ht("#guide");clearTimeout(tt),gt=0,_t=!0,y.classList.remove("out"),y.hidden=!1,tt=setTimeout(nt,8e3)}let Rt=null,R=0,$=new Map,ct=0,ut=null,dt=1;n.addEventListener("pointerdown",y=>{if(n.setPointerCapture(y.pointerId),$.set(y.pointerId,[y.clientX,y.clientY]),$.size===1)Rt=[y.clientX,y.clientY],ut=[y.clientX,y.clientY,performance.now()];else{ut=null;let[L,G]=[...$.values()];ct=Math.hypot(L[0]-G[0],L[1]-G[1])/dt}}),n.addEventListener("pointermove",y=>{if(!$.has(y.pointerId)||!j)return;if($.set(y.pointerId,[y.clientX,y.clientY]),ut&&Math.hypot(y.clientX-ut[0],y.clientY-ut[1])>9&&(ut=null),$.size>1){let[G,W]=[...$.values()];dt=Math.max(1,Math.min(4.5,Math.hypot(G[0]-W[0],G[1]-W[1])/ct)),Rt=null;return}if(!Rt)return;let L=.0046/Ue*(g?1.4:1.1);ut||(gt+=Math.hypot(y.clientX-Rt[0],y.clientY-Rt[1]),gt>70&&nt(),J.yaw+=(y.clientX-Rt[0])*L,J.pitch=Math.max(-1.2,Math.min(1.45,J.pitch+(y.clientY-Rt[1])*L)),R=performance.now(),re&&(re.face=null,re.free=!0)),Rt=[y.clientX,y.clientY]});let Et=y=>{$.delete(y.pointerId),y.type==="pointerup"&&ut&&performance.now()-ut[2]<450&&j&&Gs(y.clientX,y.clientY),ut=null,Rt=$.size===1?[...$.values()][0]:null};for(let y of["pointerup","pointercancel"])n.addEventListener(y,Et);n.addEventListener("wheel",y=>{y.preventDefault(),dt=Math.max(1,Math.min(4.5,dt*Math.exp(-y.deltaY*.0015)))},{passive:!1});for(let y of["gesturestart","gesturechange","dblclick"])addEventListener(y,L=>L.preventDefault());let Vt={x:0,y:0};{let y=ht("#stick"),L=Vt,G=y.querySelector("i"),W=null,Q=ot=>{let ft=y.getBoundingClientRect(),pt=ft.width/2,at=(ot.clientX-ft.left-pt)/pt,zt=(ot.clientY-ft.top-pt)/pt,It=Math.hypot(at,zt);It>1&&(at/=It,zt/=It),L.x=Math.abs(at)<.16?0:at,L.y=Math.abs(zt)<.16?0:zt,G.style.transform=`translate(${at*pt*.5}px,${zt*pt*.5}px)`,Xn(),dt=1};y.addEventListener("pointerdown",ot=>{W=ot.pointerId,y.setPointerCapture(W),Q(ot)}),y.addEventListener("pointermove",ot=>{ot.pointerId===W&&Q(ot)});for(let ot of["pointerup","pointercancel"])y.addEventListener(ot,ft=>{ft.pointerId===W&&(W=null,L.x=L.y=0,G.style.transform="")})}for(let y of[n,ht("#stick"),ht("#zoom")])for(let L of["touchstart","touchmove"])y.addEventListener(L,G=>{G.cancelable&&G.target.id!=="zx"&&G.preventDefault()},{passive:!1});let rt=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Jt=()=>matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches||navigator.standalone===!0,Nt=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),St=300;function Qt(){let y=document.documentElement,L=innerHeight>innerWidth,G=(L?Math.max:Math.min)(screen.width,screen.height),W=Math.min(200,G-innerHeight),Q=Jt(),ot=rt&&(W>4||Nt());if(y.classList.toggle("under",ot),y.style.setProperty("--ih",innerHeight+(Q?W:0)+"px"),ot){let ft=Q?8:g&&L?72:W+8,pt=Q?W+8:g?W:24;for(let at of[n,ht("#shade")])at.style.top=St-ft+"px",at.style.height=innerHeight+ft+pt+"px";scrollTo(0,St)}else n.style.top=n.style.height="",scrollTo(0,0)}addEventListener("resize",Qt),addEventListener("scroll",()=>{let y=document.documentElement.classList.contains("under")?St:0;Math.abs(scrollY-y)>1&&scrollTo(0,y)}),Qt(),setTimeout(Qt,400);let Be=ht("#fsT").textContent,_n=ht("#fsWhy").textContent;{let y=document.documentElement,L=y.requestFullscreen||y.webkitRequestFullscreen,G=document.exitFullscreen||document.webkitExitFullscreen,W=[...document.querySelectorAll(".full")],Q=W.map(at=>at.textContent),ot=0,ft=!1;for(let at of["touchmove","touchend","touchcancel"])for(let zt of[n,ht("#stick")])zt.addEventListener(at,()=>{ot=performance.now()},{passive:!0});let pt=at=>{y.classList.toggle("fs",rt&&Nt()),at&&!Nt()&&rt&&!ft&&performance.now()-ot<1500&&(ft=!0,ht("#fsT").textContent="\uC804\uCCB4 \uD654\uBA74\uC774 \uD480\uB838\uC2B5\uB2C8\uB2E4",ht("#fsWhy").textContent="\uC544\uC774\uD328\uB4DC\uC758 \uC0AC\uD30C\uB9AC\uB294 \uD654\uBA74\uC744 \uC544\uB798\uB85C \uB04C\uBA74 \uC804\uCCB4 \uD654\uBA74\uC744 \uB05D\uB0C5\uB2C8\uB2E4. \uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00\uD574\uC11C \uC5F4\uBA74 \uB04C\uC5B4\uB3C4 \uD480\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",ht("#fsHelp ol").hidden=!1,ht("#fsMore").hidden=!0,ht("#fsAgain").hidden=!1,ht("#fsHelp").hidden=!1),W.forEach((zt,It)=>{zt.textContent=Nt()?"\uC804\uCCB4 \uD654\uBA74 \uB05D\uB0B4\uAE30":Q[It],zt.hidden=Jt()&&!Nt()}),Qt(),setTimeout(Qt,350)};for(let at of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(at,pt);pt(),W.forEach(at=>at.onclick=()=>{if(Nt()){G.call(document);return}if(!L){ht("#fsT").textContent=Be,ht("#fsWhy").textContent=_n,ht("#fsHelp ol").hidden=!1,ht("#fsMore").hidden=!0,ht("#fsHelp").hidden=!1;return}let zt=L.call(y);zt&&zt.catch&&zt.catch(()=>{ht("#fsHelp").hidden=!1})})}ht("#fsAgain").onclick=()=>{ht("#fsHelp").hidden=!0,document.querySelector("#top .full").click()},document.querySelectorAll("[data-close]").forEach(y=>y.onclick=()=>{y.closest(".sheet").hidden=!0}),ht("#helpBtn").onclick=()=>xt(),ht("#infoBtn").onclick=()=>{ht("#info").hidden=!1,ht("#info").scrollTop=0},ht("#moreBtn").onclick=()=>{ht("#moreBtn").setAttribute("aria-expanded",ht("#tools").classList.toggle("on"))},ht("#tools").addEventListener("click",()=>{ht("#tools").classList.remove("on"),ht("#moreBtn").setAttribute("aria-expanded",!1)});let re=null,on=0,Xn=()=>{re=null,An.visible=!1},ki=new dr,An=new rn(new cr(.2,.27,40).rotateX(-Math.PI/2),new Oe({transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.4,1.,.45,.85);}"}));An.visible=!1,An.renderOrder=8,o.add(An);function Dn(y,L,G=J.y){let Q=(ne,$t,Se)=>ne+","+$t+","+Math.round(Se*2),ot=(ne,$t)=>Math.hypot(J.x+ne*.3-y,J.z+$t*.3-L),ft={i:0,j:0,y:J.y,c:0,h:ot(0,0)},pt=new Map([[Q(0,0,J.y),ft]]),at=[ft],zt=ft,It=(ne,$t)=>ne.c+ne.h*1.35<$t.c+$t.h*1.35,ee=ne=>{let $t=at.push(ne)-1;for(;$t;){let Se=$t-1>>1;if(!It(at[$t],at[Se]))break;[at[$t],at[Se]]=[at[Se],at[$t]],$t=Se}},ge=()=>{let ne=at[0],$t=at.pop();if(at.length){at[0]=$t;let Se=0;for(;;){let Ht=Se*2+1;if(Ht>=at.length||(Ht+1<at.length&&It(at[Ht+1],at[Ht])&&Ht++,!It(at[Ht],at[Se])))break;[at[Se],at[Ht]]=[at[Ht],at[Se]],Se=Ht}}return ne};for(let ne=0;at.length&&ne<9e3;ne++){let $t=ge();if(!$t.z){if($t.z=1,Math.abs($t.y-G)<1.6&&(($t.h<zt.h||Math.abs(zt.y-G)>=1.6)&&(zt=$t),$t.h<.22))break;for(let[Se,Ht]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let Ge=$t.i+Se,yn=$t.j+Ht,Ir=J.x+Ge*.3,ai=J.z+yn*.3,Mn=$t.y;{let rs=pt.get(Q(Ge,yn,Mn));if(rs&&(rs.z||rs.c<=$t.c+Math.hypot(Se,Ht)*.3))continue}for(let rs of[.34,.67,1])if(Mn=qe(Ir-Se*.3*(1-rs),ai-Ht*.3*(1-rs),Mn),Mn===null)break;if(Mn===null)continue;let rc=$t.c+Math.hypot(Se,Ht)*.3,oc=Q(Ge,yn,Mn),ac=pt.get(oc);if(ac&&ac.c<=rc)continue;let lc={i:Ge,j:yn,y:Mn,c:rc,h:ot(Ge,yn),p:$t};pt.set(oc,lc),ee(lc)}}}let Te=[];for(let ne=zt;ne.p;ne=ne.p)Te.unshift([J.x+ne.i*.3,J.z+ne.j*.3,ne.y]);if(!Te.length)return null;let Qe=[],vn=[J.x,J.z,J.y],en=0,Vs=(ne,$t)=>{let Se=Math.ceil(Math.hypot($t[0]-ne[0],$t[1]-ne[1])/.1),Ht=ne[2];for(let Ge=1;Ge<=Se;Ge++)if(Ht=qe(ne[0]+($t[0]-ne[0])*Ge/Se,ne[1]+($t[1]-ne[1])*Ge/Se,Ht),Ht===null)return!1;return Math.abs(Ht-$t[2])<.3};for(;en<Te.length;){let ne=en;for(let $t=Math.min(Te.length-1,en+48);$t>en;$t-=$t-en>12?5:1)if(Vs(vn,Te[$t])){ne=$t;break}Qe.push(Te[ne]),vn=Te[ne],en=ne+1}return Qe}function qn(y,L,G,W){let Q=Dn(y,L,W);if(!Q){re=G?{P:[],face:G}:null;return}re={P:Q,face:G,t:0};let ot=Q[Q.length-1];An.position.set(ot[0],ot[2]+.02,ot[1]),An.visible=!0}function Gs(y,L){let G=n.getBoundingClientRect();ki.setFromCamera(new Wt((y-G.left)/G.width*2-1,1-(L-G.top)/G.height*2),a);let W=ki.intersectObjects(u.filter(It=>It.visible),!1)[0];if(!W)return;let Q=W.face.normal,ot=W.point;if(i.seats.some(It=>ot.x>It.x0-.05&&ot.x<It.x1+.05&&ot.z>It.z0-.05&&ot.z<It.z1+.05&&ot.y>It.y+.03&&ot.y<It.y+1.2)){let It=je(ot.x,ot.z,J.y);if(It!==null){on=0,qn(ot.x,ot.z,null,It);return}}if(Q.y>.6){let It=je(ot.x,ot.z,ot.y);if(It!==null&&Math.abs(It-ot.y)<.5){on=0,qn(ot.x,ot.z,null,ot.y);return}}let ft=null,pt=1,at=ki.ray.origin,zt=ki.ray.direction;for(let It of i.poi){let ee=[It.p[0]-at.x,It.p[1]-at.y,It.p[2]-at.z],ge=ee[0]*zt.x+ee[1]*zt.y+ee[2]*zt.z;if(ge<.3||ge>W.distance+(It.up?4:1.2)||!It.up&&Math.abs(It.n[1])<.5&&zt.x*It.n[0]+zt.z*It.n[2]>.05)continue;let Te=Math.sqrt(Math.max(0,ee[0]**2+ee[1]**2+ee[2]**2-ge*ge)),Qe=Math.hypot(It.p[0]-ot.x,(It.p[1]-ot.y)*.8,It.p[2]-ot.z),vn=W.object.userData.key.startsWith("img:"),en=Math.min(Te/(It.up?3.2:Math.min(1.5,.75+ge*.03)),Qe/(It.up?4.8:vn?2.3:1.7));en<pt&&(pt=en,ft=It)}ft?Hs(ft):(on=0,qn(ot.x+Q.x*1.3,ot.z+Q.z*1.3))}function Hs(y){if(y.gate){kt(y.k,!0),on=performance.now()+2e4;let[ot,ft,pt,at,zt]=y.to;qn(ot,ft,[pt,at,zt]);return}kt(y.k,!0),on=performance.now()+(y.story?2e4:6e3);let L=y.up?5.2:Math.min(3.1,(y.r||3)*.85),G=y.p[0]+y.n[0]*L,W=y.p[2]+y.n[2]*L,Q=Math.hypot(y.p[0]-J.x,y.p[2]-J.z);y.up||Q<L+.6?re={P:[],face:y.p}:qn(G,W,y.p)}let zi=y=>Math.atan2(Math.sin(y),Math.cos(y));function Rr(y){if(!re)return;let L=re.P[0];if(L){let G=L[0]-J.x,W=L[1]-J.z,Q=Math.hypot(G,W);if(Q<.06){re.P.shift();return}let ot=Math.atan2(-G,-W),ft=zi(ot-J.yaw);(!re.free||performance.now()-R>2500)&&(J.yaw+=Math.sign(ft)*Math.min(Math.abs(ft),Math.min(2.4,Math.abs(ft)*3.2+.05)*y)),re.v=ue(re.v||0,re.free?2.3:2.5*Math.max(.12,Math.cos(Math.min(1.45,Math.abs(ft)))),1-Math.exp(-y*6));let pt=Math.min(Q,re.v*y),at=J.x,zt=J.z;U(G/Q*pt,W/Q*pt);let It=Math.hypot(J.x-at,J.z-zt),ee=J.bob;if(J.bob+=It*1.38,Math.floor(ee)!==Math.floor(J.bob)&&Z(),It<pt*.2){if(re.stuck=(re.stuck||0)+y,re.stuck>.2){let ge=re.P[re.P.length-1],Te=(re.re=(re.re||0)+1)<6&&Dn(ge[0],ge[1],ge[2]);re.stuck=0,Te?re.P=Te:re.face?re.P=[]:Xn()}}else re.stuck=0;re&&!re.free&&(J.pitch=ue(J.pitch,.06,y*1.5))}else if(re.face){let G=re.face,W=G[0]-J.x,Q=G[2]-J.z,ot=Math.max(.6,Math.hypot(W,Q)),ft=zi(Math.atan2(-W,-Q)-J.yaw),pt=Math.max(-.6,Math.min(1.15,Math.atan2(G[1]-J.eye,ot))),at=1-Math.exp(-y*4);An.visible=!1,J.yaw+=ft*at,J.pitch+=(pt-J.pitch)*at,Math.abs(ft)<.01&&Math.abs(pt-J.pitch)<.01&&Xn()}else Xn()}document.querySelectorAll("[data-go]").forEach(y=>y.onclick=()=>{on=0,kt(null),vi(y.dataset.go),y.blur()}),ht("#menuBtn").onclick=()=>Cr(),ht("#sndBtn").onclick=()=>z(),ht("#card").onclick=y=>{if(y.target.closest("#big"))se();else{let L=ht("#card").classList;L.contains("mini")?(L.remove("mini"),L.add("open"),Xn()):L.toggle("open"),yi=0,ht("#card").scrollTop=0}},ht("#mapBtn").onclick=()=>ht("#map").hidden=!ht("#map").hidden;let Gi=0;async function vi(y){let L=++Gi,G=y==="U"?["U","S"]:y==="L"?["L","S"]:["C","L"];Xn(),dt=1;let W=y==="C"?["C"]:G;if(await D(G),is=G,B(W)<1)for(ht("#load").hidden=!1;B(W)<1&&L===Gi;){let Q=B(W);ht("#load i").style.width=(Q*100).toFixed(0)+"%",ht("#load span").textContent=Xt[y][0]+" \uBCBD\uD654\uB97C \uD3BC\uCE58\uB294 \uC911 "+(Q*100).toFixed(0)+"%",Y(3),await new Promise(ot=>setTimeout(ot,60))}L===Gi&&(ht("#load").hidden=!0,mt(y,!j),ss(),setTimeout(()=>{L===Gi&&(is=[])},3e3))}let is=[],Hi=!1;function ss(){j=Hi=!0,ht("#title").hidden=!0,ht("#hud").hidden=!1,n.focus({preventScroll:!0}),_t||xt(),H.start(pe)}function Cr(){j=!1,Xn();for(let y in F)F[y]=0;ht("#title").hidden=!1,ht("#hud").hidden=!0,ht("#title").classList.add("again")}let pe=null,oi,Vi,v=!0;function I(){if(pe)return;try{pe=new AudioContext}catch{return}oi=pe.createGain(),oi.gain.value=v?.5:0,oi.connect(pe.destination),Vi=pe.createConvolver();let y=pe.sampleRate*4,L=pe.createBuffer(2,y,pe.sampleRate);for(let at=0;at<2;at++){let zt=L.getChannelData(at);for(let It=0;It<y;It++)zt[It]=(Math.random()*2-1)*Math.pow(1-It/y,3.6)}Vi.buffer=L;let G=pe.createGain();G.gain.value=.5,Vi.connect(G),G.connect(oi);let W=pe.createBuffer(1,pe.sampleRate*6,pe.sampleRate),Q=W.getChannelData(0),ot=0;for(let at=0;at<Q.length;at++)ot=ot*.995+(Math.random()*2-1)*.005,Q[at]=ot*Math.min(1,at/9e3,(Q.length-at)/9e3);let ft=pe.createBufferSource();ft.buffer=W,ft.loop=!0;let pt=pe.createGain();pt.gain.value=.55,ft.connect(pt),pt.connect(oi),ft.start()}function Z(){if(!pe||!v)return;let y=pe.currentTime,L=pe.sampleRate*.09|0,G=pe.createBuffer(1,L,pe.sampleRate),W=G.getChannelData(0);for(let at=0;at<L;at++)W[at]=(Math.random()*2-1)*Math.pow(1-at/L,5);let Q=pe.createBufferSource();Q.buffer=G;let ot=pe.createBiquadFilter();ot.type="bandpass",ot.frequency.value=260+Math.random()*160,ot.Q.value=.8;let ft=pe.createGain();ft.gain.value=.3,Q.connect(ot),ot.connect(ft),ft.connect(oi);let pt=pe.createGain();pt.gain.value={U:.8,L:.55,C:.3,S:.5}[Ce()],ft.connect(pt),pt.connect(Vi),Q.start(y)}function z(){v=!v,ht("#sndBtn").textContent=v?"\uD6A8\uACFC\uC74C \uCF2C":"\uD6A8\uACFC\uC74C \uB054",pe?oi.gain.value=v?.5:0:I()}let H=ru({btn:ht("#bgm"),load:async()=>(await fetch(t("snd/salve.mp3"))).arrayBuffer(),label:(y,L)=>{y.setAttribute("aria-label",L?"\uBC30\uACBD\uC74C\uC545 \uB044\uAE30":"\uBC30\uACBD\uC74C\uC545 \uCF1C\uAE30")}});ht("#bgm").onclick=()=>{I(),H.toggle(pe),ht("#bgm").blur()};let yt=y=>{I(),pe&&(pe.state!=="running"&&pe.resume(),!(y.target.closest&&y.target.closest("#bgm"))&&j&&!H.state.len&&H.start(pe))};for(let y of["click","touchend","keydown"])addEventListener(y,yt,{passive:!0});document.addEventListener("visibilitychange",()=>{pe&&(document.hidden?pe.suspend():pe.resume())});let Lt=null,vt=iu({cam:a,canvas:n,poi:[...i.poi,...ou,...cu],me:J,INFO:Oi,cur:()=>Lt,gw:.84,pick:y=>Hs(y)});ht("#mkBtn").onclick=()=>{ht("#mkBtn").textContent=vt.toggle()?"\uD45C\uC2DC \uCF2C":"\uD45C\uC2DC \uB054"};function At(){if(performance.now()<on)return;let y=[-Math.sin(J.yaw)*Math.cos(J.pitch),Math.sin(J.pitch),-Math.cos(J.yaw)*Math.cos(J.pitch)],L=null,G=.62;for(let W of i.poi){let Q=[W.p[0]-J.x,W.p[1]-J.eye,W.p[2]-J.z],ot=Math.hypot(...Q),ft=Math.hypot(Q[0],Q[2]);if(Math.abs(Q[1])>(W.up?16:4.5))continue;let pt=W.r||12;if(ft>pt||W.up&&J.pitch<.32||W.n[1]===0&&Q[0]*W.n[0]+Q[2]*W.n[2]>0)continue;let at=(Q[0]*y[0]+Q[1]*y[1]+Q[2]*y[2])/ot,zt=at-ft/pt*.12+(W.up?.05:0);zt>G&&(G=zt,L=W)}kt(L&&L.k,!1)}function kt(y,L){if(y===Lt){L&&ht("#card").classList.add("open");return}Lt=y;let G=ht("#card"),W=Oi[y];if(!W){G.classList.remove("on","open");return}ht("#card h2").textContent=W.t,ht("#card .s").textContent=W.s,ht("#card p").textContent=W.d,ht("#big").hidden=!W.img,G.classList.toggle("open",!!L),G.classList.add("on"),G.scrollTop=0}let Pt={k:1,x:0,y:0},ae=ht("#zoom img"),Ft=()=>{ae.style.transform=`translate(${Pt.x}px,${Pt.y}px) scale(${Pt.k})`};function se(){let y=Oi[Lt];if(!(!y||!y.img)){ae.src=e(y.img),ae.alt=y.t,ht("#zoom figcaption").textContent=y.t+" \xB7 "+y.s,Pt.k=1,Pt.x=Pt.y=0,Ft(),ht("#zoom").hidden=!1;for(let L in F)F[L]=0}}function Pe(){ht("#zoom").hidden=!0}{let y=ht("#zoom"),L=new Map,G=0,W=1,Q=0;y.addEventListener("pointerdown",ft=>{if(ft.target.id!=="zx"&&(y.setPointerCapture(ft.pointerId),L.set(ft.pointerId,[ft.clientX,ft.clientY]),Q=0,L.size===2)){let[pt,at]=[...L.values()];G=Math.hypot(pt[0]-at[0],pt[1]-at[1]),W=Pt.k}}),y.addEventListener("pointermove",ft=>{let pt=L.get(ft.pointerId);if(!pt)return;let at=ft.clientX-pt[0],zt=ft.clientY-pt[1];if(Q+=Math.abs(at)+Math.abs(zt),L.set(ft.pointerId,[ft.clientX,ft.clientY]),L.size===1)Pt.k>1&&(Pt.x+=at,Pt.y+=zt);else{let[It,ee]=[...L.values()],ge=Math.max(1,Math.min(6,W*Math.hypot(It[0]-ee[0],It[1]-ee[1])/G)),Te=(It[0]+ee[0])/2-innerWidth/2,Qe=(It[1]+ee[1])/2-innerHeight/2;Pt.x=Te-(Te-Pt.x)*ge/Pt.k,Pt.y=Qe-(Qe-Pt.y)*ge/Pt.k,Pt.k=ge}Pt.k===1&&(Pt.x=Pt.y=0),Ft()});let ot=0;for(let ft of["pointerup","pointercancel"])y.addEventListener(ft,pt=>{if(L.delete(pt.pointerId),ft==="pointerup"&&Q<8){let at=performance.now();at-ot<320?(Pt.k=Pt.k>1?1:2.6,Pt.x=Pt.y=0,Ft(),ot=0):ot=at}});ht("#zx").onclick=Pe}let ye=ht("#map canvas"),te=ye.getContext("2d"),Ze="",Dt=document.createElement("canvas"),Ne=2.35,ce=y=>75+y*Ne,Rn=y=>52+y*Ne;Dt.width=ye.width=300,Dt.height=ye.height=350;function Ke(y){if(y!==Ze){Ze=y;let L=Dt.getContext("2d");L.setTransform(2,0,0,2,0,0),L.clearRect(0,0,150,175);let G=y==="U"?11:y==="C"?-5.5:0;L.fillStyle="#b99b6f";for(let W of i.walk)(W.ramp?!(y==="S"||y==="C"&&W.ramp[1]===-5.5||y==="L"&&Math.max(W.ramp[1],W.ramp[3])<7||y==="U"&&W.ramp[3]===11):y==="S"?Math.abs(W.x0)<8&&Math.abs(W.x1)<8:Math.abs(W.y-G)>.1&&!(y==="L"&&W.y>2&&W.y<5))||(L.globalAlpha=W.ramp?.5:.95,W.circle?(L.beginPath(),L.arc(ce(0),Rn(0),W.circle[2]*Ne,Math.PI,0),L.fill()):L.fillRect(ce(W.x0),Rn(W.z0),(W.x1-W.x0)*Ne,(W.z1-W.z0)*Ne));L.globalAlpha=1,L.fillStyle="#4a3323";for(let W of i.solid)!W.hole&&W.y===G&&y!=="S"&&L.fillRect(ce(W.x0),Rn(W.z0),(W.x1-W.x0)*Ne,(W.z1-W.z0)*Ne)}te.setTransform(1,0,0,1,0,0),te.clearRect(0,0,300,350),te.drawImage(Dt,0,0),te.setTransform(2,0,0,2,0,0),te.translate(ce(J.x),Rn(J.z)),te.rotate(-J.yaw),te.fillStyle="rgba(255,240,200,.35)",te.beginPath(),te.moveTo(0,0),te.arc(0,0,16,-Math.PI/2-.5,-Math.PI/2+.5),te.fill(),te.fillStyle="#fff",te.beginPath(),te.moveTo(0,-5),te.lineTo(3.6,4),te.lineTo(-3.6,4),te.fill()}let yi=0;function Zn(y){let L=ht("#card").classList,G=Math.hypot(J.v,J.sv)>.35,W=re&&re.P.length;G||W?(yi=y+500,L.add("mini"),(G||!re.face)&&L.remove("open")):y>yi&&(L.remove("mini"),L.contains("open")&&(on=Math.max(on,y+400)))}let Yn="",he=performance.now(),De=0,tn=0,ue=(y,L,G)=>y+(L-y)*G;function ke(y){let L=1-Math.exp(-y*9),G=F.run?5.2:2.5,W=((F.f?1:0)-(F.b?.8:0)-Vt.y)*G,Q=((F.sr?1:0)-(F.sl?1:0)+Vt.x)*G*.7,ot=((F.l?1:0)-(F.r?1:0))*1.45;(W||Q||ot)&&Xn(),Rr(y),J.v=ue(J.v,W,L),J.sv=ue(J.sv,Q,L),J.w=ue(J.w,ot,1-Math.exp(-y*11)),J.yaw+=J.w*y,J.pitch=Math.max(-1.2,Math.min(1.45,J.pitch+((F.pu?1:0)-(F.pd?1:0))*y*.9)),!F.pu&&!F.pd&&!Rt&&!re&&Math.abs(J.v)>1&&J.pitch>.5&&(J.pitch=ue(J.pitch,.12,y*1.2));let ft=Math.sin(J.yaw),pt=Math.cos(J.yaw),at=(-ft*J.v+pt*J.sv)*y,zt=(-pt*J.v-ft*J.sv)*y,It=J.x,ee=J.z;Math.hypot(at,zt)>1e-5&&U(at,zt);let ge=Math.hypot(J.x-It,J.z-ee),Te=J.bob;J.bob+=ge*1.38,Math.floor(Te)!==Math.floor(J.bob)&&Z(),J.eye=ue(J.eye,J.y+1.62,1-Math.exp(-y*11))}function an(y){let L=performance.now(),G=Math.min(.12,(L-he)/1e3);he=L,y&&(G=0),l.uTime.value=L/1e3%1e3;let W=Ce();j&&ht("#zoom").hidden?ke(G):Hi||(J.yaw=Math.sin(L/9e3)*.16),ve?(_e-=G*2.6,(_e<=0||y)&&mt(ve,!0)):_e=y?1:Math.min(1,_e+G*1.4);let Q=Ce();Q!==Yn&&(Yn=Q,document.querySelectorAll("#hud [data-go]").forEach(at=>at.setAttribute("aria-pressed",at.dataset.go===Q)));let ot={U:["U","S"],L:["L","S","C"],C:["C","L"],S:["S","U","L"]}[Q];if(Y(1),tn%30===0){let at=[...ot,...is];Q==="U"&&Math.abs(J.x)>8.5&&at.push("L"),Q==="L"&&Math.abs(J.x)>8.5&&J.z<0&&at.push("U"),Q==="L"&&!at.includes("C")&&at.push("C"),Q==="U"&&Math.abs(J.x)<=8.5&&at.splice(0,99,"U","S",...is),D([...new Set(at)]),wt(at,L);for(let zt of ot)if(st(zt)&&!q[zt]){Ut(zt);break}}et(ot.filter(at=>N[at])),Tt.visible=Q==="U"||Q==="S"&&J.y>7,_=y?Yt[Q]:ue(_,Yt[Q],1-Math.exp(-G*1.6)),be.uniforms.uEx.value=_,be.uniforms.uT.value=L%977/977,be.uniforms.uFade.value=Math.max(0,_e)*(Hi||j?1:.8),l.uHz.value=S[Q][0],l.uHaze.value.setRGB(...S[Q][1]);let ft=J.bob*Math.PI;a.position.set(J.x+Math.cos(ft)*.012*Math.min(1,Math.abs(J.v)),J.eye+Math.abs(Math.sin(ft))*.028*Math.min(1,Math.abs(J.v)),J.z),a.rotation.set(J.pitch,J.yaw,0),(!ht("#zoom").hidden||J.v>.5||re&&re.P.length)&&(dt=ue(dt,1,1-Math.exp(-G*4))),Math.abs(Ue-dt)>.001&&(Ue=ue(Ue,dt,1-Math.exp(-G*12)),a.fov=oe/Ue,a.updateProjectionMatrix()),An.visible&&An.scale.setScalar(1+.12*Math.sin(L/180)),a.updateMatrixWorld(),l.uEye.value.copy(a.position);let pt=Q==="U"?11:Q==="L"?0:Q==="C"?-5.5:null;pt!==null&&Math.abs(J.y-pt)<.05?Ee(pt):(l.uReflOn.value=0,l.uReflY.value=-99),!ht("#map").hidden&&j&&Ke(Q==="S"?J.y>5.6?"U":"L":Q),j&&(Pr(),Zn(L)),j&&tn%6===0&&At(),j&&vt.draw(),tn++,Bt.render(G),y||(De=De*.97+Math.min(200,L-(an.p||L))*.03,an.p=L,tn>240&&tn%90===0&&De>38&&j&&ht("#load").hidden&&!A.length&&document.visibilityState==="visible"&&(document.documentElement.classList.contains("plain")?Ae?r>Math.min(devicePixelRatio,1.5)&&(r-=.25,$e()):(Ae=!0,$e()):document.documentElement.classList.add("plain"),De=20))}let Pr=au({me:J,NAME:Xt,zone:Ce,show:kt,hold:y=>{on=performance.now()+y},pinned:()=>on,busy:()=>!j||!ht("#guide").hidden||performance.now()<on,compact:!0});window.__t={bgm:H,tap:Gs,walkTo:qn,route:Dn,enter:vi,size:$e,get pr(){return r},get auto(){return re},get slow(){return De},ASTC:x,TEX:M,prog:B,full:st,mem:()=>{let y={};for(let L of["U","L","C","S"])y[L]=+(K(L).reduce((G,W)=>G+W.bytes,0)/1e6).toFixed(1);return y.all=+(Object.values(M).reduce((L,G)=>L+G.bytes,0)/1e6).toFixed(1),y.raw=Object.values(M).filter(L=>L.map&&!L.map.isCompressedTexture).map(L=>L.k),y},me:J,go:mt,frame:an,begin:ss,keys:F,tick:ke,free:qe,step:U,zone:Ce,scn:i,START:pn,look:At,openZoom:se,get cur(){return Lt}};let sc=()=>{an(),requestAnimationFrame(sc)};g||(ht("#map").hidden=!1),"serviceWorker"in navigator&&isSecureContext&&(navigator.serviceWorker.register("sw.js").catch(()=>{}),(async()=>{let y=["./","data/meta.json","manifest.webmanifest","icon-180.png","icon-192.png"],L=/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(navigator.userAgent),G=[...new Set([...Object.keys(i.files).map(Ht=>t(Ht)),...[...document.querySelectorAll("script[src]")].map(Ht=>Ht.src)].map(Ht=>new URL(Ht,location.href).href))],W=new Set(G),Q=await caches.open("assisi");for(let Ht of await Q.keys())/\?[0-9a-f]{8}$/.test(Ht.url)&&!W.has(Ht.url)&&Q.delete(Ht);let ot=async()=>new Set((await Q.keys()).map(Ht=>Ht.url)),ft=async()=>{let Ht=await ot();return G.every(Ge=>Ht.has(Ge))&&y.every(Ge=>Ht.has(new URL(Ge,location.href).href))},pt=ht("#offBtn"),at=ht("#save"),zt=Ht=>{ht("#offMsg").textContent=Ht,ht("#saveMsg").textContent=Ht},It="\uC57D "+i.mb+"MB",ee=await ft()?"done":Jt()&&localStorage.getItem("nosave")?"paused":"idle",ge=!1,Te=!1,Qe=()=>{let Ht=Jt(),Ge=!!window.__inst,yn=!Ht&&(rt||L);pt.hidden=ee==="done"&&(Ht||!(Ge||yn)),at.hidden=!(ee==="run"||ee==="paused"||ee==="bad"),ht("#saveBtn").textContent=pt.textContent=ee==="run"?"\uBA48\uCD94\uAE30":"\uC774\uC5B4\uC11C \uC800\uC7A5",ee!=="run"&&(ee==="done"?(zt(Ht||!yn?"\uC804\uCCB4\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4 \uC778\uD130\uB137 \uC5C6\uC774\uB3C4 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.":"\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00\uD558\uBA74 \uC571\uCC98\uB7FC \uC5F4\uB9BD\uB2C8\uB2E4."),pt.textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30"):ee==="bad"?zt("\uB2E4 \uBC1B\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uBC1B\uC740 \uB370\uAE4C\uC9C0\uB294 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."):ee==="paused"?zt(Te?"\uC9C0\uAE08\uC740 \uD734\uB300\uD3F0 \uB370\uC774\uD130\uB77C \uC804\uCCB4 \uC800\uC7A5("+It+")\uC744 \uBBF8\uB8E8\uC5C8\uC2B5\uB2C8\uB2E4.":"\uC804\uCCB4 \uC800\uC7A5\uC744 \uBA48\uCD94\uC5C8\uC2B5\uB2C8\uB2E4. "+It+", \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4."):yn?(pt.textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30",zt("\uD648 \uD654\uBA74\uC5D0\uC11C \uCC98\uC74C \uC5F4\uBA74 \uC804\uCCB4("+It+")\uAC00 \uC800\uC808\uB85C \uC800\uC7A5\uB429\uB2C8\uB2E4. \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4.")):(pt.textContent=Ge&&!Ht?"\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uACE0 \uC804\uCCB4 \uC800\uC7A5":"\uC778\uD130\uB137 \uC5C6\uC774 \uBCF4\uB3C4\uB85D \uC804\uCCB4 \uC800\uC7A5",zt(It+", \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4.")))},vn=async()=>{if(ee==="run"||ee==="done")return;ee="run",ge=Te=!1,localStorage.removeItem("nosave"),zt("\uC804\uCCB4\uB97C \uC800\uC7A5\uD558\uB294 \uC911 0%"),Qe(),navigator.storage?.persist?.().catch(()=>{});let Ht=0;await Promise.all(y.map(async ai=>{try{let Mn=await fetch(ai,{cache:"reload"});if(!Mn.ok)throw 0;await Q.put(ai,Mn)}catch{Ht++}}));let Ge=await ot(),yn=G.filter(ai=>!Ge.has(ai)),Ir=G.length-yn.length;await Promise.all([0,1,2,3].map(async()=>{for(;yn.length&&!ge&&Ht<8;){let ai=yn.shift();try{let Mn=await fetch(ai);if(!Mn.ok)throw 0;await Q.put(ai,Mn),Ir++}catch{Ht++}ge||zt("\uC804\uCCB4\uB97C \uC800\uC7A5\uD558\uB294 \uC911 "+Math.floor(Ir/G.length*100)+"% \xB7 \uB05D\uB0A0 \uB54C\uAE4C\uC9C0 \uCF1C \uB450\uC138\uC694")}})),ee=await ft()?"done":ge?"paused":"bad",ee==="done"&&localStorage.setItem("saved","1"),Qe()},en=()=>{ge=!0,localStorage.setItem("nosave","1")},Vs=async()=>{let Ht=window.__inst;window.__inst=null,Ht.prompt(),await Ht.userChoice.catch(()=>{}),Qe()};ht("#saveBtn").onclick=()=>ee==="run"?en():vn(),pt.onclick=()=>{if(ee==="run")return en();if(!Jt()&&(rt||L)&&ee!=="paused"&&ee!=="bad")return ne();window.__inst&&Vs(),vn()};let ne=()=>{ht("#info").hidden=!0,ht("#fsAgain").hidden=!0,ht("#fsT").textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30";let Ht=ht("#fsHelp ol");Ht.hidden=L,ht("#fsMore").hidden=L,ht("#fsWhy").textContent=L?"\uC9C0\uAE08\uC740 \uB2E4\uB978 \uC571 \uC548\uC5D0\uC11C \uC5F4\uB824 \uC788\uC5B4 \uC124\uCE58\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC758 \uBA54\uB274\uC5D0\uC11C \u300C\uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uB85C \uC5F4\uAE30\u300D\uB97C \uACE8\uB77C "+(rt?"\uC0AC\uD30C\uB9AC":"\uD06C\uB86C")+"\uC5D0\uC11C \uC5F0 \uB2E4\uC74C, \uB2E4\uC2DC \uC774 \uB2E8\uCD94\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.":($t?"\uC544\uC774\uD328\uB4DC":"\uC544\uC774\uD3F0")+"\uC5D0\uC11C\uB294 \uC544\uB798 \uC21C\uC11C\uB300\uB85C \uC9C1\uC811 \uCD94\uAC00\uD574 \uC8FC\uC154\uC57C \uD569\uB2C8\uB2E4.",ht("#fsMore").textContent="\uCC98\uC74C \uC5F4\uBA74 \uC804\uCCB4("+It+")\uAC00 \uC800\uC808\uB85C \uC800\uC7A5\uB418\uACE0, \uADF8 \uB4A4\uB85C\uB294 \uC778\uD130\uB137 \uC5C6\uC774\uB3C4 \uC5F4\uB9BD\uB2C8\uB2E4. \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uC5EC\uC2DC\uAE30\uB97C \uAD8C\uD569\uB2C8\uB2E4.",ht("#fsHelp").hidden=!1,ht("#fsHelp").scrollTop=0},$t=!/iPhone|iPod/.test(navigator.userAgent),Se=()=>{if(!(ee==="done"||ee==="run"||!navigator.onLine||localStorage.getItem("nosave")||!(Jt()||localStorage.getItem("saved")))){if(navigator.connection?.type==="cellular"){ee="paused",Te=!0,Qe();return}vn()}};addEventListener("caninstall",Qe),addEventListener("appinstalled",()=>{window.__inst=null,Qe()}),addEventListener("online",Se),document.addEventListener("visibilitychange",()=>{!document.hidden&&ee==="bad"&&Se()}),Qe(),Se(),window.__save={get state(){return ee},all:G,paint:Qe}})().catch(y=>console.warn(y))),await X("U"),an(!0),ht("#title").classList.add("ready"),Qt(),La(""),sc()})().catch(i=>{console.error(i),La(navigator.onLine?"\uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: "+i.message:"\uC778\uD130\uB137\uC5D0 \uC5F0\uACB0\uB418\uC5B4 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uCC98\uC74C \uD55C \uBC88\uC740 \uC5F0\uACB0\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
